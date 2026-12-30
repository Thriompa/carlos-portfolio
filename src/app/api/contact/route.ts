import nodemailer from "nodemailer";

export const runtime = "nodejs";

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  website?: unknown;
};

function cleanText(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function escapeHtml(value: string) {
  return value.replace(
    /[&<>'"]/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "'": "&#39;",
        '"': "&quot;",
      })[character] ?? character,
  );
}

export async function POST(request: Request) {
  let payload: ContactPayload;

  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  if (cleanText(payload.website, 200)) {
    return Response.json({ ok: true });
  }

  const name = cleanText(payload.name, 100);
  const email = cleanText(payload.email, 254).toLowerCase();
  const message = cleanText(payload.message, 5000);
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !emailPattern.test(email) || !message) {
    return Response.json(
      { error: "Name, a valid email, and a message are required" },
      { status: 400 },
    );
  }

  const gmailUser = process.env.GMAIL_USER;
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;

  if (!gmailUser || !gmailAppPassword) {
    console.error("Gmail delivery is not configured");
    return Response.json({ error: "Email delivery unavailable" }, { status: 503 });
  }

  const transport = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: gmailUser,
      pass: gmailAppPassword,
    },
  });

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

  try {
    await Promise.all([
      transport.sendMail({
        from: `Carlos Mansour Portfolio <${gmailUser}>`,
        to: gmailUser,
        replyTo: email,
        subject: `${name} wants to discuss a project`,
        text: `New portfolio request\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        html: `<h2>New portfolio request</h2><p><strong>Name:</strong> ${safeName}</p><p><strong>Email:</strong> ${safeEmail}</p><p><strong>Message:</strong></p><p>${safeMessage}</p>`,
      }),
      transport.sendMail({
        from: `Carlos Mansour <${gmailUser}>`,
        to: email,
        replyTo: gmailUser,
        subject: "Carlos will be with you shortly",
        text: `Hey ${name},\n\nThanks for reaching out. Your request was received and Carlos will be with you shortly.\n\nCarlos Mansour`,
        html: `<p>Hey ${safeName},</p><p>Thanks for reaching out. Your request was received and Carlos will be with you shortly.</p><p>Carlos Mansour</p>`,
      }),
    ]);

    return Response.json({ ok: true });
  } catch (error) {
    console.error("Contact email delivery failed", error);
    return Response.json({ error: "Email delivery failed" }, { status: 502 });
  }
}
