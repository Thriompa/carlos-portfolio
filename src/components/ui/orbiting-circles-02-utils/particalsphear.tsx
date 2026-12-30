"use client";

import { useEffect, useRef } from "react";

type Point = {
  x: number;
  y: number;
  z: number;
};

const POINT_COUNT = 340;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

const points: Point[] = Array.from({ length: POINT_COUNT }, (_, index) => {
  const y = 1 - (index / (POINT_COUNT - 1)) * 2;
  const radius = Math.sqrt(1 - y * y);
  const theta = GOLDEN_ANGLE * index;
  return {
    x: Math.cos(theta) * radius,
    y,
    z: Math.sin(theta) * radius,
  };
});

export default function ParticleSphereAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    let frame = 0;
    let rotation = 0;
    let stopped = false;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.max(1, Math.floor(rect.width));
      const height = Math.max(1, Math.floor(rect.height));

      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }

      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.clearRect(0, 0, width, height);

      const styles = getComputedStyle(document.documentElement);
      const signal = styles.getPropertyValue("--signal").trim() || "#a476ff";
      const foreground = styles.getPropertyValue("--foreground").trim() || "#dfdfdf";
      const sphereRadius = Math.min(width, height) * 0.43;
      const centerX = width / 2;
      const centerY = height / 2;
      const cosine = Math.cos(rotation);
      const sine = Math.sin(rotation);

      const gradient = context.createRadialGradient(centerX, centerY, 0, centerX, centerY, sphereRadius);
      gradient.addColorStop(0, signal + "22");
      gradient.addColorStop(0.58, signal + "0d");
      gradient.addColorStop(1, signal + "00");
      context.fillStyle = gradient;
      context.beginPath();
      context.arc(centerX, centerY, sphereRadius, 0, Math.PI * 2);
      context.fill();

      const projected = points
        .map((point) => {
          const x = point.x * cosine - point.z * sine;
          const z = point.x * sine + point.z * cosine;
          return { x, y: point.y, z };
        })
        .sort((a, b) => a.z - b.z);

      for (const point of projected) {
        const depth = (point.z + 1) / 2;
        const perspective = 0.88 + depth * 0.12;
        const x = centerX + point.x * sphereRadius * perspective;
        const y = centerY + point.y * sphereRadius * perspective;
        context.globalAlpha = 0.18 + depth * 0.72;
        context.fillStyle = depth > 0.62 ? foreground : signal;
        context.beginPath();
        context.arc(x, y, 0.7 + depth * 1.2, 0, Math.PI * 2);
        context.fill();
      }
      context.globalAlpha = 1;

      if (!reduceMotion && !stopped) {
        rotation += 0.0024;
        frame = window.requestAnimationFrame(draw);
      }
    };

    const observer = new ResizeObserver(draw);
    observer.observe(canvas);
    draw();

    return () => {
      stopped = true;
      observer.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={canvasRef} className="size-full" aria-hidden="true" />;
}
