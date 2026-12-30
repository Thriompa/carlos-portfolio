"use client";

import Image from "next/image";
import React, { type ComponentType } from "react";
import { SiClaude } from "react-icons/si";
import ParticleSphereAnimation from "@/components/ui/orbiting-circles-02-utils/particalsphear";

type OrbitIcon = {
  src?: string;
  icon?: ComponentType<{ className?: string }>;
  alt: string;
  angle: number;
};

const orbits: Array<{
  size: string;
  duration: number;
  icons: OrbitIcon[];
}> = [
  {
    size: "h-48 w-48 md:h-[18.75rem] md:w-[18.75rem]",
    duration: 18,
    icons: [
      { src: "/tech/supabase.svg", alt: "Supabase", angle: -60 },
      { src: "/brands/codex-dark.svg", alt: "Codex", angle: 0 },
      { src: "/tech/MongoDB_dark.svg", alt: "MongoDB", angle: 60 },
    ],
  },
  {
    size: "h-60 w-60 md:h-96 md:w-96",
    duration: 24,
    icons: [
      { src: "/tech/figma.svg", alt: "Figma", angle: 0 },
      { src: "/tech/react.svg", alt: "React", angle: -90 },
    ],
  },
  {
    size: "h-72 w-72 md:h-[29rem] md:w-[29rem]",
    duration: 30,
    icons: [
      { icon: SiClaude, alt: "Claude", angle: -60 },
      { src: "/tech/html.svg", alt: "HTML5", angle: 0 },
      { src: "/tech/tailwind.svg", alt: "Tailwind CSS", angle: 60 },
    ],
  },
];

export default function OrbitingCirclesGlobeDemo() {
  return (
    <div className="relative flex h-80 w-full justify-center overflow-hidden md:h-[28rem]" aria-label="Orbiting technology stack">
      <style>{`
        @keyframes orbit-cw {
          from { transform: rotate(var(--start-angle)) }
          to   { transform: rotate(calc(var(--start-angle) + 360deg)) }
        }
        @keyframes orbit-ccw {
          from { transform: rotate(var(--start-angle)) }
          to   { transform: rotate(calc(var(--start-angle) - 360deg)) }
        }
        @keyframes counter-cw {
          from { transform: rotate(var(--counter-offset, 0deg)) }
          to   { transform: rotate(calc(var(--counter-offset, 0deg) - 360deg)) }
        }
        @keyframes counter-ccw {
          from { transform: rotate(var(--counter-offset, 0deg)) }
          to   { transform: rotate(calc(var(--counter-offset, 0deg) + 360deg)) }
        }
      `}</style>

      <div className="pointer-events-none absolute bottom-0 left-1/2 z-10 aspect-square w-44 -translate-x-1/2 translate-y-1/2 md:w-[18.75rem]">
        <ParticleSphereAnimation />
      </div>

      {orbits.map((orbit, index) => {
        const isCW = index % 2 === 0;
        const orbitAnim = isCW ? "orbit-cw" : "orbit-ccw";
        const counterAnim = isCW ? "counter-cw" : "counter-ccw";

        const allIcons = [
          ...orbit.icons,
          ...orbit.icons.map((ic) => ({
            ...ic,
            angle: ic.angle + 180,
            alt: `${ic.alt}-mirror`,
          })),
        ];

        return (
          <div
            key={index}
            className={`absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 rounded-full border border-border ${orbit.size}`}
          >
            {allIcons.map((iconData, iconIndex) => {
              const Icon = iconData.icon;
              return (
                <div
                  key={iconIndex}
                  className="absolute left-1/2 top-0 -ml-3 flex h-1/2 origin-bottom flex-col items-center justify-start motion-reduce:animate-none md:-ml-4"
                  style={
                    {
                      "--start-angle": `${iconData.angle}deg`,
                      animation: `${orbitAnim} ${orbit.duration}s linear infinite`,
                    } as React.CSSProperties
                  }
                >
                  <div
                    className="relative z-10 -mt-3 size-6 -translate-y-[0.5px] md:-mt-4 md:size-8"
                    style={
                      {
                        "--counter-offset": `${-iconData.angle}deg`,
                        animation: `${counterAnim} ${orbit.duration}s linear infinite`,
                      } as React.CSSProperties
                    }
                  >
                    {Icon ? (
                      <Icon className="size-6 text-[#d97757] md:size-8" />
                    ) : iconData.src ? (
                      <Image
                        src={iconData.src}
                        alt={iconData.alt}
                        width={32}
                        height={32}
                        className="size-6 object-contain md:size-8"
                      />
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
