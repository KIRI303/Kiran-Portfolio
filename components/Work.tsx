"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { projects, type Project } from "../data/projects";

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
  );
}
