"use client";

import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import Image from "next/image";
import { Download, ArrowRight, MessageSquare } from "lucide-react";
import Magnetic from "./Magnetic";
import { resumeData } from "../data/resumeData";

const heroParticles = [
  { top: "15%", left: "20%", duration: 2.4 },
  { top: "45%", left: "80%", duration: 3.1 },
  { top: "75%", left: "30%", duration: 4.8 },
  { top: "30%", left: "60%", duration: 3.5 },
  { top: "60%", left: "15%", duration: 2.9 },
  { top: "85%", left: "75%", duration: 4.2 },
];

const codeSnippets = [
  { text: "const model = MediaPipe.load('hands');", top: "15%", left: "6%", right: "auto" },
  { text: "await gemini.generateSummary(audioFeed);", top: "78%", left: "8%", right: "auto" },
  { text: "if (pose.squats >= 10) unlockApps();", top: "25%", right: "8%", left: "auto" },
  { text: "flutter.build(target: Platform.iOS);", top: "72%", right: "6%", left: "auto" },
];

export default function Hero() {
  // Motion values for the 3D crystal frame tilt
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth spring physics for rotation
  const rotateXSpring = useSpring(useTransform(y, [-200, 200], [12, -12]), { stiffness: 150, damping: 20 });
  const rotateYSpring = useSpring(useTransform(x, [-200, 200], [-12, 12]), { stiffness: 150, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(e.clientX - centerX);
    y.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4 md:px-8 overflow-hidden z-10"
    >
      {/* Background radial overlay to emphasize the content */}
      <div className="absolute inset-0 bg-radial-gradient(circle at center, transparent 30%, #030014 90%) pointer-events-none z-0" />

      {/* Floating Code Snippets */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-15 overflow-hidden">
        {codeSnippets.map((code, idx) => (
          <motion.div
            key={idx}
            className="absolute font-mono text-[9px] md:text-xs text-cyan-300 bg-white/2 border border-white/5 px-2.5 py-1 rounded-md shadow-sm whitespace-nowrap"
            style={{
              top: code.top,
              left: code.left,
              right: code.right,
            }}
            animate={{
              y: [-12, 12, -12],
              x: [-5, 5, -5],
            }}
            transition={{
              duration: 6 + idx * 2.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {code.text}
          </motion.div>
        ))}
      </div>

      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        
        {/* Left Side: Headlines and Magnetic Buttons */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-xs font-semibold uppercase tracking-wider text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.1)]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            Portfolio Operating System v1.0
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-none bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent"
          >
            Building AI that{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500 bg-clip-text text-transparent text-glow">
              solves
            </span>{" "}
            real-world problems.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-base sm:text-lg text-slate-400 max-w-xl font-normal leading-relaxed"
          >
            Hey, I&apos;m <span className="text-white font-medium">Gourav Sirvi</span>. A Software Developer specializing in AI integrations, computer vision model deployment, and high-fidelity front-end experiences in Flutter and Next.js.
          </motion.p>

          {/* Magnetic Actions Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4"
          >
            <Magnetic>
              <button
                onClick={() => scrollToSection("#projects")}
                className="group flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 font-semibold text-white transition-all shadow-[0_0_20px_rgba(6,182,212,0.25)] hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] cursor-pointer"
              >
                View Projects
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </Magnetic>

            <Magnetic>
              <a
                href={resumeData.personalInfo.resumeUrl}
                download
                className="flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 font-semibold text-white/95 transition-all hover:bg-white/10 hover:border-white/20 hover:text-white cursor-pointer"
              >
                Download Resume
                <Download className="w-4 h-4" />
              </a>
            </Magnetic>

            <Magnetic>
              <button
                onClick={() => scrollToSection("#contact")}
                className="flex items-center gap-2 px-5 py-3 rounded-full bg-white/0 hover:bg-white/3 text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                Let&apos;s Connect
                <MessageSquare className="w-4 h-4" />
              </button>
            </Magnetic>
          </motion.div>
        </div>

        {/* Right Side: Floating Crystal Frame & Neural Overlay */}
        <div className="lg:col-span-5 flex justify-center items-center relative h-[450px]">
          {/* Animated AI Network Background Glows */}
          <div className="absolute w-[350px] h-[350px] z-0 pointer-events-none opacity-40">
            {/* Spinning decorative orbit lines */}
            <motion.div
              className="absolute inset-0 border border-dashed border-cyan-400/25 rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="absolute inset-8 border border-dashed border-purple-500/25 rounded-full"
              animate={{ rotate: -360 }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="absolute inset-16 border border-cyan-400/10 rounded-full"
              animate={{ rotate: 180 }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            />
          </div>

          {/* 3D Crystal Image Frame */}
          <motion.div
            className="w-[280px] h-[360px] relative z-10 rounded-3xl p-[1.5px] cursor-pointer shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-glass bg-glass overflow-hidden"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              rotateX: rotateXSpring,
              rotateY: rotateYSpring,
              transformStyle: "preserve-3d",
              perspective: 1000,
            }}
          >
            {/* Liquid shimmer gradient border */}
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-400/40 via-purple-500/10 to-pink-500/40 opacity-70 z-0" />
            
            {/* Inner glass pane */}
            <div 
              className="w-full h-full rounded-[22px] bg-slate-950/80 overflow-hidden relative flex items-center justify-center z-10"
              style={{ transform: "translateZ(20px)" }}
            >
              {/* Profile image with overlay shading */}
              <div className="relative w-full h-full">
                <Image
                  src="/profile.jpg"
                  alt="Gourav Sirvi"
                  fill
                  priority
                  className="object-cover object-center transition-transform duration-500 hover:scale-105"
                  sizes="280px"
                />
                
                {/* Tech overlay grid shader */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/0 to-cyan-500/10 mix-blend-multiply" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(6,182,212,0.15),transparent_70%)]" />
              </div>

              {/* Float dust particle canvas inside frame */}
              <div className="absolute inset-0 pointer-events-none z-20">
                {heroParticles.map((pt, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-cyan-300 rounded-full"
                    style={{
                      top: pt.top,
                      left: pt.left,
                    }}
                    animate={{
                      y: [-15, 15],
                      opacity: [0.1, 0.7, 0.1],
                      scale: [0.8, 1.2, 0.8],
                    }}
                    transition={{
                      duration: pt.duration,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                ))}
              </div>
            </div>
            
            {/* Reflections Overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none z-30 opacity-40 mix-blend-overlay" />
          </motion.div>
        </div>

      </div>
    </section>
  );
}
