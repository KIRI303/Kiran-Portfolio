"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const ringSize = 40;
const ringThickness = 1;
const dotSize = 8;
const hoverSize = 60;
const hoverColor = "rgba(0,0,0,0.18)";
const pulseColor = "rgba(0,0,0,0.28)";
const interactiveSelector =
  "a, button, input, textarea, select, label, [role='button'], [role='link'], [data-cursor-hover]";

export function PremiumCircleCursor() {
  const ringPositionRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotPositionRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const pulsePositionRef = useRef<HTMLDivElement>(null);
  const pulseRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!canHover.matches) return;

    const ringPosition = ringPositionRef.current;
    const ring = ringRef.current;
    const dotPosition = dotPositionRef.current;
    const dot = dotRef.current;
    const pulsePosition = pulsePositionRef.current;
    const pulse = pulseRef.current;
    if (!ringPosition || !ring || !dotPosition || !dot || !pulsePosition || !pulse) {
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let visible = false;
    let hovering = false;
    let clicking = false;

    document.documentElement.classList.add("premium-cursor-active");
    const ringXTo = gsap.quickTo(ringPosition, "x", {
      duration: reducedMotion ? 0 : 0.22,
      ease: "power3.out",
    });
    const ringYTo = gsap.quickTo(ringPosition, "y", {
      duration: reducedMotion ? 0 : 0.22,
      ease: "power3.out",
    });
    const dotXTo = gsap.quickTo(dotPosition, "x", {
      duration: reducedMotion ? 0 : 0.1,
      ease: "power3.out",
    });
    const dotYTo = gsap.quickTo(dotPosition, "y", {
      duration: reducedMotion ? 0 : 0.1,
      ease: "power3.out",
    });

    const updateAppearance = () => {
      const duration = reducedMotion ? 0 : 0.2;
      gsap.to(ring, {
        width: (hovering ? hoverSize : ringSize) * (clicking ? 0.88 : 1),
        height: (hovering ? hoverSize : ringSize) * (clicking ? 0.88 : 1),
        borderWidth: hovering ? 0 : ringThickness,
        backgroundColor: hovering ? hoverColor : "transparent",
        autoAlpha: visible ? 1 : 0,
        duration,
        ease: "power2.out",
        overwrite: "auto",
      });
      gsap.to(dot, {
        width: dotSize,
        height: dotSize,
        autoAlpha: visible && (!hovering) ? 1 : 0,
        duration,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      if (reducedMotion) {
        gsap.set([ringPosition, dotPosition], {
          x: event.clientX,
          y: event.clientY,
        });
      } else {
        ringXTo(event.clientX);
        ringYTo(event.clientY);
        dotXTo(event.clientX);
        dotYTo(event.clientY);
      }

      if (!visible) {
        visible = true;
        updateAppearance();
      }
    };

    const handlePointerOver = (event: PointerEvent) => {
      if (event.pointerType === "touch" || !(event.target instanceof Element)) {
        return;
      }
      const isInteractive = Boolean(event.target.closest(interactiveSelector));
      if (hovering === isInteractive) return;
      hovering = isInteractive;
      updateAppearance();
    };

    const handlePointerOut = (event: PointerEvent) => {
      if (event.relatedTarget !== null) return;
      visible = false;
      hovering = false;
      clicking = false;
      updateAppearance();
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType === "touch" || event.button !== 0) return;
      clicking = true;
      updateAppearance();

      if (reducedMotion) return;
      gsap.killTweensOf(pulse);
      gsap.set(pulsePosition, { x: event.clientX, y: event.clientY });
      gsap.fromTo(
        pulse,
        {
          width: ringSize,
          height: ringSize,
          autoAlpha: 0.8,
        },
        {
          width: ringSize * 2.2,
          height: ringSize * 2.2,
          autoAlpha: 0,
          duration: 0.45,
          ease: "power2.out",
        },
      );
    };

    const handlePointerUp = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      clicking = false;
      updateAppearance();
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerover", handlePointerOver);
    window.addEventListener("pointerout", handlePointerOut);
    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointerup", handlePointerUp);

    return () => {
      document.documentElement.classList.remove("premium-cursor-active");
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerover", handlePointerOver);
      window.removeEventListener("pointerout", handlePointerOut);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      [ringPosition, ring, dotPosition, dot, pulsePosition, pulse].forEach(
        (element) => gsap.killTweensOf(element),
      );
    };
  }, []);

  return (
    <>
      <div
        ref={pulsePositionRef}
        aria-hidden="true"
        className="premium-cursor-layer pointer-events-none fixed left-0 top-0 z-[9998]"
      >
        <div
          ref={pulseRef}
          className="absolute left-0 top-0 rounded-full"
          style={{
            width: ringSize,
            height: ringSize,
            transform: "translate(-50%, -50%)",
            backgroundColor: pulseColor,
            opacity: 0,
            border: "1px solid rgba(255,255,255,0.55)",
            boxSizing: "border-box",
          }}
        />
      </div>
      <div
        ref={ringPositionRef}
        aria-hidden="true"
        className="premium-cursor-layer pointer-events-none fixed left-0 top-0 z-[9999]"
      >
        <div
          ref={ringRef}
          className="absolute left-0 top-0 rounded-full border-black"
          style={{
            width: ringSize,
            height: ringSize,
            transform: "translate(-50%, -50%)",
            borderWidth: ringThickness,
            borderStyle: "solid",
            backgroundColor: "transparent",
            opacity: 0,
            boxSizing: "border-box",
            boxShadow: "0 0 0 1px rgba(255,255,255,0.55)",
          }}
        />
      </div>
      <div
        ref={dotPositionRef}
        aria-hidden="true"
        className="premium-cursor-layer pointer-events-none fixed left-0 top-0 z-[9999]"
      >
        <div
          ref={dotRef}
          className="absolute left-0 top-0 rounded-full bg-black"
          style={{
            width: dotSize,
            height: dotSize,
            transform: "translate(-50%, -50%)",
            opacity: 0,
            boxShadow: "0 0 0 1px rgba(255,255,255,0.8)",
          }}
        />
      </div>
    </>
  );
}
