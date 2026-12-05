"use client";

import { useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { TextReveal } from "./ui/TextReveal";

gsap.registerPlugin(ScrollTrigger);

const skills = [
  { name: "TypeScript", mark: "TS" },
  { name: "React", mark: "R" },
  { name: "Next.js", mark: "N" },
  { name: "Node.js", mark: "JS" },
  { name: "Python", mark: "PY" },
  { name: "Go", mark: "GO" },
  { name: "Rust", mark: "RS" },
  { name: "PostgreSQL", mark: "DB" },
  { name: "Tailwind", mark: "TW" },
  { name: "GSAP", mark: "GS" },
  { name: "Figma", mark: "UI" },
  { name: "Accessibility", mark: "A11Y" },
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const sceneTitleRef = useRef<HTMLHeadingElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const orbitTweenRef = useRef<gsap.core.Tween | null>(null);
  const cursorXToRef = useRef<ReturnType<typeof gsap.quickTo> | null>(null);
  const cursorYToRef = useRef<ReturnType<typeof gsap.quickTo> | null>(null);
  const rotateXToRef = useRef<ReturnType<typeof gsap.quickTo> | null>(null);
  const rotateYToRef = useRef<ReturnType<typeof gsap.quickTo> | null>(null);

  useEffect(() => {
    const handleReset = () => {
      const heroHeading = document.querySelector("h1");
      const lines = heroHeading?.querySelectorAll(".reveal-line-inner");
      if (!lines?.length) return;

      import("gsap").then(({ default: gsapInstance }) => {
        gsapInstance.set(lines, { yPercent: 100, opacity: 0 });
        gsapInstance.fromTo(
          lines,
          { yPercent: 100, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 1.8,
            ease: "power3.out",
            stagger: 0.18,
            delay: 0.55,
          },
        );
      });
    };

    window.addEventListener("resetHeroAnimation", handleReset);
    return () => {
      window.removeEventListener("resetHeroAnimation", handleReset);
    };
  }, []);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const stage = stageRef.current;
      const scene = sceneRef.current;
      const sceneTitle = sceneTitleRef.current;
      const intro = introRef.current;
      if (!section || !stage || !scene || !sceneTitle || !intro) return;

      const orbitCards =
        scene.querySelectorAll<HTMLElement>(".skill-orbit-card");
      const orbit = { angle: 0 };
      const updateOrbit = () => {
        const { width, height } = stage.getBoundingClientRect();
        const radiusX = Math.max(28, Math.min(width * 0.35 - 52, 580));
        const radiusY = Math.min(height * 0.32, 300);
        const ellipseAngle = (-14 * Math.PI) / 180;
        const cosine = Math.cos(ellipseAngle);
        const sine = Math.sin(ellipseAngle);

        orbitCards.forEach((card, index) => {
          const angle =
            (index / orbitCards.length) * Math.PI * 2 +
            (orbit.angle * Math.PI) / 180;
          const depth = (Math.sin(angle) + 1) / 2;
          const ellipseX = Math.cos(angle) * radiusX;
          const ellipseY = Math.sin(angle) * radiusY;

          gsap.set(card, {
            x: ellipseX * cosine - ellipseY * sine,
            y: ellipseX * sine + ellipseY * cosine,
            z: depth * 150 - 75,
            scale: 0.76 + depth * 0.28,
            rotateY: Math.cos(angle) * 42,
            rotateZ: Math.cos(angle) * 4,
            autoAlpha: 0.7 + depth * 0.3,
            zIndex: 25 + Math.round(depth * 50),
          });
        });
      };

      gsap.set(scene, {
        scale: 0.4,
        transformOrigin: "100% 100%",
      });
      gsap.set(sceneTitle, { autoAlpha: 0 });
      gsap.set(intro, { autoAlpha: 1, y: 0 });
      updateOrbit();

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      if (reducedMotion) {
        gsap.set(scene, {
          scale: 1,
          transformOrigin: "50% 50%",
        });
        gsap.set(sceneTitle, { autoAlpha: 1 });
        return;
      }

      orbitTweenRef.current = gsap.to(orbit, {
        angle: 360,
        duration: 28,
        repeat: -1,
        ease: "none",
        onUpdate: updateOrbit,
      });

      if (cursorRef.current) {
        cursorXToRef.current = gsap.quickTo(cursorRef.current, "x", {
          duration: 0.32,
          ease: "power3.out",
        });
        cursorYToRef.current = gsap.quickTo(cursorRef.current, "y", {
          duration: 0.32,
          ease: "power3.out",
        });
      }

      rotateXToRef.current = gsap.quickTo(scene, "rotationX", {
        duration: 0.8,
        ease: "power3.out",
      });
      rotateYToRef.current = gsap.quickTo(scene, "rotationY", {
        duration: 0.8,
        ease: "power3.out",
      });

      const scrollTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      scrollTimeline
        .to(
          scene,
          {
            scale: 1.04,
            ease: "none",
            duration: 1,
          },
          0,
        )
        .to(
          sceneTitle,
          {
            autoAlpha: 1,
            ease: "none",
            duration: 0.28,
          },
          0.2,
        )
        .to(
          intro,
          {
            autoAlpha: 0,
            y: -56,
            ease: "none",
            duration: 0.48,
          },
          0.08,
        );

      const handleResize = () => {
        updateOrbit();
        ScrollTrigger.refresh();
      };
      window.addEventListener("resize", handleResize);
      return () => {
        window.removeEventListener("resize", handleResize);
        orbitTweenRef.current = null;
        cursorXToRef.current = null;
        cursorYToRef.current = null;
        rotateXToRef.current = null;
        rotateYToRef.current = null;
      };
    },
    { scope: sectionRef },
  );

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (
      event.pointerType === "touch" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const bounds = stageRef.current?.getBoundingClientRect();
    if (!bounds) return;

    cursorXToRef.current?.(event.clientX);
    cursorYToRef.current?.(event.clientY);
    rotateYToRef.current?.(
      ((event.clientX - bounds.left) / bounds.width - 0.5) * 5,
    );
    rotateXToRef.current?.(
      ((event.clientY - bounds.top) / bounds.height - 0.5) * -4,
    );
  };

  const handlePointerEnter = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    if (cursorRef.current) {
      gsap.to(cursorRef.current, {
        autoAlpha: 1,
        duration: 0.2,
        overwrite: "auto",
      });
    }
  };

  const handlePointerLeave = () => {
    orbitTweenRef.current?.timeScale(1);
    rotateXToRef.current?.(0);
    rotateYToRef.current?.(0);
    if (cursorRef.current) {
      gsap.to(cursorRef.current, {
        autoAlpha: 0,
        scale: 1,
        duration: 0.2,
        overwrite: "auto",
      });
    }
  };

  const handleCardEnter = (card: HTMLButtonElement) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    orbitTweenRef.current?.timeScale(0.14);
    gsap.to(card, { scale: 1.1, duration: 0.45, ease: "power3.out" });
    if (cursorRef.current) {
      gsap.to(cursorRef.current, {
        scale: 1.45,
        duration: 0.25,
        overwrite: "auto",
      });
    }
  };

  const handleCardLeave = (card: HTMLButtonElement) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    orbitTweenRef.current?.timeScale(1);
    gsap.to(card, { scale: 1, duration: 0.45, ease: "power3.out" });
    if (cursorRef.current) {
      gsap.to(cursorRef.current, {
        scale: 1,
        duration: 0.25,
        overwrite: "auto",
      });
    }
  };

  const handleCardClick = (card: HTMLButtonElement) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.killTweensOf(card, "rotationY");
    gsap.fromTo(
      card,
      { rotationY: 0 },
      {
        rotationY: 360,
        duration: 1.15,
        ease: "power2.inOut",
        onComplete: () => gsap.set(card, { rotationY: 0 }),
      },
    );
  };

  return (
    <section
      ref={sectionRef}
      className="relative h-[230svh] bg-white"
      aria-label="Introduction and skills"
    >
      <div
        ref={stageRef}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="sticky top-0 h-[100svh] overflow-hidden bg-white [perspective:1400px]"
      >
        <div
          ref={sceneRef}
          className="absolute inset-0 z-10 overflow-hidden bg-white"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(0,0,0,0.055),transparent_58%)]" />

          <h2
            ref={sceneTitleRef}
            className="pointer-events-none absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[clamp(2rem,8.3vw,10rem)] font-bold leading-[0.82] tracking-[-0.075em] text-[#252421]"
          >
            I&apos;M KIRAN BHANDARI
          </h2>

          {skills.map((skill) => (
            <div
              key={skill.name}
              className="skill-orbit-card pointer-events-auto absolute left-1/2 top-1/2 z-20"
              style={{ transformStyle: "preserve-3d" }}
            >
              <button
                type="button"
                aria-label={`Rotate ${skill.name} skill card`}
                onPointerEnter={(event) => handleCardEnter(event.currentTarget)}
                onPointerLeave={(event) => handleCardLeave(event.currentTarget)}
                onFocus={(event) => handleCardEnter(event.currentTarget)}
                onBlur={(event) => handleCardLeave(event.currentTarget)}
                onClick={(event) => handleCardClick(event.currentTarget)}
                className="flex h-20 w-20 flex-col items-center justify-center gap-1 border border-white/25 bg-[#17161d] text-white shadow-[0_12px_35px_rgba(0,0,0,0.2)] transition-colors hover:border-white/70 md:motion-safe:cursor-none sm:h-28 sm:w-28"
                style={{
                  transformStyle: "preserve-3d",
                  backfaceVisibility: "hidden",
                }}
              >
                <span className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  {skill.mark}
                </span>
                <span className="text-[9px] uppercase tracking-[0.15em] text-white/65 sm:text-[11px]">
                  {skill.name}
                </span>
              </button>
            </div>
          ))}
        </div>

        <div
          ref={introRef}
          className="pointer-events-none absolute inset-0 z-30 px-6 pb-8 pt-36 text-[#252421] sm:px-8 lg:px-10"
        >
          <div className="mx-auto w-full max-w-[1760px]">
            <div className="max-w-[1500px]">
              <TextReveal
                animateOnLoad
                as="h1"
                className="mb-8 text-[clamp(3.5rem,7.3vw,9rem)] font-medium leading-[0.88] tracking-[-0.075em]"
                delay={0.35}
              >
                <span className="block overflow-hidden">
                  <span className="reveal-line-inner block">
                    Hey, I&apos;m Kiran.
                  </span>
                </span>
                <span className="block overflow-hidden">
                  <span className="reveal-line-inner block">
                    I design websites and SaaS products
                  </span>
                </span>
                <span className="block overflow-hidden">
                  <span className="reveal-line-inner block">
                    that convert, simplify, and scale.
                  </span>
                </span>
              </TextReveal>
            </div>
          </div>

          <a
            href="#skills"
            className="pointer-events-auto absolute bottom-8 left-6 inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.17em] text-neutral-500 transition-colors hover:text-neutral-900 sm:left-8 lg:left-10"
          >
            Scroll to explore
            <span aria-hidden="true">↓</span>
          </a>

          <div className="absolute bottom-8 right-6 font-mono text-[10px] uppercase tracking-[0.17em] text-neutral-500 sm:right-8 lg:right-10">
            01 / 02
          </div>
        </div>

        <div
          ref={cursorRef}
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 z-[70] hidden h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#252421]/75 opacity-0 md:block"
        >
          <span className="absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#252421]" />
        </div>
      </div>
    </section>
  );
}
