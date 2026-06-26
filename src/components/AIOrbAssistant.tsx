"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, MessageSquare, X, Send, Download, Phone, Layers, HelpCircle } from "lucide-react";
import { resumeData } from "../data/resumeData";

interface Message {
  sender: "user" | "ai";
  text: string;
  actions?: { label: string; actionType: "scroll" | "download" | "action"; target: string }[];
}

export default function AIOrbAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "ai",
      text: "AI OS Console ready.\n\n> Hello Human. How may I help?",
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll chat to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleAction = (type: "scroll" | "download" | "action", target: string) => {
    if (type === "scroll") {
      setIsOpen(false);
      const el = document.getElementById(target);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        el.classList.add("ring-2", "ring-cyan-400", "scale-[1.01]");
        setTimeout(() => el.classList.remove("ring-2", "ring-cyan-400", "scale-[1.01]"), 2000);
      }
    } else if (type === "download") {
      const a = document.createElement("a");
      a.href = target;
      a.download = "Gourav_Sirvi_Resume.pdf";
      a.click();
    }
  };

  const processResponse = (userText: string) => {
    setIsTyping(true);
    const query = userText.toLowerCase().trim();
    
    let replyText = "";
    let actions: Message["actions"] = [];

    if (query.includes("smart mic") || query.includes("smartmic") || query.includes("notemic") || query.includes("note") || query.includes("summary")) {
      replyText = "Notemic Pro (formerly Smart Mic Pro) is an AI-powered EdTech app built using Flutter and Firebase. It captures live lectures, transcribes them using Whisper API, and integrates with Gemini to automatically generate formatted notes and MCQ tests. It features offline caching and background synchronization.";
      actions = [{ label: "Inspect Notemic Pro", actionType: "scroll", target: "smart-mic-pro" }];
    } else if (query.includes("air mouse") || query.includes("airmouse") || query.includes("gesture") || query.includes("virtual mouse")) {
      replyText = "AirMouse AI is a computer vision application coded in Python using MediaPipe and OpenCV. It tracks 21 hand landmarks using basic webcams to translate gestures (pinch, drag-and-drop, scroll) into system-level mouse commands, avoiding the need for hardware.";
      actions = [{ label: "Inspect AirMouse AI", actionType: "scroll", target: "air-mouse-ai" }];
    } else if (query.includes("task lock") || query.includes("tasklock") || query.includes("workout") || query.includes("fitness")) {
      replyText = "Task Lock is a productivity blocker built in Electron, React, and Vite. It utilizes webcam-based TensorFlow.js (MoveNet) pose estimation to restrict access to distracting desktop software (like games or browsers) until fitness rep milestones are completed.";
      actions = [{ label: "Inspect Task Lock", actionType: "scroll", target: "task-lock" }];
    } else if (query.includes("technolog") || query.includes("skill") || query.includes("know") || query.includes("stack") || query.includes("framework")) {
      replyText = "Gourav's tech stack centers on Dart/Flutter for mobile, Python for machine learning pipelines, and Next.js/Tailwind for front-end web design. His back-end relies on Firebase cloud databases and serverless auth configurations.";
      actions = [{ label: "View Tech Dashboard", actionType: "scroll", target: "skills" }];
    } else if (query.includes("resume") || query.includes("cv") || query.includes("download")) {
      replyText = "Certainly. You can download Gourav's detailed PDF resume using the floating trigger in the Hero section or by clicking the action button below.";
      actions = [{ label: "Download PDF Resume", actionType: "download", target: resumeData.personalInfo.resumeUrl }];
    } else if (query.includes("contact") || query.includes("email") || query.includes("phone") || query.includes("hire") || query.includes("connect")) {
      replyText = "You can contact Gourav Sirvi via email at gourav.sirvi.work@gmail.com or call him directly at +91 8200179756. You can also send a message using the interactive contact form on this website.";
      actions = [{ label: "Scroll to Contact", actionType: "scroll", target: "contact" }];
    } else {
      replyText = "I parsed your query but couldn't locate a precise match. I can help with details about: Notemic Pro, AirMouse AI, Task Lock, Gourav's tech skills list, resume downloads, or his contact information. Try clicking one of the quick suggestions below.";
    }

    // Simulate typing stream effect
    let currentText = "";
    let i = 0;
    const typingInterval = setInterval(() => {
      if (i < replyText.length) {
        currentText += replyText[i];
        
        // Update the last message in place or append it
        setMessages((prev) => {
          const list = [...prev];
          const lastMsg = list[list.length - 1];
          if (lastMsg && lastMsg.sender === "ai" && lastMsg.text !== replyText) {
            lastMsg.text = currentText;
            return list;
          } else {
            return [...prev, { sender: "ai", text: currentText }];
          }
        });
        i += 2; // Stream 2 letters at a time for snappier feedback
      } else {
        clearInterval(typingInterval);
        setIsTyping(false);
        // Append actions once text streaming completes
        if (actions.length > 0) {
          setMessages((prev) => {
            const list = [...prev];
            const lastMsg = list[list.length - 1];
            if (lastMsg && lastMsg.sender === "ai") {
              lastMsg.actions = actions;
            }
            return list;
          });
        }
      }
    }, 15);
  };

  const handleSend = (textToSend?: string) => {
    const text = textToSend || inputValue;
    if (!text.trim() || isTyping) return;

    setMessages((prev) => [...prev, { sender: "user", text }]);
    if (!textToSend) setInputValue("");

    // Start streaming response after 500ms delay
    setTimeout(() => {
      processResponse(text);
    }, 500);
  };

  const quickPrompts = [
    "Tell me about Notemic Pro.",
    "What projects has he built?",
    "Download resume.",
    "Contact Gourav.",
  ];

  return (
    <>
      {/* 1. PULSATING AI ORB BUTTON */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-slate-950 border border-cyan-400/30 flex items-center justify-center cursor-pointer shadow-[0_0_20px_rgba(6,182,212,0.25)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] transition-all group overflow-hidden"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.93 }}
      >
        {/* Pulsating ring sheet */}
        <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(6,182,212,0.15)_0%,transparent_70%)] animate-pulse" />
        
        {/* Oscilloscope sound wave layers (active when chat is closed) */}
        {!isOpen ? (
          <div className="absolute inset-0 flex items-center justify-center gap-1 opacity-70">
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={i}
                className="w-0.5 bg-cyan-400/80 rounded-full"
                animate={{
                  height: [6, 22, 6],
                }}
                transition={{
                  duration: 0.6 + i * 0.12,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>
        ) : (
          <motion.div
            animate={{ rotate: 90 }}
            transition={{ duration: 0.3 }}
            className="relative z-10 text-cyan-400"
          >
            <X className="w-6 h-6" />
          </motion.div>
        )}
      </motion.button>

      {/* 2. CONSOLE CHAT WINDOW DRAWER */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className="fixed bottom-24 right-6 z-40 w-[350px] sm:w-[380px] h-[480px] rounded-2xl glass-card border-white/10 flex flex-col justify-between overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
          >
            {/* Header */}
            <div className="p-4 border-b border-white/5 bg-slate-950/60 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
                </div>
                <div className="text-sm font-bold text-white tracking-wide">AI OS Terminal v0.9</div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Top Commands Quick Bar */}
            <div className="px-4 py-2 border-b border-white/5 bg-slate-950/40 flex items-center justify-around text-[10px] font-mono text-cyan-400">
              <button onClick={() => handleSend("Tell me about your projects")} className="hover:text-white transition-colors cursor-pointer">[Projects]</button>
              <button onClick={() => handleSend("What technologies do you know?")} className="hover:text-white transition-colors cursor-pointer">[Skills]</button>
              <button onClick={() => handleSend("Download resume")} className="hover:text-white transition-colors cursor-pointer">[Resume]</button>
              <button onClick={() => handleSend("Contact Gourav")} className="hover:text-white transition-colors cursor-pointer">[Contact]</button>
            </div>

            {/* Chat Messages Logs */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-950/20">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] p-3 rounded-2xl text-xs md:text-sm font-normal leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-cyan-500/10 border border-cyan-400/20 text-cyan-300 rounded-br-none"
                        : "bg-white/3 border border-white/5 text-slate-200 rounded-bl-none shadow-sm"
                    }`}
                  >
                    {msg.text}
                    
                    {/* Floating Action triggers embedded in message */}
                    {msg.actions && msg.actions.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5 border-t border-white/5 pt-2.5">
                        {msg.actions.map((act, actIdx) => (
                          <button
                            key={actIdx}
                            onClick={() => handleAction(act.actionType, act.target)}
                            className="flex items-center gap-1 text-[10px] font-semibold bg-cyan-400/15 border border-cyan-400/20 text-cyan-300 hover:bg-cyan-400/30 px-2.5 py-1 rounded transition-all cursor-pointer shadow-md"
                          >
                            {act.actionType === "download" ? <Download className="w-3 h-3" /> : <Layers className="w-3 h-3" />}
                            {act.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              
              {/* Typing indicator bubble */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white/3 border border-white/5 text-slate-500 p-3 rounded-2xl rounded-bl-none text-xs flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompts list */}
            {messages.length === 1 && !isTyping && (
              <div className="px-4 py-2 border-t border-white/5 bg-slate-950/40">
                <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest flex items-center gap-1 mb-1.5">
                  <HelpCircle className="w-3 h-3" /> Suggested queries
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {quickPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      onClick={() => handleSend(prompt)}
                      className="text-[10px] bg-white/3 hover:bg-white/8 border border-white/5 hover:border-white/10 px-2.5 py-1 rounded-full text-slate-300 transition-colors text-left cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input Bar */}
            <div className="p-3 border-t border-white/5 bg-slate-950/65 flex gap-2">
              <input
                type="text"
                placeholder="Ask details about Gourav..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                className="flex-1 bg-white/5 border border-white/5 hover:border-white/10 focus:border-cyan-400/50 rounded-xl px-3 py-2 text-xs md:text-sm text-white placeholder-slate-500 outline-none focus:shadow-[0_0_15px_rgba(6,182,212,0.1)] transition-all"
              />
              <button
                onClick={() => handleSend()}
                className="p-2 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/20 text-cyan-400 cursor-pointer transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
