"use client";

import { animate, stagger } from "animejs";
import {
  Braces,
  ChevronDown,
  Code2,
  Gamepad2,
  Palette,
  Smartphone,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import type { ComponentType } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { useEffect, useRef, useState } from "react";
import { GmailIcon } from "@/components/brand-icons";
import OrbitingCirclesGlobe from "@/components/ui/orbiting-circles-02";
import { GMAIL_COMPOSE_URL, WHATSAPP_CHAT_URL } from "@/lib/contact-links";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/Thriompa",
    icon: FaGithub,
  },
  {
    label: "WhatsApp",
    href: WHATSAPP_CHAT_URL,
    image: "/brands/whatsapp.svg",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/carlos-mansour-263464399",
    icon: FaLinkedinIn,
  },
  {
    label: "Gmail",
    href: GMAIL_COMPOSE_URL,
    icon: GmailIcon,
  },
];

type Tool = {
  name: string;
  src?: string;
  icon?: ComponentType<{ className?: string }>;
  cropIcon?: boolean;
};

const tools: Tool[] = [
  { name: "HTML5", src: "/tech/html.svg" },
  { name: "CSS3", src: "/tech/css.svg" },
  { name: "React", src: "/tech/react.svg" },
  { name: "Next.js", src: "/tech/next.svg" },
  { name: "JavaScript", src: "/tech/javascript.svg" },
  { name: "TypeScript", src: "/tech/typescript.svg" },
  { name: "Tailwind CSS", src: "/tech/tailwind.svg" },
  { name: "Node.js", src: "/tech/node.svg" },
  { name: "Express.js", icon: Braces },
  { name: "Supabase", src: "/tech/supabase.svg" },
  { name: "Git", src: "/tech/git.svg" },
  { name: "GitHub", icon: FaGithub },
  { name: "Figma", src: "/tech/figma.svg" },
  {
    name: "Claude",
    src: "/brands/claude-dark.svg",
    cropIcon: true,
  },
  {
    name: "Codex",
    src: "/brands/codex-dark.svg",
  },
];

const services = [
  {
    title: "Web Development",
    icon: Code2,
    details: [
      "Landing pages and business websites",
      "Single Page Applications (SPAs)",
      "Portfolio websites",
    ],
  },
  {
    title: "Mobile Development",
    icon: Smartphone,
    details: [
      "Mobile-friendly web apps",
      "React Native mobile apps",
    ],
  },
  {
    title: "Game Development",
    icon: Gamepad2,
    details: [
      "3D open-world games",
      "Roblox games",
    ],
  },
  {
    title: "UI/UX Design",
    icon: Palette,
    details: [
      "UI design with Figma",
      "UX research & improvements",
    ],
  },
];

function SocialLink({
  label,
  href,
  icon: Icon,
  image,
}: (typeof socialLinks)[number]) {
  return (
    <motion.a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      aria-label={label}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.96 }}
      className="template-button"
    >
      {image ? (
        <Image src={image} alt="" width={31} height={31} aria-hidden="true" className="whatsapp-muted size-8 object-contain" />
      ) : Icon ? (
        <Icon className="size-8" aria-hidden="true" />
      ) : null}
    </motion.a>
  );
}

function DownloadCvButton() {
  return (
    <motion.a
      href="/Carlos-Mansour-CV.pdf"
      download="Carlos-Mansour-CV.pdf"
      aria-label="Download Carlos Mansour CV"
      whileTap={{ scale: 0.98 }}
      className="ml-1 mt-3 inline-flex h-14 min-w-[184px] items-center justify-center rounded-full border border-foreground bg-transparent px-7 text-base font-bold text-foreground transition-colors duration-200 hover:bg-[#f1f2f8] hover:text-[#09090b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--signal)] focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:ml-3 sm:mt-0"
    >
      Download CV
    </motion.a>
  );
}

function ToolsMarquee() {
  const allTools = [...tools, ...tools];

  return (
    <div className="marquee-mask relative overflow-hidden py-8" aria-label="Technology toolkit">
      <div className="tool-marquee flex w-max items-center motion-reduce:animate-none">
        {allTools.map((tool, index) => {
          const Icon = tool.icon;
          return (
            <div
              key={tool.name + "-" + index}
              className="group flex items-center gap-2 pr-12 opacity-60 transition-opacity hover:opacity-100 md:pr-20"
              aria-hidden={index >= tools.length}
            >
              {tool.src && tool.cropIcon ? (
                <span className="block size-7 overflow-hidden">
                  <Image
                    src={tool.src}
                    alt=""
                    width={130}
                    height={28}
                    className="h-7 w-auto max-w-none object-left"
                  />
                </span>
              ) : tool.src ? (
                <Image src={tool.src} alt="" width={28} height={28} className="size-7 object-contain transition-transform group-hover:scale-110" />
              ) : Icon ? (
                <Icon className="size-7 text-muted-foreground transition-transform group-hover:scale-110" />
              ) : null}
              <span className="whitespace-nowrap text-lg font-medium text-muted-foreground">
                {tool.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Services() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="min-w-0 self-start pt-3 text-left md:pb-10 md:pt-9">
      <h2 className="mb-4 text-3xl font-semibold md:mb-6 md:text-4xl">What I do?</h2>
      <div className="mt-4 space-y-4">
        {services.map(({ title, details, icon: Icon }, index) => {
          const open = openIndex === index;
          return (
            <div
              key={title}
              className="w-full overflow-hidden rounded-2xl border border-border bg-[#1414149c] text-left transition-all hover:bg-muted md:w-[400px]"
            >
              <button
                type="button"
                aria-expanded={open}
                onClick={() => setOpenIndex(open ? null : index)}
                className="flex w-full items-center gap-3 p-4 text-left"
              >
                <Icon className="size-6 text-[var(--signal)] opacity-70" aria-hidden="true" />
                <span className="min-w-0 flex-1 truncate text-lg">{title}</span>
                <ChevronDown
                  className={"size-6 shrink-0 text-foreground transition-transform " + (open ? "rotate-180" : "")}
                  aria-hidden="true"
                />
              </button>
              <AnimatePresence initial={false}>
                {open ? (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <ul className="space-y-2 px-4 pb-4 text-sm text-muted-foreground">
                      {details.map((detail) => (
                        <li key={detail} className="flex items-center">
                          <span className="pl-1">•</span>
                          <span className="pl-3">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;
    const elements = rootRef.current.querySelectorAll("[data-hero-reveal]");
    const animation = animate(elements, {
      y: [20, 0],
      opacity: [0, 1],
      delay: stagger(75),
      duration: 780,
      ease: "out(4)",
    });
    return () => {
      animation.pause();
    };
  }, [reducedMotion]);

  return (
    <section ref={rootRef} id="home" className="section-shell scroll-mt-24 border-b border-border pt-12 text-foreground md:pt-36">
      <div className="space-y-8">
        <div className="space-y-4 text-left">
          <p data-hero-reveal className="text-base text-muted-foreground md:text-lg">
            Hi, I&apos;m Carlos Mansour
          </p>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-12">
            <h1 data-hero-reveal className="text-pretty text-5xl font-medium leading-none md:text-6xl lg:w-[350px] lg:shrink-0">
              Software Developer &amp; AI Expert
            </h1>
            <p data-hero-reveal className="text-base text-muted-foreground md:text-2xl">
              I&apos;m 14 years old, and with 3+ years of experience, I transform ideas into interactive and seamless digital experiences with modern{" "}
              <span className="shiny-signal">web, mobile, game, and AI</span> development.
            </p>
          </div>
          <div data-hero-reveal className="flex flex-wrap items-center justify-start gap-2 pt-3 md:pt-6">
            {socialLinks.map((link) => <SocialLink key={link.label} {...link} />)}
            <DownloadCvButton />
          </div>
        </div>

        <ToolsMarquee />

        <div className="grid items-end gap-2 md:grid-cols-2 md:gap-6">
          <Services />
          <OrbitingCirclesGlobe />
        </div>
      </div>
    </section>
  );
}
