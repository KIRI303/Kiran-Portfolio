"use client";

import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { projects, type Project } from "../data/projects";

gsap.registerPlugin(ScrollTrigger);

const projectAccents = ["#b6a0ff", "#d0ff81", "#ffb88d"];
const projectGradients = [
  "radial-gradient(ellipse at 76% 18%, rgba(122, 91, 196, 0.3), transparent 42%), linear-gradient(145deg, #242035, #0d0b14 75%)",
  "radial-gradient(ellipse at 24% 82%, rgba(153, 191, 93, 0.25), transparent 44%), linear-gradient(145deg, #20271f, #0c0f0d 75%)",
  "radial-gradient(ellipse at 78% 72%, rgba(188, 109, 71, 0.27), transparent 42%), linear-gradient(145deg, #2b211e, #100c0c 75%)",
];

function ProjectArtwork({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const accent = projectAccents[index % projectAccents.length];

  return (
    <div
      role="img"
      aria-label={`Abstract interface preview for ${project.title}`}
      className="relative aspect-[1.25/1] overflow-hidden border border-white/15 p-[5%] sm:aspect-[1.55/1]"
      style={{ backgroundImage: projectGradients[index % projectGradients.length] }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.12) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative flex h-full flex-col overflow-hidden border border-white/15 bg-[#0b0a10]/75 shadow-2xl shadow-black/30 backdrop-blur-sm">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2">
            {[0, 1, 2].map((dot) => (
              <span
                key={dot}
                className="h-1.5 w-1.5 rounded-full bg-white/25"
              />
            ))}
            <span className="ml-3 font-mono text-[9px] uppercase tracking-[0.18em] text-white/50">
              {project.tags[0]} / workspace
            </span>
          </div>
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: accent, boxShadow: `0 0 16px ${accent}` }}
          />
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-[0.7fr_2fr]">
          <aside className="flex flex-col gap-3 border-r border-white/10 p-3 sm:gap-4 sm:p-5">
            <span className="mb-1 font-mono text-[8px] uppercase tracking-[0.2em] text-white/30">
              Overview
            </span>
            {project.tags.slice(0, 4).map((tag, tagIndex) => (
              <span
                key={tag}
                className={`truncate text-[9px] sm:text-xs ${
                  tagIndex === 0 ? "text-white/85" : "text-white/35"
                }`}
              >
                {tag}
              </span>
            ))}
          </aside>

          <div className="flex min-w-0 flex-col justify-between p-4 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-white/40 sm:text-[10px]">
                  Project {String(index + 1).padStart(2, "0")}
                </p>
                <p className="mt-2 text-sm font-medium tracking-tight text-white/90 sm:text-xl">
                  {project.title}
                </p>
              </div>
              <span className="font-mono text-[9px] text-white/35">LIVE VIEW</span>
            </div>

            <div className="relative my-4 h-[36%] min-h-16 overflow-hidden border border-white/10 bg-white/[0.025] p-3 sm:p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[8px] uppercase tracking-widest text-white/40">
                  System activity
                </span>
                <span className="font-mono text-[8px]" style={{ color: accent }}>
                  +24.8%
                </span>
              </div>
              <svg
                aria-hidden="true"
                viewBox="0 0 500 100"
                preserveAspectRatio="none"
                className="absolute inset-x-0 bottom-0 h-3/4 w-full"
              >
                <path
                  d="M0 78 C40 72 46 28 91 45 S146 78 191 53 S253 18 295 40 S352 70 385 35 S445 58 500 12"
                  fill="none"
                  stroke={accent}
                  strokeWidth="2"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:gap-4">
              {[0, 1].map((metric) => (
                <div
                  key={metric}
                  className="border border-white/10 bg-white/[0.025] p-2 sm:p-3"
                >
                  <span className="block font-mono text-[7px] uppercase tracking-widest text-white/35 sm:text-[9px]">
                    {metric === 0 ? "Response" : "Reliability"}
                  </span>
                  <span className="mt-1 block text-xs font-medium text-white/80 sm:text-base">
                    {metric === 0 ? "Fast" : "99.9%"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <span className="absolute bottom-3 right-4 font-mono text-[8px] uppercase tracking-[0.18em] text-white/40">
        Interface study / {String(index + 1).padStart(2, "0")}
      </span>
    </div>
  );
}

const blossomPositions = [
  { x: 95, y: 470, scale: 1.1 },
  { x: 225, y: 348, scale: 0.9 },
  { x: 360, y: 355, scale: 1.15 },
  { x: 505, y: 285, scale: 1 },
  { x: 650, y: 300, scale: 1.2 },
  { x: 795, y: 250, scale: 0.9 },
  { x: 940, y: 235, scale: 1.1 },
  { x: 1085, y: 220, scale: 1.2 },
  { x: 1235, y: 285, scale: 1 },
  { x: 1395, y: 235, scale: 1.1 },
  { x: 275, y: 515, scale: 0.85 },
  { x: 615, y: 410, scale: 0.9 },
  { x: 1005, y: 385, scale: 0.95 },
  { x: 1320, y: 370, scale: 0.9 },
];

const fallingPetals = [
  { left: "12%", drift: -95, duration: 8.5, delay: 0.4, rotation: 320 },
  { left: "21%", drift: 75, duration: 10, delay: 2.2, rotation: 250 },
  { left: "30%", drift: -120, duration: 9.2, delay: 1.1, rotation: 390 },
  { left: "39%", drift: 88, duration: 11, delay: 3.8, rotation: 300 },
  { left: "48%", drift: -70, duration: 8.8, delay: 0.8, rotation: 420 },
  { left: "57%", drift: 125, duration: 10.5, delay: 2.9, rotation: 280 },
  { left: "66%", drift: -90, duration: 9.5, delay: 1.8, rotation: 350 },
  { left: "75%", drift: 80, duration: 11.5, delay: 4.4, rotation: 260 },
  { left: "84%", drift: -110, duration: 8.2, delay: 0.2, rotation: 400 },
  { left: "93%", drift: 65, duration: 10.8, delay: 3.2, rotation: 310 },
  { left: "16%", drift: 115, duration: 11.2, delay: 5.1, rotation: 290 },
  { left: "34%", drift: -80, duration: 9.8, delay: 4.8, rotation: 370 },
  { left: "53%", drift: 100, duration: 8.7, delay: 5.7, rotation: 330 },
  { left: "72%", drift: -75, duration: 10.2, delay: 6.1, rotation: 410 },
  { left: "89%", drift: 110, duration: 9.1, delay: 6.8, rotation: 270 },
];

function ProjectTreeExperience() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const blossomRefs = useRef<(SVGGElement | null)[]>([]);
  const petalRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const petalTimelinesRef = useRef<(gsap.core.Timeline | null)[]>([]);
  const draggedPetalRef = useRef<{
    index: number;
    pointerId: number;
    lastX: number;
    lastY: number;
  } | null>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const stage = stageRef.current;
      const world = worldRef.current;
      if (!section || !stage || !world) return;

      const cards = cardRefs.current.filter(
        (card): card is HTMLDivElement => card !== null,
      );
      const blossoms = blossomRefs.current.filter(
        (blossom): blossom is SVGGElement => blossom !== null,
      );
      const petals = petalRefs.current.filter(
        (petal): petal is HTMLSpanElement => petal !== null,
      );
      const { width, height } = stage.getBoundingClientRect();

      gsap.set(cards, {
        xPercent: -50,
        yPercent: -50,
        x: 0,
        y: height * 0.78,
        scale: 0.92,
        autoAlpha: 0,
        transformOrigin: "50% 50%",
      });
      gsap.set(blossoms, { autoAlpha: 0.55 });

      const scrollTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.1,
          invalidateOnRefresh: true,
        },
      });

      scrollTimeline
        .fromTo(
          world,
          { rotateX: 9, rotateY: -10, scale: 0.9 },
          {
            rotateX: 0,
            rotateY: 7,
            scale: 1.04,
            duration: 2.7,
            ease: "none",
          },
          0,
        )
        .to(
          blossoms,
          {
            autoAlpha: 1,
            duration: 1.1,
            stagger: 0.04,
            ease: "none",
          },
          1.15,
        );

      const paths = [
        [
          { x: -0.25, y: 0.54, rotation: -12, scale: 0.9 },
          { x: -0.1, y: 0.32, rotation: 8, scale: 0.72 },
          { x: -0.32, y: 0.11, rotation: -7, scale: 0.46 },
          { x: -0.31, y: -0.1, rotation: 4, scale: 0.08 },
        ],
        [
          { x: 0, y: 0.58, rotation: 10, scale: 0.9 },
          { x: 0.18, y: 0.36, rotation: -8, scale: 0.7 },
          { x: -0.1, y: 0.14, rotation: 7, scale: 0.46 },
          { x: 0, y: -0.1, rotation: -4, scale: 0.08 },
        ],
        [
          { x: 0.25, y: 0.54, rotation: 12, scale: 0.9 },
          { x: 0.08, y: 0.32, rotation: -10, scale: 0.7 },
          { x: 0.31, y: 0.11, rotation: 8, scale: 0.46 },
          { x: 0.31, y: -0.1, rotation: -5, scale: 0.08 },
        ],
      ];

      cards.forEach((card, index) => {
        const path = paths[index % paths.length];
        const start = 0.12;
        const pointAt = (point: (typeof path)[number]) => ({
          x: width * point.x,
          y: height * point.y,
          rotationZ: point.rotation,
          scale: point.scale,
        });

        scrollTimeline.fromTo(
          card,
          {
            x: 0,
            y: height * 0.78,
            scale: 0.92,
            rotationZ: 0,
            autoAlpha: 0,
          },
          {
            ...pointAt(path[0]),
            autoAlpha: 1,
            duration: 0.24,
            ease: "none",
          },
          start,
        );
        scrollTimeline.to(
          card,
          { ...pointAt(path[1]), duration: 0.24, ease: "none" },
          start + 0.24,
        );
        scrollTimeline.to(
          card,
          { ...pointAt(path[2]), duration: 0.24, ease: "none" },
          start + 0.48,
        );
        scrollTimeline.to(
          card,
          {
            ...pointAt(path[3]),
            autoAlpha: 0,
            duration: 0.24,
            ease: "none",
          },
          start + 0.72,
        );
      });

      petalTimelinesRef.current = petals.map((petal, index) => {
        const fall = fallingPetals[index];
        return gsap
          .timeline({
            repeat: -1,
            delay: fall.delay,
            defaults: { ease: "none" },
          })
          .set(petal, { y: -80, x: 0, rotation: 0, autoAlpha: 0 })
          .to(
            petal,
            {
              y: height + 100,
              x: fall.drift,
              rotation: fall.rotation,
              duration: fall.duration,
            },
            0,
          )
          .fromTo(
            petal,
            { autoAlpha: 0 },
            { autoAlpha: 0.8, duration: 1 },
            0,
          )
          .to(
            petal,
            { autoAlpha: 0, duration: 1 },
            fall.duration - 1,
          );
      });

      const handleResize = () => ScrollTrigger.refresh();
      window.addEventListener("resize", handleResize);
      return () => {
        window.removeEventListener("resize", handleResize);
        petalTimelinesRef.current = [];
      };
    },
    { scope: sectionRef },
  );

  const handlePetalPointerDown = (
    event: React.PointerEvent<HTMLSpanElement>,
    index: number,
  ) => {
    if (event.button !== 0 || !event.isPrimary) return;

    event.preventDefault();
    petalTimelinesRef.current[index]?.pause();
    event.currentTarget.setPointerCapture(event.pointerId);
    draggedPetalRef.current = {
      index,
      pointerId: event.pointerId,
      lastX: event.clientX,
      lastY: event.clientY,
    };
  };

  const handlePetalPointerMove = (
    event: React.PointerEvent<HTMLSpanElement>,
    index: number,
  ) => {
    const drag = draggedPetalRef.current;
    if (!drag || drag.index !== index || drag.pointerId !== event.pointerId) {
      return;
    }

    const x = Number(gsap.getProperty(event.currentTarget, "x"));
    const y = Number(gsap.getProperty(event.currentTarget, "y"));
    gsap.set(event.currentTarget, {
      x: x + event.clientX - drag.lastX,
      y: y + event.clientY - drag.lastY,
    });
    drag.lastX = event.clientX;
    drag.lastY = event.clientY;
  };

  const handlePetalPointerUp = (
    event: React.PointerEvent<HTMLSpanElement>,
    index: number,
  ) => {
    const drag = draggedPetalRef.current;
    if (!drag || drag.index !== index || drag.pointerId !== event.pointerId) {
      return;
    }

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    petalTimelinesRef.current[index]?.kill();
    petalTimelinesRef.current[index] = null;
    draggedPetalRef.current = null;
  };

  const handlePetalKeyDown = (
    event: React.KeyboardEvent<HTMLSpanElement>,
    index: number,
  ) => {
    const directions: Record<string, { x: number; y: number }> = {
      ArrowDown: { x: 0, y: 16 },
      ArrowLeft: { x: -16, y: 0 },
      ArrowRight: { x: 16, y: 0 },
      ArrowUp: { x: 0, y: -16 },
    };
    const direction = directions[event.key];
    if (!direction) return;

    event.preventDefault();
    petalTimelinesRef.current[index]?.kill();
    petalTimelinesRef.current[index] = null;
    const x = Number(gsap.getProperty(event.currentTarget, "x"));
    const y = Number(gsap.getProperty(event.currentTarget, "y"));
    gsap.set(event.currentTarget, {
      x: x + direction.x,
      y: y + direction.y,
    });
  };

  return (
    <section
      ref={sectionRef}
      className="relative h-[360svh] overflow-clip bg-[#090811] text-[#f4f1ff]"
      aria-label="Scroll through project tree"
    >
      <div
        ref={stageRef}
        className="sticky top-0 h-[100svh] overflow-hidden bg-[#090811] [perspective:1400px]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(150,90,132,0.2),transparent_58%)]" />

        <div
          ref={worldRef}
          className="absolute inset-0 z-10"
          style={{ transformStyle: "preserve-3d" }}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 1800 900"
            className="absolute -left-[10vw] top-[-7vh] h-[55vh] w-auto max-w-none sm:left-[-8vw] sm:top-[-8vh] sm:h-[90vh]"
          >
            <defs>
              <linearGradient id="sakura-bark" x1="0" x2="0.9" y1="0" y2="1">
                <stop offset="0" stopColor="#332126" />
                <stop offset="0.28" stopColor="#9b6e59" />
                <stop offset="0.52" stopColor="#5d3c32" />
                <stop offset="0.77" stopColor="#c08d6b" />
                <stop offset="1" stopColor="#38252a" />
              </linearGradient>
              <linearGradient id="sakura-bark-shadow" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0" stopColor="#20181e" />
                <stop offset=".5" stopColor="#69463b" />
                <stop offset="1" stopColor="#2b2026" />
              </linearGradient>
              <radialGradient id="sakura-petal">
                <stop offset="0" stopColor="#fff4e8" />
                <stop offset=".58" stopColor="#ffc9d9" />
                <stop offset="1" stopColor="#de779f" />
              </radialGradient>
            </defs>
            <g
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path
                d="M-120 650C110 640 205 300 455 306c220 5 320-113 520-103 220 11 333 184 575 22 107-71 205-95 370-119"
                stroke="url(#sakura-bark-shadow)"
                strokeWidth="92"
              />
              <path
                d="M-120 650C110 640 205 300 455 306c220 5 320-113 520-103 220 11 333 184 575 22 107-71 205-95 370-119"
                stroke="url(#sakura-bark)"
                strokeWidth="68"
              />
              <path d="M88 604c100-118 112-247 122-366" stroke="url(#sakura-bark-shadow)" strokeWidth="34" />
              <path d="M220 438c-49-91-109-125-174-155" stroke="url(#sakura-bark)" strokeWidth="19" />
              <path d="M286 358c82-75 107-157 106-248" stroke="url(#sakura-bark-shadow)" strokeWidth="25" />
              <path d="M392 316c-27-87-23-150 6-223" stroke="url(#sakura-bark)" strokeWidth="17" />
              <path d="M594 274c83-64 111-133 112-221" stroke="url(#sakura-bark-shadow)" strokeWidth="24" />
              <path d="M738 224c-36-85-32-137-6-199" stroke="url(#sakura-bark)" strokeWidth="16" />
              <path d="M866 205c71-73 91-120 93-194" stroke="url(#sakura-bark-shadow)" strokeWidth="21" />
              <path d="M1041 226c80-54 108-119 114-193" stroke="url(#sakura-bark)" strokeWidth="18" />
              <path d="M1200 252c70-67 130-84 219-85" stroke="url(#sakura-bark-shadow)" strokeWidth="20" />
              <path d="M1410 189c65-72 105-86 181-87" stroke="url(#sakura-bark)" strokeWidth="17" />
              <path d="M160 568c111-117 124-248 131-336M455 306c-48-97-45-148-25-221M975 203c-49-81-49-132-24-193M1310 206c70-63 121-83 201-83" stroke="#e4b38c" strokeOpacity=".42" strokeWidth="5" />
            </g>
            <g fill="#9ca875">
              <path d="M198 322c-54-43-70-97-56-139 48 14 82 66 56 139Z" />
              <path d="M377 118c-48-45-54-96-31-132 41 22 65 69 31 132Z" />
              <path d="M693 99c-49-42-59-89-39-127 43 18 70 61 39 127Z" />
              <path d="M947 92c-46-43-51-91-25-126 39 22 62 67 25 126Z" />
              <path d="M1154 83c-43-43-44-88-16-120 36 23 55 65 16 120Z" />
              <path d="M1515 129c-34-49-29-93 5-117 29 29 40 73-5 117Z" />
            </g>
            <g fill="none" stroke="#d8a17d" strokeLinecap="round" strokeOpacity=".45">
              <path d="M54 613c120-38 159-153 181-255" strokeWidth="3" />
              <path d="M269 383c22-66 35-133 26-204" strokeWidth="3" />
              <path d="M478 300c56-18 99-50 128-102" strokeWidth="3" />
              <path d="M773 212c52-23 96-61 121-110" strokeWidth="3" />
              <path d="M1072 219c56-18 94-51 119-103" strokeWidth="3" />
              <path d="M1320 205c59-33 99-38 151-35" strokeWidth="3" />
            </g>
            <g fill="url(#sakura-petal)">
              {blossomPositions.map((blossom, index) => (
                <g
                  key={index}
                  ref={(element) => {
                    blossomRefs.current[index] = element;
                  }}
                  className="tree-blossom"
                  transform={`translate(${blossom.x} ${blossom.y}) scale(${blossom.scale})`}
                >
                  <ellipse cx="0" cy="-21" rx="22" ry="34" transform="rotate(-8)" />
                  <ellipse cx="20" cy="-6" rx="22" ry="34" transform="rotate(62 20 -6)" />
                  <ellipse cx="12" cy="18" rx="22" ry="34" transform="rotate(134 12 18)" />
                  <ellipse cx="-12" cy="18" rx="22" ry="34" transform="rotate(208 -12 18)" />
                  <ellipse cx="-20" cy="-6" rx="22" ry="34" transform="rotate(286 -20 -6)" />
                  <circle cx="0" cy="0" r="10" fill="#ffe7a7" />
                  <circle cx="-4" cy="-3" r="2" fill="#b46b52" />
                  <circle cx="5" cy="-4" r="2" fill="#b46b52" />
                  <circle cx="0" cy="6" r="2" fill="#b46b52" />
                </g>
              ))}
            </g>
          </svg>

          <div
            className="absolute left-1/2 top-1/2 z-20 h-0 w-0"
            style={{ transformStyle: "preserve-3d" }}
          >
            {projects.map((project, index) => (
              <div
                key={project.title}
                ref={(element) => {
                  cardRefs.current[index] = element;
                }}
                className="tree-project-card absolute left-1/2 top-1/2 w-[min(64vw,320px)] border border-white/25 bg-[#111019] p-1.5 shadow-[0_20px_70px_rgba(0,0,0,0.55)] sm:w-[min(42vw,360px)] sm:p-2"
                style={{ transformStyle: "preserve-3d" }}
              >
                <ProjectArtwork project={project} index={index} />
                <p className="px-2 py-2 font-mono text-[8px] uppercase tracking-[0.16em] text-white/65 sm:text-[9px]">
                  {String(index + 1).padStart(2, "0")} / {project.title}
                </p>
              </div>
            ))}
          </div>

        </div>

        {fallingPetals.map((petal, index) => (
          <span
            key={index}
            className="absolute top-0 z-30"
            style={{ left: petal.left }}
          >
            <span
              ref={(element) => {
                petalRefs.current[index] = element;
              }}
              role="button"
              tabIndex={0}
              aria-label="Drag falling blossom petal"
              onPointerDown={(event) => handlePetalPointerDown(event, index)}
              onPointerMove={(event) => handlePetalPointerMove(event, index)}
              onPointerUp={(event) => handlePetalPointerUp(event, index)}
              onPointerCancel={(event) => handlePetalPointerUp(event, index)}
              onKeyDown={(event) => handlePetalKeyDown(event, index)}
              className="block h-5 w-7 touch-none cursor-grab active:cursor-grabbing"
            >
              <svg viewBox="0 0 32 22" className="h-full w-full">
                <path
                  d="M2 13C9 1 22 1 30 9 23 21 10 23 2 13Z"
                  fill={index % 2 === 0 ? "#f5b2ca" : "#df8fb0"}
                />
                <path
                  d="M3 13c8 1 15 0 24-4"
                  fill="none"
                  stroke="#ffe0eb"
                  strokeOpacity=".65"
                  strokeWidth="1"
                />
              </svg>
            </span>
          </span>
        ))}

        <div className="pointer-events-none absolute inset-x-6 top-8 z-40 flex items-start justify-between gap-6 font-mono text-[9px] uppercase tracking-[0.2em] text-white/55 sm:inset-x-10 sm:top-10 sm:text-[10px]">
          <span>01 / Projects in bloom</span>
          <span className="text-right">Scroll to grow the work</span>
        </div>

        <div className="pointer-events-none absolute bottom-8 left-6 z-40 max-w-[15rem] font-mono text-[9px] uppercase tracking-[0.16em] text-white/45 sm:bottom-10 sm:left-10">
          <span>Three projects / One evolving branch</span>
        </div>

      </div>
    </section>
  );
}

export function Work() {
  const [activeService, setActiveService] = useState("All projects");
  const projectGridRef = useRef<HTMLDivElement>(null);
  const filterExitRef = useRef<gsap.core.Tween | null>(null);
  const services = Array.from(new Set(projects.flatMap((project) => project.tags)));
  const filteredProjects =
    activeService === "All projects"
      ? projects
      : projects.filter((project) => project.tags.includes(activeService));
  const filters = ["All projects", ...services];

  useEffect(() => {
    const cards =
      projectGridRef.current?.querySelectorAll<HTMLElement>(".project-card");
    if (!cards?.length) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(cards, { clearProps: "all" });
      return;
    }

    const animation = gsap.fromTo(
      cards,
      { autoAlpha: 0, y: 28, filter: "blur(6px)" },
      {
        autoAlpha: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 0.9,
        stagger: 0.14,
        ease: "power3.out",
        clearProps: "filter,transform,opacity,visibility",
      },
    );

    return () => {
      animation.kill();
    };
  }, [activeService]);

  useEffect(
    () => () => {
      filterExitRef.current?.kill();
    },
    [],
  );

  const selectService = (service: string) => {
    if (service === activeService) return;

    filterExitRef.current?.kill();
    const cards =
      projectGridRef.current?.querySelectorAll<HTMLElement>(".project-card");

    if (
      !cards?.length ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setActiveService(service);
      return;
    }

    gsap.killTweensOf(cards);
    filterExitRef.current = gsap.to(cards, {
      autoAlpha: 0,
      y: 18,
      filter: "blur(5px)",
      duration: 0.32,
      stagger: 0.045,
      ease: "power2.inOut",
      onComplete: () => {
        filterExitRef.current = null;
        setActiveService(service);
      },
    });
  };

  return (
    <>
    <ProjectTreeExperience />
    <section
      id="projects"
      className="min-h-screen bg-[#f2efe7] pb-20 pt-28 text-[#252421] selection:bg-neutral-900 selection:text-white"
    >
      <div className="mx-auto w-full max-w-[1760px] px-6 sm:px-8 lg:px-10">
        <header className="flex min-h-[72svh] flex-col justify-between pb-12">
          <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-neutral-500 sm:text-[10px]">
            <span>Selected projects / 2026</span>
            <span>{String(projects.length).padStart(2, "0")} case studies</span>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <h1 className="text-[clamp(4.5rem,10vw,11rem)] font-semibold leading-[0.76] tracking-[-0.085em]">
              SELECTED
              <br />
              WORK<span className="text-[#b6a0ff]">.</span>
            </h1>
            <p className="max-w-sm text-sm leading-relaxed text-neutral-600 lg:justify-self-end lg:pb-2">
              A selection of digital products, interfaces, and systems shaped
              around thoughtful details and practical outcomes.
            </p>
          </div>

          <div className="mt-12 border-y border-black/15 py-4">
            <div className="mb-3 font-mono text-[9px] uppercase tracking-[0.18em] text-neutral-500">
              Filter by focus
            </div>
            <div
              role="group"
              aria-label="Filter projects by service"
              className="flex flex-wrap gap-2"
            >
              {filters.map((service) => {
                const isActive = activeService === service;

                return (
                  <button
                    key={service}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => selectService(service)}
                    className={`border px-3 py-2 font-mono text-[9px] uppercase tracking-[0.12em] transition-colors sm:text-[10px] ${
                      isActive
                        ? "border-[#b6a0ff] bg-[#b6a0ff] text-[#100e18]"
                        : "border-black/15 text-neutral-600 hover:border-black/50 hover:text-[#252421]"
                    }`}
                  >
                    {service}
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        <nav
          aria-label="Project index"
          className="mb-8 grid grid-cols-2 gap-x-4 gap-y-3 border-b border-black/15 pb-5 font-mono text-[9px] uppercase tracking-[0.14em] text-neutral-500 sm:grid-cols-3 lg:grid-cols-4"
        >
          {filteredProjects.map((project, index) => (
            <a
              key={project.title}
              href={`#project-${index + 1}`}
              className="transition-colors hover:text-[#252421]"
            >
              <span className="mr-2 text-[#b6a0ff]">
                {String(index + 1).padStart(2, "0")}
              </span>
              {project.title}
            </a>
          ))}
        </nav>

        <div ref={projectGridRef} className="space-y-12 sm:space-y-20">
          {filteredProjects.map((project, index) => {
            const projectNumber = String(index + 1).padStart(2, "0");

            return (
              <article
                key={project.title}
                id={`project-${index + 1}`}
                className="project-card grid scroll-mt-28 items-center gap-7 border-b border-black/15 pb-12 sm:gap-10 sm:pb-20 xl:min-h-[68svh] xl:grid-cols-12"
              >
                <div
                  className={`min-w-0 xl:col-span-4 ${
                    index % 2 === 1 ? "xl:order-2" : ""
                  }`}
                >
                  <p className="mb-5 font-mono text-[9px] uppercase tracking-[0.2em] text-neutral-500">
                    {projectNumber} / {String(projects.length).padStart(2, "0")}
                  </p>
                  <h2 className="max-w-lg text-4xl font-semibold leading-[0.9] tracking-[-0.06em] sm:text-5xl lg:text-6xl">
                    {project.title}
                  </h2>
                  <div className="mt-5 h-px w-16 bg-[#b6a0ff]" />
                  <p className="mt-6 max-w-md text-sm leading-relaxed text-neutral-600 sm:text-base">
                    {project.description}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-black/15 px-2.5 py-1.5 font-mono text-[8px] uppercase tracking-[0.12em] text-neutral-600 sm:text-[9px]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  className={`min-w-0 xl:col-span-8 ${
                    index % 2 === 1 ? "xl:order-1" : ""
                  }`}
                >
                  <ProjectArtwork project={project} index={index} />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
    </>
  );
}
