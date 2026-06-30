"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

interface Star {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  blinkSpeed: number;
}

interface Dust {
  x: number;
  y: number;
  vy: number;
  radius: number;
  alpha: number;
}

export default function NeuralBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const isMobile = width < 768;

    // Layer 3 Configuration: Connecting Nodes
    let particles: Particle[] = [];
    const particleCount = isMobile ? 30 : 70;
    const connectionDistance = isMobile ? 80 : 120;
    const mouseConnectionDistance = isMobile ? 120 : 180;

    // Layer 2 Configuration: Twinkling Stars
    let stars: Star[] = [];
    const starCount = isMobile ? 25 : 55;

    // Layer 4 Configuration: Ascending Digital Dust
    let dusts: Dust[] = [];
    const dustCount = isMobile ? 20 : 40;

    const initEntities = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;

      // 1. Initialize Nodes
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          radius: Math.random() * 1.5 + 0.5,
        });
      }

      // 2. Initialize Stars
      stars = [];
      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 1.2 + 0.3,
          alpha: Math.random() * 0.7 + 0.1,
          blinkSpeed: (Math.random() * 0.01 + 0.003) * (Math.random() > 0.5 ? 1 : -1),
        });
      }

      // 3. Initialize Dust
      dusts = [];
      for (let i = 0; i < dustCount; i++) {
        dusts.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vy: -(Math.random() * 0.25 + 0.08),
          radius: Math.random() * 0.8 + 0.3,
          alpha: Math.random() * 0.5 + 0.1,
        });
      }
    };

    initEntities();

    // Event Listeners
    const handleResize = () => {
      initEntities();
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.x = -1000;
      mouseRef.current.y = -1000;
      mouseRef.current.active = false;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    // Animation Loop
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const isLight = document.body.classList.contains("light-mode");

      // --- LAYER 2: Stars Twinkling ---
      stars.forEach((s) => {
        s.alpha += s.blinkSpeed;
        if (s.alpha > 0.85 || s.alpha < 0.1) {
          s.blinkSpeed *= -1; // Reverse blink gradient
        }
        // Bound alpha to prevent drawing negative/large numbers
        s.alpha = Math.max(0.1, Math.min(0.85, s.alpha));

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = isLight ? `rgba(15, 23, 42, ${s.alpha * 0.25})` : `rgba(255, 255, 255, ${s.alpha})`;
        ctx.fill();
      });

      // --- LAYER 4: Digital Dust Floating ---
      dusts.forEach((d) => {
        d.y += d.vy;
        if (d.y < 0) {
          d.y = height;
          d.x = Math.random() * width;
        }

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.radius, 0, Math.PI * 2);
        ctx.fillStyle = isLight ? `rgba(124, 58, 237, ${d.alpha * 0.15})` : `rgba(168, 85, 247, ${d.alpha * 0.5})`; // Purple dust tint
        ctx.fill();
      });

      // --- LAYER 3: Neural Network Node Connectors ---
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = isLight ? "rgba(79, 70, 229, 0.3)" : "rgba(6, 182, 212, 0.4)"; // Indigo vs Cyan
        ctx.fill();
      });

      // Draw connection wires
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];

        // Draw connections to other particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionDistance) {
            const alpha = (1 - dist / connectionDistance) * 0.12;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = isLight ? `rgba(79, 70, 229, ${alpha * 0.8})` : `rgba(120, 119, 198, ${alpha})`;
            ctx.lineWidth = 0.65;
            ctx.stroke();
          }
        }

        // Draw connections to cursor gravity node
        if (mouseRef.current.active) {
          const dx = p1.x - mouseRef.current.x;
          const dy = p1.y - mouseRef.current.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < mouseConnectionDistance) {
            const alpha = (1 - dist / mouseConnectionDistance) * 0.22;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(mouseRef.current.x, mouseRef.current.y);

            ctx.strokeStyle = isLight ? `rgba(79, 70, 229, ${alpha * 0.6})` : `rgba(6, 182, 212, ${alpha * 0.75})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <>
      {/* LAYER 1: Aurora Glow Blocks */}
      <div className="aurora-bg">
        <div className="aurora-glow-1" />
        <div className="aurora-glow-2" />
        <div className="aurora-glow-3" />
      </div>

      {/* LAYER 5: 3D Grid mesh */}
      <div className="perspective-grid" />

      {/* CANVAS (Layers 2, 3, 4) */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-full pointer-events-none z-[-2] opacity-80"
      />
    </>
  );
}
