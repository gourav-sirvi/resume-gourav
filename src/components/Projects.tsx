"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { resumeData, Project } from "../data/resumeData";
import { 
  Github, ExternalLink, Mic, Eye, Dumbbell, ShieldAlert,
  ChevronRight, Server, CheckCircle2, AlertTriangle, Play, Pause, X
} from "lucide-react";

export default function Projects() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="relative py-24 px-4 md:px-8 max-w-6xl w-full mx-auto z-10">
      <div className="flex flex-col space-y-12">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
            Featured Projects
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            Demonstrative Prototypes
          </h3>
          <p className="max-w-2xl text-slate-400 text-sm md:text-base">
            These project cards contain interactive simulations demonstrating their internal logic. Hover to trigger active workflows, or click to open technical architecture specs.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {resumeData.projects.map((project) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              onOpen={() => setActiveProject(project)} 
            />
          ))}
        </div>

        {/* Expanded Exploded View Modal */}
        <AnimatePresence>
          {activeProject && (
            <ProjectModal 
              project={activeProject} 
              onClose={() => setActiveProject(null)} 
            />
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ==============================================
   PROJECT CARD ELEMENT (Mini Experiences)
   ============================================== */
interface ProjectCardProps {
  project: Project;
  onOpen: () => void;
}

function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [airMouseCoords, setAirMouseCoords] = useState({ x: 50, y: 50 });
  const [taskLockReps, setTaskLockReps] = useState(0);
  const [isAppLocked, setIsAppLocked] = useState(true);

  // AirMouse tracking coords relative to card
  const handleMouseMoveAirMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setAirMouseCoords({ x, y });
  };

  return (
    <motion.div
      id={project.id}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onOpen}
      whileHover={{ y: -8 }}
      className="glass-card relative rounded-2xl p-6 overflow-hidden flex flex-col justify-between h-[380px] border-white/5 cursor-pointer z-10 interactive-card transition-all duration-300"
    >
      {/* 3D Light Shimmer */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/3 to-transparent pointer-events-none -z-10" />

      {/* 1. Project Specific Visual Demonstrator (Top Half) */}
      <div className="h-[150px] relative w-full rounded-xl bg-slate-950/60 border border-white/5 overflow-hidden flex items-center justify-center">
        
        {/* Smart Mic Pro Waveforms */}
        {project.id === "smart-mic-pro" && (
          <div className="flex items-end justify-center gap-1.5 h-16 w-full px-8">
            {[...Array(9)].map((_, i) => (
              <motion.div
                key={i}
                className="w-1.5 bg-gradient-to-t from-cyan-400 to-purple-500 rounded-full"
                animate={isHovered ? {
                  height: [12, ((i * 13) % 40) + 15, 12]
                } : {
                  height: 12
                }}
                transition={{
                  duration: 0.8 + i * 0.1,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            ))}
            <Mic className={`absolute top-4 right-4 w-5 h-5 transition-colors duration-300 ${isHovered ? "text-cyan-400" : "text-white/30"}`} />
          </div>
        )}

        {/* AirMouse Gesture Grid Tracker */}
        {project.id === "air-mouse-ai" && (
          <div 
            onMouseMove={handleMouseMoveAirMouse}
            className="w-full h-full relative flex items-center justify-center overflow-hidden"
          >
            {/* Background scanner radar coordinates */}
            <div className="absolute inset-0 grid grid-cols-6 grid-rows-4 opacity-15">
              {[...Array(24)].map((_, i) => (
                <div key={i} className="border-[0.5px] border-dashed border-cyan-400" />
              ))}
            </div>

            {/* Neural landmark hand overlay tracing coordinates */}
            {isHovered ? (
              <svg className="w-full h-full absolute inset-0 z-10 pointer-events-none">
                {/* Index Tip Dot */}
                <circle cx={`${airMouseCoords.x}%`} cy={`${airMouseCoords.y}%`} r="6" fill="#06b6d4" className="animate-pulse" />
                {/* Simulated joint connections */}
                <line x1={`${airMouseCoords.x}%`} y1={`${airMouseCoords.y}%`} x2={`${airMouseCoords.x - 10}%`} y2={`${airMouseCoords.y + 12}%`} stroke="#a855f7" strokeWidth="1.5" />
                <circle cx={`${airMouseCoords.x - 10}%`} cy={`${airMouseCoords.y + 12}%`} r="4" fill="#a855f7" />
                <line x1={`${airMouseCoords.x - 10}%`} y1={`${airMouseCoords.y + 12}%`} x2={`${airMouseCoords.x - 5}%`} y2={`${airMouseCoords.y + 25}%`} stroke="#a855f7" strokeWidth="1.5" />
                <circle cx={`${airMouseCoords.x - 5}%`} cy={`${airMouseCoords.y + 25}%`} r="4" fill="#a855f7" />
                {/* Wrist Joint Anchor */}
                <line x1={`${airMouseCoords.x - 5}%`} y1={`${airMouseCoords.y + 25}%`} x2="50%" y2="85%" stroke="#6366f1" strokeWidth="1.5" />
                <circle cx="50%" cy="85%" r="5" fill="#6366f1" />
              </svg>
            ) : (
              <Eye className="w-8 h-8 text-white/20" />
            )}
            <div className="absolute top-4 right-4 text-[10px] uppercase font-mono tracking-widest text-cyan-400/40">MediaPipe HUD</div>
          </div>
        )}

        {/* Task Lock Blocked Apps Toggle */}
        {project.id === "task-lock" && (
          <div className="w-full h-full p-4 flex flex-col items-center justify-center gap-3">
            <div className="flex gap-4 items-center">
              {/* YouTube App Card */}
              <div className={`p-2.5 rounded-lg border text-center transition-all ${isAppLocked ? "bg-slate-900/80 border-rose-500/20 text-rose-400/50 grayscale" : "bg-rose-500/10 border-rose-500/30 text-rose-400"}`}>
                <span className="text-[10px] font-mono font-bold tracking-widest uppercase">YouTube</span>
              </div>
              
              {/* Lock Icon toggle */}
              <motion.button
                onClick={(e) => {
                  e.stopPropagation();
                  if (taskLockReps >= 10) {
                    setIsAppLocked(!isAppLocked);
                  }
                }}
                className={`p-2 rounded-full border cursor-pointer transition-all ${isAppLocked ? "bg-red-500/10 border-red-500/30 text-red-400" : "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"}`}
                whileTap={{ scale: 0.9 }}
              >
                {isAppLocked ? <ShieldAlert className="w-5 h-5" /> : <CheckCircle2 className="w-5 h-5" />}
              </motion.button>

              {/* Discord App Card */}
              <div className={`p-2.5 rounded-lg border text-center transition-all ${isAppLocked ? "bg-slate-900/80 border-indigo-500/20 text-indigo-400/50 grayscale" : "bg-indigo-500/10 border-indigo-500/30 text-indigo-400"}`}>
                <span className="text-[10px] font-mono font-bold tracking-widest uppercase">Discord</span>
              </div>
            </div>

            {/* Rep Counter Simulator */}
            <div className="flex items-center gap-3 bg-white/3 border border-white/5 px-3 py-1 rounded-full text-xs">
              <Dumbbell className="w-3.5 h-3.5 text-cyan-400 animate-bounce" />
              <span className="font-mono text-slate-300">Squats: {taskLockReps} / 10</span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setTaskLockReps((prev) => {
                    const next = prev >= 10 ? 0 : prev + 1;
                    if (next === 10) {
                      setIsAppLocked(false);
                    } else if (next === 0) {
                      setIsAppLocked(true);
                    }
                    return next;
                  });
                }}
                className="text-[10px] bg-cyan-400/20 hover:bg-cyan-400/35 border border-cyan-400/30 px-2 py-0.5 rounded text-cyan-300 transition-colors pointer-events-auto cursor-pointer"
              >
                Simulate Rep
              </button>
            </div>
          </div>
        )}

        {/* Editorial Portfolio Card Visual */}
        {project.id === "editorial-portfolio" && (
          <div className="w-full h-full relative flex items-center justify-center overflow-hidden bg-slate-950/80">
            {/* Broadsheet paper grid overlay */}
            <div className="absolute inset-4 border border-white/5 bg-white/2 rounded p-3 flex flex-col justify-between font-serif opacity-30 select-none">
              <div className="border-b border-white/10 pb-1 flex justify-between items-center text-[7px] tracking-wider uppercase">
                <span>Solano Gazette</span>
                <span>Issue #12</span>
              </div>
              <div className="flex-1 flex gap-2 mt-2">
                <div className="flex-1 border-r border-white/5 pr-1 text-[5px] leading-tight space-y-1">
                  <div className="font-bold text-[8px] leading-none mb-1">MIRA SOLANO</div>
                  <div>Editorial Photographer showcase. Award-winning portfolio combinations.</div>
                </div>
                <div className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center relative rounded overflow-hidden">
                  <div className="w-6 h-6 rounded-full border border-cyan-400/40 flex items-center justify-center">
                    <div className="w-3 h-3 rounded-full border border-dashed border-cyan-400/60 animate-spin" />
                  </div>
                </div>
              </div>
            </div>

            {/* Hover Camera Shutter overlay */}
            {isHovered && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute inset-0 bg-slate-950/90 flex flex-col items-center justify-center gap-2"
              >
                <div className="relative w-12 h-12 rounded-full border-2 border-cyan-400 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.4)]">
                  {[...Array(6)].map((_, i) => (
                    <div 
                      key={i}
                      className="absolute w-6 h-[1.5px] bg-cyan-400/60 origin-left"
                      style={{
                        transform: `rotate(${i * 60}deg) translate(6px, 0)`
                      }}
                    />
                  ))}
                  <div className="w-4 h-4 bg-cyan-400 rounded-full animate-ping" />
                </div>
                <span className="text-[8px] font-mono tracking-widest text-cyan-400 uppercase">Shutter Active</span>
              </motion.div>
            )}
          </div>
        )}
      </div>

      {/* 2. Title & Tech Description (Bottom Half) */}
      <div className="space-y-4 mt-4">
        <div>
          <h4 className="text-xl font-bold text-white/95">{project.title}</h4>
          <p className="text-xs text-cyan-400/90 font-medium tracking-wide mt-0.5">{project.tagline}</p>
        </div>

        <p className="text-xs md:text-sm text-slate-400 font-light leading-relaxed line-clamp-2">
          {project.description[0]}
        </p>

        {/* Tech Badges */}
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 3).map((tech) => (
            <span 
              key={tech} 
              className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-slate-300"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 3 && (
            <span className="text-[10px] font-mono px-2 py-0.5 rounded text-slate-500">
              +{project.techStack.length - 3} more
            </span>
          )}
        </div>
      </div>
      
      {/* Click indicator arrow */}
      <div className="flex items-center gap-1 text-xs text-cyan-400/70 group-hover:text-cyan-400 mt-2 font-semibold">
        Inspect System Console <ChevronRight className="w-3.5 h-3.5" />
      </div>
    </motion.div>
  );
}

/* ==============================================
   FULLSCREEN EXPLODED CONSOLE MODAL
   ============================================== */
interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [isPlayingDemo, setIsPlayingDemo] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-[#030014]/90 backdrop-blur-xl overflow-y-auto"
    >
      <motion.div
        initial={{ scale: 0.95, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 30 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="relative max-w-4xl w-full rounded-3xl border border-white/10 bg-[#030014]/95 p-6 md:p-8 shadow-[0_0_50px_rgba(120,119,198,0.2)] overflow-hidden max-h-[90vh] overflow-y-auto"
      >
        {/* Absolute Background glows */}
        <div className="absolute top-0 left-0 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-48 h-48 bg-cyan-400/10 rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full border border-white/10 bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer transition-colors z-50"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
          
          {/* Left Column: Visual demo and specs (Col Span: 7) */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h3 className="text-2xl md:text-3xl font-extrabold text-white">{project.title}</h3>
              <p className="text-xs md:text-sm text-cyan-400 uppercase tracking-widest mt-1 font-semibold">{project.tagline}</p>
            </div>

            {/* Simulated Demo Window */}
            <div className="relative aspect-video rounded-2xl border border-white/10 bg-slate-950 overflow-hidden flex flex-col justify-between">
              
              {/* Header bar */}
              <div className="flex items-center justify-between px-4 py-2 border-b border-white/5 bg-white/3 text-[10px] font-mono text-slate-500">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                </div>
                <span>CONPROT.SYS // SIMULATOR</span>
                <span className="text-cyan-400/60">LIVE</span>
              </div>

              {/* Demo Content */}
              <div className="flex-1 flex flex-col items-center justify-center p-6 relative">
                {isPlayingDemo ? (
                  // Active Playing Content
                  <div className="text-center space-y-4 w-full">
                    {project.id === "smart-mic-pro" && (
                      <div className="space-y-3">
                        <div className="text-xs font-mono text-slate-400">Speech Feed: &ldquo;Hello students, today we are going to study neural network layouts...&rdquo;</div>
                        <div className="flex justify-center gap-1 h-12 items-end">
                          {[...Array(16)].map((_, i) => (
                            <motion.div
                              key={i}
                              className="w-1 bg-cyan-400 rounded-full"
                              animate={{ height: [4, ((i * 17) % 24) + 12, 4] }}
                              transition={{ duration: 0.5 + i * 0.05, repeat: Infinity }}
                            />
                          ))}
                        </div>
                        <div className="text-[10px] font-mono text-purple-400 animate-pulse bg-purple-500/10 py-1 rounded inline-block px-3">Gemini building lecture summary PDF...</div>
                      </div>
                    )}

                    {project.id === "air-mouse-ai" && (
                      <div className="space-y-2">
                        <div className="text-[10px] font-mono text-emerald-400 border border-emerald-500/30 bg-emerald-500/5 p-2 rounded max-w-xs mx-auto">
                          [CV_PROC] Landmarks loaded.
                          <br />
                          Gesture: INDEX_PINCH (Trigger Click)
                        </div>
                        <div className="w-12 h-12 border border-dashed border-cyan-400 rounded-full mx-auto flex items-center justify-center">
                          <div className="w-4 h-4 bg-cyan-400 rounded-full animate-ping" />
                        </div>
                      </div>
                    )}

                    {project.id === "task-lock" && (
                      <div className="space-y-2">
                        <div className="text-xs font-mono text-slate-400">Checking webcam frame...</div>
                        <div className="w-16 h-16 border border-white/10 rounded-xl bg-slate-900 mx-auto flex items-center justify-center relative">
                          <Dumbbell className="w-8 h-8 text-cyan-400 animate-bounce" />
                          <div className="absolute bottom-1 right-2 text-[9px] font-mono text-slate-500">Movenet</div>
                        </div>
                        <div className="text-xs font-semibold text-emerald-400">Pushup detected! Form: 98% CORRECT</div>
                      </div>
                    )}

                    {project.id === "editorial-portfolio" && (
                      <div className="space-y-3">
                        <div className="text-xs font-mono text-slate-400">Loading BroadSheet Theme / DarkRoom modules...</div>
                        <div className="w-32 h-20 border border-white/10 rounded-xl bg-slate-900 mx-auto flex items-center justify-center relative overflow-hidden">
                          <div className="absolute inset-2 flex flex-col justify-between font-serif opacity-40 text-[5px] leading-tight text-slate-400">
                            <div className="border-b border-white/10 pb-1 text-center font-bold tracking-wider text-[6px]">THE MIRA EDITORIAL</div>
                            <div className="flex-1 flex gap-1.5 mt-1">
                              <div className="flex-1 space-y-1">
                                <div className="h-1 bg-white/20 w-3/4 rounded" />
                                <div className="h-1 bg-white/10 w-full rounded" />
                                <div className="h-1 bg-white/10 w-5/6 rounded" />
                              </div>
                              <div className="w-7 h-7 bg-white/5 rounded border border-white/10 flex items-center justify-center">
                                <div className="w-3 h-3 rounded-full border border-cyan-400/40 flex items-center justify-center">
                                  <div className="w-1 h-1 bg-cyan-400 rounded-full animate-pulse" />
                                </div>
                              </div>
                            </div>
                          </div>
                          <motion.div 
                            className="absolute inset-0 bg-slate-950/80 flex items-center justify-center"
                            animate={{
                              scale: [1, 0, 1],
                              opacity: [0.95, 0, 0.95]
                            }}
                            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                          >
                            <span className="text-[7px] font-mono text-cyan-400 tracking-widest uppercase">Shutter</span>
                          </motion.div>
                        </div>
                        <div className="text-xs font-semibold text-purple-400">Layout mode: Broadsheet (Light Grid cached)</div>
                      </div>
                    )}
                  </div>
                ) : (
                  // Overlay to start playing
                  <button
                    onClick={() => setIsPlayingDemo(true)}
                    className="flex flex-col items-center gap-3 text-slate-400 hover:text-white cursor-pointer group"
                  >
                    <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 group-hover:bg-cyan-500/10 group-hover:border-cyan-400/40 transition-all duration-300">
                      <Play className="w-6 h-6 text-cyan-400 translate-x-0.5" />
                    </div>
                    <span className="text-xs font-mono uppercase tracking-widest font-bold">Launch Interactive Simulation</span>
                  </button>
                )}
              </div>

              {/* Control panel */}
              {isPlayingDemo && (
                <div className="flex justify-center p-3 border-t border-white/5 bg-slate-950">
                  <button
                    onClick={() => setIsPlayingDemo(false)}
                    className="flex items-center gap-1.5 text-[10px] font-mono uppercase font-bold text-rose-400 bg-rose-500/10 px-3 py-1 rounded cursor-pointer border border-rose-500/20 hover:bg-rose-500/20 transition-colors"
                  >
                    <Pause className="w-3.5 h-3.5" /> Pause simulation
                  </button>
                </div>
              )}
            </div>

            {/* Detailed Description */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Project Overview</h4>
              {project.description.map((p, idx) => (
                <p key={idx} className="text-xs md:text-sm text-slate-300 font-light leading-relaxed">
                  {p}
                </p>
              ))}
            </div>

            {/* Technical Challenges */}
            <div className="space-y-3 border-t border-white/5 pt-4">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-yellow-500" /> Key Technical Challenges Resolved
              </h4>
              <div className="space-y-3">
                {project.challenges.map((challenge, idx) => {
                  const [title, desc] = challenge.split(":");
                  return (
                    <div key={idx} className="p-3.5 rounded-xl bg-yellow-500/5 border border-yellow-500/15">
                      <div className="text-xs md:text-sm font-semibold text-yellow-400">{title}</div>
                      <div className="text-[11px] md:text-xs text-slate-400 font-light mt-1 leading-relaxed">{desc}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Architecture & Tech Stack (Col Span: 5) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Tech Stack List */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Stack Integrations</h4>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span 
                    key={tech} 
                    className="text-xs font-mono px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white/90 shadow-inner"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Features check-grid */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Core Functionalities</h4>
              <ul className="space-y-2.5">
                {project.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-300 font-light leading-relaxed">
                    <CheckCircle2 className="w-4.5 h-4.5 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Architecture specs map */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                <Server className="w-4 h-4 text-purple-400" /> Pipeline Architecture
              </h4>
              <div className="border border-white/5 rounded-2xl bg-slate-950/60 p-4 space-y-3">
                {project.architecture.map((layer, idx) => {
                  const [name, desc] = layer.split(":");
                  return (
                    <div key={idx} className="relative pl-4 border-l-2 border-purple-500/30 last:border-0 pb-3 last:pb-0">
                      {/* Circle anchor */}
                      <div className="absolute top-1 -left-[5.5px] w-2.5 h-2.5 rounded-full bg-purple-500" />
                      <div className="text-[11px] md:text-xs font-bold text-white/90 leading-none">{name}</div>
                      <div className="text-[10px] md:text-[11px] text-slate-400 font-light mt-1.5 leading-relaxed">{desc}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Repository Links */}
            <div className="flex gap-4 pt-4 border-t border-white/5">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:text-white transition-all text-xs font-semibold uppercase tracking-wider cursor-pointer"
              >
                <Github className="w-4 h-4" /> GitHub Repository
              </a>
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 hover:bg-cyan-500/20 text-cyan-300 transition-all text-xs font-semibold uppercase tracking-wider cursor-pointer"
                >
                  <ExternalLink className="w-4 h-4" /> Live Demo
                </a>
              )}
            </div>

          </div>

        </div>
      </motion.div>
    </motion.div>
  );
}
