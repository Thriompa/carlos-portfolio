"use client";

import { useState, type FormEvent } from "react";

type SubmissionState = "idle" | "sending" | "success" | "error";

export function Contact() {
  const [submissionState, setSubmissionState] = useState<SubmissionState>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmissionState("sending");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(formData.entries())),
      });

      if (!response.ok) throw new Error("Unable to send message");

      form.reset();
      setSubmissionState("success");
    } catch {
      setSubmissionState("error");
    }
  }

  return (
    <section id="contact" className="scroll-mt-24">
      <div className="section-shell border-b border-border py-12">
        <p className="section-kicker shiny-signal">Let&apos;s talk</p>
        <h2 className="section-heading mb-6">Contact</h2>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="text-[var(--white-icon)]">
            <p className="mb-4">
              Have a question or a project in mind? Feel free to reach out.
            </p>
            <div className="mb-3 flex items-center gap-2">
              <span>Location:</span>
              <span className="text-[var(--white)]">Dubai, UAE</span>
            </div>
            <div>
              <span className="block">Languages:</span>
              <span className="mt-1 block text-[var(--white)]">
                English (Native/Bilingual), French (Fluent), Arabic
                (Intermediate), Spanish (Learning)
              </span>
            </div>
          </div>

          <div>
            <form
              id="contact-form"
              onSubmit={handleSubmit}
              className="flex flex-col gap-4"
            >
              <input
                type="text"
                name="name"
                placeholder="Name"
                required
                className="rounded-lg border border-[var(--white-icon-tr)] bg-[#1414149c] px-4 py-2 text-[var(--white)] focus:outline-none focus:ring-2 focus:ring-[var(--sec)]"
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                required
                className="rounded-lg border border-[var(--white-icon-tr)] bg-[#1414149c] px-4 py-2 text-[var(--white)] focus:outline-none focus:ring-2 focus:ring-[var(--sec)]"
              />
              <textarea
                name="message"
                placeholder="Message"
                rows={6}
                required
                className="resize-none rounded-lg border border-[var(--white-icon-tr)] bg-[#1414149c] px-4 py-2 text-[var(--white)] focus:outline-none focus:ring-2 focus:ring-[var(--sec)]"
              />
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />
              <button
                type="submit"
                disabled={submissionState === "sending"}
                className="rounded-lg border border-[var(--white-icon-tr)] bg-[var(--white-icon-tr)] px-4 py-2 text-[var(--white)] opacity-60 transition-opacity hover:bg-[var(--white-icon-tr)] hover:opacity-100"
              >
                {submissionState === "sending" ? "Sending…" : "Submit"}
              </button>
            </form>
            <p
              id="form-message"
              role="status"
              aria-live="polite"
              className={`mt-4 min-h-7 text-center text-base ${
                submissionState === "error"
                  ? "text-red-300"
                  : "text-[var(--white)]"
              }`}
            >
              {submissionState === "success"
                ? "Your request was sent. Carlos will be with you shortly."
                : submissionState === "error"
                  ? "Your request could not be sent. Please try again."
                  : ""}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
