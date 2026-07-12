import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const clean = (s: unknown, max = 500) =>
  String(s ?? '')
    .replace(/[\r\n]+/g, ' ')
    .trim()
    .slice(0, max)

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}))
    // honeypot: real users never fill this
    if (clean(body.company)) return NextResponse.json({ ok: true })

    const firstName = clean(body.firstName, 60)
    const lastName = clean(body.lastName, 60)
    const email = clean(body.email, 120)
    const reason = clean(body.reason, 1200)

    if (!firstName || !lastName || !email || !reason) {
      return NextResponse.json({ error: 'Please fill in every field.' }, { status: 400 })
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      return NextResponse.json({ error: 'That email doesn’t look right.' }, { status: 400 })
    }

    const user = process.env.GMAIL_USER
    const pass = process.env.GMAIL_APP_PASSWORD
    if (!user || !pass) {
      return NextResponse.json({ error: 'Booking is temporarily unavailable.' }, { status: 500 })
    }

    const transport = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: { user, pass },
    })

    // 1) tell Carlos
    await transport.sendMail({
      from: `Carlos Mansour Site <${user}>`,
      to: user,
      replyTo: email,
      subject: `New call request — ${firstName} ${lastName}`,
      text: `${firstName} ${lastName} wants to book a call.\n\nEmail: ${email}\n\nReason:\n${reason}\n\n(Sent from carlosmansour.com)`,
    })

    // 2) confirm to the visitor
    await transport.sendMail({
      from: `Carlos Mansour <${user}>`,
      to: email,
      subject: 'Thanks for reaching out',
      text: `Hi ${firstName},\n\nThanks for booking a call. Carlos will be with you shortly to propose a few convenient meeting times.\n\nTalk soon,\nCarlos Mansour\ncarlosmansour.com`,
    })

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Something went wrong sending that. Try again in a moment.' }, { status: 500 })
  }
}
