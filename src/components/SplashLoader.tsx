"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, ShieldCheck } from "lucide-react";

interface SplashLoaderProps {
  onComplete: () => void;
}

const loaderParticles = [
  { top: "10%", left: "15%", duration: 6.2, xOffset: 12 },
  { top: "25%", left: "80%", duration: 7.8, xOffset: -8 },
  { top: "45%", left: "30%", duration: 9.1, xOffset: 15 },
  { top: "70%", left: "60%", duration: 5.5, xOffset: -10 },
  { top: "85%", left: "20%", duration: 8.3, xOffset: 8 },
  { top: "15%", left: "70%", duration: 6.9, xOffset: -12 },
  { top: "60%", left: "85%", duration: 7.4, xOffset: 14 },
  { top: "40%", left: "10%", duration: 8.7, xOffset: -6 },
  { top: "90%", left: "50%", duration: 6.5, xOffset: 10 },
  { top: "30%", left: "45%", duration: 7.2, xOffset: -15 },
  { top: "5%", left: "90%", duration: 9.4, xOffset: 7 },
  { top: "50%", left: "75%", duration: 8.1, xOffset: -9 },
  { top: "80%", left: "95%", duration: 5.8, xOffset: 11 },
  { top: "35%", left: "25%", duration: 6.7, xOffset: -13 },
  { top: "65%", left: "5%", duration: 7.9, xOffset: 10 },
  { top: "20%", left: "35%", duration: 8.5, xOffset: -5 },
  { top: "75%", left: "40%", duration: 6.1, xOffset: 9 },
  { top: "55%", left: "50%", duration: 7.6, xOffset: -11 },
  { top: "95%", left: "15%", duration: 9.2, xOffset: 12 },
  { top: "80%", left: "70%", duration: 5.3, xOffset: -8 },
];

export default function SplashLoader({ onComplete }: SplashLoaderProps) {
  const [bootLines, setBootLines] = useState<string[]>([]);
  const [showEnter, setShowEnter] = useState(false);
  const [isFadingOut, setIsFadingOut] = useState(false);

  const logs = [
    "[SYS] AI System Booting...",
    "[SYS] Loading Neural Engine...",
    "[SYS] Loading Portfolio Modules...",
    "[SYS] Initializing AI Agent Core...",
    "[SYS] BOOT COMPLETED: 100%"
  ];

  useEffect(() => {
    // Stage logs chronologically
    logs.forEach((log, index) => {
      setTimeout(() => {
        setBootLines((prev) => [...prev, log]);
        
        // Show enter button when last log is printed
        if (index === logs.length - 1) {
          setTimeout(() => {
            setShowEnter(true);
          }, 600);
        }
      }, 300 + index * 800);
    });
  }, []);

  const handleEnter = () => {
    setIsFadingOut(true);
    setTimeout(onComplete, 900); // Allow fadeout animation to complete
  };

  useEffect(() => {
    if (!showEnter) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " " || e.key.toLowerCase() === "e") {
        e.preventDefault();
        handleEnter();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showEnter]);

  return (
    <AnimatePresence>
      {!isFadingOut && (
        <motion.div
          className="fixed inset-0 z-[99999] bg-[#02000c] flex flex-col items-center justify-center overflow-hidden px-4"
          exit={{ opacity: 0, scale: 1.08 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Parallax space dust background */}
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            {loaderParticles.map((pt, i) => (
              <motion.div
                key={i}
                className="absolute w-[1.5px] h-[1.5px] bg-white rounded-full"
                style={{
                  top: pt.top,
                  left: pt.left,
                }}
                animate={{
                  y: [0, -60, 0],
                  x: [0, pt.xOffset, 0],
                  opacity: [0.2, 0.8, 0.2],
                }}
                transition={{
                  duration: pt.duration,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>

          <div className="max-w-md w-full flex flex-col items-center space-y-8">
            
            {/* Cinematic Logo drawing */}
            <div className="relative w-24 h-24 flex items-center justify-center">
              <svg className="w-full h-full text-cyan-400 absolute" viewBox="0 0 100 100" fill="none">
                <motion.polygon
                  points="50,5 90,28 90,72 50,95 10,72 10,28"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ strokeDasharray: 300, strokeDashoffset: 300 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 2.2, ease: "easeInOut" }}
                />
                <motion.polygon
                  points="50,15 80,32 80,68 50,85 20,68 20,32"
                  stroke="#a855f7"
                  strokeWidth="1.0"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ strokeDasharray: 250, strokeDashoffset: 250 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 2.2, delay: 0.4, ease: "easeInOut" }}
                />
              </svg>
              <motion.div
                className="text-2xl font-bold font-mono tracking-widest text-glow bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent absolute"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8, duration: 0.8 }}
              >
                GS
              </motion.div>
            </div>

            {/* Boot Logs Terminal Screen */}
            <div className="w-full p-5 rounded-2xl bg-black/60 border border-white/5 font-mono text-xs text-left h-[170px] flex flex-col justify-start space-y-2 select-none shadow-[inset_0_0_20px_rgba(0,0,0,0.8)]">
              <div className="flex items-center gap-1.5 text-slate-500 border-b border-white/5 pb-1.5 mb-1">
                <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                <span>AI_CORE_BOOTLOG.SYS</span>
              </div>
              <div className="flex-1 overflow-y-auto space-y-1 pr-1">
                {bootLines.map((line, idx) => {
                  const isDone = line.includes("BOOT COMPLETED");
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3 }}
                      className={`flex items-center gap-2 ${isDone ? "text-cyan-400 font-bold" : "text-slate-300"}`}
                    >
                      {isDone && <ShieldCheck className="w-3.5 h-3.5 shrink-0" />}
                      <span>{line}</span>
                    </motion.div>
                  );
                })}
                {!showEnter && (
                  <span className="inline-block w-1.5 h-3.5 bg-cyan-400 animate-cursor-blink ml-1.5" />
                )}
              </div>
            </div>

            {/* Enter System Interactive Glow Button */}
            <div className="h-24 flex flex-col items-center justify-center w-full space-y-2">
              <AnimatePresence>
                {showEnter && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 15 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: -15 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="flex flex-col items-center"
                  >
                    <button
                      onClick={handleEnter}
                      className="px-8 py-3.5 rounded-xl border border-cyan-400/40 bg-cyan-400/5 text-cyan-300 hover:text-white hover:bg-cyan-500/15 hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(6,182,212,0.35)] transition-all cursor-pointer font-mono font-bold tracking-widest text-sm uppercase"
                    >
                      Enter OS System
                    </button>
                    <span className="text-[10px] font-mono text-slate-500 mt-2.5 tracking-widest text-center animate-pulse uppercase">
                      [ Or press ENTER / SPACE key to bypass ]
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
