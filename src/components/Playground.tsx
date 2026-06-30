"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Play, Square, Sparkles, Dumbbell, ShieldAlert, CheckCircle, 
  Mic, RefreshCw, Eye, MousePointer, ShieldCheck, FileText, CheckSquare
} from "lucide-react";

export default function Playground() {
  const [activeTab, setActiveTab] = useState<"smart-mic" | "air-mouse" | "task-lock">("smart-mic");

  return (
    <section id="playground" className="relative py-24 px-4 md:px-8 max-w-6xl w-full mx-auto z-10">
      <div className="flex flex-col space-y-12">
        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
            Interactive Sandbox
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            Project Playground
          </h3>
          <p className="max-w-2xl text-slate-400 text-sm md:text-base">
            Don&apos;t just read about my work — try it. Interact with the sandbox prototypes below to test speech-to-text summaries, virtual cursors, and workout blocks.
          </p>
        </div>

        {/* Playroom Tabs */}
        <div className="flex flex-wrap justify-center gap-2 p-1 bg-white/5 border border-white/5 rounded-2xl max-w-md mx-auto">
          <button
            onClick={() => setActiveTab("smart-mic")}
            className={`relative px-4 py-2.5 rounded-xl text-xs md:text-sm font-semibold tracking-wide transition-colors cursor-pointer ${
              activeTab === "smart-mic" ? "text-cyan-300" : "text-slate-400 hover:text-white"
            }`}
          >
            Notemic Pro
            {activeTab === "smart-mic" && (
              <motion.div
                layoutId="active-play-tab"
                className="absolute inset-0 bg-white/5 border border-white/10 rounded-xl -z-10 shadow-[0_0_15px_rgba(6,182,212,0.1)]"
              />
            )}
          </button>
          <button
            onClick={() => setActiveTab("air-mouse")}
            className={`relative px-4 py-2.5 rounded-xl text-xs md:text-sm font-semibold tracking-wide transition-colors cursor-pointer ${
              activeTab === "air-mouse" ? "text-cyan-300" : "text-slate-400 hover:text-white"
            }`}
          >
            AirMouse AI
            {activeTab === "air-mouse" && (
              <motion.div
                layoutId="active-play-tab"
                className="absolute inset-0 bg-white/5 border border-white/10 rounded-xl -z-10 shadow-[0_0_15px_rgba(6,182,212,0.1)]"
              />
            )}
          </button>
          <button
            onClick={() => setActiveTab("task-lock")}
            className={`relative px-4 py-2.5 rounded-xl text-xs md:text-sm font-semibold tracking-wide transition-colors cursor-pointer ${
              activeTab === "task-lock" ? "text-cyan-300" : "text-slate-400 hover:text-white"
            }`}
          >
            Task Lock
            {activeTab === "task-lock" && (
              <motion.div
                layoutId="active-play-tab"
                className="absolute inset-0 bg-white/5 border border-white/10 rounded-xl -z-10 shadow-[0_0_15px_rgba(6,182,212,0.1)]"
              />
            )}
          </button>
        </div>

        {/* Tab Contents */}
        <div className="min-h-[420px] w-full relative">
          <AnimatePresence mode="wait">
            {activeTab === "smart-mic" && <SmartMicPlayground key="smart-mic" />}
            {activeTab === "air-mouse" && <AirMousePlayground key="air-mouse" />}
            {activeTab === "task-lock" && <TaskLockPlayground key="task-lock" />}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* ==============================================
   1. NOTEMIC PRO SANDBOX
   ============================================== */
function SmartMicPlayground() {
  const [stage, setStage] = useState<"idle" | "recording" | "transcribed" | "summarized">("idle");
  const [seconds, setSeconds] = useState(0);
  const [transcript, setTranscript] = useState("");
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const fullSpeechText = "Today we will analyze how neural networks optimize gradients. In machine learning, gradient descent is used to find the global minimum. We calculate local derivatives and propagate vectors back to update system coordinates...";

  useEffect(() => {
    if (stage === "recording") {
      setSeconds(0);
      intervalRef.current = setInterval(() => {
        setSeconds((prev) => {
          if (prev >= 6) {
            handleStopRecording();
            return 6;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [stage]);

  const handleStartRecording = () => {
    setStage("recording");
  };

  const handleStopRecording = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setStage("transcribed");
    
    // Simulate typing transcription stream
    let current = "";
    let i = 0;
    const typing = setInterval(() => {
      if (i < fullSpeechText.length) {
        current += fullSpeechText[i];
        setTranscript(current);
        i += 3;
      } else {
        clearInterval(typing);
        setStage("summarized");
      }
    }, 15);
  };

  const reset = () => {
    setStage("idle");
    setTranscript("");
    setSeconds(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
    >
      {/* Sandbox Controller: Mic Box (Col Span: 5) */}
      <div className="lg:col-span-5 flex flex-col justify-between glass-card p-6 rounded-2xl border-white/5 h-[400px]">
        <div className="space-y-4">
          <h4 className="text-lg font-bold text-white flex items-center gap-2">
            <Mic className="w-5 h-5 text-cyan-400" /> Speech Capturer
          </h4>
          <p className="text-xs text-slate-400 leading-relaxed font-light">
            Simulate a live lecture recording. Click to record and speak, triggering Whisper transcribing and Gemini AI note summarization processes.
          </p>
        </div>

        {/* Center Mic Visual */}
        <div className="flex flex-col items-center justify-center space-y-4 py-8">
          {stage === "recording" ? (
            <motion.div
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ repeat: Infinity, duration: 1 }}
              onClick={handleStopRecording}
              className="w-20 h-20 rounded-full bg-rose-500/20 border border-rose-500/40 text-rose-400 flex items-center justify-center cursor-pointer shadow-[0_0_20px_rgba(239,68,68,0.2)]"
            >
              <Square className="w-8 h-8 fill-rose-500" />
            </motion.div>
          ) : (
            <button
              onClick={handleStartRecording}
              disabled={stage !== "idle"}
              className={`w-20 h-20 rounded-full border flex items-center justify-center transition-all ${
                stage === "idle"
                  ? "bg-cyan-500/10 border-cyan-400/30 text-cyan-300 hover:scale-105 hover:bg-cyan-500/25 cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.15)]"
                  : "bg-slate-900 border-white/5 text-slate-600 cursor-not-allowed"
              }`}
            >
              <Mic className="w-8 h-8" />
            </button>
          )}

          <div className="text-xs font-mono font-bold tracking-wide">
            {stage === "idle" && <span className="text-slate-500">MIC READY // IDLE</span>}
            {stage === "recording" && <span className="text-rose-400 animate-pulse">RECORDING: 00:0{seconds}s</span>}
            {stage === "transcribed" && <span className="text-yellow-400 animate-pulse">WHISPER TRANSCRIBING...</span>}
            {stage === "summarized" && <span className="text-emerald-400">ANALYSIS HANDSHAKE COMPLETED</span>}
          </div>
        </div>

        {/* Reset button */}
        <button
          onClick={reset}
          disabled={stage === "idle"}
          className={`w-full py-2.5 rounded-xl border font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-1.5 transition-all ${
            stage !== "idle"
              ? "bg-white/5 border-white/10 hover:bg-white/10 text-slate-300 hover:text-white cursor-pointer"
              : "bg-slate-950/20 border-white/3 text-slate-600 cursor-not-allowed"
          }`}
        >
          <RefreshCw className="w-3.5 h-3.5" /> Reset Capturer
        </button>
      </div>

      {/* Output Console Box (Col Span: 7) */}
      <div className="lg:col-span-7 glass-card p-6 rounded-2xl border-white/5 flex flex-col justify-between h-[400px] overflow-hidden relative">
        <div className="absolute top-2 right-4 text-[10px] font-mono text-slate-500">GEMINI_ENGINE // SUMMARY</div>
        
        <div className="flex-1 overflow-y-auto space-y-4 pr-2">
          {/* Transcript Log */}
          {transcript && (
            <div className="space-y-1.5">
              <div className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest flex items-center gap-1">
                <FileText className="w-3 h-3" /> Live Transcript Log
              </div>
              <p className="p-3 rounded-lg bg-slate-950/80 border border-white/5 text-xs text-slate-300 font-mono leading-relaxed">
                {transcript}
              </p>
            </div>
          )}

          {/* AI generated Summary block */}
          {stage === "summarized" && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4 border-t border-white/5 pt-4"
            >
              {/* Summary note */}
              <div className="space-y-1.5">
                <div className="text-[10px] font-mono text-purple-400 uppercase tracking-widest flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> AI Summary Note
                </div>
                <div className="p-3 rounded-lg bg-purple-500/5 border border-purple-500/10 text-xs text-slate-300 leading-relaxed font-light space-y-1.5">
                  <p className="font-bold text-white text-[11px]">Topic: Gradient Descent Optimization</p>
                  <ul className="list-disc pl-4 space-y-1">
                    <li>Gradient descent is a global minimum locating mechanism.</li>
                    <li>Utilizes local derivative computations to establish trajectories.</li>
                    <li>Backpropagates weight vectors to minimize global error margins.</li>
                  </ul>
                </div>
              </div>

              {/* Quiz note */}
              <div className="space-y-1.5">
                <div className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest flex items-center gap-1">
                  <CheckSquare className="w-3 h-3" /> MCQ Quiz Generated
                </div>
                <div className="p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/10 text-xs text-slate-300 leading-relaxed font-light">
                  <p className="font-bold text-white text-[11px] mb-1">Q: What is the primary objective of Gradient Descent?</p>
                  <p className="text-slate-400">A) Increase network parameters</p>
                  <p className="text-emerald-400 font-semibold">B) Find global cost minimum (Correct)</p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Empty/Idle state */}
          {stage === "idle" && (
            <div className="h-full flex flex-col items-center justify-center text-center text-slate-600 space-y-2">
              <Mic className="w-8 h-8 text-slate-800 animate-pulse" />
              <p className="text-xs">Start recording to stream live transcription feeds and synthesize notes.</p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

/* ==============================================
   2. AIRMOUSE AI SANDBOX
   ============================================== */
function AirMousePlayground() {
  const [gestureState, setGestureState] = useState<"IDLE" | "NAVIGATING" | "PINCH_CLICK" | "DOUBLE_PINCH">("IDLE");
  const [clicksCount, setClicksCount] = useState(0);
  const sandboxRef = useRef<HTMLDivElement>(null);
  const radarCanvasRef = useRef<HTMLCanvasElement>(null);
  const coordsRef = useRef({ x: 50, y: 50 });
  const coordsTextRef = useRef<HTMLSpanElement>(null);

  const drawSkeletalHand = (x: number, y: number, state: string) => {
    const canvas = radarCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (canvas.width !== canvas.clientWidth || canvas.height !== canvas.clientHeight) {
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const px = (x / 100) * canvas.width;
    const py = (y / 100) * canvas.height;

    const wx = 0.5 * canvas.width;
    const wy = 0.85 * canvas.height;

    const j1x = px - 0.06 * canvas.width;
    const j1y = py + 0.10 * canvas.height;

    const j2x = px - 0.02 * canvas.width;
    const j2y = py + 0.24 * canvas.height;

    const tx = px - 0.16 * canvas.width;
    const ty = py + 0.16 * canvas.height;

    ctx.lineWidth = 1.5;

    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(j1x, j1y);
    ctx.strokeStyle = "#818cf8";
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(j1x, j1y);
    ctx.lineTo(j2x, j2y);
    ctx.strokeStyle = "#818cf8";
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(j2x, j2y);
    ctx.lineTo(tx, ty);
    ctx.strokeStyle = "#a855f7";
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(j2x, j2y);
    ctx.lineTo(wx, wy);
    ctx.strokeStyle = "#4f46e5";
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(wx, wy, 6, 0, Math.PI * 2);
    ctx.fillStyle = "#4f46e5";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(j2x, j2y, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = "#818cf8";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(tx, ty, 4, 0, Math.PI * 2);
    ctx.fillStyle = "#a855f7";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(j1x, j1y, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = "#818cf8";
    ctx.fill();

    ctx.beginPath();
    const isPinch = state === "PINCH_CLICK" || state === "DOUBLE_PINCH";
    const radius = isPinch ? 8 : 5;
    ctx.arc(px, py, radius, 0, Math.PI * 2);
    ctx.fillStyle = isPinch ? "#eab308" : "#06b6d4";
    ctx.fill();
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!sandboxRef.current) return;
    const rect = sandboxRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    coordsRef.current = { x, y };

    if (coordsTextRef.current) {
      coordsTextRef.current.textContent = `(${x.toFixed(1)}%, ${y.toFixed(1)}%)`;
    }

    let nextState = gestureState;
    if (gestureState === "IDLE") {
      nextState = "NAVIGATING";
      setGestureState("NAVIGATING");
    }

    drawSkeletalHand(x, y, nextState);
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    setGestureState("PINCH_CLICK");
    setClicksCount((prev) => prev + 1);

    const { x, y } = coordsRef.current;
    drawSkeletalHand(x, y, "PINCH_CLICK");

    // Dynamic lightweight click ripple element
    if (sandboxRef.current) {
      const ripple = document.createElement("div");
      ripple.className = "absolute rounded-full border border-yellow-400/80 pointer-events-none scale-0 opacity-100 transition-all duration-300";
      ripple.style.left = `${x}%`;
      ripple.style.top = `${y}%`;
      ripple.style.width = "60px";
      ripple.style.height = "60px";
      ripple.style.transform = "translate(-50%, -50%)";
      sandboxRef.current.appendChild(ripple);

      // Trigger animation frame layout transition
      requestAnimationFrame(() => {
        ripple.style.transform = "translate(-50%, -50%) scale(1)";
        ripple.style.opacity = "0";
      });

      setTimeout(() => ripple.remove(), 300);
    }
  };

  const handleMouseUp = () => {
    setGestureState("NAVIGATING");
    const { x, y } = coordsRef.current;
    drawSkeletalHand(x, y, "NAVIGATING");
  };

  const handleDoubleClick = () => {
    setGestureState("DOUBLE_PINCH");
    const { x, y } = coordsRef.current;
    drawSkeletalHand(x, y, "DOUBLE_PINCH");
    setTimeout(() => {
      setGestureState("NAVIGATING");
      drawSkeletalHand(coordsRef.current.x, coordsRef.current.y, "NAVIGATING");
    }, 800);
  };

  const handleMouseLeave = () => {
    setGestureState("IDLE");
    const canvas = radarCanvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
    >
      {/* Sandbox Controller: Mouse Box (Col Span: 5) */}
      <div className="lg:col-span-5 flex flex-col justify-between glass-card p-6 rounded-2xl border-white/5 h-[400px]">
        <div className="space-y-4">
          <h4 className="text-lg font-bold text-white flex items-center gap-2">
            <Eye className="w-5 h-5 text-emerald-400" /> Gesture HUD Matrix
          </h4>
          <p className="text-xs text-slate-400 leading-relaxed font-light">
            Move your cursor inside the radar grid. The system will map coordinates and simulate index-finger coordinate tracking, pinch single-clicks, and double-pinch clicks.
          </p>
        </div>

        {/* Real-time coordinates dashboard */}
        <div className="p-4 rounded-xl bg-slate-950/80 border border-white/5 space-y-2.5 font-mono text-[10px] md:text-xs">
          <div className="flex justify-between py-1 border-b border-white/3">
            <span className="text-slate-500">RESOLVING:</span>
            <span className="text-cyan-400 font-bold">WEBCAM_0_CONNECTED</span>
          </div>
          <div className="flex justify-between py-1 border-b border-white/3">
            <span className="text-slate-500">MAPPED COORDS (X, Y):</span>
            <span ref={coordsTextRef} className="text-white">(50.0%, 50.0%)</span>
          </div>
          <div className="flex justify-between py-1 border-b border-white/3">
            <span className="text-slate-500">LANDMARKS DETECTED:</span>
            <span className="text-emerald-400 font-bold">21 KEYPOINTS</span>
          </div>
          <div className="flex justify-between py-1 border-b border-white/3">
            <span className="text-slate-500">GESTURE STATE:</span>
            <span className={`font-bold ${
              gestureState === "PINCH_CLICK" ? "text-yellow-400" :
              gestureState === "DOUBLE_PINCH" ? "text-rose-400" :
              gestureState === "NAVIGATING" ? "text-cyan-400" : "text-slate-500"
            }`}>
              {gestureState}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">CLICKS LOGGED:</span>
            <span className="text-white">{clicksCount}</span>
          </div>
        </div>

        {/* Reset */}
        <button
          onClick={() => { setClicksCount(0); setGestureState("IDLE"); }}
          className="w-full py-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white font-bold text-xs tracking-wider uppercase transition-all cursor-pointer"
        >
          Reset Logs
        </button>
      </div>

      {/* Interactive Radar Grid Box (Col Span: 7) */}
      <div 
        ref={sandboxRef}
        onMouseMove={handleMouseMove}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onDoubleClick={handleDoubleClick}
        onMouseLeave={handleMouseLeave}
        className="lg:col-span-7 glass-card rounded-2xl border-white/5 relative overflow-hidden h-[400px] flex items-center justify-center cursor-none select-none bg-slate-950/40"
      >
        {/* Grid HUD */}
        <div className="absolute inset-0 grid grid-cols-10 grid-rows-6 opacity-10 pointer-events-none">
          {[...Array(60)].map((_, i) => (
            <div key={i} className="border-[0.5px] border-dashed border-cyan-400" />
          ))}
        </div>

        {/* Center Target Indicator */}
        <div className="absolute w-8 h-8 border border-white/10 rounded-full flex items-center justify-center pointer-events-none opacity-20">
          <div className="w-1.5 h-1.5 bg-white rounded-full" />
        </div>

        {/* Radar concentric sweeps */}
        <div className="absolute w-[200px] h-[200px] border border-cyan-500/5 rounded-full pointer-events-none" />
        <div className="absolute w-[320px] h-[320px] border border-purple-500/5 rounded-full pointer-events-none" />

        {/* Mapped skeletal hand visual canvas */}
        <canvas 
          ref={radarCanvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none z-10"
        />

        {/* Interactive instructions label */}
        <div className="absolute bottom-4 left-6 right-6 text-center pointer-events-none">
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
            MOVE = Move cursor // CLICK = Pinch click // DOUBLE-CLICK = Double pinch click
          </span>
        </div>
      </div>
    </motion.div>
  );
}

/* ==============================================
   3. TASK LOCK | TRUEWORKOUT SANDBOX
   ============================================== */
function TaskLockPlayground() {
  const [reps, setReps] = useState(0);
  const [lockedApps, setLockedApps] = useState(["YouTube", "Discord", "Netflix"]);
  const [isWorkoutActive, setIsWorkoutActive] = useState(false);
  const [poseForm, setPoseForm] = useState("FORM: SECURING INITIAL STATE");

  const startWorkout = () => {
    setIsWorkoutActive(true);
    setReps(0);
    setLockedApps(["YouTube", "Discord", "Netflix"]);
    setPoseForm("FORM: SQUAT DOWN PHASE");
  };

  const simulateRep = () => {
    if (!isWorkoutActive) return;

    setReps((prev) => {
      const next = prev + 1;
      
      // Update form feedback based on rep state
      if (next < 5) {
        setPoseForm(`REPETITION ${next} SECURED // FORM: 94% ACCURATE`);
      } else if (next < 10) {
        setPoseForm(`REPETITION ${next} SECURED // FORM: 97% ACCURATE`);
      } else if (next === 10) {
        setPoseForm("WORKOUT MILESTONE EXCEEDED // ALL APPLICATIONS UNLOCKED");
        setLockedApps([]);
      }
      return next;
    });
  };

  const reset = () => {
    setIsWorkoutActive(false);
    setReps(0);
    setLockedApps(["YouTube", "Discord", "Netflix"]);
    setPoseForm("FORM: SECURING INITIAL STATE");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
    >
      {/* Sandbox Controller: Squat block (Col Span: 5) */}
      <div className="lg:col-span-5 flex flex-col justify-between glass-card p-6 rounded-2xl border-white/5 h-[400px]">
        <div className="space-y-4">
          <h4 className="text-lg font-bold text-white flex items-center gap-2">
            <Dumbbell className="w-5 h-5 text-purple-400" /> Blocker Console
          </h4>
          <p className="text-xs text-slate-400 leading-relaxed font-light">
            Task Lock intercepts desktop application processes. Distracting platforms remain locked in place until pose-estimation joints coordinates declare 10 physical repetitions completed.
          </p>
        </div>

        {/* Squat Action button or Rep Indicator */}
        <div className="py-6 flex flex-col items-center justify-center space-y-4">
          {isWorkoutActive ? (
            <div className="flex flex-col items-center gap-3">
              {/* Giant Rep Circle */}
              <div className="w-20 h-20 rounded-full border border-purple-500/40 bg-purple-500/10 flex items-center justify-center shadow-[0_0_20px_rgba(168,85,247,0.15)] relative">
                <span className="font-mono text-2xl font-bold text-white">{reps} <span className="text-[10px] text-slate-500">/ 10</span></span>
              </div>
              
              <button
                onClick={simulateRep}
                disabled={reps >= 10}
                className={`px-6 py-2.5 rounded-full border font-bold text-xs tracking-wider uppercase transition-all ${
                  reps < 10
                    ? "bg-cyan-500/10 border-cyan-400/30 text-cyan-300 hover:bg-cyan-500/20 hover:scale-105 cursor-pointer"
                    : "bg-slate-900 border-white/5 text-slate-600 cursor-not-allowed"
                }`}
              >
                Simulate rep bend
              </button>
            </div>
          ) : (
            <button
              onClick={startWorkout}
              className="px-8 py-3 rounded-full bg-gradient-to-r from-purple-500 to-indigo-600 hover:shadow-[0_0_20px_rgba(168,85,247,0.35)] text-white font-bold text-xs tracking-wider uppercase transition-all cursor-pointer"
            >
              Initialize workout lock
            </button>
          )}

          <div className="text-[10px] font-mono text-slate-500 text-center tracking-widest max-w-[200px]">
            {poseForm}
          </div>
        </div>

        {/* Reset */}
        <button
          onClick={reset}
          disabled={!isWorkoutActive}
          className={`w-full py-2.5 rounded-xl border font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-1.5 transition-all ${
            isWorkoutActive
              ? "bg-white/5 border-white/10 hover:bg-white/10 text-slate-300 hover:text-white cursor-pointer"
              : "bg-slate-950/20 border-white/3 text-slate-600 cursor-not-allowed"
          }`}
        >
          <RefreshCw className="w-3.5 h-3.5" /> Re-lock Applications
        </button>
      </div>

      {/* App grid locks visualizer (Col Span: 7) */}
      <div className="lg:col-span-7 glass-card p-6 rounded-2xl border-white/5 flex flex-col justify-between h-[400px] overflow-hidden relative bg-slate-950/20">
        <div className="absolute top-2 right-4 text-[10px] font-mono text-slate-500">ELECTRON_SYS // WATCHER</div>

        <div className="flex-1 flex flex-col justify-center space-y-6">
          {/* Applications list */}
          <div className="grid grid-cols-3 gap-4 max-w-sm mx-auto w-full">
            {["YouTube", "Discord", "Netflix"].map((app) => {
              const isLocked = lockedApps.includes(app);
              return (
                <div
                  key={app}
                  className={`p-4 rounded-xl border flex flex-col items-center justify-center gap-2.5 text-center transition-all duration-500 ${
                    isLocked
                      ? "bg-red-500/5 border-red-500/10 text-red-400 grayscale"
                      : "bg-emerald-500/10 border-emerald-500/30 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.15)]"
                  }`}
                >
                  <span className="text-xs font-mono font-bold tracking-widest uppercase">{app}</span>
                  <div className="p-1.5 rounded-full bg-slate-900 border border-white/5 shadow-inner text-slate-600">
                    {isLocked ? (
                      <ShieldAlert className="w-4 h-4 text-red-500" />
                    ) : (
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    )}
                  </div>
                  <span className="text-[9px] font-mono">{isLocked ? "BLOCKED" : "UNLOCKED"}</span>
                </div>
              );
            })}
          </div>

          {/* Locked overlay instructions log */}
          <div className="text-center space-y-2 max-w-xs mx-auto">
            {lockedApps.length > 0 ? (
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-[10px] font-mono font-bold uppercase tracking-wider text-red-400 shadow-[0_0_15px_rgba(239,68,68,0.05)]">
                <ShieldAlert className="w-3.5 h-3.5 animate-pulse" /> Platform Intercept Active
              </div>
            ) : (
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.05)]">
                <CheckCircle className="w-3.5 h-3.5 animate-bounce" /> Platform Intercept Bypassed
              </div>
            )}
            <p className="text-[11px] text-slate-500 font-light leading-relaxed">
              {lockedApps.length > 0
                ? "B.Sc. IT local blocker listening. Distracting tabs minimized. Perform squats coordinates to release locks."
                : "Handshake completed. Node.js thread has released process holds. Social media privileges restored."}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
