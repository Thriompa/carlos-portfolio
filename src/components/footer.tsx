import Image from "next/image";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { GmailIcon } from "@/components/brand-icons";
import { LikeButton } from "@/components/like-button";
import { RuixenGradientFooter } from "@/components/ui/ruixen-gradient-footer";
import { GMAIL_COMPOSE_URL, WHATSAPP_CHAT_URL } from "@/lib/contact-links";

export function Footer() {
  return (
    <RuixenGradientFooter
      gradientHeight="clamp(16rem, 40vh, 28rem)"
      minReveal={0}
      className="relative z-10"
    >
      <div className="section-shell relative z-10 py-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-10">
          <div className="flex flex-col items-center gap-9 space-y-6 lg:items-start">
            <div className="flex space-x-6 sm:space-x-8">
            <a
              href="https://github.com/Thriompa"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-muted-foreground transition-colors duration-300 hover:text-foreground"
            >
              <FaGithub className="size-8" />
            </a>
            <a
              href={WHATSAPP_CHAT_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="text-muted-foreground transition-colors duration-300 hover:text-foreground"
            >
              <Image
                src="/brands/whatsapp.svg"
                alt=""
                width={32}
                height={32}
                className="whatsapp-muted size-8 object-contain"
              />
            </a>
            <a
              href="https://www.linkedin.com/in/carlos-mansour-263464399"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-muted-foreground transition-colors duration-300 hover:text-foreground"
            >
              <FaLinkedinIn className="size-8" />
            </a>
            <a
              href={GMAIL_COMPOSE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Gmail"
              className="text-muted-foreground transition-colors duration-300 hover:text-foreground"
            >
              <GmailIcon className="size-8" />
            </a>
            </div>
            <LikeButton />
          </div>

          <div className="flex flex-col items-center space-y-6">
            <div className="grid w-full max-w-xs grid-cols-1 gap-3 py-6">
              <div className="flex items-center justify-center space-x-3 lg:justify-normal">
                <span className="text-sm text-[var(--white-icon)]">Built with</span>
                <Image
                  src="/tech/next.svg"
                  alt="Next.js Logo"
                  width={22}
                  height={22}
                  className="size-[22px] object-contain opacity-50"
                />
                <span className="text-sm text-[var(--white-icon)]">Next.js</span>
              </div>
              <div className="flex items-center justify-center space-x-3 lg:justify-normal">
                <span className="text-sm text-[var(--white-icon)]">Styled with</span>
                <Image
                  src="/tech/tailwind.svg"
                  alt="TailwindCSS Logo"
                  width={22}
                  height={22}
                  className="size-[22px] object-contain opacity-50 brightness-0 invert"
                />
                <span className="text-sm text-[var(--white-icon)]">TailwindCSS</span>
              </div>
              <div className="flex items-center justify-center space-x-3 lg:justify-normal">
                <span className="text-sm text-[var(--white-icon)]">Deployed on</span>
                <Image
                  src="/vercel.svg"
                  alt="Vercel Logo"
                  width={20}
                  height={20}
                  className="h-5 w-5 object-contain opacity-50 brightness-0 invert"
                />
                <span className="text-sm text-[var(--white-icon)]">Vercel</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8">
          <p className="text-center text-sm text-muted-foreground">
            Copyright © {new Date().getFullYear()} Carlos Mansour. All rights reserved.
          </p>
        </div>
      </div>
    </RuixenGradientFooter>
  );
}
