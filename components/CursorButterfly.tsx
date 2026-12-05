"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";

const particleCount = 14;

export function CursorButterfly() {
  const pathname = usePathname();
  const active = pathname === "/" || pathname === "/projects";
  const color = pathname === "/projects" ? "#f2bd4b" : "#53b9ff";
  const butterflyRef = useRef<HTMLDivElement>(null);
  const particleRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const particleIndexRef = useRef(0);

  useEffect(() => {
    const butterfly = butterflyRef.current;
    if (!active || !butterfly) return;
    const particles = particleRefs.current;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const xTo = reducedMotion
      ? null
      : gsap.quickTo(butterfly, "x", { duration: 0.18, ease: "power3.out" });
    const yTo = reducedMotion
      ? null
      : gsap.quickTo(butterfly, "y", { duration: 0.18, ease: "power3.out" });
    let lastParticleAt = 0;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      if (reducedMotion) {
        gsap.set(butterfly, { x: event.clientX + 14, y: event.clientY - 15 });
      } else {
        xTo?.(event.clientX + 14);
        yTo?.(event.clientY - 15);
      }
      gsap.to(butterfly, { autoAlpha: 1, duration: 0.18, overwrite: "auto" });

      const now = performance.now();
      if (reducedMotion || now - lastParticleAt < 46) return;
      lastParticleAt = now;

      const particleIndex = particleIndexRef.current;
      particleIndexRef.current = (particleIndex + 1) % particleCount;
      const particle = particleRefs.current[particleIndex];
      if (!particle) return;

      const driftX = ((particleIndex * 29) % 31) - 15;
      const driftY = 18 + ((particleIndex * 17) % 26);
      gsap.killTweensOf(particle);
      gsap.fromTo(
        particle,
        {
          x: event.clientX + 6,
          y: event.clientY + 4,
          scale: 0.8,
          autoAlpha: 0.85,
          rotation: particleIndex * 23,
        },
        {
          x: event.clientX + driftX,
          y: event.clientY + driftY,
          scale: 0.05,
          autoAlpha: 0,
          duration: 0.9 + (particleIndex % 4) * 0.16,
          ease: "power2.out",
          overwrite: "auto",
        },
      );
    };

    const handlePointerOut = (event: PointerEvent) => {
      if (event.relatedTarget) return;
      gsap.to(butterfly, { autoAlpha: 0, duration: 0.2, overwrite: "auto" });
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerout", handlePointerOut);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerout", handlePointerOut);
      gsap.killTweensOf(butterfly);
      particles.forEach((particle) => {
        if (particle) gsap.killTweensOf(particle);
      });
    };
  }, [active]);

  if (!active) return null;

  return (
    <>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[79]">
        {Array.from({ length: particleCount }, (_, index) => (
          <span
            key={index}
            ref={(element) => {
              particleRefs.current[index] = element;
            }}
            className="pointer-events-none fixed left-0 top-0"
          >
            <svg viewBox="0 0 12 12" className="h-2.5 w-2.5">
              <circle cx="6" cy="6" r="4" fill={color} />
            </svg>
          </span>
        ))}
      </div>
      <div
        ref={butterflyRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[80] opacity-0"
      >
        <svg viewBox="0 0 100 80" className="h-12 w-14 drop-shadow-md">
          <g
            className="cursor-butterfly-wing cursor-butterfly-wing-left"
            style={{ fill: color }}
          >
            <path d="M50 38C40 7 15 1 8 15 1 30 18 42 46 45Z" />
            <path
              d="M47 43C27 34 10 40 14 53 18 65 34 62 49 48Z"
              opacity=".8"
            />
          </g>
          <g
            className="cursor-butterfly-wing cursor-butterfly-wing-right"
            style={{ fill: color }}
          >
            <path d="M50 38C60 7 85 1 92 15c7 15-10 27-38 30Z" />
            <path
              d="M53 43c20-9 37-3 33 10-4 12-20 9-35-5Z"
              opacity=".8"
            />
          </g>
          <path
            d="M50 30c-4 11-4 23 0 34 4-11 4-23 0-34Z"
            fill={color}
            stroke="#17202a"
            strokeWidth="1.5"
          />
          <path
            d="M48 32c-8-13-13-13-17-13m21 13c8-13 13-13 17-13"
            fill="none"
            stroke={color}
            strokeLinecap="round"
            strokeWidth="1.7"
          />
        </svg>
      </div>
    </>
  );
}
