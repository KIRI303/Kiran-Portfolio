import { TextReveal } from "./ui/TextReveal";

export function About() {
  return (
    <section id="about" className="py-24 border-t border-gray-200">
      <div className="mx-auto grid max-w-6xl items-start gap-8 px-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <div
          role="img"
          aria-label="Profile photo placeholder"
          className="aspect-[9/16] w-full max-w-xs overflow-hidden border-4 border-neutral-300 bg-neutral-100 text-sm text-muted"
        >
          <div className="flex h-full w-full items-center justify-center">
            Add photo
          </div>
        </div>
        <div>
          <TextReveal as="h2" className="text-4xl font-medium mb-16">
            <span className="block overflow-hidden"><span className="reveal-line-inner block">[ About Me ]</span></span>
          </TextReveal>

          <div className="grid gap-8 text-xl leading-relaxed text-muted md:grid-cols-2 md:gap-10">
            <div>
              <p className="mb-6 text-foreground font-medium">
                <TextReveal as="span">
                  <span className="overflow-hidden inline-block"><span className="reveal-line-inner inline-block">I&apos;m Kiran, an engineer and designer crafting digital tools and web applications.</span></span>
                </TextReveal>
              </p>
              <p>
                <TextReveal as="span">
                  <span className="overflow-hidden inline-block"><span className="reveal-line-inner inline-block">My background sits right at the intersection of deep systems logic and clean, intuitive interface craft. I focus on creating fast, scalable, and beautifully detailed digital experiences.</span></span>
                </TextReveal>
              </p>
            </div>
            <div>
              <p className="mb-6">
                <TextReveal as="span">
                  <span className="overflow-hidden inline-block"><span className="reveal-line-inner inline-block">When I&apos;m not coding or designing, I&apos;m exploring new technologies, contributing to open-source systems, and diving into dynamic interaction design.</span></span>
                </TextReveal>
              </p>
              <p>
                <TextReveal as="span">
                  <span className="overflow-hidden inline-block"><span className="reveal-line-inner inline-block">I partner with companies worldwide to build high-performance products that solve real problems.</span></span>
                </TextReveal>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
