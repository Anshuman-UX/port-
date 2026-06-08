"use client";

import React from "react";
import { Timeline } from "@/components/ui/timeline";
import PageWrapper from "@/components/PageWrapper";
import TextScramble from "@/components/TextScramble";

export default function JourneyPage() {
  const data = [
    {
      title: "2024 — The Beginning",
      content: (
        <div className="flex flex-col gap-2 mb-4 text-xs font-normal text-dark/80 md:text-sm leading-relaxed">
          <p>Started college at GIET University, Odisha.</p>
          <p>CSE with AI/ML specialization.</p>
          <p>First exposure to programming — C, Python basics.</p>
          <p>Started learning JavaScript, Node.js, Express.</p>
        </div>
      ),
    },
    {
      title: "2025 — Started Building",
      content: (
        <div className="flex flex-col gap-2 mb-4 text-xs font-normal text-dark/80 md:text-sm leading-relaxed">
          <p>Built first REST APIs and backend projects.</p>
          <p>Deep dive into DevOps, Docker, system design.</p>
          <p>Explored LangChain, RAG, and multi-agent systems.</p>
          <p>Built Delta ERP — Next.js, Supabase, Razorpay.</p>
          <p>Built SkyVault — real-time GCS for multi-UAV using Rust/Axum.</p>
        </div>
      ),
    },
    {
      title: "2026 — Shipping & Learning",
      content: (
        <div className="flex flex-col gap-2 mb-4 text-xs font-normal text-dark/80 md:text-sm leading-relaxed">
          <p>Built LENS — AI forensics platform for deepfake detection.</p>
          <p>Designed GPS-Denied Drone with mmWave SLAM + ROS.</p>
          <p>Built and deployed this portfolio.</p>
          <p>Still exploring, still building, still learning.</p>
        </div>
      ),
    },
    {
      title: "Now — The Journey Continues",
      content: (
        <div className="flex flex-col gap-2 mb-4 text-xs font-normal text-dark/80 md:text-sm leading-relaxed">
          <p>Deep in backend engineering, DevOps, and robotics.</p>
          <p>Learning every day, building real things.</p>
          <p>The destination is clear — just enjoying the process.</p>
        </div>
      ),
    },
  ];

  return (
    <PageWrapper className="flex flex-col min-h-screen py-16 md:py-24">
      {/* Header */}
      <div className="relative mb-4">
        <span className="ghost-number hidden md:block">06</span>
        <span className="font-mono text-xs text-muted block mb-2 relative z-10">
          {"// section.journey"}
        </span>
        <h1 className="font-sans font-bold text-[56px] md:text-[80px] text-dark leading-none text-left relative z-10">
          <TextScramble text="The Journey" delay={200} />
        </h1>
      </div>

      {/* Timeline */}
      <div className="relative w-full overflow-clip">
        <Timeline data={data} />
      </div>
    </PageWrapper>
  );
}
