"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { projects } from "../data/projects";
import { TextReveal } from "./ui/TextReveal";

const artworkBackgrounds = [
  "radial-gradient(ellipse at 75% 28%, rgba(245, 222, 187, 0.9), transparent 34%), linear-gradient(145deg, #d6c3a9 0%, #92775e 48%, #342c28 100%)",
  "radial-gradient(ellipse at 45% 45%, rgba(211, 226, 218, 0.65), transparent 32%), linear-gradient(155deg, #35413e 0%, #202625 55%, #111514 100%)",
  "radial-gradient(ellipse at 68% 38%, rgba(231, 190, 135, 0.85), transparent 25%), linear-gradient(145deg, #bba58c 0%, #726251 52%, #382f29 100%)",
];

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
      { autoAlpha: 0, y: 22, scale: 0.985, filter: "blur(5px)" },
      {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
        duration: 0.65,
        stagger: 0.09,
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
      y: 16,
      scale: 0.985,
      filter: "blur(4px)",
      duration: 0.24,
      stagger: 0.035,
      ease: "power2.in",
      onComplete: () => {
        filterExitRef.current = null;
        setActiveService(service);
      },
    });
  };

  return (
    <section
      id="projects"
      className="min-h-screen bg-[#f2efe7] pb-24 pt-32 text-[#252421] selection:bg-neutral-900 selection:text-white"
    >
      <h1 className="sr-only">Projects</h1>
      <div className="mx-auto grid max-w-[1760px] grid-cols-1 gap-10 px-6 sm:px-8 lg:grid-cols-[minmax(220px,1fr)_minmax(0,3fr)]">
        <aside className="self-start lg:sticky lg:top-32">
          <h2 className="mb-8 text-xs font-bold uppercase tracking-wider">
            Filter by service
          </h2>
          <div
            role="group"
            aria-label="Filter projects by service"
            className="grid grid-cols-2 gap-1"
          >
            {filters.map((service) => {
              const isActive = activeService === service;

              return (
                <button
                  key={service}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => selectService(service)}
                  className={`min-h-9 px-3 py-2 text-left text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-[#292824] text-white"
                      : "bg-black/[0.045] text-neutral-600 hover:bg-black/[0.1] hover:text-neutral-900"
                  }`}
                >
                  {service}
                </button>
              );
            })}
          </div>
        </aside>

        <div
          ref={projectGridRef}
          className="grid grid-cols-1 gap-x-5 gap-y-16 sm:grid-cols-2 2xl:grid-cols-3"
        >
          {filteredProjects.map((project, index) => (
            <article
              key={project.title}
              className="project-card group min-w-0"
            >
              <div
                role="img"
                aria-label={`${project.title} project preview placeholder`}
                className="relative mb-5 aspect-[4/5] overflow-hidden rounded-sm bg-neutral-300 transition-transform duration-500 group-hover:scale-[1.01]"
                style={{
                  backgroundImage:
                    artworkBackgrounds[index % artworkBackgrounds.length],
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-white/10" />
                <div className="absolute left-[12%] top-[16%] h-[55%] w-[76%] border border-white/25 bg-white/[0.035] shadow-2xl shadow-black/20" />
                <div className="absolute bottom-[13%] right-[12%] h-[24%] w-[34%] border border-white/20 bg-black/10 backdrop-blur-sm" />
                <span className="absolute bottom-5 left-5 font-mono text-xs tracking-widest text-white/80">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h2 className="mb-3 text-xl font-semibold tracking-tight">
                <TextReveal duration={0.6} stagger={0.05} as="span">
                  <span className="overflow-hidden inline-block">
                    <span className="reveal-line-inner inline-block">
                      {project.title}
                    </span>
                  </span>
                </TextReveal>
              </h2>
              <p className="mb-4 text-[15px] leading-relaxed text-neutral-600">
                <TextReveal duration={0.6} stagger={0.05} as="span">
                  <span className="overflow-hidden inline-block">
                    <span className="reveal-line-inner inline-block">
                      {project.description}
                    </span>
                  </span>
                </TextReveal>
              </p>
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-black/[0.055] px-2 py-1 text-[11px] leading-tight text-neutral-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
