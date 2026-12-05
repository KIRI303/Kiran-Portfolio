"use client";

import { useEffect } from "react";
import { TextReveal } from "./ui/TextReveal";

export function Hero() {
  useEffect(() => {
    // Listen for hero animation reset event
    const handleReset = () => {
      // Find all hero reveal elements
      const heroContainer = document.querySelector("h1");
      if (!heroContainer) return;

      const lines = heroContainer.querySelectorAll(".reveal-line-inner");
      if (!lines.length) return;

      // Import gsap dynamically to reset and replay animation
      import("gsap").then(({ default: gsap }) => {
        // Reset to initial state
        gsap.set(lines, { yPercent: 100, opacity: 0 });

        // Replay animation with same timing as initial load
        gsap.fromTo(
          lines,
          { yPercent: 100, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 1.8,
            ease: "power3.out",
            stagger: 0.18,
            delay: 0.55, // 0.35s original + 0.2s navbar offset
          }
        );
      });
    };

    window.addEventListener("resetHeroAnimation", handleReset);
    return () => {
      window.removeEventListener("resetHeroAnimation", handleReset);
    };
  }, []);

  return (
    <section className="mx-auto w-full px-6 pb-32 pt-48 sm:px-8 lg:px-10">
      <div className="max-w-5xl">
          <TextReveal animateOnLoad as="h1" className="mb-8 text-4xl font-medium leading-[1.05] tracking-tight md:text-6xl lg:text-7xl" delay={0.35}>
            <span className="block overflow-hidden"><span className="reveal-line-inner block">Hey, I&apos;m Kiran.</span></span>
            <span className="block overflow-hidden"><span className="reveal-line-inner block">I design websites and SaaS products</span></span>
            <span className="block overflow-hidden"><span className="reveal-line-inner block">that convert, simplify, and scale.</span></span>
          </TextReveal>
      </div>
    </section>
  );
}
