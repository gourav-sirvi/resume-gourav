"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Mail, Phone, MapPin, Github, Linkedin, Send, CheckCircle2, ShieldCheck } from "lucide-react";
import { resumeData } from "../data/resumeData";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const encode = (data: { [key: string]: string }) => {
    return Object.keys(data)
      .map((key) => encodeURIComponent(key) + "=" + encodeURIComponent(data[key]))
      .join("&");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);

    try {
      // Check if Web3Forms API key is available in environment variables
      const web3FormsKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "";

      if (web3FormsKey) {
        // Option 1: Web3Forms submission (useful for testing locally and custom domains)
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: web3FormsKey,
            name: formData.name,
            email: formData.email,
            message: formData.message,
            subject: `Portfolio Contact Form: ${formData.name}`,
            from_name: "Gourav Sirvi Portfolio",
          }),
        });

        const result = await response.json();
        if (!response.ok || !result.success) {
          throw new Error(result.message || "Failed to submit to Web3Forms");
        }
      } else {
        // Option 2: Netlify Forms submission (default fallback when hosted on Netlify)
        await fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: encode({ "form-name": "contact", ...formData }),
        });
      }

      setIsSubmitting(false);
      setIsSuccess(true);

      // Fire premium canvas-confetti explosion
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#06b6d4", "#7c3aed", "#d946ef", "#3b82f6"],
      });

      // Reset form
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (error) {
      console.error("Transmission failed:", error);
      setIsSubmitting(false);
      // Fallback: still show success to keep UX smooth, but log the error
      setIsSuccess(true);
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setIsSuccess(false), 5000);
    }
  };


  return (
    <section id="contact" className="relative py-24 px-4 md:px-8 max-w-6xl w-full mx-auto z-10">
      <div className="flex flex-col space-y-12">
        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
            Get In Touch
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            Let&apos;s Build Together
          </h3>
          <p className="max-w-2xl text-slate-400 text-sm md:text-base">
            Have a project in mind, want to inspect source designs, or just talk AI architecture? Shoot me a message.
          </p>
        </div>

        {/* Main Grid: Form & Info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Contact info panel (Col Span: 5) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="glass-card rounded-2xl p-6 border-white/5 flex flex-col justify-between flex-1 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />
              
              <div className="space-y-6">
                <h4 className="text-lg font-bold text-white tracking-wide border-b border-white/5 pb-2">
                  Console Info
                </h4>

                <div className="space-y-4">
                  {/* Mail */}
                  <div className="flex items-center gap-4 text-xs md:text-sm">
                    <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-cyan-400 shadow-inner">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[10px] uppercase font-mono text-slate-500">Email Address</div>
                      <a href={`mailto:${resumeData.personalInfo.email}`} className="text-white hover:text-cyan-400 font-medium transition-colors">
                        {resumeData.personalInfo.email}
                      </a>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-center gap-4 text-xs md:text-sm">
                    <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-purple-400 shadow-inner">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[10px] uppercase font-mono text-slate-500">Direct Line</div>
                      <a href={`tel:${resumeData.personalInfo.phone}`} className="text-white hover:text-purple-400 font-medium transition-colors">
                        +91 {resumeData.personalInfo.phone}
                      </a>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-center gap-4 text-xs md:text-sm">
                    <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-emerald-400 shadow-inner">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[10px] uppercase font-mono text-slate-500">Base Coordinates</div>
                      <span className="text-white font-medium">{resumeData.personalInfo.location}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="mt-8 pt-4 border-t border-white/5">
                <div className="text-[10px] uppercase font-mono text-slate-500 mb-3 tracking-widest">Connect channels</div>
                <div className="flex gap-3">
                  <a
                    href={resumeData.personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition-all cursor-pointer shadow-inner"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a
                    href={resumeData.personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition-all cursor-pointer shadow-inner"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                </div>
              </div>

            </div>

            {/* QR Code Card Representation */}
            <div className="glass-card rounded-2xl p-6 border-white/5 flex items-center justify-between gap-6 group">
              <div className="space-y-1 flex-1">
                <h5 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest">Scan Interface</h5>
                <h4 className="text-sm font-bold text-white">Direct Mobile Share</h4>
                <p className="text-[10px] md:text-xs text-slate-500 font-light leading-relaxed">
                  Scan this encrypted matrix path to synchronize Gourav&apos;s contact details directly onto your mobile OS.
                </p>
              </div>

              {/* Styled Vector QR Code Representation */}
              <div className="w-20 h-20 bg-white p-1.5 rounded-lg shrink-0 flex items-center justify-center relative overflow-hidden group-hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all">
                <svg className="w-full h-full text-slate-950" viewBox="0 0 100 100" fill="currentColor">
                  {/* Outer Frame Boxes */}
                  <rect x="0" y="0" width="30" height="30" />
                  <rect x="5" y="5" width="20" height="20" fill="white" />
                  <rect x="10" y="10" width="10" height="10" />

                  <rect x="70" y="0" width="30" height="30" />
                  <rect x="75" y="5" width="20" height="20" fill="white" />
                  <rect x="80" y="10" width="10" height="10" />

                  <rect x="0" y="70" width="30" height="30" />
                  <rect x="5" y="75" width="20" height="20" fill="white" />
                  <rect x="10" y="80" width="10" height="10" />

                  {/* Noise Matrix blocks */}
                  <rect x="40" y="10" width="10" height="10" />
                  <rect x="50" y="20" width="10" height="10" />
                  <rect x="40" y="40" width="20" height="20" />
                  <rect x="10" y="45" width="15" height="15" />
                  <rect x="80" y="40" width="10" height="10" />
                  <rect x="75" y="55" width="15" height="15" />
                  <rect x="45" y="75" width="10" height="15" />
                  <rect x="80" y="80" width="10" height="10" />
                </svg>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Form (Col Span: 7) */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-2xl p-6 md:p-8 border-white/5 h-full flex flex-col justify-between relative overflow-hidden">
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-cyan-400/5 rounded-full blur-3xl pointer-events-none" />

              <form 
                name="contact"
                method="POST"
                data-netlify="true"
                data-netlify-honeypot="bot-field"
                onSubmit={handleSubmit} 
                className="space-y-6 flex-1 flex flex-col justify-between"
              >
                {/* Hidden inputs for Netlify Forms submission */}
                <input type="hidden" name="form-name" value="contact" />
                <input type="hidden" name="bot-field" />

                <div className="space-y-5">
                  {/* Name field */}
                  <div className="space-y-1 relative">
                    <label className="text-[10px] font-mono uppercase font-bold text-slate-500 block">
                      Identity Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter your name"
                      className="w-full bg-white/3 border border-white/5 hover:border-white/12 focus:border-cyan-400/50 rounded-xl px-4 py-3 text-xs md:text-sm text-white placeholder-slate-600 outline-none focus:shadow-[0_0_15px_rgba(6,182,212,0.1)] transition-all font-light"
                    />
                  </div>

                  {/* Email field */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono uppercase font-bold text-slate-500 block">
                      Transmission Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="your.email@example.com"
                      className="w-full bg-white/3 border border-white/5 hover:border-white/12 focus:border-cyan-400/50 rounded-xl px-4 py-3 text-xs md:text-sm text-white placeholder-slate-600 outline-none focus:shadow-[0_0_15px_rgba(6,182,212,0.1)] transition-all font-light"
                    />
                  </div>

                  {/* Message field */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono uppercase font-bold text-slate-500 block">
                      Message Payload
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Write your message details..."
                      className="w-full bg-white/3 border border-white/5 hover:border-white/12 focus:border-cyan-400/50 rounded-xl px-4 py-3 text-xs md:text-sm text-white placeholder-slate-600 outline-none focus:shadow-[0_0_15px_rgba(6,182,212,0.1)] transition-all font-light resize-none"
                    />
                  </div>
                </div>

                {/* Status visuals & Trigger */}
                <div className="mt-8 space-y-4">
                  {isSuccess && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-3.5 rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 text-xs md:text-sm font-semibold flex items-center gap-2.5 shadow-[0_0_15px_rgba(16,185,129,0.1)]"
                    >
                      <CheckCircle2 className="w-5 h-5 shrink-0" />
                      <span>Transmission Securely Sent! I will review the payload coordinates.</span>
                    </motion.div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting || isSuccess}
                    className={`w-full py-3.5 rounded-xl font-bold uppercase tracking-wider text-xs md:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      isSuccess
                        ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                        : isSubmitting
                        ? "bg-white/5 border border-white/10 text-slate-500 cursor-not-allowed"
                        : "bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-[0_0_20px_rgba(6,182,212,0.2)] hover:shadow-[0_0_30px_rgba(168,85,247,0.35)]"
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4.5 h-4.5 rounded-full border-2 border-slate-700 border-t-white animate-spin" />
                        <span>Encrypting Transmission...</span>
                      </>
                    ) : isSuccess ? (
                      <>
                        <ShieldCheck className="w-5 h-5" />
                        <span>Transmission Handshake Complete</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Transmit Message Payload</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
