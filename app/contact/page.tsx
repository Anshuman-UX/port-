"use client";

import PageWrapper from "@/components/PageWrapper";
import ConsoleContactForm from "@/components/ConsoleContactForm";
import TextScramble from "@/components/TextScramble";
import { GoArrowUpRight } from "react-icons/go";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

export default function ContactPage() {
  return (
    <PageWrapper className="flex flex-col min-h-screen py-16 md:py-24">
      {/* Header */}
      <div className="relative mb-12">
        <span className="ghost-number hidden md:block">05</span>
        <span className="font-mono text-xs text-muted block mb-2 relative z-10">
          {"// section.contact"}
        </span>
        <h1 className="font-sans font-bold text-[56px] md:text-[80px] text-dark leading-none text-left relative z-10">
          <TextScramble text="Reach Out" delay={200} />
        </h1>
      </div>

      {/* Grid of details & terminal form */}
      <div className="grid grid-cols-1 md:grid-cols-[45fr_55fr] gap-12 w-full items-start">
        {/* Left Column — Info Block */}
        <div className="flex flex-col gap-6 w-full items-start">
          <div>
            <h2 className="font-sans font-bold text-[32px] md:text-[40px] text-dark leading-tight">
              Anshuman Nayak
            </h2>
            <p className="font-mono text-xs text-accent mt-2">
              Backend Engineer &middot; Open to opportunities
            </p>
          </div>

          <div className="flex flex-col gap-3 font-sans text-sm w-full mt-4">
            <a
              href="mailto:anshumannayak737@gmail.com"
              className="nav-card-link text-dark hover:text-accent font-medium flex items-center gap-2 py-1.5 transition-all cursor-none w-fit"
            >
              <GoArrowUpRight className="text-accent w-4 h-4 shrink-0" />
              <FaEnvelope className="text-dark/50 w-4 h-4 shrink-0" />
              <span>anshumannayak737@gmail.com</span>
            </a>

            <a
              href="https://github.com/Anshuman-UX"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-card-link text-dark hover:text-accent font-medium flex items-center gap-2 py-1.5 transition-all cursor-none w-fit"
            >
              <GoArrowUpRight className="text-accent w-4 h-4 shrink-0" />
              <FaGithub className="text-dark/50 w-4 h-4 shrink-0" />
              <span>github.com/Anshuman-UX</span>
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-card-link text-dark hover:text-accent font-medium flex items-center gap-2 py-1.5 transition-all cursor-none w-fit"
            >
              <GoArrowUpRight className="text-accent w-4 h-4 shrink-0" />
              <FaLinkedin className="text-dark/50 w-4 h-4 shrink-0" />
              <span>linkedin.com</span>
            </a>
          </div>
        </div>

        {/* Right Column — Encrypted Form */}
        <div className="flex justify-center md:justify-end w-full">
          <ConsoleContactForm />
        </div>
      </div>

      {/* Footer-like info */}
      <div className="mt-24 pt-8 border-t border-[var(--navbar-border)] text-center">
        <p className="font-mono text-xs text-muted">
          © 2026 Anshuman Nayak · Built with intention
        </p>
      </div>
    </PageWrapper>
  );
}
