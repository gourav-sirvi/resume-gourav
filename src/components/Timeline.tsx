"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { GraduationCap, Award, Briefcase, Calendar } from "lucide-react";

interface TimelineEvent {
  year: string;
  title: string;
  subtitle: string;
  category: "education" | "project" | "certification";
  description: string;
  icon: React.ReactNode;
}

const timelineEvents: TimelineEvent[] = [
  {
    year: "Jun 2026",
    title: "B.Sc. IT Graduation",
    subtitle: "St. John College, Palghar",
    category: "education",
    description: "Completed undergraduate degree in Information Technology with a final CGPI of 7.82/10, focusing on database architectures, programming principles, and front-end layouts.",
    icon: <GraduationCap className="w-5 h-5" />,
  },
  {
    year: "Jun 2026",
    title: "Cybersecurity & Professional Networking Certs",
    subtitle: "HP LIFE / HP Foundation",
    category: "certification",
    description: "Acquired certifications in Introduction to Cybersecurity Awareness and Professional Networking for Career Growth to support enterprise app deployments.",
    icon: <Award className="w-5 h-5" />,
  },
  {
    year: "Aug 2025",
    title: "AI Business & Beginners Certifications",
    subtitle: "HP LIFE / HP Foundation",
    category: "certification",
    description: "Earned academic certifications in AI for Business Professionals and AI for Beginners, structuring expertise in prompt engineering and model workflows.",
    icon: <Award className="w-5 h-5" />,
  },
  {
    year: "2024 – 2025",
    title: "AI Prototypes Construction",
    subtitle: "Notemic Pro & AirMouse AI & Task Lock",
    category: "project",
    description: "Built three AI-heavy prototypes focusing on speech translation API optimization, gesture CV modeling pipelines, and MoveNet fitness trackers.",
    icon: <Briefcase className="w-5 h-5" />,
  },
  {
    year: "Mar 2024",
    title: "Certified Python Developer",
    subtitle: "W3Schools Professional Level",
    category: "certification",
    description: "Passed Python Developer certification verifying language principles, data handling algorithms, and functional computing paradigms.",
    icon: <Award className="w-5 h-5" />,
  },
  {
    year: "2023",
    title: "HSC (Computer Science)",
    subtitle: "MBBI College, Umargaon",
    category: "education",
    description: "Completed Higher Secondary Certificate with computer science track, scoring 64% marks and laying foundations in C/C++ programming.",
    icon: <GraduationCap className="w-5 h-5" />,
  },
];

export default function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section
      id="timeline"
      className="relative py-24 px-4 md:px-8 max-w-5xl w-full mx-auto z-10 overflow-hidden"
    >
      <div className="flex flex-col space-y-12">
        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
            Timeline
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            Milestones & Achievements
          </h3>
          <p className="max-w-2xl text-slate-400 text-sm md:text-base">
            A chronological timeline tracking B.Sc. IT academics, professional AI/Python certifications, and software prototype deployments.
          </p>
        </div>

        {/* Vertical Timeline Structure */}
        <div ref={containerRef} className="relative w-full mt-12">
          
          {/* Central Glowing Line (hidden on tiny screens, aligned left on mobile) */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-white/5 -translate-x-1/2 pointer-events-none" />
          
          {/* Animated Glowing Fill Line */}
          <motion.div
            style={{ scaleY, originY: 0 }}
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-cyan-400 via-purple-500 to-pink-500 -translate-x-1/2 origin-top shadow-[0_0_15px_rgba(6,182,212,0.5)] pointer-events-none"
          />

          {/* Timeline Cards */}
          <div className="space-y-12 relative">
            {timelineEvents.map((event, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={idx}
                  className={`flex flex-col md:flex-row items-start ${
                    isEven ? "md:flex-row-reverse" : ""
                  } relative`}
                >
                  {/* Timeline Anchor Node */}
                  <div className="absolute left-4 md:left-1/2 top-1.5 -translate-x-1/2 z-20 flex items-center justify-center w-8 h-8 rounded-full border border-cyan-400/40 bg-slate-950 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
                    {event.icon}
                  </div>

                  {/* Spacer for MD screens to align cards */}
                  <div className="hidden md:block w-1/2" />

                  {/* Timeline Event Card */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ type: "spring", damping: 20, stiffness: 100 }}
                    className="w-full md:w-[45%] pl-12 md:pl-0 md:px-6 relative z-10"
                  >
                    <div className="glass-card rounded-2xl p-6 border-white/5 shadow-lg relative group">
                      
                      {/* Hover glowing capsule */}
                      <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl -z-10" />

                      {/* Header */}
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-white/5">
                        <span className="text-xs font-mono font-bold text-cyan-300 bg-cyan-400/10 px-2 py-0.5 rounded border border-cyan-400/20 shadow-[0_0_10px_rgba(6,182,212,0.1)]">
                          {event.year}
                        </span>
                        <div className="text-[10px] uppercase font-mono tracking-widest text-slate-500 flex items-center gap-1">
                          <Calendar className="w-3 h-3" /> {event.category}
                        </div>
                      </div>

                      {/* Content */}
                      <div className="mt-4 space-y-2">
                        <h4 className="text-base md:text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                          {event.title}
                        </h4>
                        <h5 className="text-xs font-semibold text-slate-400">
                          {event.subtitle}
                        </h5>
                        <p className="text-xs md:text-sm text-slate-400 leading-relaxed font-light mt-2">
                          {event.description}
                        </p>
                      </div>

                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
