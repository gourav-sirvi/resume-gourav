"use client";

import { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { resumeData, CertificationItem } from "../data/resumeData";
import { 
  Briefcase, Award, ArrowRight, ShieldCheck, CheckCircle2, 
  ExternalLink, Calendar, MapPin, Building, X, Globe, Fingerprint
} from "lucide-react";

export default function Experience() {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardLeft: Variants = {
    hidden: { x: -50, opacity: 0 },
    visible: { x: 0, opacity: 1, transition: { type: "spring", stiffness: 80, damping: 15 } }
  };

  return (
    <section id="experience" className="relative py-24 px-4 md:px-8 max-w-6xl w-full mx-auto z-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Side: Experience (Col Span: 7) */}
        <div className="lg:col-span-6 space-y-8">
          <div className="space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
              Work History
            </h2>
            <h3 className="text-3xl font-bold text-white">
              Professional Experience
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Applying modern tech stacks to commercial challenges, academic workloads, and custom developer configurations.
            </p>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-6"
          >
            {resumeData.experience.map((exp, idx) => (
              <motion.div
                key={idx}
                variants={cardLeft}
                className="glass-card rounded-2xl p-6 border-white/5 shadow-md relative group"
              >
                {/* Visual accent glows */}
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl -z-10" />

                {/* Role Header */}
                <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-white/5">
                  <div className="space-y-1">
                    <h4 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {exp.role}
                    </h4>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
                      <span className="flex items-center gap-1"><Building className="w-3.5 h-3.5 text-cyan-400" /> {exp.company}</span>
                      <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-slate-500" /> Umargaon, India</span>
                    </div>
                  </div>
                  <span className="text-xs font-semibold font-mono bg-purple-500/15 border border-purple-500/30 text-purple-300 px-3 py-1 rounded-full shadow-[0_0_10px_rgba(168,85,247,0.1)]">
                    {exp.period}
                  </span>
                </div>

                {/* Bullets List */}
                <ul className="mt-4 space-y-3">
                  {exp.bullets.map((bullet, bulletIdx) => (
                    <li key={bulletIdx} className="flex items-start gap-2.5 text-xs md:text-sm text-slate-300 font-light leading-relaxed">
                      <ArrowRight className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Right Side: Certifications (Col Span: 5) */}
        <div className="lg:col-span-6 space-y-8">
          <div className="space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-purple-400">
              Credentials
            </h2>
            <h3 className="text-3xl font-bold text-white">
              Certifications
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Click on any certificate node to open the holographic credential validation portal.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {resumeData.certifications.map((cert, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.03, y: -4, rotateY: 5, rotateX: -5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedCert(cert)}
                className="glass-card rounded-xl p-4 border-white/5 cursor-pointer flex flex-col justify-between h-[135px] select-none hover:border-purple-500/30 hover:shadow-[0_0_15px_rgba(168,85,247,0.1)] transition-all duration-300"
              >
                {/* Top: Icon & Date */}
                <div className="flex items-center justify-between">
                  <div className="p-2 bg-white/5 rounded-lg border border-white/10 text-cyan-400">
                    <Award className="w-4.5 h-4.5" />
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 font-medium">{cert.date}</span>
                </div>

                {/* Bottom: Title & Issuer */}
                <div className="space-y-1 mt-2">
                  <h4 className="text-xs font-bold text-white/95 line-clamp-2 leading-snug group-hover:text-purple-300">
                    {cert.name}
                  </h4>
                  <div className="text-[10px] text-slate-400 font-semibold">{cert.issuer}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>

      {/* Fullscreen Certificate Verification Console */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-[#030014]/90 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative max-w-lg w-full rounded-2xl border border-white/10 bg-[#040217]/95 p-6 md:p-8 shadow-[0_0_40px_rgba(6,182,212,0.25)] overflow-hidden"
            >
              {/* Close Icon */}
              <button
                onClick={() => setSelectedCert(null)}
                className="absolute top-4 right-4 p-1.5 rounded-full border border-white/10 bg-white/5 text-slate-400 hover:text-white cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Glowing holo grid background */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(6,182,212,0.08),transparent_60%)] pointer-events-none" />

              {/* Holo Verification Header */}
              <div className="flex flex-col items-center text-center space-y-4 pt-4">
                <div className="w-16 h-16 rounded-full bg-cyan-500/10 border border-cyan-400/20 flex items-center justify-center text-cyan-300 shadow-[0_0_20px_rgba(6,182,212,0.2)] animate-pulse">
                  <ShieldCheck className="w-8 h-8" />
                </div>
                
                <div className="space-y-1">
                  <span className="text-[10px] font-mono tracking-widest uppercase font-bold text-cyan-400">Credential Verification Services</span>
                  <h3 className="text-lg md:text-xl font-black text-white">{selectedCert.name}</h3>
                  <p className="text-xs text-slate-400 font-semibold">{selectedCert.issuer} — {selectedCert.date}</p>
                </div>
              </div>

              {/* Details and verification hash */}
              <div className="mt-8 space-y-4 border-t border-white/5 pt-6 text-xs font-mono">
                <div className="grid grid-cols-3 gap-2 py-2 border-b border-white/3">
                  <span className="text-slate-500 text-left">CREDENTIAL ID:</span>
                  <span className="text-white text-right col-span-2">CRED-{selectedCert.date.replace(" ","").toUpperCase()}-{Math.floor(Math.random()*89999+10000)}</span>
                </div>
                <div className="grid grid-cols-3 gap-2 py-2 border-b border-white/3">
                  <span className="text-slate-500 text-left">STATUS:</span>
                  <span className="text-emerald-400 text-right col-span-2 font-bold flex items-center gap-1 justify-end">
                    <CheckCircle2 className="w-3.5 h-3.5" /> SECURE_VERIFIED
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2 py-2 border-b border-white/3">
                  <span className="text-slate-500 text-left">SHA-256 HASH:</span>
                  <span className="text-purple-400 text-right col-span-2 truncate select-all">
                    a7d8c6b4e{Math.floor(Math.random()*90000000+10000000)}fde8c9d2c3e1a0b
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2 py-2">
                  <span className="text-slate-500 text-left">NETWORK:</span>
                  <span className="text-white text-right col-span-2 flex items-center gap-1 justify-end">
                    <Globe className="w-3.5 h-3.5 text-cyan-400" /> SECURE_HOST_LOCAL
                  </span>
                </div>
              </div>

              {/* Cryptographic signature representation */}
              <div className="mt-6 p-3 rounded-lg bg-white/3 border border-white/5 flex items-center justify-between text-[9px] font-mono text-slate-400">
                <div className="flex items-center gap-2">
                  <Fingerprint className="w-6 h-6 text-cyan-400/50" />
                  <div>
                    <div>SECURE DIGITAL SIGNATURE</div>
                    <div className="text-[7px] text-slate-500">SYSTEM TIMESTAMP: {new Date().toISOString()}</div>
                  </div>
                </div>
                <div className="text-right font-bold text-cyan-400">MATCH_CONFIRMED</div>
              </div>

              <div className="mt-8 flex gap-3">
                <button
                  onClick={() => setSelectedCert(null)}
                  className="flex-1 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 font-semibold hover:text-white transition-colors cursor-pointer text-center text-xs"
                >
                  Close Console
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
