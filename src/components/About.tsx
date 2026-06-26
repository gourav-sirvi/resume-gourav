"use client";

import { motion, Variants } from "framer-motion";
import { Brain, Cpu, Smartphone, Cloud, Layers, CheckCircle } from "lucide-react";

interface AboutCard {
  title: string;
  icon: React.ReactNode;
  description: string;
  gradient: string;
}

const cards: AboutCard[] = [
  {
    title: "AI Developer",
    icon: <Brain className="w-8 h-8 text-purple-400" />,
    description: "Orchestrating workflows using LLMs (GPT, Gemini), prompt optimization, and Whisper API transcriptions to synthesize summaries and MCQ quizzes.",
    gradient: "from-purple-500/20 to-pink-500/5",
  },
  {
    title: "Flutter Developer",
    icon: <Smartphone className="w-8 h-8 text-cyan-400" />,
    description: "Designing cross-platform mobile apps featuring offline-first local SQLite caching, BLoC state controls, and role-based client layouts.",
    gradient: "from-cyan-500/20 to-blue-500/5",
  },
  {
    title: "Computer Vision",
    icon: <Cpu className="w-8 h-8 text-emerald-400" />,
    description: "Building touchless systems using hand-tracking landmark maps (MediaPipe/OpenCV) and pose validation algorithms (TensorFlow.js).",
    gradient: "from-emerald-500/20 to-teal-500/5",
  },
  {
    title: "Firebase Expert",
    icon: <Cloud className="w-8 h-8 text-amber-400" />,
    description: "Implementing cloud database schemas (Firestore), security rules, Firebase Authentication flows, and background file storage sync.",
    gradient: "from-amber-500/20 to-orange-500/5",
  },
  {
    title: "Next.js & React",
    icon: <Layers className="w-8 h-8 text-blue-400" />,
    description: "Crafting modern, responsive web apps using Next.js App Router, Tailwind utility frameworks, and Framer Motion animation sets.",
    gradient: "from-blue-500/20 to-indigo-500/5",
  },
  {
    title: "Problem Solver",
    icon: <CheckCircle className="w-8 h-8 text-rose-400" />,
    description: "Analyzing code pipelines to eliminate lag, scaling processing bottlenecks (e.g. audio chunking), and designing secure lock features.",
    gradient: "from-rose-500/20 to-red-500/5",
  },
];

export default function About() {
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section
      id="about"
      className="relative py-24 px-4 md:px-8 max-w-6xl w-full mx-auto z-10"
    >
      <div className="flex flex-col space-y-12">
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
            About Me
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            Combining Logic and Art
          </h3>
          <p className="max-w-2xl text-slate-400 text-sm md:text-base leading-relaxed">
            I am a B.Sc. IT student based in Umargaon, Gujarat. I specialize in building solutions that merge artificial intelligence, computer vision, and premium frontend UI design. I enjoy pushing limits of standard development to create tools that are highly visual, fully interactive, and genuinely useful.
          </p>
        </div>

        {/* Specialization Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {cards.map((card, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              className="interactive-card glass-card relative rounded-2xl p-6 overflow-hidden flex flex-col justify-between h-[220px]"
            >
              {/* Inner glowing hover sheet */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-0 hover:opacity-100 transition-opacity duration-500 -z-10`}
              />
              
              {/* Header: Icon & Glow spot */}
              <div className="flex items-center justify-between">
                <div className="p-3 bg-white/5 rounded-xl border border-white/10 shadow-inner">
                  {card.icon}
                </div>
                <div className="w-1.5 h-1.5 rounded-full bg-slate-800" />
              </div>

              {/* Title & Description */}
              <div className="space-y-2 mt-4">
                <h4 className="text-lg font-semibold text-white/95">{card.title}</h4>
                <p className="text-xs md:text-sm text-slate-400 font-light leading-relaxed">
                  {card.description}
                </p>
              </div>

              {/* Bottom corner light strip */}
              <div className="absolute bottom-0 left-6 right-6 h-[1.5px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
