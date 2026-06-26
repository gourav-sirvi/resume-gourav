"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("#home");
  const [hoveredSection, setHoveredSection] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  // Monitor scroll height and active viewport section
  useEffect(() => {
    const handleScroll = () => {
      // 1. Navbar opacity and background blur on scroll
      setIsScrolled(window.scrollY > 50);

      // 2. Determine active anchor section based on scroll offset
      const scrollPosition = window.scrollY + 200;
      for (const item of navItems) {
        const target = document.querySelector(item.href);
        if (target) {
          const top = (target as HTMLElement).offsetTop;
          const height = (target as HTMLElement).offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.href);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setActiveSection(href);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
      // Update browser URL hash quietly
      window.history.pushState(null, "", href);
    }
  };

  return (
    <motion.header
      className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <nav
        className={`pointer-events-auto flex items-center justify-between gap-1 p-1.5 rounded-full border transition-all duration-500 ease-in-out shadow-lg ${
          isScrolled
            ? "bg-[#030014]/65 border-white/10 backdrop-blur-xl shadow-purple-500/5"
            : "bg-white/3 border-white/5 backdrop-blur-md"
        }`}
      >
        <ul className="flex items-center gap-0.5 md:gap-1 text-xs md:text-sm font-medium tracking-wide">
          {navItems.map((item) => {
            const isActive = activeSection === item.href;
            const isHovered = hoveredSection === item.href;

            return (
              <li
                key={item.href}
                className="relative"
                onMouseEnter={() => setHoveredSection(item.href)}
                onMouseLeave={() => setHoveredSection(null)}
              >
                <a
                  href={item.href}
                  onClick={(e) => handleClick(e, item.href)}
                  className={`relative block px-3 md:px-4 py-2 rounded-full transition-colors duration-300 z-10 ${
                    isActive ? "text-cyan-300" : "text-white/70 hover:text-white"
                  }`}
                >
                  {item.label}
                </a>

                {/* Sliding active pill */}
                {isActive && (
                  <motion.div
                    layoutId="active-nav-pill"
                    className="absolute inset-0 bg-white/5 border border-white/10 rounded-full z-0 shadow-[0_0_15px_rgba(6,182,212,0.15)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}

                {/* Hover overlay pill */}
                {isHovered && !isActive && (
                  <motion.div
                    layoutId="hover-nav-pill"
                    className="absolute inset-0 bg-white/3 rounded-full z-0"
                    transition={{ type: "spring", stiffness: 400, damping: 35 }}
                  />
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </motion.header>
  );
}
