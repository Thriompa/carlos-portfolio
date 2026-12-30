"use client";

import { Home, Send, SquareStack } from "lucide-react";
import { useEffect, useState } from "react";

const items = [
  { href: "#home", label: "Home", icon: Home },
  { href: "#projects", label: "Projects", icon: SquareStack },
  { href: "#contact", label: "Contact", icon: Send },
];

export function PortfolioNav() {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 0);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    const sections = items
      .map(({ href }) => document.querySelector<HTMLElement>(href))
      .filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { threshold: 0.6 },
    );
    sections.forEach((section) => observer.observe(section));

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <nav
      aria-label="Primary navigation"
      className={
        "fixed bottom-0 left-1/2 z-[100] w-full -translate-x-1/2 border transition-all duration-500 ease-in-out md:bottom-auto md:top-6 " +
        (scrolled
          ? "rounded-t-2xl border-[#ffffff10] bg-[#1414149c] backdrop-blur-xl md:w-[528px] md:rounded-full"
          : "border-transparent bg-transparent backdrop-blur-none md:w-[80%]")
      }
    >
      <div className="container mx-auto flex items-center justify-center p-3">
        <ul className="flex w-full items-center justify-between gap-3 md:w-auto md:justify-center md:gap-12">
          {items.map(({ href, label, icon: Icon }) => {
            const current = active === href.slice(1);
            return (
              <li key={href} className="flex-1 md:flex-none">
                <a
                  href={href}
                  aria-current={current ? "page" : undefined}
                  className={
                    "group relative flex flex-col items-center gap-1 text-xs transition-colors md:text-base " +
                    (current ? "text-foreground" : "text-muted-foreground hover:text-foreground")
                  }
                >
                  <span
                    className={
                      "absolute -left-6 top-1/2 hidden size-2 -translate-y-1/2 rounded-full bg-[#A9FF5B] transition-all duration-300 md:block " +
                      (current ? "scale-100 opacity-100" : "scale-0 opacity-0")
                    }
                  />
                  <span className="flex size-6 items-center justify-center md:hidden">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <span>{label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
