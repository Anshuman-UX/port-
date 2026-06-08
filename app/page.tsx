import PageWrapper from "@/components/PageWrapper";
import TextScramble from "@/components/TextScramble";
import Link from "next/link";
import { LetterSwapForward, LetterSwapPingPong } from "@/components/ui/letter-swap";

export default function Home() {
  return (
    <>
      <PageWrapper className="flex flex-col min-h-screen py-16 md:py-24">
      {/* ===== HERO MAIN SECTION ===== */}
      <div className="grid grid-cols-1 md:grid-cols-[55fr_45fr] gap-12 items-center w-full mb-16">
        {/* Left Column */}
        <div className="flex flex-col gap-5 order-2 md:order-1">
          {/* Code label */}
          <span className="font-mono text-xs text-muted">{"// system.init"}</span>

          {/* Stats line */}
          <p className="font-mono text-sm">
            <span className="text-accent">MERN</span>
            <span className="text-muted"> · </span>
            <span className="text-accent">Agentic AI</span>
            <span className="text-muted"> · </span>
            <span className="text-accent">ML/MLOps</span>
          </p>

          {/* Heading */}
          <h1 className="font-sans font-bold text-4xl md:text-[64px] leading-[1.05] text-dark">
            <TextScramble text="Hello, I'm" className="block" delay={450} />
            <TextScramble
              text="Anshuman Nayak"
              className="block"
              delay={1050}
            />
          </h1>

          {/* Role subtitle */}
          <div className="font-mono text-[15px] text-dark/70 flex flex-wrap gap-x-2 gap-y-1">
            <LetterSwapPingPong 
              label="AI Builder." 
              staggerFrom="first" 
              className="inline-flex cursor-none" 
            />
            <span className="text-muted/40 select-none">·</span>
            <LetterSwapPingPong 
              label="Full-Stack Dev." 
              staggerFrom="center" 
              className="inline-flex cursor-none" 
            />
            <span className="text-muted/40 select-none">·</span>
            <LetterSwapPingPong 
              label="Systems Thinker." 
              staggerFrom="last" 
              className="inline-flex cursor-none" 
            />
          </div>

          {/* Bio */}
          <p className="font-sans text-base text-dark/80 max-w-[480px] leading-relaxed">
            I build intelligent systems — from agentic AI pipelines and
            full-stack web apps to ML models and real-world deployable AI.
            Currently studying @ GIET University, Odisha.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 mt-2">
            <Link
              href="/work"
              className="bg-accent text-white px-7 py-3.5 font-sans font-medium rounded-none hover:opacity-90 transition-opacity text-sm cursor-none flex items-center justify-center min-w-[140px]"
            >
              <LetterSwapForward 
                label="See my work" 
                reverse={true} 
                staggerFrom="first" 
                className="font-sans font-medium text-sm"
              />
            </Link>
            <Link
              href="/about"
              className="bg-transparent border border-dark text-dark px-7 py-3.5 font-sans font-medium rounded-none hover:bg-dark hover:text-[var(--bg-color)] transition-all text-sm cursor-none flex items-center justify-center min-w-[140px]"
            >
              <LetterSwapForward 
                label="About me" 
                reverse={false} 
                staggerFrom="center" 
                className="font-sans font-medium text-sm"
              />
            </Link>
          </div>
        </div>

        {/* Right Column — Premium Smooth Crossfade Profile Photo */}
        <div className="flex justify-center order-1 md:order-2">
          <div className="w-[280px] h-[280px] md:w-[380px] md:h-[380px] relative rounded-[16px] overflow-hidden border border-[var(--navbar-border)] shadow-[0_4px_24px_rgba(0,0,0,0.06)] group cursor-none">
            {/* Grayscale / B&W version (default) */}
            <img
              src="/profile_suit.png"
              alt="Anshuman Nayak"
              className="absolute inset-0 w-full h-full object-cover filter grayscale contrast-[1.05] brightness-95 opacity-90 dark:opacity-85 mix-blend-multiply dark:mix-blend-screen transition-all duration-700 ease-out group-hover:opacity-0 group-hover:scale-105"
            />
            {/* Color version (hover state) */}
            <img
              src="/profile_suit.png"
              alt="Anshuman Nayak"
              className="absolute inset-0 w-full h-full object-cover opacity-0 scale-95 filter brightness-[1.02] contrast-[0.98] mix-blend-normal transition-all duration-700 ease-out group-hover:opacity-100 group-hover:scale-100"
            />
          </div>
        </div>
      </div>

      {/* ===== SECTION DIVISION LINE ===== */}
      <div className="w-full h-px bg-[var(--navbar-border)] mb-16" />

      {/* ===== LENGTHY & INFORMATIVE SECTIONS ===== */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full">
        {/* Section 1: Dynamic Console / System Info */}
        <div className="flex flex-col gap-4 border border-[var(--navbar-border)] p-6 md:p-8 bg-transparent">
          <span className="font-mono text-xs text-accent">{"// console.diagnostics"}</span>
          <h3 className="font-sans font-bold text-2xl text-dark">System Metrics</h3>
          
          <div className="flex flex-col gap-3 font-mono text-xs text-dark/70 mt-2">
            <div className="flex items-center justify-between border-b border-[var(--navbar-border)] pb-2">
              <span>LOCATION:</span>
              <span className="text-dark">Odisha, India (GMT+5:30)</span>
            </div>
            <div className="flex items-center justify-between border-b border-[var(--navbar-border)] pb-2">
              <span>ACADEMIC COORDINATES:</span>
              <span className="text-dark">GIET University (CSE Specialization)</span>
            </div>
            <div className="flex items-center justify-between border-b border-[var(--navbar-border)] pb-2">
              <span>BUILDING STATUS:</span>
              <span className="text-green-500 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-green-500 inline-block animate-ping" />
                ACTIVE_DEVELOPMENT
              </span>
            </div>
            <div className="flex items-center justify-between border-b border-[var(--navbar-border)] pb-2">
              <span>AGENT CONSOLE:</span>
              <span className="text-dark">LangGraph // CrewAI Autonomous Nodes</span>
            </div>
            <div className="flex items-center justify-between">
              <span>LAST COMPILE:</span>
              <span className="text-dark">SUCCESSFUL (Turbopack Next16)</span>
            </div>
          </div>
        </div>

        {/* Section 2: Core Engineering Coordinates */}
        <div className="flex flex-col gap-4 border border-[var(--navbar-border)] p-6 md:p-8 bg-transparent">
          <span className="font-mono text-xs text-accent">{"// engineering.focus"}</span>
          <h3 className="font-sans font-bold text-2xl text-dark">Focus Coordinates</h3>
          <p className="font-sans text-sm text-dark/80 leading-relaxed mb-2">
            My work is concentrated in three main sectors, focused on closing the loop between complex model architectures and functional products:
          </p>

          <ul className="flex flex-col gap-2 font-mono text-[12px] text-dark/70">
            <li className="flex gap-2">
              <span className="text-accent">»</span>
              <span><strong>Agentic Frameworks:</strong> Autonomously routing web tools, structured vector memories, and multi-agent reasoning.</span>
            </li>
            <li className="flex gap-2">
              <span className="text-accent">»</span>
              <span><strong>High-Performance MERN:</strong> Building responsive React architectures coupled with resilient Node/Express backends.</span>
            </li>
            <li className="flex gap-2">
              <span className="text-accent">»</span>
              <span><strong>MLOps & Deployment:</strong> Managing training logs via Weights & Biases, DVC versioning, and deploying with FastAPI.</span>
            </li>
          </ul>
        </div>
      </div>

      {/* ===== CALL TO ACTION FOOTNOTE ===== */}
      <div className="mt-16 text-center border-t border-[var(--navbar-border)] pt-8">
        <p className="font-mono text-[11px] text-muted">
          {"// index.init complete. explore `/about` or `/work` for full credentials."}
        </p>
      </div>
    </PageWrapper>
    </>
  );
}
