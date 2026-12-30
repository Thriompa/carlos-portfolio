import Image from "next/image";

const certifications = [
  {
    title: "Claude 101",
    status: "Completed",
    image: "/certificates/claude-101.png",
    href: "https://verify.skilljar.com/c/ydtnju7q6tr6",
    alt: "Claude 101 certificate of completion from Anthropic",
  },
  {
    title: "Claude Code 101",
    status: "Completed",
    image: "/certificates/claude-code-101.png",
    href: "https://verify.skilljar.com/c/efxi32jkgs8d",
    alt: "Claude Code 101 certificate of completion from Anthropic",
  },
  {
    title: "Claude Code in Action",
    status: "Completed",
    image: "/certificates/claude-code-in-action.png",
    href: "https://verify.skilljar.com/c/yt9bvmo2xjqa",
    alt: "Claude Code in Action certificate of completion from Anthropic",
  },
  {
    title: "AI Fluency for Small Businesses",
    status: "Completed",
    image: "/certificates/ai-fluency-small-businesses.png",
    href: "https://verify.skilljar.com/c/f4iq6otp35n4",
    alt: "AI Fluency for Small Businesses certificate of completion from Anthropic and PayPal",
  },
  {
    title: "AI Fluency for Builders",
    status: "Completed",
    image: "/certificates/ai-fluency-builders.png",
    href: "https://verify.skilljar.com/c/xw42fro8xzt3",
    alt: "AI Fluency for Builders certificate of completion from Anthropic and Codepath",
  },
  {
    title: "AI Foundations",
    status: "Completed",
    image: "/certificates/ai-foundations.jpg",
    href: "https://academy.openai.com/public/certificate/5v0k86fedg",
    alt: "AI Foundations course completion certificate from OpenAI Academy",
  },
  {
    title: "Applied AI Foundations",
    status: "Completed",
    image: "/certificates/applied-ai-foundations.jpg",
    href: "https://academy.openai.com/public/certificate/hbusdaq9it",
    alt: "Applied AI Foundations course completion certificate from OpenAI Academy",
  },
  {
    title: "Agents and Workflows",
    status: "Completed",
    image: "/certificates/agents-and-workflows.jpg",
    href: "https://academy.openai.com/public/certificate/1a025pvcb4",
    alt: "Agents and Workflows course completion certificate from OpenAI Academy",
  },
];

export function Certifications() {
  return (
    <section id="certifications" className="scroll-mt-24">
      <div className="section-shell border-b border-border py-12">
        <p className="section-kicker shiny-signal">My credentials</p>
        <h2 className="section-heading mb-8">Certifications</h2>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {certifications.map((cert) => (
            <article key={cert.title} className="group">
              <a
                href={cert.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Verify ${cert.title} certificate`}
                className="block"
              >
                <div className="mb-4 overflow-hidden rounded-2xl bg-[#222] p-4 shadow-lg transition-shadow duration-300 group-hover:shadow-xl sm:p-5">
                  <div className="relative aspect-[27/20] w-full transform-gpu overflow-hidden rounded-lg transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none">
                    <Image
                      src={cert.image}
                      alt={cert.alt}
                      fill
                      sizes="(max-width: 640px) calc(100vw - 4rem), (max-width: 1024px) 50vw, 20rem"
                      className="object-cover"
                    />
                  </div>
                </div>
              </a>
              <div className="flex items-center px-3">
                <a
                  href={cert.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-w-0 flex-1"
                >
                  <div>
                    <h3 className="text-xl font-semibold">{cert.title}</h3>
                    <span className="py-1 text-sm text-muted-foreground">{cert.status}</span>
                  </div>
                </a>
                <a
                  href={cert.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${cert.title} certificate`}
                  className="ml-auto flex size-12 shrink-0 items-center justify-center rounded-xl border border-border bg-[#1414149c] p-3 text-muted-foreground transition duration-300 ease-in-out hover:bg-muted hover:text-foreground"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="size-7" aria-hidden="true">
                    <path d="M16.0037 9.41421 7.39712 18.0208 5.98291 16.6066 14.5895 8H7.00373V6H18.0037V17H16.0037V9.41421Z" />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
