"use client";

import dynamic from "next/dynamic";
import { useReducedMotion } from "motion/react";

const GhostCursor = dynamic(() => import("@/components/GhostCursor"), {
  ssr: false,
});

export function BackgroundLayer() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {!reducedMotion ? (
        <GhostCursor
          className="absolute inset-0"
          style={{ width: "100%", height: "100%" }}
          trailLength={60}
          inertia={0.5}
          grainIntensity={0.05}
          bloomStrength={0.1}
          bloomRadius={1}
          brightness={0.3}
          color="#521988"
          edgeIntensity={0}
          maxDevicePixelRatio={0.6}
          targetPixels={undefined}
          fadeDelayMs={undefined}
          fadeDurationMs={undefined}
          zIndex={0}
        />
      ) : null}
    </div>
  );
}
