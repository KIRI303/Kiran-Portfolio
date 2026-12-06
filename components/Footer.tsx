"use client";

import { useState } from "react";
import Link from "next/link";
import { ParticleText } from "./ParticleText";
import { RevealText } from "./ui/TextReveal";

export function Footer() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const email = "kiran@example.com";
  const phone = "+1 (555) 019-2834";

  const copyToClipboard = (text: string, type: "email" | "phone") => {
    navigator.clipboard.writeText(text);
    if (type === "email") {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  return (
    <footer
      id="contact"
      className="min-h-[100svh] overflow-hidden bg-[#171715] text-[#f2efe7]"
    >
      <div className="mx-auto flex min-h-[100svh] w-full flex-col px-6 py-7 sm:px-8 sm:py-9 lg:px-10">
        <div className="flex items-start justify-between text-sm font-medium">
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-8 gap-y-3">
            <Link href="/projects" className="transition-colors hover:text-white/60">
              <RevealText as="span" className="inline-block">Projects</RevealText>
            </Link>
            <Link href="/about" className="transition-colors hover:text-white/60">
              <RevealText as="span" className="inline-block">About</RevealText>
            </Link>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white/60">
              <RevealText as="span" className="inline-block">LinkedIn</RevealText>
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white/60">
              <RevealText as="span" className="inline-block">GitHub</RevealText>
            </a>
          </nav>
          <a
            href="#top"
            aria-label="Back to top"
            className="-mt-2 ml-6 text-3xl leading-none transition-transform hover:-translate-y-1"
          >
            ↑
          </a>
        </div>

        <div className="min-h-[24vh] flex-1" aria-hidden="true" />

        <div className="grid items-end gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:gap-10">
          <div className="max-w-xl">
            <p className="mb-5 text-xs text-white/45">
              <Link href="/projects" className="mr-6 transition-colors hover:text-white">
                <RevealText as="span" className="inline-block">Selected work</RevealText>
              </Link>
              <Link href="/about" className="transition-colors hover:text-white">
                <RevealText as="span" className="inline-block">About me</RevealText>
              </Link>
            </p>
            <RevealText
              as="p"
              className="max-w-lg text-sm leading-relaxed text-white/75 sm:text-base"
            >
              Thank you for exploring my work. If you have any questions, ideas,
              or projects in mind, don&apos;t hesitate to get in touch. I&apos;d love
              to bring your vision to life.
            </RevealText>
            <button
              onClick={() => copyToClipboard(phone, "phone")}
              className="mt-4 text-white/55 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white"
            >
              <RevealText as="span" className="inline-block text-sm">
                {copiedPhone ? "Copied phone!" : phone}
              </RevealText>
            </button>
          </div>

          <button
            onClick={() => copyToClipboard(email, "email")}
            aria-label="Copy email address"
            className="text-left transition-colors hover:text-white/65 md:text-right"
          >
            <RevealText
              as="span"
              className="inline-block break-all text-[clamp(1.6rem,5vw,5rem)] font-medium leading-none tracking-[-0.055em]"
            >
              {copiedEmail ? "Copied email!" : email}
            </RevealText>
          </button>
        </div>

        <div className="mt-7 overflow-hidden border-t border-white/15 pt-5">
          <ParticleText
            text="KIRAN"
            particleColor="#f2efe7"
            particleDensity={3}
            mouseRadius={100}
            returnSpeed={0.05}
            className="-ml-[0.055em] h-[clamp(5rem,19.44vw,21.6rem)] whitespace-nowrap text-[clamp(7rem,27vw,30rem)] font-semibold leading-[0.72] tracking-[-0.075em]"
          />
          <div className="mt-5 flex flex-wrap justify-between gap-3 text-xs text-white/45">
            <RevealText as="span" className="inline-block">
              PIXELS ARE SMALL // DETAILS ARE NOT
            </RevealText>
            <RevealText as="span" className="inline-block">
              © {new Date().getFullYear()} Kiran. All rights reserved.
            </RevealText>
          </div>
        </div>
      </div>
    </footer>
  );
}
