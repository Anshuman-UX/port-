"use client";

import { useState } from "react";
import PageWrapper from "@/components/PageWrapper";
import Link from "next/link";
import TextScramble from "@/components/TextScramble";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    slug: "lens",
    iconColor: "#2356f6",
    year: "2026",
    role: "Creator & Developer",
    title: "LENS",
    desc: "An AI forensics platform for deepfake and synthetic media detection. Solves the trust problem in media consumption.",
    highlights: [
      "Designed real-time synthetic media identification pipelines using Custom Deep Learning Models.",
      "Integrated FastAPI backend for extremely low-latency inferencing (under 80ms latency per video frame).",
      "Constructed a clean, high-performance React frontend showing colored authenticity heatmaps.",
      "Leveraged OpenCV for face-tracking extraction and GAN-boundary detection grids."
    ],
    tags: ["Python", "PyTorch", "FastAPI", "OpenCV", "React"],
    gradient: "from-[#2356f6] to-[#00d2ff]",
    status: "Live",
    statusClass: "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20",
    category: "Web",
    github: "https://github.com/anshuman-nayak/lens",
  },
  {
    slug: "agentic-research",
    iconColor: "#7c3aed",
    year: "2026",
    role: "Builder",
    title: "Agentic Research Assistant",
    desc: "A multi-agent AI system with autonomous tool usage, memory states, and dynamic task execution.",
    highlights: [
      "Structured resilient multi-agent coordination using LangGraph and persistent state management.",
      "Equipped agents with custom tools to fetch preprints from arXiv, crawl web search nodes, and verify citations.",
      "Stored agent query memories, trace-logs, and documents inside MongoDB collections.",
      "Configured secure OpenAI API keys usage, minimizing rate limits through token-bucket throttling."
    ],
    tags: ["LangChain", "LangGraph", "FastAPI", "MongoDB", "OpenAI API"],
    gradient: "from-[#7c3aed] to-[#d946ef]",
    status: "Open Source",
    statusClass: "bg-blue-500/10 text-blue-500 border border-blue-500/20",
    category: "AI/ML",
    github: "https://github.com/anshuman-nayak/agentic-research",
  },
  {
    slug: "robotics",
    iconColor: "#888888",
    year: "2026",
    role: "Hardware & Software Integration",
    title: "Autonomous GPS-Denied Drone",
    desc: "Engineered an autonomous drone capable of navigating environments without GPS by integrating physical hardware with advanced ROS software stacks.",
    highlights: [
      "Built a custom autonomous drone system designed specifically for GPS-denied navigation.",
      "Integrated complex hardware sensors (LiDAR, optical flow) with flight controllers and companion computers.",
      "Configured advanced Robot Operating System (ROS) nodes for real-time sensor fusion and path planning.",
      "Developed seamless communication interfaces between hardware components and high-level software logic."
    ],
    tags: ["ROS", "Hardware Integration", "C++", "Python", "Drones"],
    gradient: "from-[#f59e0b] to-[#ef4444]",
    status: "In Progress",
    statusClass: "bg-amber-500/10 text-amber-500 border border-amber-500/20",
    category: "Hardware",
    github: "https://github.com/anshuman-nayak/drone",
  },
];

function PixelIcon({ color }: { color: string }) {
  return (
    <div className="grid grid-cols-2 gap-[2px] w-fit shrink-0">
      <div className="w-[7px] h-[7px]" style={{ backgroundColor: color }} />
      <div
        className="w-[7px] h-[7px]"
        style={{ backgroundColor: color, opacity: 0.5 }}
      />
      <div
        className="w-[7px] h-[7px]"
        style={{ backgroundColor: color, opacity: 0.5 }}
      />
      <div className="w-[7px] h-[7px]" style={{ backgroundColor: color }} />
    </div>
  );
}

export default function WorkPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [expandedProjects, setExpandedProjects] = useState<Record<string, boolean>>({});

  const toggleExpand = (slug: string) => {
    setExpandedProjects((prev) => ({
      ...prev,
      [slug]: !prev[slug],
    }));
  };

  const filteredProjects = activeFilter === "All"
    ? projects
    : projects.filter((p) => p.category === activeFilter);

  return (
    <PageWrapper className="flex flex-col min-h-screen py-16 md:py-24">
      {/* Header */}
      <div className="relative mb-12">
        <span className="ghost-number hidden md:block">03</span>
        <span className="font-mono text-xs text-muted block mb-2 relative z-10">
          {"// section.work"}
        </span>
        <h1 className="font-sans font-bold text-[56px] md:text-[80px] text-dark leading-none text-left relative z-10">
          <TextScramble text="Featured Work" delay={200} />
        </h1>
      </div>

      {/* Filter chips */}
      <div className="flex flex-wrap gap-3 mb-10 relative z-10">
        {["All", "AI/ML", "Hardware", "Web"].map((category) => (
          <button
            key={category}
            onClick={() => setActiveFilter(category)}
            className={`font-mono text-xs border px-4 py-2 rounded-[6px] transition-all duration-200 cursor-none ${
              activeFilter === category
                ? "bg-accent text-white border-accent"
                : "border-card-border text-muted hover:border-accent hover:text-accent"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Full-width horizontal cards */}
      <div className="flex flex-col gap-8">
        {filteredProjects.map((project) => {
          const isExpanded = !!expandedProjects[project.slug];
          return (
            <Link
              key={project.title}
              href={`/work/${project.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block cursor-none group select-none hover:no-underline"
              data-category={project.category}
            >
              <div className="project-card p-6 md:p-8 relative overflow-hidden">
                {/* Colored Top Accent Bar */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${project.gradient}`} />

                <div className="flex flex-col gap-6">
                  {/* Content */}
                  <div className="flex-1 flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                      <PixelIcon color={project.iconColor} />
                      <span className="font-mono text-xs text-accent">
                        {project.year} &middot; {project.role}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="project-title font-sans font-semibold text-[26px] md:text-[32px] text-dark transition-colors duration-200">
                        {project.title}
                      </h2>
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-mono font-medium border ${project.statusClass}`}>
                        {project.status}
                      </span>
                    </div>

                    {/* Tech Stack Tags (moved below project title) */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span key={tag} className="tag-pill">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <p className="font-sans text-sm text-dark/70 leading-relaxed max-w-[550px] mt-1">
                      {project.desc}
                    </p>

                    {/* Collapsible bullet points */}
                    {isExpanded && (
                      <div className="mt-2 flex flex-col gap-2 transition-all duration-300">
                        <span className="font-mono text-[11px] text-accent tracking-widest uppercase">{"// core.highlights"}</span>
                        <ul className="flex flex-col gap-1.5 font-sans text-xs text-dark/80 max-w-[580px]">
                          {project.highlights.map((highlight, index) => (
                            <li key={index} className="flex gap-2 leading-relaxed">
                              <span className="text-accent">•</span>
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Card Footer Actions */}
                  <div className="mt-2 pt-4 border-t border-card-border flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      {/* Small GitHub Icon Button */}
                      <span
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          window.open(project.github, "_blank", "noopener,noreferrer");
                        }}
                        className="p-2 border border-card-border hover:border-accent hover:text-accent rounded-md transition-colors duration-200 flex items-center justify-center text-dark/70 hover:bg-zinc-800/10 cursor-none"
                        title="View GitHub Repository"
                      >
                        <FaGithub className="w-4 h-4" />
                      </span>

                      {/* Details toggle button */}
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          toggleExpand(project.slug);
                        }}
                        className="font-mono text-xs text-accent hover:underline flex items-center gap-1 cursor-none bg-transparent border-none p-0"
                      >
                        {isExpanded ? "Collapse ↑" : "Details ↓"}
                      </button>
                    </div>

                    {/* Case study link indicator */}
                    <div className="flex items-center gap-1.5 font-mono text-[10px] text-zinc-500 tracking-wider group-hover:text-accent transition-colors duration-200">
                      <span>{"// explore case study.sh ↗"}</span>
                      <span className="w-1.5 h-3 bg-zinc-500 group-hover:bg-accent inline-block select-none" />
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* View all button */}
      <div className="flex justify-center mt-12">
        <Link
          href="https://github.com/anshuman-nayak"
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-sm border border-accent text-accent px-6 py-3 rounded-[8px] hover:bg-accent hover:text-white transition-all duration-200 cursor-none"
        >
          View all repositories on GitHub →
        </Link>
      </div>
    </PageWrapper>
  );
}

