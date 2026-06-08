import PageWrapper from "@/components/PageWrapper";
import Link from "next/link";
import TextScramble from "@/components/TextScramble";
import { GoArrowUpRight } from "react-icons/go";
import { FaGithub } from "react-icons/fa";

export default function LensProjectPage() {
  return (
    <PageWrapper className="flex flex-col min-h-screen py-16 md:py-24">
      {/* Back button */}
      <Link
        href="/work"
        className="font-mono text-xs text-muted hover:text-accent mb-8 inline-flex items-center gap-2 cursor-none select-none"
      >
        ← back.to_work()
      </Link>

      {/* Header */}
      <div className="relative mb-8">
        <span className="ghost-number hidden md:block">SYS</span>
        <span className="font-mono text-xs text-accent block mb-2 relative z-10">
          {"// project.lens.case_study"}
        </span>
        <h1 className="font-sans font-bold text-[48px] md:text-[72px] text-dark leading-none text-left relative z-10">
          <TextScramble text="LENS AI Forensics" delay={200} />
        </h1>
        <p className="font-sans text-[16px] text-dark/70 mt-3 relative z-10 max-w-[650px] leading-relaxed">
          An advanced artificial intelligence forensics platform designed to verify trust in media by detecting synthetic deepfakes, face swaps, and GAN-generated boundary anomalies in real-time.
        </p>
      </div>

      {/* GitHub Button */}
      <div className="mb-10 relative z-10">
        <a
          href="https://github.com/anshuman-nayak/lens"
          target="_blank"
          rel="noopener noreferrer"
          className="nav-card-link text-dark hover:text-accent font-medium flex items-center gap-2 py-2 px-4 transition-all cursor-none w-fit border border-[var(--navbar-border)] rounded-[6px] text-xs font-mono"
        >
          <GoArrowUpRight className="text-accent w-4 h-4" />
          <FaGithub className="text-dark/70 w-4 h-4" />
          <span>View GitHub Repository</span>
        </a>
      </div>

      {/* Grid structure of metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 font-mono text-xs text-dark/80">
        <div className="border border-[var(--navbar-border)] p-6 md:p-8 bg-transparent">
          <span className="text-zinc-500 block mb-1">YEAR //</span>
          <span className="text-dark font-bold text-xl">2026</span>
        </div>
        <div className="border border-[var(--navbar-border)] p-6 md:p-8 bg-transparent">
          <span className="text-zinc-500 block mb-1">ROLE //</span>
          <span className="text-dark font-bold text-xl">Creator & Lead</span>
        </div>
        <div className="border border-[var(--navbar-border)] p-6 md:p-8 bg-transparent">
          <span className="text-zinc-500 block mb-1">LATENCY //</span>
          <span className="text-green-500 font-bold text-xl">&lt; 80ms / Frame</span>
        </div>
        <div className="border border-[var(--navbar-border)] p-6 md:p-8 bg-transparent">
          <span className="text-zinc-500 block mb-1">ACCURACY //</span>
          <span className="text-green-500 font-bold text-xl">98.4% AUROC</span>
        </div>
      </div>

      {/* Detailed Technical Content */}
      <div className="grid grid-cols-1 md:grid-cols-[60fr_40fr] gap-12 w-full items-start">
        {/* Left Column — Detailed Breakdown */}
        <div className="flex flex-col gap-8">
          {/* Section 1: The Problem */}
          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs text-accent mt-2">{"// section.challenge"}</span>
            <h3 className="font-sans font-bold text-xl text-dark">The Challenge</h3>
            <p className="font-sans text-sm text-dark/80 leading-relaxed">
              With the explosion of sophisticated generative AI models, the barrier to creating ultra-realistic synthetic media has plummeted. Face-swaps, deepfakes, and artificial voice clones are actively deployed in social engineering attacks, fake news campaigns, and corporate fraud. Identifying these mutations requires more than manual observation — it requires low-latency, pixel-level deep forensic checking.
            </p>
            <p className="font-sans text-sm text-dark/70 leading-relaxed">
              LENS was built to resolve this exact trust deficit by analyzing high-frequency pixel anomalies, blending convolutional facial landmark extractors with deep spatial-temporal transformer grids.
            </p>
          </div>

          {/* Section 2: Core Engineering Architecture */}
          <div className="flex flex-col gap-4 border-t border-[var(--navbar-border)] pt-8 mt-4">
            <span className="font-mono text-xs text-accent">{"// section.architecture"}</span>
            <h3 className="font-sans font-bold text-xl text-dark">System Architecture</h3>
            <div className="border border-[var(--navbar-border)] p-5 bg-transparent font-mono text-xs text-dark/80 flex flex-col gap-3 leading-relaxed rounded-[8px]">
              <span className="text-accent">{"// execution_pipeline_telemetry.log"}</span>
              <div className="flex flex-col gap-2.5 font-mono text-[11px] text-dark/70 pl-2 border-l border-accent/25">
                <div>[01] INPUT STREAM: High-definition raw video file or webcam frame buffer array.</div>
                <div>[02] FACIAL EXTRACTION: OpenCV Haar-Cascade and MTCNN extract face coordinates in under 12ms.</div>
                <div>[03] FORENSIC GRID SCAN: Multi-scale PyTorch Convolutional Neural Networks inspect high-frequency noise textures.</div>
                <div>[04] BOUNDARY ANALYSIS: GAN-boundary detector isolates synthetic artifacts at patch interfaces.</div>
                <div>[05] VERDICT METRIC: Generates color-coded authenticity heatmap overlays onto UI web pages.</div>
              </div>
            </div>
          </div>

          {/* Section 3: Achievements */}
          <div className="flex flex-col gap-3 border-t border-[var(--navbar-border)] pt-8 mt-4">
            <span className="font-mono text-xs text-accent">{"// section.achievements"}</span>
            <h3 className="font-sans font-bold text-xl text-dark">Key Engineering Achievements</h3>
            <ol className="flex flex-col gap-4 font-sans text-sm text-dark/80 pl-5 list-decimal">
              <li>
                <strong>Real-Time Video Inferencing</strong> - Integrated a low-latency inferencing wrapper inside FastAPI to support live streaming processing under 80 milliseconds per frame buffer.
              </li>
              <li>
                <strong>High Accuracy Thresholds</strong> - Attained a peak 98.4% AUROC detection accuracy benchmark when tested against deepfake and face-swap datasets (FaceForensics++ benchmark models).
              </li>
              <li>
                <strong>Visual Authenticity Heatmaps</strong> - Custom developed interactive canvas overlays displaying heatmaps to visually isolate high-probability fake segments (e.g., mouth, eyes, boundaries).
              </li>
            </ol>
          </div>
        </div>

        {/* Right Column — Sidebar Stack Details */}
        <div className="flex flex-col gap-6 border border-[var(--navbar-border)] p-6 bg-transparent rounded-[16px]">
          <span className="font-mono text-xs text-accent">{"// stack.lens_production"}</span>
          
          <div className="flex flex-col gap-6 font-mono text-xs text-dark/75">
            <div className="border-l-2 border-l-purple-500 pl-3">
              <p className="text-dark font-bold uppercase tracking-wider mb-1.5 text-[10px] text-accent">{"// core.frameworks"}</p>
              <div className="flex flex-wrap gap-1.5">
                <span className="tag-pill text-sm px-2.5 py-1">Python</span>
                <span className="tag-pill text-sm px-2.5 py-1">PyTorch</span>
                <span className="tag-pill text-sm px-2.5 py-1">FastAPI</span>
                <span className="tag-pill text-sm px-2.5 py-1">OpenCV</span>
              </div>
            </div>

            <div className="border-l-2 border-l-amber-500 pl-3">
              <p className="text-dark font-bold uppercase tracking-wider mb-1.5 text-[10px] text-accent">{"// computer.vision.libs"}</p>
              <div className="flex flex-wrap gap-1.5">
                <span className="tag-pill text-sm px-2.5 py-1">MTCNN</span>
                <span className="tag-pill text-sm px-2.5 py-1">ResNet</span>
                <span className="tag-pill text-sm px-2.5 py-1">ViT Grids</span>
                <span className="tag-pill text-sm px-2.5 py-1">FFmpeg</span>
              </div>
            </div>

            <div className="border-l-2 border-l-blue-500 pl-3">
              <p className="text-dark font-bold uppercase tracking-wider mb-1.5 text-[10px] text-accent">{"// client.wrapper"}</p>
              <div className="flex flex-wrap gap-1.5">
                <span className="tag-pill text-sm px-2.5 py-1">React</span>
                <span className="tag-pill text-sm px-2.5 py-1">Tailwind CSS</span>
                <span className="tag-pill text-sm px-2.5 py-1">Chart.js</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
