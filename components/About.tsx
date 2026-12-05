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
      className="min-h-screen bg-[#f2efe7] pb-16 pt-36 text-[#252421] sm:pt-40 lg:pb-20 lg:pt-44"
    >
      <div className="mx-auto w-full px-6 sm:px-8 lg:px-10">
        <header className="about-intro mb-10 sm:mb-14 lg:mb-16">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Hi, I&apos;m Kiran.
          </h1>
          <p className="mt-1 text-2xl leading-tight tracking-tight text-neutral-700 sm:text-3xl lg:text-4xl">
            The person behind the products.
          </p>
        </header>

        <div className="grid items-stretch gap-5 md:grid-cols-2 lg:gap-6 xl:grid-cols-3">
          <div className="about-star hidden aspect-square items-center justify-center text-[#252421] xl:flex">
            <svg
              aria-label="Eight-point star mark"
              role="img"
              viewBox="0 0 100 100"
              className="h-full w-full"
            >
              <path
                d="M50 0v100M0 50h100M14.65 14.65l70.7 70.7m0-70.7-70.7 70.7"
                fill="none"
                stroke="currentColor"
                strokeWidth="15"
              />
            </svg>
          </div>

          <div
            role="img"
            aria-label="Portrait photo placeholder"
            className="about-photo flex aspect-square items-center justify-center overflow-hidden bg-[#dedbd2] text-sm font-medium text-neutral-600"
          >
            Add your portrait
          </div>

          <article className="about-bio flex min-h-[28rem] flex-col justify-between bg-black/[0.035] p-6 md:col-span-2 sm:p-8 lg:p-10 xl:col-span-1 xl:aspect-square">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-neutral-600">
                KIRAN
              </p>
              <h2 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">
                Software Engineer &amp; Designer
              </h2>
            </div>

            <div className="mt-12 space-y-5 text-base leading-relaxed text-neutral-600 sm:text-lg">
              <p className="about-copy">
                My background sits right at the intersection of deep systems
                logic and clean, intuitive interface craft. I focus on creating
                fast, scalable, and beautifully detailed digital experiences.
              </p>
              <p className="about-copy">
                I partner with teams to build high-performance products that
                solve real problems, from the underlying systems to the final
                interface.
              </p>
            </div>

            <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-black/10 pt-5 text-sm">
              <div>
                <dt className="font-semibold text-[#252421]">Focus</dt>
                <dd className="mt-1 text-neutral-600">Engineering &amp; design</dd>
              </div>
              <div>
                <dt className="font-semibold text-[#252421]">Specialty</dt>
                <dd className="mt-1 text-neutral-600">Digital products</dd>
              </div>
            </dl>
          </article>
        </div>
      </div>
    </section>
  );
}
