"use client";

import { useCallback, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";

declare global {
  interface Window {
    __triggerPageTransition?: (
      href: string,
      callback?: () => void,
      direction?: "vertical" | "horizontal",
    ) => void;
  }
}

export function PageTransition() {
  const curtainRef = useRef<HTMLDivElement>(null);
  const isTransitioningRef = useRef(false);
  const pendingPathnameRef = useRef<string | null>(null);
  const curtainDirectionRef = useRef<"vertical" | "horizontal">("vertical");
  const pathname = usePathname();

  useEffect(() => {
    // Ensure curtain starts off-screen on mount
    if (curtainRef.current) {
      gsap.set(curtainRef.current, { xPercent: 0, yPercent: 100 });
    }
  }, []);

  const revealPage = useCallback(() => {
    const curtain = curtainRef.current;
    if (!curtain) return;

    pendingPathnameRef.current = null;
    window.scrollTo({ top: 0, behavior: "instant" });

    const pageContent =
      document.querySelector<HTMLElement>("main .page-content");
    const navbarInner = document.querySelector<HTMLElement>(
      ".navbar-transition-inner",
    );

    if (pageContent) {
      gsap.set(pageContent, { clearProps: "transform" });
    }

    if (navbarInner) {
      gsap.set(navbarInner, {
        y: 0,
        opacity: 1,
        clearProps: "y,opacity,transform",
      });
    }

    const revealDirection =
      curtainDirectionRef.current === "horizontal"
        ? { xPercent: 100 }
        : { yPercent: 100 };

    gsap.timeline({
      onComplete: () => {
        isTransitioningRef.current = false;
        curtainDirectionRef.current = "vertical";
        gsap.set(curtain, { xPercent: 0, yPercent: 100 });
      },
    }).to(curtain, {
      ...revealDirection,
      duration: 0.6,
      ease: "power3.inOut",
      delay: 0.1,
    });

    window.dispatchEvent(new CustomEvent("resetNavbarAnimation"));
    window.dispatchEvent(new CustomEvent("resetHeroAnimation"));
  }, []);

  useEffect(() => {
    if (pendingPathnameRef.current === pathname) {
      revealPage();
    }
  }, [pathname, revealPage]);

  const triggerTransition = useCallback(
    (
      href: string,
      callback?: () => void,
      direction: "vertical" | "horizontal" = "vertical",
    ) => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const curtain = curtainRef.current;
      if (!curtain || isTransitioningRef.current) return;

      if (prefersReducedMotion) {
        callback?.();
        return;
      }

      isTransitioningRef.current = true;
      curtainDirectionRef.current = direction;
      gsap.set(
        curtain,
        direction === "horizontal"
          ? { xPercent: 100, yPercent: 0 }
          : { xPercent: 0, yPercent: 100 },
      );
      const targetPathname = new URL(href, window.location.href).pathname;
      const pageContent =
        document.querySelector<HTMLElement>("main .page-content");
      const navbarInner = document.querySelector<HTMLElement>(
        ".navbar-transition-inner",
      );

      const outgoingTimeline = gsap.timeline({
        onComplete: () => {
          pendingPathnameRef.current =
            targetPathname === pathname ? null : targetPathname;
          callback?.();

          if (targetPathname === pathname) {
            revealPage();
          }
        },
      });

      if (pageContent) {
        outgoingTimeline.to(
          pageContent,
          {
            y: -20,
            duration: 1.3,
            ease: "power3.inOut",
          },
          0,
        );
      }

      if (navbarInner) {
        outgoingTimeline.to(
          navbarInner,
          {
            y: -100,
            opacity: 0,
            duration: 0.6,
            ease: "power3.in",
          },
          0.1,
        );
      }

      outgoingTimeline.to(
        curtain,
        {
          ...(direction === "horizontal" ? { xPercent: 0 } : { yPercent: 0 }),
          duration: 1.3,
          ease: "power3.inOut",
        },
        0,
      );
    },
    [pathname, revealPage],
  );

  // Expose the trigger function globally
  useEffect(() => {
    window.__triggerPageTransition = triggerTransition;
    return () => {
      delete window.__triggerPageTransition;
    };
  }, [triggerTransition]);

  return (
    <div
      ref={curtainRef}
      className="pointer-events-none fixed inset-0 bg-[#171715]"
      style={{ zIndex: 9999 }}
    />
  );
}
