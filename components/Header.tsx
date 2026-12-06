"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useGSAP } from "@gsap/react";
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

const menuLinks = [
  { name: "Home", href: "/" },
  { name: "Work", href: "/projects" },
  { name: "About", href: "/about" },
];

export function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuBackdropRef = useRef<HTMLButtonElement>(null);
  const menuPanelRef = useRef<HTMLElement>(null);
  const menuAnimationRef = useRef<gsap.core.Timeline | null>(null);
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  const playEntranceAnimation = useCallback(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion || !headerRef.current) return;

    const logo = headerRef.current.querySelector(".nav-logo");
    const navLinks = headerRef.current.querySelectorAll(".nav-link");

    if (!logo && !navLinks.length) return;

    if (logo) {
      gsap.fromTo(
        logo,
        { yPercent: 100, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.3,
          ease: "power4.out",
          delay: 0.2,
          clearProps: "transform,opacity",
        },
      );
    }

    if (navLinks.length) {
      gsap.fromTo(
        navLinks,
        { yPercent: 100, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.3,
          ease: "power4.out",
          stagger: 0.08,
          delay: 0.28,
          clearProps: "transform,opacity",
        },
      );
    }
  }, []);

  useGSAP(() => playEntranceAnimation(), { scope: headerRef });

  useEffect(() => {
    const handleReset = () => playEntranceAnimation();
    window.addEventListener("resetNavbarAnimation", handleReset);
    return () => window.removeEventListener("resetNavbarAnimation", handleReset);
  }, [playEntranceAnimation]);

  const closeMenu = useCallback(
    (afterClose?: () => void) => {
      if (!menuOpen) {
        afterClose?.();
        return;
      }

      const panel = menuPanelRef.current;
      const backdrop = menuBackdropRef.current;
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (!panel || !backdrop || prefersReducedMotion) {
        setMenuOpen(false);
        afterClose?.();
        return;
      }

      const links = panel.querySelectorAll(".menu-link");
      menuAnimationRef.current?.kill();
      menuAnimationRef.current = gsap
        .timeline({
          onComplete: () => {
            setMenuOpen(false);
            afterClose?.();
          },
        })
        .to(links, {
          y: 8,
          opacity: 0,
          duration: 0.18,
          stagger: 0.025,
          ease: "power2.in",
        })
        .to(
          panel,
          { xPercent: 100, duration: 0.42, ease: "power3.inOut" },
          0,
        )
        .to(backdrop, { opacity: 0, duration: 0.35, ease: "power2.in" }, 0);
    },
    [menuOpen],
  );

  useEffect(() => {
    if (!menuOpen || !menuPanelRef.current || !menuBackdropRef.current) return;

    const panel = menuPanelRef.current;
    const backdrop = menuBackdropRef.current;
    const menuButton = menuButtonRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(backdrop, { opacity: 1 });
      gsap.set(panel, { clearProps: "transform" });
      gsap.set(panel.querySelectorAll(".menu-link"), {
        clearProps: "transform,opacity",
      });
    } else {
      menuAnimationRef.current = gsap
        .timeline()
        .fromTo(
          backdrop,
          { opacity: 0 },
          { opacity: 1, duration: 0.32, ease: "power2.out" },
          0,
        )
        .fromTo(
          panel,
          { xPercent: 100 },
          { xPercent: 0, duration: 0.72, ease: "power4.out" },
          0,
        )
        .fromTo(
          panel.querySelectorAll(".menu-link"),
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.48,
            stagger: 0.09,
            ease: "power3.out",
          },
          0.28,
        );
    }

    panel.querySelector<HTMLAnchorElement>(".menu-link")?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      menuAnimationRef.current?.kill();
      document.body.style.overflow = previousOverflow;
      menuButton?.focus();
    };
  }, [closeMenu, menuOpen]);

  const navigateTo = (href: string) => {
    const triggerTransition = window.__triggerPageTransition;
    if (triggerTransition) {
      triggerTransition(href, () => {
        router.push(href);
      });
    } else {
      router.push(href);
    }
  };

  const handleLogoClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    navigateTo("/");
  };

  const handleMenuLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    closeMenu(() => navigateTo(href));
  };

  return (
    <>
      <header
        ref={headerRef}
        className="fixed top-0 z-50 w-full bg-white/80 py-6 text-[#252421] backdrop-blur-md"
      >
        <div className="navbar-transition-inner">
          <nav className="mx-auto flex w-full items-center justify-between px-6 text-sm font-medium sm:px-8 lg:px-10">
            <div className="overflow-hidden">
              <Link
                href="/"
                onClick={handleLogoClick}
                className="nav-logo block text-xl font-bold"
              >
                Kiran
              </Link>
            </div>
            <div className="overflow-hidden">
              <button
                ref={menuButtonRef}
                type="button"
                aria-expanded={menuOpen}
                aria-controls="site-menu"
                onClick={() => setMenuOpen(true)}
                className="nav-link border border-neutral-300 px-4 py-2 transition-colors hover:bg-neutral-900 hover:text-white"
              >
                Menu
              </button>
            </div>
          </nav>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-[60]">
          <button
            ref={menuBackdropRef}
            type="button"
            aria-label="Close menu"
            onClick={() => closeMenu()}
            className="absolute inset-0 bg-black/25 opacity-0 backdrop-blur-md"
          />
          <aside
            ref={menuPanelRef}
            id="site-menu"
            className="absolute inset-y-0 right-0 flex w-full max-w-[560px] flex-col justify-between bg-[#171715] p-8 text-white sm:p-12"
          >
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => closeMenu()}
                className="border border-white/40 px-4 py-2 text-sm transition-colors hover:bg-white hover:text-neutral-900"
              >
                Close
              </button>
            </div>

            <nav aria-label="Main menu" className="flex flex-col items-start">
              {menuLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={(event) => handleMenuLinkClick(event, link.href)}
                  className="menu-link py-1 text-4xl font-medium tracking-tight text-white/75 transition-colors hover:text-white sm:text-5xl"
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            <div className="flex justify-between border-t border-white/15 pt-5 text-xs text-white/60">
              <span>Kiran</span>
              <span>Portfolio</span>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
