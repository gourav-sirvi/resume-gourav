"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SplashLoader from "@/components/SplashLoader";
import NeuralBackground from "@/components/NeuralBackground";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import SkillDashboard from "@/components/SkillDashboard";
import Projects from "@/components/Projects";
import Timeline from "@/components/Timeline";
import Experience from "@/components/Experience";
import TechSphere from "@/components/TechSphere";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import AIOrbAssistant from "@/components/AIOrbAssistant";
import Playground from "@/components/Playground";
import FloatObjectsContainer from "@/components/ThreeDModels";
import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <main className="relative min-h-screen bg-[#030014] text-white overflow-hidden flex flex-col items-center">
      <AnimatePresence mode="wait">
        {!isLoaded ? (
          <SplashLoader key="loader" onComplete={() => setIsLoaded(true)} />
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="w-full flex flex-col items-center"
          >
            {/* Global Interactive Canvas & Glows */}
            <NeuralBackground />
            <FloatObjectsContainer />

            {/* Global Pill Navbar */}
            <Navbar />

            {/* Floating Theme Toggle */}
            <ThemeToggle />

            {/* Core Sections */}
            <Hero />
            
            <div className="w-full relative">
              {/* Divider lines between large sections */}
              <div className="absolute top-0 left-12 right-12 h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
              <About />
            </div>

            <div className="w-full relative">
              <div className="absolute top-0 left-12 right-12 h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
              <SkillDashboard />
            </div>

            <div className="w-full relative">
              <div className="absolute top-0 left-12 right-12 h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
              <Projects />
            </div>

            <div className="w-full relative">
              <div className="absolute top-0 left-12 right-12 h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
              <Playground />
            </div>

            <div className="w-full relative">
              <div className="absolute top-0 left-12 right-12 h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
              <Timeline />
            </div>

            <div className="w-full relative">
              <div className="absolute top-0 left-12 right-12 h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
              <Experience />
            </div>

            <div className="w-full relative">
              <div className="absolute top-0 left-12 right-12 h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
              <TechSphere />
            </div>

            <div className="w-full relative">
              <div className="absolute top-0 left-12 right-12 h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
              <Contact />
            </div>

            {/* Footer */}
            <Footer />

            {/* Local Client-Side AI Agent Chat orb */}
            <AIOrbAssistant />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
