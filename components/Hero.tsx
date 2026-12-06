"use client";

import { useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import {
  siDocker,
  siFastapi,
  siGit,
  siLinux,
  siMongodb,
  siPostgresql,
  siPython,
  siReact,
  siRust,
  siSupabase,
} from "simple-icons";
import { TextReveal } from "./ui/TextReveal";

gsap.registerPlugin(ScrollTrigger);

type SkillCard = {
  name: string;
  icon: { path: string } | null;
  mark?: string;
};

const skills: SkillCard[] = [
  { name: "Python", icon: siPython },
  { name: "Rust", icon: siRust },
  { name: "RESTAPI", icon: null, mark: "API" },
  { name: "FASTAPI", icon: siFastapi },
  { name: "MONGODB", icon: siMongodb },
  { name: "SUPABASE", icon: siSupabase },
  { name: "POSTGRESQL", icon: siPostgresql },
  { name: "REACT", icon: siReact },
  { name: "GIT", icon: siGit },
  { name: "LINUX", icon: siLinux },
  { name: "DOCKER", icon: siDocker },
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const sceneTitleRef = useRef<HTMLHeadingElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const orbitTweenRef = useRef<gsap.core.Tween | null>(null);
  const rotateXToRef = useRef<ReturnType<typeof gsap.quickTo> | null>(null);
  const rotateYToRef = useRef<ReturnType<typeof gsap.quickTo> | null>(null);
  const hoveredCardIndexRef = useRef<number | null>(null);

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
            zIndex:
              hoveredCardIndexRef.current === index
                ? 100
                : 25 + Math.round(depth * 50),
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

      const intersectionObserver = new IntersectionObserver(([entry]) => {
        orbitTweenRef.current?.paused(!entry.isIntersecting);
      });
      intersectionObserver.observe(section);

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
        intersectionObserver.disconnect();
        orbitTweenRef.current = null;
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

    rotateYToRef.current?.(
      ((event.clientX - bounds.left) / bounds.width - 0.5) * 5,
    );
    rotateXToRef.current?.(
      ((event.clientY - bounds.top) / bounds.height - 0.5) * -4,
    );
  };

  const handlePointerLeave = () => {
    orbitTweenRef.current?.timeScale(1);
    rotateXToRef.current?.(0);
    rotateYToRef.current?.(0);
  };

  const handleCardEnter = (card: HTMLDivElement, index: number) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    hoveredCardIndexRef.current = index;
    orbitTweenRef.current?.pause();
    const orbitCard = card.closest(".skill-orbit-card");
    if (orbitCard) gsap.set(orbitCard, { zIndex: 100 });
    gsap.to(card, { scale: 1.5, duration: 0.4, ease: "power3.out" });
  };

  const handleCardLeave = (card: HTMLDivElement, index: number) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    if (hoveredCardIndexRef.current === index) {
      hoveredCardIndexRef.current = null;
    }
    orbitTweenRef.current?.resume();
    gsap.to(card, { scale: 1, duration: 0.4, ease: "power3.out" });
  };

  return (
    <section
      ref={sectionRef}
      className="relative h-[230svh] bg-white"
      aria-label="Introduction and skills"
    >
      <div
        ref={stageRef}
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
            className="pointer-events-none absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[#252421]"
          >
            <span className="absolute -top-[0.72em] left-0 font-mono text-[clamp(0.65rem,1.1vw,1rem)] font-medium tracking-[0.2em]">
              I&apos;M
            </span>
            <span className="block text-[clamp(2rem,8.3vw,10rem)] font-bold leading-[0.82] tracking-[-0.075em]">
              KIRAN BHANDARI
            </span>
          </h2>

          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className="skill-orbit-card pointer-events-auto absolute left-1/2 top-1/2 z-20"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div
                role="img"
                aria-label={`${skill.name} logo card`}
                tabIndex={0}
                onPointerEnter={(event) =>
                  handleCardEnter(event.currentTarget, index)
                }
                onPointerLeave={(event) =>
                  handleCardLeave(event.currentTarget, index)
                }
                onFocus={(event) =>
                  handleCardEnter(event.currentTarget, index)
                }
                onBlur={(event) =>
                  handleCardLeave(event.currentTarget, index)
                }
                className="group relative flex h-24 w-20 flex-col items-center justify-center gap-1 overflow-visible border border-white/20 bg-[#09090b] px-2 pt-2 text-[#c1c3c6] shadow-[0_10px_28px_rgba(0,0,0,0.28)] md:motion-safe:cursor-none sm:h-28 sm:w-24"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-2 border border-[#c1c3c6]/75 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                />
                <span className="absolute left-1.5 top-1.5 font-mono text-[6px] uppercase tracking-[0.12em] text-[#c1c3c6]/45 sm:left-2 sm:top-2 sm:text-[7px]">
                  FIG. {String(index + 1).padStart(2, "0")}
                </span>
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 items-center justify-center fill-current text-[#c1c3c6] sm:h-9 sm:w-9"
                >
                  {skill.icon ? (
                    <svg
                      viewBox="0 0 24 24"
                      className="h-full w-full"
                    >
                      <path d={skill.icon.path} />
                    </svg>
                  ) : (
                    <span className="text-xs font-bold tracking-tight">
                      {skill.mark}
                    </span>
                  )}
                </span>
                <span className="font-sans text-[8px] uppercase tracking-[0.12em] text-[#c1c3c6]/85 sm:text-[9px]">
                  {skill.name}
                </span>
                <span className="absolute bottom-1.5 right-1.5 font-mono text-[6px] tracking-[0.08em] text-[#c1c3c6]/45 sm:bottom-2 sm:right-2 sm:text-[7px]">
                  {String(index + 1).padStart(2, "0")}/{String(skills.length).padStart(2, "0")}
                </span>
              </div>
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
                className="mb-8 text-[clamp(1.7rem,7.3vw,9rem)] font-medium leading-[0.88] tracking-[-0.075em]"
                delay={0.35}
              >
                <span className="block overflow-hidden">
                  <span className="reveal-line-inner block">
                    Hey, I am Kiran.
                  </span>
                </span>
                <span className="block overflow-hidden">
                  <span className="reveal-line-inner block">
                    I build software, AI and
                  </span>
                </span>
                <span className="block overflow-hidden">
                  <span className="reveal-line-inner block">systems</span>
                </span>
                <span className="block overflow-hidden">
                  <span className="reveal-line-inner block">
                    that solve real problems and scale.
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

      </div>
    </section>
  );
}
