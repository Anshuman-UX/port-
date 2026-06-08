"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

interface TerminalPhotoProps {
  className?: string;
}

export default function TerminalPhoto({ className = "" }: TerminalPhotoProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`relative w-[280px] h-[310px] md:w-[380px] md:h-[420px] rounded-[16px] border border-dark/15 dark:border-white/10 bg-[#0a0a0a] overflow-hidden flex flex-col font-mono shadow-[0_12px_40px_rgba(0,0,0,0.15)] group ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      tabIndex={0}
    >
      {/* ===== macOS Window Header Title Bar ===== */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#141414] border-b border-white/5 select-none shrink-0 z-20">
        {/* Windows Buttons (Mac Style) */}
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-[#ff5f56] inline-block" />
          <span className="w-3 h-3 rounded-full bg-[#ffbd2e] inline-block" />
          <span className="w-3 h-3 rounded-full bg-[#27c93f] inline-block" />
        </div>
        {/* Header Title */}
        <span className="text-[11px] text-zinc-400 tracking-wider font-mono">
          anshuman.nayak ~ {isHovered ? "identity.sh" : "profile.png"}
        </span>
        {/* Right triple dots */}
        <div className="flex gap-0.5 select-none">
          <span className="w-1 h-1 rounded-full bg-zinc-500 inline-block" />
          <span className="w-1 h-1 rounded-full bg-zinc-500 inline-block" />
          <span className="w-1 h-1 rounded-full bg-zinc-500 inline-block" />
        </div>
      </div>

      {/* ===== Content Area ===== */}
      <div className="relative flex-1 overflow-hidden bg-[#0d0d0d] flex items-center justify-center">
        <AnimatePresence mode="wait">
          {!isHovered ? (
            /* ===== STATE A: Grayscale Suit Portrait ===== */
            <motion.div
              key="photo"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full"
            >
              {/* Suit portrait with elegant blending */}
              <img
                src="/profile_suit.png"
                alt="Anshuman Nayak Portrait"
                className="w-full h-full object-cover filter grayscale contrast-[1.05] brightness-95 opacity-90 dark:opacity-85 mix-blend-multiply dark:mix-blend-screen select-none pointer-events-none"
              />
              
              {/* Subtle tech scanner overlay grid on bottom of portrait */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between font-mono text-[9px] text-zinc-500 tracking-wide pointer-events-none bg-black/35 backdrop-blur-xs px-2.5 py-1.5 border border-white/5 rounded">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block animate-pulse" />
                  STABLE_NODE
                </span>
                <span>HOVER TO DECRYPT // IDENTITY</span>
              </div>
            </motion.div>
          ) : (
            /* ===== STATE B: Syntax-Highlighted Code Console ===== */
            <motion.div
              key="terminal"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="absolute inset-0 w-full h-full p-5 md:p-6 flex flex-col justify-between text-left select-none text-[12px] md:text-[13px] leading-relaxed bg-[#0a0a0a]"
            >
              {/* Code Blocks */}
              <div className="flex flex-col gap-4">
                {/* System Init Comment */}
                <div className="flex flex-col">
                  <span className="text-zinc-500">{"// system.init"}</span>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="bg-zinc-800/60 border border-zinc-700/30 px-2 py-0.5 text-[9px] tracking-wider text-violet-400 font-semibold rounded">MERN</span>
                    <span className="text-zinc-600 select-none">·</span>
                    <span className="bg-zinc-800/60 border border-zinc-700/30 px-2 py-0.5 text-[9px] tracking-wider text-violet-400 font-semibold rounded">AGENTIC AI</span>
                    <span className="text-zinc-600 select-none">·</span>
                    <span className="bg-zinc-800/60 border border-zinc-700/30 px-2 py-0.5 text-[9px] tracking-wider text-violet-400 font-semibold rounded">ML/MLOPS</span>
                  </div>
                </div>

                {/* Identity JSON Object */}
                <div className="font-mono text-zinc-300">
                  <span className="text-violet-500 font-semibold">const</span>{" "}
                  <span className="text-zinc-100">Identity</span> ={" "}
                  <span className="text-zinc-400">{"{"}</span>
                  <div className="pl-4 flex flex-col">
                    <div>
                      <span className="text-sky-400">name</span>:{" "}
                      <span className="text-amber-300">&quot;Anshuman Nayak&quot;</span>,
                    </div>
                    <div>
                      <span className="text-sky-400">roles</span>:{" "}
                      <span className="text-zinc-400">[</span>
                      <span className="text-emerald-400">&quot;AI Builder&quot;</span>,{" "}
                      <span className="text-emerald-400">&quot;Full-Stack Dev&quot;</span>
                      <span className="text-zinc-400">]</span>,
                    </div>
                    <div>
                      <span className="text-sky-400">location</span>:{" "}
                      <span className="text-amber-300">&quot;GIET University, Odisha&quot;</span>,
                    </div>
                    <div>
                      <span className="text-sky-400">building</span>:{" "}
                      <span className="text-emerald-400">&quot;intelligent systems&quot;</span>
                    </div>
                  </div>
                  <span className="text-zinc-400">{"}"}</span>
                </div>

                {/* Interactive Shell Command */}
                <div className="flex items-center gap-1.5 text-zinc-400 mt-1">
                  <span className="text-zinc-600 select-none">$</span>
                  <span className="text-violet-400 font-medium">execute</span>
                  <span className="text-sky-400">--mode=interactive</span>
                </div>
              </div>

              {/* Action Buttons Row */}
              <div className="flex flex-col gap-3 mt-auto">
                <div className="grid grid-cols-2 gap-3.5">
                  {/* Left button */}
                  <Link
                    href="/work"
                    className="bg-[#7c3aed] text-white hover:bg-[#6d28d9] py-2 px-3 text-[11px] font-mono text-center rounded-[8px] shadow-[0_2px_10px_rgba(124,58,237,0.3)] transition-all duration-200 hover:-translate-y-0.5 select-none cursor-none border border-transparent"
                  >
                    ./see_my_work.sh ↗
                  </Link>
                  {/* Right button */}
                  <Link
                    href="/contact"
                    className="bg-transparent hover:bg-white/5 text-zinc-100 hover:text-white py-2 px-3 text-[11px] font-mono text-center rounded-[8px] border border-zinc-700 hover:border-zinc-500 transition-all duration-200 hover:-translate-y-0.5 select-none cursor-none"
                  >
                    ./connect_me.sh ↗
                  </Link>
                </div>
                {/* Footer text with typing indicator */}
                <div className="text-[10px] text-zinc-500 flex items-center gap-1 leading-none select-none font-mono">
                  <span>currently studying @ GIET University, Odisha</span>
                  <span className="w-1.5 h-3 bg-zinc-500 animate-pulse inline-block select-none" />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
