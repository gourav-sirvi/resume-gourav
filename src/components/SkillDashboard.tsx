"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { resumeData, SkillDetail } from "../data/resumeData";
import { Sparkles, Calendar, BookOpen, Layers } from "lucide-react";

export default function SkillDashboard() {
  const [selectedSkill, setSelectedSkill] = useState<SkillDetail | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("AI / ML");

  const categories = resumeData.skills;

  const handleProjectClick = (projectId: string) => {
    const el = document.getElementById(projectId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      
      // Temporarily highlight the project card
      el.classList.add("ring-2", "ring-cyan-400", "scale-[1.02]");
      setTimeout(() => {
        el.classList.remove("ring-2", "ring-cyan-400", "scale-[1.02]");
      }, 2000);
    }
  };

  return (
    <section id="skills" className="relative py-24 px-4 md:px-8 max-w-6xl w-full mx-auto z-10">
      <div className="flex flex-col space-y-12">
        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
            Tech Dashboard
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            Interactive Skill Grid
          </h3>
          <p className="max-w-2xl text-slate-400 text-sm md:text-base">
            Click on any technology cell to inspect detailed project applications, training timelines, and core frameworks integrations.
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap justify-center gap-2 p-1 bg-white/5 border border-white/5 rounded-2xl max-w-lg mx-auto">
          {categories.map((cat) => {
            const isTabActive = activeCategory === cat.title;
            return (
              <button
                key={cat.title}
                onClick={() => {
                  setActiveCategory(cat.title);
                  setSelectedSkill(null); // Reset selection
                }}
                className={`relative px-4 py-2.5 rounded-xl text-xs md:text-sm font-semibold tracking-wide transition-colors cursor-pointer ${
                  isTabActive ? "text-cyan-300" : "text-slate-400 hover:text-white"
                }`}
              >
                {cat.title}
                {isTabActive && (
                  <motion.div
                    layoutId="active-skill-tab"
                    className="absolute inset-0 bg-white/5 border border-white/10 rounded-xl -z-10 shadow-[0_0_15px_rgba(6,182,212,0.1)]"
                    transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Grid: Clickable Skill Cells */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
            {categories
              .find((cat) => cat.title === activeCategory)
              ?.skills.map((skill) => {
                const isSelected = selectedSkill?.name === skill.name;
                return (
                  <motion.div
                    key={skill.name}
                    layoutId={`skill-cell-${skill.name}`}
                    onClick={() => setSelectedSkill(skill)}
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className={`relative p-4 rounded-xl border cursor-pointer glass-card text-center flex flex-col items-center justify-center space-y-2 h-[100px] select-none ${
                      isSelected
                        ? "border-cyan-400/50 shadow-[0_0_15px_rgba(6,182,212,0.15)] bg-white/10"
                        : "border-white/5 hover:border-white/15"
                    }`}
                  >
                    <div className="text-sm font-semibold text-white/95">{skill.name}</div>
                    
                    {/* Stars/Level Dots Indicator */}
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <div
                          key={i}
                          className={`w-1.5 h-1.5 rounded-full ${
                            i < skill.level ? "bg-cyan-400" : "bg-slate-800"
                          }`}
                        />
                      ))}
                    </div>
                  </motion.div>
                );
              })}
          </div>

          {/* Right Panel: Detail Panel (Slides or morphs open) */}
          <div className="lg:col-span-5 h-[340px] relative">
            <AnimatePresence mode="wait">
              {selectedSkill ? (
                <motion.div
                  key={selectedSkill.name}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full p-6 rounded-2xl glass-card border-white/10 relative overflow-hidden flex flex-col justify-between"
                >
                  {/* Glowing background halo */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-400/10 rounded-full blur-2xl pointer-events-none" />
                  
                  <div className="space-y-4">
                    {/* Header: Skill Name & Experience */}
                    <div className="flex items-start justify-between border-b border-white/5 pb-3">
                      <div>
                        <h4 className="text-xl font-bold text-white tracking-wide">
                          {selectedSkill.name}
                        </h4>
                        <div className="flex items-center gap-1.5 text-slate-400 text-xs mt-1">
                          <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                          <span>{selectedSkill.experienceYears} Experience</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-purple-400 font-semibold px-2 py-0.5 rounded bg-purple-500/10 border border-purple-500/20">
                        <Sparkles className="w-3 h-3" />
                        Level {selectedSkill.level}/5
                      </div>
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                      <div className="text-xs font-semibold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                        <BookOpen className="w-3 h-3" /> Description
                      </div>
                      <p className="text-xs md:text-sm text-slate-300 font-normal leading-relaxed">
                        {selectedSkill.description}
                      </p>
                    </div>
                  </div>

                  {/* Projects integration links */}
                  {selectedSkill.projectsUsedIn.length > 0 && (
                    <div className="space-y-2 border-t border-white/5 pt-4">
                      <div className="text-xs font-semibold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                        <Layers className="w-3 h-3" /> Projects Built
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {selectedSkill.projectsUsedIn.map((projId) => {
                          const projObj = resumeData.projects.find((p) => p.id === projId);
                          return (
                            <button
                              key={projId}
                              onClick={() => handleProjectClick(projId)}
                              className="text-xs px-2.5 py-1 rounded bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 hover:bg-cyan-500/20 transition-all cursor-pointer shadow-[0_0_10px_rgba(6,182,212,0.05)]"
                            >
                              {projObj ? projObj.title : projId}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="empty-state"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full h-full flex flex-col items-center justify-center border border-dashed border-white/10 rounded-2xl p-6 text-center text-slate-500"
                >
                  <Sparkles className="w-8 h-8 text-slate-600 mb-3 animate-pulse" />
                  <p className="text-sm">Select a technology node from the grid to reveal integrations and architectural features.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
