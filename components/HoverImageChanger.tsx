"use client";

import { useEffect, useId, useRef } from "react";
import gsap from "gsap";
import Image from "next/image";
import { RevealText } from "./ui/TextReveal";

export interface HoverImageItem {
  title: string;
  image: string;
  alt?: string;
  indent?: number | string;
}

interface HoverImageChangerProps {
  items: HoverImageItem[];
  buttonText?: string;
  showButton?: boolean;
  textColor?: string;
  backgroundColor?: string;
  borderColor?: string;
  fontSize?: number | string;
  buttonFontSize?: number | string;
  rowPadding?: number | string;
  imageWidth?: number;
  imageHeight?: number;
  imageRadius?: number;
  base?: number;
  maxVelocity?: number;
  velocitySmoothing?: number;
  distortion?: number;
  followSpeed?: number;
  className?: string;
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

const lerp = (start: number, end: number, amount: number) =>
  start * (1 - amount) + end * amount;

export function HoverImageChanger({
  items,
  buttonText = "more",
  showButton = true,
  textColor = "#111111",
  backgroundColor = "#FFFFFF",
  borderColor = "#D9D9D9",
  fontSize = 52,
  buttonFontSize = 14,
  rowPadding = 28,
  imageWidth = 450,
  imageHeight = 500,
  imageRadius = 0,
  base = 0.085,
  maxVelocity = 20,
  velocitySmoothing = 0.1,
  distortion = 0.0005,
  followSpeed = 0.18,
  className = "",
}: HoverImageChangerProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const imageRefs = useRef<(HTMLImageElement | null)[]>([]);
  const maskRefs = useRef<(SVGPathElement | null)[]>([]);
  const id = useId().replaceAll(":", "");

  useEffect(() => {
    const root = rootRef.current;
    const rows = items.map((_, index) => rowRefs.current[index]);
    const images = items.map((_, index) => imageRefs.current[index]);
    const masks = items.map((_, index) => maskRefs.current[index]);
    if (!root || !items.length || rows.some((row) => !row)) return;

    let activeIndex = -1;
    let mouseX = root.clientWidth / 2;
    let mouseY = root.clientHeight / 2;
    let lastX = mouseX;
    let lastY = mouseY;
    let velocityX = 0;
    let velocityY = 0;
    let smoothedVelocityX = 0;
    let smoothedVelocityY = 0;
    let rafId: number | null = null;
    let visible = false;
    let destroyed = false;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const getPoints = () => ({
      left: {
        top: base + (base / 100) * smoothedVelocityX,
        bottom: base + (base / 100) * smoothedVelocityX,
      },
      bottom: {
        left: 1 - base + (base / 100) * smoothedVelocityY,
        right: 1 - base + (base / 100) * smoothedVelocityY,
      },
      right: {
        bottom: 1 - base + (base / 100) * smoothedVelocityX,
        top: 1 - base + (base / 100) * smoothedVelocityX,
      },
      top: {
        right: base + (base / 100) * smoothedVelocityY,
        left: base + (base / 100) * smoothedVelocityY,
      },
    });

    const getPath = (points: ReturnType<typeof getPoints>) => `
      M ${base} ${base}
      C ${points.left.top} 0.25 ${points.left.bottom} 0.75 ${base} ${1 - base}
      C 0.25 ${points.bottom.left} 0.75 ${points.bottom.right} ${1 - base} ${1 - base}
      C ${points.right.bottom} 0.75 ${points.right.top} 0.25 ${1 - base} ${base}
      C 0.75 ${points.top.right} 0.25 ${points.top.left} ${base} ${base}
      Z
    `;

    const getImageSize = () => {
      const availableWidth = Math.max(150, root.clientWidth - 32);
      const availableHeight = Math.max(150, root.clientHeight - 32);
      const scale = Math.min(
        1,
        availableWidth / imageWidth,
        availableHeight / imageHeight,
      );
      return {
        width: imageWidth * scale,
        height: imageHeight * scale,
      };
    };

    const positionImage = (index: number) => {
      const image = images[index];
      if (!image) return;

      const size = getImageSize();
      gsap.to(image, {
        x: mouseX - size.width / 2,
        y: mouseY - size.height / 2,
        width: size.width,
        height: size.height,
        duration: reducedMotion ? 0 : followSpeed,
        ease: "power3.out",
        overwrite: "auto",
      });
    };

    const hideImages = () => {
      visible = false;
      activeIndex = -1;
      velocityX = 0;
      velocityY = 0;
      smoothedVelocityX = 0;
      smoothedVelocityY = 0;
      images.forEach((image) => {
        if (image) {
          gsap.to(image, {
            opacity: 0,
            duration: reducedMotion ? 0 : 0.2,
            ease: "power2.out",
            overwrite: "auto",
          });
        }
      });
    };

    const showImage = (index: number) => {
      if (index < 0 || index >= items.length) return;

      if (activeIndex >= 0 && activeIndex !== index) {
        const previousImage = images[activeIndex];
        if (previousImage) {
          gsap.to(previousImage, {
            opacity: 0,
            duration: reducedMotion ? 0 : 0.15,
            ease: "power2.out",
            overwrite: "auto",
          });
        }
      }

      activeIndex = index;
      visible = true;
      positionImage(index);
      const image = images[index];
      if (image) {
        gsap.to(image, {
          opacity: 1,
          duration: reducedMotion ? 0 : 0.3,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
      if (rafId === null) rafId = requestAnimationFrame(render);
    };

    const render = () => {
      rafId = null;
      if (destroyed || !visible) return;

      velocityX = clamp(mouseX - lastX, -maxVelocity, maxVelocity);
      velocityY = clamp(mouseY - lastY, -maxVelocity, maxVelocity);
      if (!reducedMotion) {
        smoothedVelocityX = lerp(
          smoothedVelocityX,
          (velocityX / Math.max(maxVelocity, 0.001)) * 100,
          velocitySmoothing,
        );
        smoothedVelocityY = lerp(
          smoothedVelocityY,
          (velocityY / Math.max(maxVelocity, 0.001)) * 100,
          velocitySmoothing,
        );
      }
      lastX = lerp(lastX, mouseX, 0.35);
      lastY = lerp(lastY, mouseY, 0.35);

      if (activeIndex >= 0) {
        const points = getPoints();
        const path = getPath(points);
        const mask = masks[activeIndex];
        const image = images[activeIndex];
        if (mask) gsap.set(mask, { attr: { d: path } });

        if (image && !reducedMotion) {
          const distance = Math.sqrt(velocityX ** 2 + velocityY ** 2);
          const scale = Math.min(distance * distortion, 1);
          const angle = (velocityX * distortion * 180) / Math.PI;
          gsap.to(image, {
            scale: 1 - scale,
            rotate: angle,
            duration: 0.18,
            ease: "power2.out",
            overwrite: "auto",
          });
          positionImage(activeIndex);
        }
      }

      if (visible) rafId = requestAnimationFrame(render);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const bounds = root.getBoundingClientRect();
      mouseX = event.clientX - bounds.left;
      mouseY = event.clientY - bounds.top;
    };

    const rowListeners = rows.map((row, index) => {
      if (!row) return null;

      const handlePointerEnter = (event: PointerEvent) => {
        if (event.pointerType === "touch") return;
        handlePointerMove(event);
        lastX = mouseX;
        lastY = mouseY;
        showImage(index);
      };
      const handlePointerLeave = (event: PointerEvent) => {
        if (event.pointerType !== "touch") hideImages();
      };
      const handlePointerDown = (event: PointerEvent) => {
        if (event.pointerType !== "touch") return;
        if (activeIndex === index) {
          hideImages();
          return;
        }
        mouseX = root.clientWidth / 2;
        mouseY = root.clientHeight / 2;
        lastX = mouseX;
        lastY = mouseY;
        showImage(index);
      };
      const handleFocus = () => {
        if (!row.matches(":focus-visible")) return;
        mouseX = root.clientWidth / 2;
        mouseY = root.clientHeight / 2;
        lastX = mouseX;
        lastY = mouseY;
        showImage(index);
      };
      const handleBlur = () => hideImages();

      row.addEventListener("pointerenter", handlePointerEnter);
      row.addEventListener("pointerleave", handlePointerLeave);
      row.addEventListener("pointerdown", handlePointerDown);
      row.addEventListener("focus", handleFocus);
      row.addEventListener("blur", handleBlur);
      return {
        row,
        handlePointerEnter,
        handlePointerLeave,
        handlePointerDown,
        handleFocus,
        handleBlur,
      };
    });

    const handleRootPointerLeave = (event: PointerEvent) => {
      if (event.pointerType !== "touch") hideImages();
    };
    const handleOutsidePointerDown = (event: PointerEvent) => {
      if (
        event.pointerType === "touch" &&
        event.target instanceof Node &&
        !root.contains(event.target)
      ) {
        hideImages();
      }
    };
    const handleRootPointerDown = (event: PointerEvent) => {
      if (
        event.pointerType === "touch" &&
        event.target instanceof Element &&
        !event.target.closest("[data-hover-row]")
      ) {
        hideImages();
      }
    };
    const handleVisibilityChange = () => {
      if (document.hidden) {
        hideImages();
        if (rafId !== null) cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    root.addEventListener("pointermove", handlePointerMove);
    root.addEventListener("pointerleave", handleRootPointerLeave);
    root.addEventListener("pointerdown", handleRootPointerDown);
    document.addEventListener("pointerdown", handleOutsidePointerDown);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      destroyed = true;
      if (rafId !== null) cancelAnimationFrame(rafId);
      rowListeners.forEach((listeners) => {
        if (!listeners) return;
        listeners.row.removeEventListener(
          "pointerenter",
          listeners.handlePointerEnter,
        );
        listeners.row.removeEventListener(
          "pointerleave",
          listeners.handlePointerLeave,
        );
        listeners.row.removeEventListener(
          "pointerdown",
          listeners.handlePointerDown,
        );
        listeners.row.removeEventListener("focus", listeners.handleFocus);
        listeners.row.removeEventListener("blur", listeners.handleBlur);
      });
      root.removeEventListener("pointermove", handlePointerMove);
      root.removeEventListener("pointerleave", handleRootPointerLeave);
      root.removeEventListener("pointerdown", handleRootPointerDown);
      document.removeEventListener("pointerdown", handleOutsidePointerDown);
      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange,
      );
      images.forEach((image) => {
        if (image) gsap.killTweensOf(image);
      });
      masks.forEach((mask) => {
        if (mask) gsap.killTweensOf(mask);
      });
    };
  }, [
    base,
    distortion,
    followSpeed,
    imageHeight,
    imageWidth,
    items,
    maxVelocity,
    velocitySmoothing,
  ]);

  const rootStyle = {
    backgroundColor,
    color: textColor,
  } as const;

  return (
    <div
      ref={rootRef}
      className={`relative w-full overflow-hidden ${className}`}
      style={rootStyle}
    >
      <svg
        width="0"
        height="0"
        aria-hidden="true"
        className="pointer-events-none absolute overflow-hidden"
      >
        <defs>
          {items.map((_, index) => (
            <clipPath
              key={index}
              id={`hover-image-${id}-mask-${index}`}
              clipPathUnits="objectBoundingBox"
            >
              <path
                ref={(element) => {
                  maskRefs.current[index] = element;
                }}
                d={`
                  M ${base} ${base}
                  C ${base} 0.25 ${base} 0.75 ${base} ${1 - base}
                  C 0.25 ${1 - base} 0.75 ${1 - base} ${1 - base} ${1 - base}
                  C ${1 - base} 0.75 ${1 - base} 0.25 ${1 - base} ${base}
                  C 0.75 ${base} 0.25 ${base} ${base} ${base}
                  Z
                `}
              />
            </clipPath>
          ))}
        </defs>
      </svg>

      {items.map((item, index) => (
        <Image
          key={`${item.title}-${index}`}
          ref={(element) => {
            imageRefs.current[index] = element;
          }}
          data-hover-image
          src={item.image}
          alt={item.alt ?? ""}
          aria-hidden="true"
          width={imageWidth}
          height={imageHeight}
          unoptimized
          draggable={false}
          className="pointer-events-none absolute left-0 top-0 z-30 max-w-none object-cover opacity-0"
          style={{
            width: imageWidth,
            height: imageHeight,
            borderRadius: imageRadius,
            transformOrigin: "center center",
            clipPath: `url(#hover-image-${id}-mask-${index})`,
            WebkitClipPath: `url(#hover-image-${id}-mask-${index})`,
            willChange: "transform, opacity",
          }}
        />
      ))}

      <div
        className="relative z-10 flex min-h-[70svh] flex-col justify-center px-6 sm:px-8 lg:px-10"
        style={{ paddingTop: rowPadding, paddingBottom: rowPadding }}
      >
        {items.map((item, index) => (
          <button
            key={`${item.title}-${index}`}
            ref={(element) => {
              rowRefs.current[index] = element;
            }}
            type="button"
            aria-label={`Preview ${item.title}`}
            data-hover-row
            className="flex w-full items-center justify-between gap-6 border-t text-left outline-none transition-opacity focus-visible:opacity-70"
            style={{
              borderColor,
              color: textColor,
              paddingTop: rowPadding,
              paddingBottom: rowPadding,
              paddingLeft:
                item.indent ??
                (index % 2 === 1 ? "clamp(2rem, 27vw, 30rem)" : 0),
              fontSize,
              lineHeight: 0.92,
              letterSpacing: "-0.055em",
              fontWeight: 500,
              cursor: "pointer",
              fontFamily: "inherit",
            }}
          >
            <RevealText as="span" className="block min-w-0">
              {item.title}
            </RevealText>
            {showButton && (
              <span
                aria-hidden="true"
                className="shrink-0 rounded-full border px-3 py-2 tracking-normal"
                style={{
                  borderColor: textColor,
                  fontSize: buttonFontSize,
                  lineHeight: 1,
                  letterSpacing: 0,
                }}
              >
                <RevealText as="span" className="inline-block">
                  {buttonText}
                </RevealText>
              </span>
            )}
          </button>
        ))}
        <div className="w-full border-t" style={{ borderColor }} />
      </div>
    </div>
  );
}
