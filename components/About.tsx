"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        !sectionRef.current
      ) {
        return;
      }

      const intro = sectionRef.current.querySelector(".about-intro");
      const photo = sectionRef.current.querySelector(".about-photo");
      const bio = sectionRef.current.querySelector(".about-bio");
      const paragraphs = sectionRef.current.querySelectorAll(".about-copy");

      gsap
        .timeline()
        .fromTo(
          intro,
          { autoAlpha: 0, y: 20 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.85,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
          },
        )
        .fromTo(
          photo,
          { autoAlpha: 0, y: 24, scale: 0.985 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 1,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
          },
          0.12,
        )
        .fromTo(
          bio,
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.95,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
          },
          0.2,
        )
        .fromTo(
          paragraphs,
          { autoAlpha: 0, y: 12 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
          },
          0.5,
        );
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="about"
      className="min-h-screen bg-[#f2efe7] pb-24 pt-32 text-[#252421]"
    >
      <div className="mx-auto max-w-6xl px-6">
        <header className="about-intro mb-10 sm:mb-14">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Hi, I&apos;m Kiran.
          </h1>
          <p className="mt-1 text-2xl leading-tight tracking-tight text-neutral-700 sm:text-3xl lg:text-4xl">
            Engineer and designer crafting digital tools and web applications.
          </p>
        </header>

        <div className="grid items-stretch gap-5 md:grid-cols-2 lg:gap-6">
          <div
            role="img"
            aria-label="Profile photo placeholder"
            className="about-photo flex aspect-square items-center justify-center overflow-hidden border-4 border-neutral-300 bg-neutral-100 text-sm text-muted"
          >
            Add photo
          </div>

          <article className="about-bio flex flex-col justify-between bg-black/[0.035] p-6 sm:p-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-neutral-600">
                Kiran
              </p>
              <h2 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">
                Software Engineer &amp; Designer
              </h2>
            </div>

            <div className="mt-12 space-y-6 text-lg leading-relaxed text-neutral-600 sm:text-xl">
              <p className="about-copy">
                My background sits right at the intersection of deep systems
                logic and clean, intuitive interface craft. I focus on creating
                fast, scalable, and beautifully detailed digital experiences.
              </p>
              <p className="about-copy">
                When I&apos;m not coding or designing, I&apos;m exploring new
                technologies, contributing to open-source systems, and diving
                into dynamic interaction design.
              </p>
              <p className="about-copy">
                I partner with companies worldwide to build high-performance
                products that solve real problems.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
