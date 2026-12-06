"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  vx: number;
  vy: number;
}

interface ParticleTextProps {
  text: string;
  particleColor?: string;
  particleSize?: number;
  particleDensity?: number;
  mouseRadius?: number;
  returnSpeed?: number;
  className?: string;
}

const maxParticles = 10000;

export function ParticleText({
  text,
  particleColor = "#f2efe7",
  particleSize = 2,
  particleDensity = 3,
  mouseRadius = 100,
  returnSpeed = 0.05,
  className = "",
}: ParticleTextProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { willReadFrequently: true });
    if (!canvas || !context) return;

    let particles: Particle[] = [];
    let animationFrame = 0;
    let destroyed = false;
    let pointerX = -1000;
    let pointerY = -1000;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const drawFrame = () => {
      if (destroyed) return;

      const bounds = canvas.getBoundingClientRect();
      context.clearRect(0, 0, bounds.width, bounds.height);

      particles.forEach((particle) => {
        if (!reducedMotion) {
          const dx = pointerX - particle.x;
          const dy = pointerY - particle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < mouseRadius) {
            const force = (mouseRadius - distance) / mouseRadius;
            const angle = Math.atan2(dy, dx);
            particle.vx -= Math.cos(angle) * force * 2;
            particle.vy -= Math.sin(angle) * force * 2;
          }

          particle.vx += (particle.baseX - particle.x) * returnSpeed;
          particle.vy += (particle.baseY - particle.y) * returnSpeed;
          particle.vx *= 0.95;
          particle.vy *= 0.95;
          particle.x += particle.vx;
          particle.y += particle.vy;
        }

        context.beginPath();
        context.arc(particle.x, particle.y, particleSize, 0, Math.PI * 2);
        context.fill();
      });

      if (!reducedMotion && !document.hidden) {
        animationFrame = window.requestAnimationFrame(drawFrame);
      }
    };

    const initializeParticles = () => {
      if (destroyed) return;
      const bounds = canvas.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(bounds.width * dpr);
      canvas.height = Math.round(bounds.height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      const styles = window.getComputedStyle(canvas);
      const fontSize = Number.parseFloat(styles.fontSize) || 80;
      const padding = fontSize * 0.015;
      context.font = `${styles.fontStyle} ${styles.fontWeight} ${fontSize}px ${styles.fontFamily}`;
      context.textAlign = "left";
      context.textBaseline = "middle";
      context.fillStyle = particleColor;

      const letterSpacing = -fontSize * 0.075;
      const textWidth = Array.from(text).reduce(
        (width, character) =>
          width + context.measureText(character).width + letterSpacing,
        -letterSpacing,
      );
      const availableWidth = Math.max(0, bounds.width - padding * 2);
      const textScale = Math.min(1, availableWidth / Math.max(textWidth, 1));

      context.save();
      context.translate(padding, 0);
      context.scale(textScale, 1);
      let characterX = 0;
      for (const character of text) {
        context.fillText(character, characterX, bounds.height / 2);
        characterX += context.measureText(character).width + letterSpacing;
      }
      context.restore();

      const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
      const estimatedTextArea = bounds.width * bounds.height * 0.22;
      const sampleGap = Math.max(
        particleDensity,
        Math.sqrt(estimatedTextArea / maxParticles),
      );
      const sampleStep = Math.max(2, sampleGap) * dpr;
      particles = [];

      for (let y = 0; y < canvas.height; y += sampleStep) {
        for (let x = 0; x < canvas.width; x += sampleStep) {
          const alpha = pixels[(Math.floor(y) * canvas.width + Math.floor(x)) * 4 + 3];
          if (alpha <= 128) continue;

          const baseX = x / dpr;
          const baseY = y / dpr;
          particles.push({ x: baseX, y: baseY, baseX, baseY, vx: 0, vy: 0 });
        }
      }

      context.clearRect(0, 0, bounds.width, bounds.height);
      context.fillStyle = particleColor;
      if (!animationFrame || reducedMotion) drawFrame();
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch" || reducedMotion) return;
      const bounds = canvas.getBoundingClientRect();
      pointerX = event.clientX - bounds.left;
      pointerY = event.clientY - bounds.top;
    };
    const handlePointerLeave = () => {
      pointerX = -1000;
      pointerY = -1000;
    };
    const handleVisibilityChange = () => {
      if (document.hidden && animationFrame) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
      } else if (!document.hidden && !reducedMotion && !animationFrame) {
        drawFrame();
      }
    };

    const resizeObserver = new ResizeObserver(initializeParticles);
    resizeObserver.observe(canvas);
    canvas.addEventListener("pointermove", handlePointerMove);
    canvas.addEventListener("pointerleave", handlePointerLeave);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    void document.fonts?.ready.then(initializeParticles);

    return () => {
      destroyed = true;
      resizeObserver.disconnect();
      canvas.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("pointerleave", handlePointerLeave);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, [mouseRadius, particleColor, particleDensity, particleSize, returnSpeed, text]);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`block w-full ${className}`}
      />
      <span className="sr-only">{text}</span>
    </>
  );
}
