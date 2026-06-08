import PageWrapper from "@/components/PageWrapper";
import TerminalPhoto from "@/components/TerminalPhoto";
import Cubes from "@/components/ui/Cubes";
import TextScramble from "@/components/TextScramble";

export default function AboutPage() {
  return (
    <PageWrapper className="flex flex-col min-h-screen py-16 md:py-24">
      {/* ===== HERO MAIN ROW ===== */}
      <div className="grid grid-cols-1 md:grid-cols-[55fr_45fr] gap-12 items-center w-full mb-16">
        {/* Left Column */}
        <div className="flex flex-col gap-5">
          {/* Code label */}
          <span className="font-mono text-xs text-muted">{"// page.about"}</span>

          {/* Ghost number + heading */}
          <div className="relative">
            <span className="ghost-number hidden md:block">02</span>
            <h1 className="font-sans font-bold text-[56px] md:text-[80px] text-dark leading-none text-left relative z-10">
              <TextScramble text="About" delay={200} />
            </h1>
          </div>

          {/* Bio */}
          <p className="font-sans text-base text-dark/80 leading-relaxed max-w-[500px] mt-2">
            CSE student specializing in AI/ML at GIET University, Odisha. I
            build at the intersection of agentic AI, full-stack systems, and
            MLOps — obsessed with making AI actually work in production, not
            just in notebooks.
          </p>

          <p className="font-sans text-base text-dark/80 leading-relaxed max-w-[500px]">
            When I&apos;m not building AI systems, I&apos;m tinkering with
            robotics, contributing to open-source, or exploring the latest
            research in autonomous agents and multi-modal models.
          </p>

          {/* Availability badge */}
          <div className="w-fit mt-2 border border-green-500 bg-green-500/5 px-5 py-3 flex items-center gap-2.5 rounded-[6px] font-mono text-xs text-[#4ade80]">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
            </span>
            <span>Open to internships &amp; collaborations</span>
          </div>
        </div>

        {/* Right Column — Interactive macOS Terminal & Suit Portrait */}
        <div className="flex justify-center">
          <TerminalPhoto />
        </div>
      </div>

      {/* ===== SECTION DIVISION LINE ===== */}
      <div className="w-full h-px bg-[var(--navbar-border)] mb-16" />

      {/* ===== DETAILED CREDENTIALS SECTIONS ===== */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full font-sans text-sm text-dark/85 mb-16">
        {/* Card 1: Academic Coordinates */}
        <div className="flex flex-col gap-3 border border-[var(--navbar-border)] border-t-2 border-t-blue-500 p-6 bg-transparent">
          <span className="font-mono text-xs text-accent">{"// academic.coordinates"}</span>
          <h4 className="font-bold text-lg text-dark">GIET University</h4>
          <p className="leading-relaxed">
            Pursuing a Bachelor of Technology in Computer Science & Engineering, specializing in <strong>Artificial Intelligence & Machine Learning</strong>.
          </p>
          <p className="leading-relaxed text-dark/70">
            Obtaining strong theoretical foundations in algorithms, linear algebra, probability, data structures, and advanced deep neural networks.
          </p>
        </div>

        {/* Card 2: Development Philosophy */}
        <div className="flex flex-col gap-3 border border-[var(--navbar-border)] border-t-2 border-t-purple-500 p-6 bg-transparent">
          <span className="font-mono text-xs text-accent">{"// engineering.creed"}</span>
          <h4 className="font-bold text-lg text-dark">Production AI Focus</h4>
          <p className="leading-relaxed">
            I believe that AI models should live in scalable pipelines rather than isolated notebooks. My goal is to build secure, robust software wrappers around advanced neural engines.
          </p>
          <p className="leading-relaxed text-dark/70">
            Applying MLOps practices, managing training checkpoints, deploying low-latency interfaces, and structuring clean data structures.
          </p>
        </div>

        {/* Card 3: Beyond Keyboard */}
        <div className="flex flex-col gap-3 border border-[var(--navbar-border)] border-t-2 border-t-green-500 p-6 bg-transparent">
          <span className="font-mono text-xs text-accent">{"// hardware.hacks"}</span>
          <h4 className="font-bold text-lg text-dark">Tinkering & Robotics</h4>
          <p className="leading-relaxed">
            Fascinated by the intersection of physical machines and software code. I build custom robotic configurations and study autonomous vehicle path planning.
          </p>
          <p className="leading-relaxed text-dark/70">
            Configuring single-board Raspberry Pi controllers, writing Arduino drivers, mapping inputs using ROS (Robot Operating System), and 3D modeling casing frames.
          </p>
        </div>
      </div>

      {/* ===== SECTION DIVISION LINE ===== */}
      <div className="w-full h-px bg-[var(--navbar-border)] mb-16" />

      {/* ===== 3D INTERACTIVE LAB SECTION (Cubes integration) ===== */}
      <div className="grid grid-cols-1 md:grid-cols-[45fr_55fr] gap-12 w-full items-center mb-8">
        <div className="flex flex-col gap-4">
          <span className="font-mono text-xs text-accent">{"// system.creed"}</span>
          <h3 className="font-sans font-bold text-3xl text-dark">Digital Physicality</h3>
          <p className="font-sans text-sm text-dark/80 leading-relaxed">
            I believe interfaces should be alive—not just static nodes of text and cards, but reactive, physical ecosystems.
          </p>
          <p className="font-sans text-sm text-dark/70 leading-relaxed">
            This interactive sandbox represents my engineering philosophy: software should be tactile, responsive, and organic. Whether structuring a multi-agent reasoning pipeline or drafting a user interface, my goal is to close the loop between complex backends and visceral experiences.
          </p>
          <div className="font-mono text-xs text-dark/60 mt-2 flex flex-col gap-1.5 border-t border-[var(--navbar-border)] pt-4">
            <div>PHILOSOPHY: <span className="text-dark font-medium">Reactive Software Ecosystems</span></div>
            <div>FOCUS: <span className="text-dark font-medium">Human-Machine Interfaces & AI</span></div>
          </div>
        </div>

        <div className="flex justify-center w-full max-w-[340px] sm:max-w-[420px] mx-auto md:max-w-none">
          <Cubes
            gridSize={10}
            maxAngle={50}
            radius={3.5}
            borderStyle="1px solid var(--navbar-border)"
            faceColor="var(--card-bg)"
            rippleColor="var(--accent)"
            rippleSpeed={2}
            autoAnimate={true}
            rippleOnClick={true}
            shadow={true}
          />
        </div>
      </div>
    </PageWrapper>
  );
}
