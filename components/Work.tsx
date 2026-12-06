"use client";

import { HoverImageChanger, type HoverImageItem } from "./HoverImageChanger";
import { RevealText, TextReveal } from "./ui/TextReveal";
import { projects } from "../data/projects";

const projectItems: HoverImageItem[] = projects.map((project, index) => ({
  title: `${String(index + 1).padStart(2, "0")} — ${project.title}`,
  image: project.image,
  alt: project.imageAlt,
}));

export function Work() {
  return (
    <section
      id="projects"
      className="min-h-screen bg-[#f2efe7] pb-24 pt-28 text-[#252421] selection:bg-neutral-900 selection:text-white"
    >
      <div className="mx-auto w-full max-w-[1760px] px-6 sm:px-8 lg:px-10">
        <header className="mb-12 grid gap-8 border-b border-black/15 pb-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <div className="mb-8 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-neutral-500 sm:text-[10px]">
              <RevealText as="span" className="inline-block">
                Selected projects / 2026
              </RevealText>
              <RevealText as="span" className="inline-block">
                {String(projects.length).padStart(2, "0")} case studies
              </RevealText>
            </div>
            <TextReveal
              as="h1"
              className="text-[clamp(4.5rem,10vw,11rem)] font-semibold leading-[0.76] tracking-[-0.085em]"
            >
              <span className="block overflow-hidden">
                <span className="reveal-line-inner block">SELECTED</span>
              </span>
              <span className="block overflow-hidden">
                <span className="reveal-line-inner block">
                  WORK<span className="text-[#b6a0ff]">.</span>
                </span>
              </span>
            </TextReveal>
          </div>
          <RevealText
            as="p"
            className="max-w-sm text-sm leading-relaxed text-neutral-600 lg:justify-self-end lg:pb-2"
          >
            A selection of digital products, interfaces, and systems shaped
            around thoughtful details and practical outcomes.
          </RevealText>
        </header>

        <HoverImageChanger
          items={projectItems}
          backgroundColor="#f2efe7"
          borderColor="rgba(37, 36, 33, 0.18)"
          textColor="#252421"
          fontSize="clamp(3.2rem, 9.5vw, 11rem)"
          buttonFontSize="clamp(0.65rem, 1vw, 0.875rem)"
          rowPadding="clamp(1.25rem, 3.4vw, 2.75rem)"
          imageWidth={450}
          imageHeight={500}
          imageRadius={2}
          className="min-h-[70svh]"
        />
      </div>
    </section>
  );
}
