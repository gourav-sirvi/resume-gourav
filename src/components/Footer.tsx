"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp, Heart } from "lucide-react";

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative w-full border-t border-white/5 bg-[#02000c]/40 py-8 px-4 mt-16 z-10">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs md:text-sm text-slate-500 font-mono">
        
        {/* Left Side */}
        <div>
          &copy; {new Date().getFullYear()} // GOURAV SIRVI CORE
        </div>

        {/* Center Side */}
        <div className="flex items-center gap-1.5 text-[11px] md:text-xs">
          Made with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 animate-pulse" /> by{" "}
          <span className="text-slate-300 font-bold hover:text-cyan-400 transition-colors">
            Gourav Sirvi
          </span>
        </div>

        {/* Right Side */}
        <div className="text-[10px] tracking-wider text-slate-600">
          OPERATING_SYSTEM: SECURE_HOST
        </div>
      </div>

      {/* Floating Back to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            onClick={scrollToTop}
            className="fixed bottom-24 right-6 sm:bottom-6 sm:right-24 z-40 p-3.5 rounded-full bg-slate-950/80 hover:bg-slate-900 border border-white/10 text-cyan-400 cursor-pointer hover:text-white transition-all shadow-[0_0_15px_rgba(6,182,212,0.15)] focus:outline-none"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}
