"use client";

import { useEffect, useRef } from "react";

const skills = [
  "Flutter",
  "Firebase",
  "Python",
  "Gemini",
  "GitHub",
  "Next.js",
  "Tailwind",
  "Whisper",
  "HTML",
  "C++",
  "Dart",
  "React",
  "REST APIs",
  "Java",
  "GPT-4",
  "Prompt Eng.",
  "VS Code",
  "Git",
];

interface Tag {
  text: string;
  x: number;
  y: number;
  z: number;
}

export default function TechSphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const speedRef = useRef({ x: 0.005, y: 0.005 }); // Constant drift velocity

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = (canvas.width = 400);
    const height = (canvas.height = 400);
    let animationFrameId: number;

    const radius = 150;
    const focalLength = 300;

    // Distribute tags evenly on a sphere using Golden Section Spiral
    const tags: Tag[] = skills.map((text, i) => {
      const phi = Math.acos(-1 + (2 * i) / skills.length);
      const theta = Math.sqrt(skills.length * Math.PI) * phi;

      return {
        text,
        x: radius * Math.sin(phi) * Math.cos(theta),
        y: radius * Math.sin(phi) * Math.sin(theta),
        z: radius * Math.cos(phi),
      };
    });

    const rotateX = (angle: number, tag: Tag) => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const y1 = tag.y * cos - tag.z * sin;
      const z1 = tag.z * cos + tag.y * sin;
      tag.y = y1;
      tag.z = z1;
    };

    const rotateY = (angle: number, tag: Tag) => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const x1 = tag.x * cos - tag.z * sin;
      const z1 = tag.z * cos + tag.x * sin;
      tag.x = x1;
      tag.z = z1;
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const relativeX = e.clientX - rect.left - width / 2;
      const relativeY = e.clientY - rect.top - height / 2;

      // Map mouse coordinates to rotation velocity
      speedRef.current.x = relativeY * 0.0001; // rotate around X (caused by Y movement)
      speedRef.current.y = relativeX * -0.0001; // rotate around Y (caused by X movement)
    };

    const handleMouseLeave = () => {
      // Revert to gentle drift
      speedRef.current = { x: 0.002, y: 0.002 };
    };

    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Sort tags by Z (depth) so back items draw first
      tags.sort((a, b) => b.z - a.z);

      tags.forEach((tag) => {
        // Rotate points
        rotateX(speedRef.current.x, tag);
        rotateY(speedRef.current.y, tag);

        // Perspective Projection
        const scale = focalLength / (focalLength + tag.z);
        const alpha = (tag.z + radius) / (2 * radius); // Opacity based on depth [0, 1]
        
        const projX = tag.x * scale + width / 2;
        const projY = tag.y * scale + height / 2;

        // Custom responsive styling
        ctx.font = `bold ${Math.max(10, 13 * scale)}px var(--font-geist-mono), monospace`;
        
        // Depth-dependent color transitions (front items are cyan, back are purple)
        const isLight = document.body.classList.contains("light-mode");
        const textOpacity = 0.2 + alpha * 0.8;
        let r, g, b;
        if (isLight) {
          // In light mode: fade from dark slate (front) to soft indigo (back)
          r = Math.floor(15 + (79 - 15) * alpha);
          g = Math.floor(23 + (70 - 23) * alpha);
          b = Math.floor(42 + (229 - 42) * alpha);
        } else {
          // In dark mode: cyan (front) to purple (back)
          r = Math.floor(6 + (124 - 6) * alpha);
          g = Math.floor(182 + (58 - 182) * alpha);
          b = Math.floor(212 + (237 - 212) * alpha);
        }
        
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${textOpacity})`;

        // Glow effect for items at the foreground
        if (scale > 1.1) {
          ctx.shadowBlur = 10;
          ctx.shadowColor = isLight ? "rgba(79, 70, 229, 0.25)" : "rgba(6, 182, 212, 0.4)";
        } else {
          ctx.shadowBlur = 0;
        }

        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(tag.text, projX, projY);
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <section className="relative py-16 flex flex-col items-center justify-center overflow-hidden z-10">
      <div className="flex flex-col items-center space-y-6 max-w-lg w-full text-center px-4">
        <h4 className="text-xs font-mono font-bold tracking-widest uppercase text-cyan-400">Sphere Matrix</h4>
        <h3 className="text-2xl md:text-3xl font-extrabold text-white">Technological Universe</h3>
        <p className="text-xs md:text-sm text-slate-400 font-light">
          Hover over the sphere to intercept orbital velocity and redirect rotation vector coordinates.
        </p>
      </div>

      <div className="relative mt-8 w-[320px] h-[320px] md:w-[400px] md:h-[400px] flex items-center justify-center bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.04),transparent_60%)] rounded-full">
        {/* Decorative background orbits */}
        <div className="absolute inset-0 border border-white/5 rounded-full pointer-events-none scale-105" />
        <div className="absolute inset-0 border border-dashed border-cyan-400/5 rounded-full pointer-events-none scale-95 animate-pulse" />

        <canvas
          ref={canvasRef}
          className="cursor-pointer max-w-full"
        />
      </div>
    </section>
  );
}
