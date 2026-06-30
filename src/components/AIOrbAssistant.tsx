"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, MessageSquare, X, Send, Download, Phone, Layers, HelpCircle, Settings, Key } from "lucide-react";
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
      text: "AI Console Online.\n\n> Beep boop! Hello human. I am Gourav's loyal digital minion. Ask me about his projects, skills, or why you should hire him right now. (You can toggle between my Professional/Helpful or Witty/Humorous brains in the header!).",
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // New features state
  const [mode, setMode] = useState<"humor" | "professional">("humor");
  const [clientApiKey, setClientApiKey] = useState("");
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [settingsApiKey, setSettingsApiKey] = useState("");
  const [useFallback, setUseFallback] = useState(false);

  // Auto scroll chat to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // Load client API key on mount
  useEffect(() => {
    const savedKey = localStorage.getItem("user_gemini_api_key") || "";
    setClientApiKey(savedKey);
    setSettingsApiKey(savedKey);
  }, []);

  const handleSaveApiKey = () => {
    localStorage.setItem("user_gemini_api_key", settingsApiKey);
    setClientApiKey(settingsApiKey);
    setIsSettingsOpen(false);
    setMessages((prev) => [
      ...prev,
      {
        sender: "ai",
        text: `🔧 Client API Key saved! I will now run in live Gemini mode. (Stored securely in your local browser).`
      }
    ]);
  };

  const handleClearApiKey = () => {
    localStorage.removeItem("user_gemini_api_key");
    setClientApiKey("");
    setSettingsApiKey("");
    setIsSettingsOpen(false);
    setMessages((prev) => [
      ...prev,
      {
        sender: "ai",
        text: `🧹 Client API Key cleared. Reverting to server-side key or smart pre-programmed responses.`
      }
    ]);
  };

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

  const streamReply = (replyText: string, actions: Message["actions"] = []) => {
    setIsTyping(true);
    let currentText = "";
    let i = 0;
    
    // Clear typing buffer
    setMessages((prev) => [...prev, { sender: "ai", text: "" }]);

    const typingInterval = setInterval(() => {
      if (i < replyText.length) {
        currentText += replyText.slice(i, i + 2);
        
        setMessages((prev) => {
          const list = [...prev];
          const lastMsg = list[list.length - 1];
          if (lastMsg && lastMsg.sender === "ai") {
            lastMsg.text = currentText;
            return list;
          }
          return prev;
        });
        i += 2;
      } else {
        clearInterval(typingInterval);
        setIsTyping(false);
        if (actions && actions.length > 0) {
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
    }, 12);
  };

  const processMockResponse = (userText: string) => {
    const query = userText.toLowerCase().trim();
    
    let replyText = "";
    let actions: Message["actions"] = [];

    if (query.includes("smart mic") || query.includes("smartmic") || query.includes("notemic") || query.includes("note") || query.includes("summary")) {
      replyText = "Ah, Notemic Pro (formerly Smart Mic Pro)—the ultimate sleeping-in-class companion! It transcribes lectures using Whisper and feeds them to Gemini to auto-generate MCQ tests and lecture summaries. Built in Flutter and Firebase, featuring offline sync because campus Wi-Fi is notoriously awful. Sweet dreams, students!";
      actions = [{ label: "Inspect Notemic Pro", actionType: "scroll", target: "smart-mic-pro" }];
    } else if (query.includes("air mouse") || query.includes("airmouse") || query.includes("gesture") || query.includes("virtual mouse")) {
      replyText = "Waving your arms around like a wizard or swatting invisible bees? That's AirMouse AI! It uses OpenCV and MediaPipe to track 21 landmarks on your hand, translating gestures into clicks and scrolls. Built so you don't grease up your physical mouse while eating chips.";
      actions = [{ label: "Inspect AirMouse AI", actionType: "scroll", target: "air-mouse-ai" }];
    } else if (query.includes("task lock") || query.includes("tasklock") || query.includes("workout") || query.includes("fitness")) {
      replyText = "Ah, Task Lock—the desktop warden built because your self-control is non-existent. It locks you out of Steam, Chrome, or Discord using webcam TensorFlow.js (MoveNet) pose tracking until you perform actual squats or push-ups. Do 10 squats right now, or no Netflix for you!";
      actions = [{ label: "Inspect Task Lock", actionType: "scroll", target: "task-lock" }];
    } else if (query.includes("technolog") || query.includes("skill") || query.includes("know") || query.includes("stack") || query.includes("framework")) {
      replyText = "Gourav is fluent in Dart/Flutter (mobile apps that actually look good), Python (AI stuff), and Next.js/React. He occasionally screams in C++ when memory leaks occur. His backend relies on Firebase so he doesn't have to write server configurations.";
      actions = [{ label: "View Tech Dashboard", actionType: "scroll", target: "skills" }];
    } else if (query.includes("resume") || query.includes("cv") || query.includes("download")) {
      replyText = "Fetching that piece of virtual paper! You can download Gourav's resume below. Print it, frame it on your wall, or use it to hire him (highly recommended option).";
      actions = [{ label: "Download PDF Resume", actionType: "download", target: resumeData.personalInfo.resumeUrl }];
    } else if (query.includes("contact") || query.includes("email") || query.includes("phone") || query.includes("hire") || query.includes("connect")) {
      replyText = "Ready to throw money or project contracts at Gourav? Perfect. Reach him at gouravsirvi765@gmail.com or +91 8200179756. Fun fact: he responds to recruiters faster than to his own friends.";
      actions = [{ label: "Scroll to Contact", actionType: "scroll", target: "contact" }];
    } else {
      replyText = "I parsed your query with my pre-programmed static brains and got slightly confused. For a fully dynamic conversation, please configure a Gemini API key. I can explain Gourav's projects, show his skills stack, download his resume, or tell you how to hire him. Try using one of the quick action buttons below!";
    }

    streamReply(replyText, actions);
  };

  const processResponse = async (userText: string) => {
    setIsTyping(true);

    if (useFallback) {
      setTimeout(() => processMockResponse(userText), 300);
      return;
    }

    // Filter normal chat messages for history
    const chatHistory = messages
      .filter((m) => !m.text.startsWith("🔧") && !m.text.startsWith("🧹") && !m.text.startsWith("⚠️"))
      .slice(-6);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userText,
          history: chatHistory,
          mode: mode,
          clientApiKey: clientApiKey || undefined,
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        if (data.apiKeyMissing) {
          setMessages((prev) => [
            ...prev,
            {
              sender: "ai",
              text: `⚠️ **Gemini API Key missing!**\n\nI couldn't find a \`GEMINI_API_KEY\` set on the server.\n\nTo enable live conversational AI:\n1. Open the ⚙️ settings icon at the top of this drawer to supply your own temporary Gemini API key.\n2. Or add \`GEMINI_API_KEY\` to your \`.env.local\` file.\n\n*Falling back to static pre-programmed answers in the meantime!*`
            }
          ]);
          processMockResponse(userText);
          return;
        }
        throw new Error(data.error || "Failed to fetch response");
      }

      const data = await response.json();
      const replyText = data.response;
      const actions = data.suggestedActions || [];

      streamReply(replyText, actions);
    } catch (err: any) {
      console.error("AI Assistant connection error:", err);
      processMockResponse(userText);
    }
  };

  const handleSend = (textToSend?: string) => {
    const text = textToSend || inputValue;
    if (!text.trim() || isTyping) return;

    setMessages((prev) => [...prev, { sender: "user", text }]);
    if (!textToSend) setInputValue("");

    // Start response generator
    setTimeout(() => {
      processResponse(text);
    }, 400);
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
            className="fixed bottom-24 right-6 z-40 w-[350px] sm:w-[380px] h-[480px] rounded-2xl glass-card border border-white/10 flex flex-col justify-between overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.6)] bg-slate-950/80 backdrop-blur-xl"
          >
            {/* Header */}
            <div className="p-4 border-b border-white/5 bg-slate-950/60 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
                </div>
                <div className="text-sm font-bold text-white tracking-wide">AI Assistant Console</div>
              </div>
              
              <div className="flex items-center gap-3">
                {/* Tone Switcher */}
                <div className="flex items-center bg-white/5 rounded-lg p-0.5 border border-white/10 text-[10px]">
                  <button
                    onClick={() => setMode("professional")}
                    className={`px-2 py-0.5 rounded cursor-pointer transition-all ${
                      mode === "professional" ? "bg-cyan-500 text-slate-950 font-bold" : "text-slate-400 hover:text-white"
                    }`}
                    title="Professional/Helpful Tone"
                  >
                    💼
                  </button>
                  <button
                    onClick={() => setMode("humor")}
                    className={`px-2 py-0.5 rounded cursor-pointer transition-all ${
                      mode === "humor" ? "bg-cyan-500 text-slate-950 font-bold" : "text-slate-400 hover:text-white"
                    }`}
                    title="Witty/Humorous Tone"
                  >
                    🎭
                  </button>
                </div>

                {/* Settings Gear */}
                <button
                  onClick={() => setIsSettingsOpen(!isSettingsOpen)}
                  className={`text-slate-400 hover:text-white cursor-pointer transition-transform ${isSettingsOpen ? 'rotate-90 text-cyan-400' : ''}`}
                  title="Gemini API Configuration"
                >
                  <Settings className="w-4 h-4" />
                </button>

                <button 
                  onClick={() => setIsOpen(false)}
                  className="text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Top Commands Quick Bar */}
            <div className="px-4 py-2 border-b border-white/5 bg-slate-950/40 flex items-center justify-around text-[10px] font-mono text-cyan-400">
              <button onClick={() => handleSend("Tell me about your projects")} className="hover:text-white transition-colors cursor-pointer">[Projects]</button>
              <button onClick={() => handleSend("What technologies do you know?")} className="hover:text-white transition-colors cursor-pointer">[Skills]</button>
              <button onClick={() => handleSend("Download resume")} className="hover:text-white transition-colors cursor-pointer">[Resume]</button>
              <button onClick={() => handleSend("Contact Gourav")} className="hover:text-white transition-colors cursor-pointer">[Contact]</button>
            </div>

            {/* Main view container toggle (Settings vs Chat Logs) */}
            {isSettingsOpen ? (
              <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-950/80 flex flex-col justify-start">
                <div className="text-xs font-mono text-cyan-400 uppercase tracking-widest flex items-center gap-1.5 border-b border-white/10 pb-2">
                  <Key className="w-4.5 h-4.5" /> API Key Settings
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  By default, this site uses a server-side Gemini API key. If it is not configured, you can supply your own client-side key below to unlock full AI functionality.
                </p>
                <div className="space-y-2">
                  <label className="text-[9px] font-mono text-slate-500 uppercase tracking-wide">Google Gemini API Key</label>
                  <input
                    type="password"
                    placeholder="AIzaSy..."
                    value={settingsApiKey}
                    onChange={(e) => setSettingsApiKey(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 focus:border-cyan-400/50 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-600 outline-none focus:shadow-[0_0_10px_rgba(6,182,212,0.15)] transition-all"
                  />
                  <div className="text-[9px] text-slate-500 leading-relaxed">
                    Keys are stored client-side in your local browser only. Get a free API key at{" "}
                    <a
                      href="https://aistudio.google.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cyan-400 hover:underline"
                    >
                      Google AI Studio
                    </a>.
                  </div>
                </div>
                
                {/* Fallback switch */}
                <div className="border-t border-white/5 pt-3 flex items-center justify-between">
                  <div>
                    <div className="text-[10px] font-semibold text-slate-300">Force Demo Mode</div>
                    <div className="text-[9px] text-slate-500">Force static mock responses</div>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={useFallback} 
                    onChange={(e) => setUseFallback(e.target.checked)}
                    className="w-4.5 h-4.5 accent-cyan-400 cursor-pointer"
                  />
                </div>

                <div className="flex gap-2 pt-2 mt-auto">
                  <button
                    onClick={handleSaveApiKey}
                    className="flex-1 py-2.5 rounded-xl bg-cyan-500 text-slate-950 text-xs font-bold hover:bg-cyan-400 transition-colors cursor-pointer text-center"
                  >
                    Save Key
                  </button>
                  {clientApiKey && (
                    <button
                      onClick={handleClearApiKey}
                      className="py-2.5 px-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 text-xs transition-colors cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                  <button
                    onClick={() => setIsSettingsOpen(false)}
                    className="py-2.5 px-3.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10 text-xs transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <>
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
                        {/* Render simple markdown lines */}
                        <div className="whitespace-pre-wrap">
                          {msg.text}
                        </div>
                        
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
                  <div className="px-4 py-2 border-t border-white/5 bg-slate-950/40 animate-fade-in">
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
              </>
            )}

            {/* Input Bar */}
            <div className="p-3 border-t border-white/5 bg-slate-950/65 flex gap-2">
              <input
                type="text"
                placeholder={isSettingsOpen ? "Save key to talk to Gemini..." : `Ask about Gourav (${mode === 'humor' ? 'Witty' : 'Professional'} Mode)...`}
                value={inputValue}
                disabled={isSettingsOpen}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                className="flex-1 bg-white/5 border border-white/5 hover:border-white/10 focus:border-cyan-400/50 rounded-xl px-3 py-2 text-xs md:text-sm text-white placeholder-slate-500 outline-none focus:shadow-[0_0_15px_rgba(6,182,212,0.1)] transition-all disabled:opacity-40"
              />
              <button
                onClick={() => handleSend()}
                disabled={isSettingsOpen || !inputValue.trim()}
                className="p-2 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/20 text-cyan-400 cursor-pointer transition-colors disabled:opacity-40"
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
