"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  size: number;
  color: string;
  decay: number;
}

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const mousePos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const hoveredElement = useRef<HTMLElement | null>(null);

  const isLightMode = () => document.body.classList.contains("light-mode");

  useEffect(() => {
    const cursorContainer = cursorRef.current;
    const canvas = canvasRef.current;
    if (!cursorContainer || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Resize canvas to window viewport
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);
    handleResize();

    const particles: Particle[] = [];

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current.x = e.clientX;
      mousePos.current.y = e.clientY;
      
      // Make cursor container visible and hide default browser cursor on first movement
      if (cursorContainer.classList.contains("opacity-0")) {
        document.body.classList.add("custom-cursor-active");
        cursorContainer.classList.remove("opacity-0");
        cursorContainer.classList.add("opacity-100");
      }

      // Add particle stardust on cursor movement if not hovering an element static lock
      if (!hoveredElement.current && Math.random() < 0.45) {
        particles.push({
          x: e.clientX,
          y: e.clientY,
          vx: (Math.random() - 0.5) * 1.8,
          vy: (Math.random() - 0.5) * 1.8,
          alpha: 1.0,
          size: Math.random() * 2.8 + 1.2,
          color: isLightMode() ? "#4f46e5" : "#22d3ee",
          decay: Math.random() * 0.02 + 0.015,
        });
      }
    };

    const handleMouseLeave = () => {
      if (cursorContainer) {
        cursorContainer.classList.remove("opacity-100");
        cursorContainer.classList.add("opacity-0");
      }
    };

    const handleMouseEnter = () => {
      if (cursorContainer) {
        cursorContainer.classList.remove("opacity-0");
        cursorContainer.classList.add("opacity-100");
      }
    };

    const handleClick = (e: MouseEvent) => {
      // Dynamic particle splash ripple
      const ripple = document.createElement("div");
      ripple.className = "fixed rounded-full border border-cyan-400 pointer-events-none z-[99999] scale-0 opacity-100 transition-all duration-500 ease-out";
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      ripple.style.width = "64px";
      ripple.style.height = "64px";
      ripple.style.transform = "translate(-50%, -50%) scale(0)";
      if (isLightMode()) {
        ripple.style.borderColor = "#4f46e5";
      }
      document.body.appendChild(ripple);

      // Trigger animation frame layout transition
      requestAnimationFrame(() => {
        ripple.style.transform = "translate(-50%, -50%) scale(1)";
        ripple.style.opacity = "0";
      });

      setTimeout(() => {
        ripple.remove();
      }, 500);

      // Spark explosion particles in canvas
      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2 + (Math.random() - 0.5) * 0.5;
        const speed = Math.random() * 2 + 2;
        particles.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1.0,
          size: Math.random() * 3 + 1.5,
          color: isLightMode() ? "#7c3aed" : "#d946ef",
          decay: Math.random() * 0.04 + 0.03,
        });
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      // Check if hovering over any interactive elements
      const isInteractive =
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("button") ||
        target.closest("a") ||
        target.closest(".interactive-card") ||
        target.getAttribute("role") === "button" ||
        target.classList.contains("clickable") ||
        target.classList.contains("cursor-pointer");

      if (isInteractive) {
        const interactiveTarget = target.closest("a") || target.closest("button") || target.closest(".interactive-card") || target;
        hoveredElement.current = interactiveTarget as HTMLElement;

        // Label update
        if (labelRef.current) {
          let text = "VIEW";
          const elText = target.textContent?.toLowerCase() || "";
          const linkHref = target.closest("a")?.getAttribute("href") || "";

          if (elText.includes("resume") || linkHref.includes("resume")) {
            text = "GET";
          } else if (elText.includes("connect") || elText.includes("contact") || elText.includes("message")) {
            text = "CHAT";
          } else if (elText.includes("play") || elText.includes("try") || elText.includes("simulate") || target.closest("#playground")) {
            text = "TEST";
          }
          labelRef.current.textContent = text;
          labelRef.current.style.opacity = "1";
          labelRef.current.style.transform = "scale(1)";
        }
      } else {
        hoveredElement.current = null;
        if (labelRef.current) {
          labelRef.current.style.opacity = "0";
          labelRef.current.style.transform = "scale(0.5)";
        }
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    window.addEventListener("click", handleClick);
    window.addEventListener("mouseover", handleMouseOver);

    // Hardware-accelerated LERP loop for trailing outer ring and canvas particles
    let animationFrameId: number;
    const lerp = (start: number, end: number, amt: number) => {
      return (1 - amt) * start + amt * end;
    };

    const updatePosition = () => {
      const light = isLightMode();

      // Clear particle canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Render star trail particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.shadowBlur = light ? 4 : 8;
        ctx.shadowColor = p.color;
        ctx.fill();
      }
      ctx.globalAlpha = 1.0; // Reset canvas values
      ctx.shadowBlur = 0;

      // Handle Magnetic Attraction Snap Loop for Ring
      const target = hoveredElement.current;
      let targetX = mousePos.current.x;
      let targetY = mousePos.current.y;
      let targetWidth = 30;
      let targetHeight = 30;
      let targetBorderRadius = "50%";
      let activeBorderColor = light ? "rgba(79, 70, 229, 0.4)" : "rgba(168, 85, 247, 0.5)";
      let activeBgColor = light ? "rgba(79, 70, 229, 0.03)" : "rgba(168, 85, 247, 0.05)";
      let activeBoxShadow = light ? "0 0 10px rgba(79, 70, 229, 0.12)" : "0 0 8px rgba(168, 85, 247, 0.15)";

      if (target) {
        const rect = target.getBoundingClientRect();
        targetX = rect.left + rect.width / 2;
        targetY = rect.top + rect.height / 2;
        targetWidth = rect.width + 12;
        targetHeight = rect.height + 12;

        const style = window.getComputedStyle(target);
        targetBorderRadius = style.borderRadius !== "0px" ? style.borderRadius : "8px";

        activeBorderColor = light ? "rgba(79, 70, 229, 0.85)" : "rgba(217, 70, 239, 0.85)";
        activeBgColor = light ? "rgba(79, 70, 229, 0.08)" : "rgba(217, 70, 239, 0.08)";
        activeBoxShadow = light ? "0 0 20px rgba(79, 70, 229, 0.25)" : "0 0 15px rgba(217, 70, 239, 0.35)";
      }

      // Linear interpolation to make trailing ring smooth
      ringPos.current.x = lerp(ringPos.current.x, targetX, 0.18);
      ringPos.current.y = lerp(ringPos.current.y, targetY, 0.18);

      if (ringRef.current) {
        ringRef.current.style.left = `${ringPos.current.x}px`;
        ringRef.current.style.top = `${ringPos.current.y}px`;
        ringRef.current.style.width = `${targetWidth}px`;
        ringRef.current.style.height = `${targetHeight}px`;
        ringRef.current.style.borderRadius = targetBorderRadius;
        ringRef.current.style.borderColor = activeBorderColor;
        ringRef.current.style.backgroundColor = activeBgColor;
        ringRef.current.style.boxShadow = activeBoxShadow;
      }
      
      if (dotRef.current) {
        dotRef.current.style.left = `${mousePos.current.x}px`;
        dotRef.current.style.top = `${mousePos.current.y}px`;
      }

      animationFrameId = requestAnimationFrame(updatePosition);
    };

    updatePosition();

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      window.removeEventListener("click", handleClick);
      window.removeEventListener("mouseover", handleMouseOver);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      {/* 1. Fullscreen canvas for particle stardust trail */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-[99998] select-none hidden md:block"
        style={{ mixBlendMode: "screen" }}
      />

      <div
        ref={cursorRef}
        className="fixed inset-0 pointer-events-none z-[99999] select-none opacity-0 transition-opacity duration-300 hidden md:block"
      >
        {/* 2. Futuristic Snapping Trailing Ring */}
        <div
          id="custom-cursor-ring"
          ref={ringRef}
          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border transition-[width,height,border-radius,border-color,background-color,box-shadow] duration-200 ease-out flex items-center justify-center pointer-events-none"
          style={{
            width: "30px",
            height: "30px",
          }}
        >
          {/* Rotating dashed design rings - only visible when not snap-locked to cards/buttons */}
          {!hoveredElement.current && (
            <>
              <div className="absolute inset-0 border border-dashed border-cyan-400/30 rounded-full animate-[spin_10s_linear_infinite]" />
              <div className="absolute inset-1.5 border border-dashed border-purple-500/20 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
            </>
          )}

          {/* Hover Label Text */}
          <span
            ref={labelRef}
            className="text-[8px] font-mono font-bold tracking-widest text-cyan-300 opacity-0 scale-50 transition-all duration-300 pointer-events-none select-none uppercase"
          />
        </div>

        {/* 3. Inner Laser Dot */}
        <div
          id="custom-cursor-dot"
          ref={dotRef}
          className="absolute -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.8)] transition-[background-color,transform] duration-300 pointer-events-none"
        />
      </div>
    </>
  );
}
