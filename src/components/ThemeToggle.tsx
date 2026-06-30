"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
import { motion } from "framer-motion";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    // Read persisted theme or default to dark
    const savedTheme = localStorage.getItem("portfolio-theme");
    if (savedTheme === "light") {
      setTheme("light");
      document.body.classList.add("light-mode");
    } else {
      setTheme("dark");
      document.body.classList.remove("light-mode");
    }
  }, []);

  const toggleTheme = () => {
    if (theme === "dark") {
      setTheme("light");
      document.body.classList.add("light-mode");
      localStorage.setItem("portfolio-theme", "light");
    } else {
      setTheme("dark");
      document.body.classList.remove("light-mode");
      localStorage.setItem("portfolio-theme", "dark");
    }
  };

  return (
    <motion.button
      onClick={toggleTheme}
      className="fixed top-6 right-6 z-50 p-3 rounded-full border bg-white/5 border-white/10 text-slate-300 hover:text-white backdrop-blur-md cursor-pointer shadow-lg hover:shadow-purple-500/10 transition-all flex items-center justify-center pointer-events-auto"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Toggle Theme"
    >
      {theme === "dark" ? (
        <Sun className="w-5 h-5 text-yellow-400" />
      ) : (
        <Moon className="w-5 h-5 text-indigo-600" />
      )}
    </motion.button>
  );
}
