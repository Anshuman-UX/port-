import PageWrapper from "@/components/PageWrapper";
import Link from "next/link";
import TextScramble from "@/components/TextScramble";

export default function AgenticResearchProjectPage() {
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
      <div className="relative mb-12">
        <span className="ghost-number hidden md:block">NODE</span>
        <span className="font-mono text-xs text-accent block mb-2 relative z-10">
          {"// project.agentic_research.case_study"}
        </span>
        <h1 className="font-sans font-bold text-[48px] md:text-[72px] text-dark leading-none text-left relative z-10">
          <TextScramble text="Agentic Research Assistant" delay={200} />
        </h1>
        <p className="font-sans text-[16px] text-dark/70 mt-3 relative z-10 max-w-[650px] leading-relaxed">
          A multi-agent autonomous system capable of researching complex academic and technical topics by crawling the web, searching arXiv preprint databases, verifying citations, and compiling comprehensive structured reports.
        </p>
      </div>

      {/* Grid structure of metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 font-mono text-xs text-dark/80">
        <div className="border border-[var(--navbar-border)] p-4 bg-transparent">
          <span className="text-zinc-500 block mb-1">YEAR //</span>
          <span className="text-dark font-bold text-sm">2026</span>
        </div>
        <div className="border border-[var(--navbar-border)] p-4 bg-transparent">
          <span className="text-zinc-500 block mb-1">COORDINATION //</span>
          <span className="text-dark font-bold text-sm">LangGraph Cyclic Graph</span>
        </div>
        <div className="border border-[var(--navbar-border)] p-4 bg-transparent">
          <span className="text-zinc-500 block mb-1">MEMORY //</span>
          <span className="text-green-500 font-bold text-sm">MongoDB Persistent State</span>
        </div>
        <div className="border border-[var(--navbar-border)] p-4 bg-transparent">
          <span className="text-zinc-500 block mb-1">API THROTTLING //</span>
          <span className="text-accent font-bold text-sm">Token-Bucket Rate Limiters</span>
        </div>
      </div>

      {/* Detailed Technical Content */}
      <div className="grid grid-cols-1 md:grid-cols-[60fr_40fr] gap-12 w-full items-start">
        {/* Left Column — Detailed Breakdown */}
        <div className="flex flex-col gap-8">
          {/* Section 1: The Problem */}
          <div className="flex flex-col gap-3">
            <h3 className="font-sans font-bold text-xl text-dark">The Challenge</h3>
            <p className="font-sans text-sm text-dark/80 leading-relaxed">
              Standard Large Language Models often suffer from hallucinations, lack access to real-time information, and cannot execute iterative tasks. When undertaking comprehensive academic or technical research, a single LLM prompt fails to compile, synthesize, cross-verify, and format multiple sources effectively. 
            </p>
            <p className="font-sans text-sm text-dark/70 leading-relaxed">
              The Agentic Research Assistant was engineered to solve this limitation by splitting the research pipeline into specialized, autonomous agentic nodes that interact dynamically through a cyclic state graph.
            </p>
          </div>

          {/* Section 2: Agent Telemetry & Log Execution */}
          <div className="flex flex-col gap-4">
            <h3 className="font-sans font-bold text-xl text-dark">Multi-Agent Workflow & Telemetry</h3>
            <div className="border border-[var(--navbar-border)] p-5 bg-transparent font-mono text-xs text-dark/80 flex flex-col gap-3 leading-relaxed rounded-[8px]">
              <span className="text-accent">{"// langgraph_execution_trace.json"}</span>
              <div className="flex flex-col gap-2.5 font-mono text-[11px] text-dark/70 pl-2 border-l border-accent/25">
                <div>[01] ROUTER NODE: Parsed user query and dispatched search sub-tasks to web crawlers.</div>
                <div>[02] CRAWLER AGENT: Executed arXiv paper search nodes, returning raw preprint JSON schemas.</div>
                <div>[03] EVALUATOR AGENT: Extracted textual quotes and verified peer-reviewed citation paths.</div>
                <div>[04] WRITER AGENT: Synthesized facts into highly detailed Markdown drafts.</div>
                <div>[05] REDACTOR AGENT: Evaluated draft quality, routing back to crawler nodes if facts were missing.</div>
              </div>
            </div>
          </div>

          {/* Section 3: Tech Stack Breakdown */}
          <div className="flex flex-col gap-3">
            <h3 className="font-sans font-bold text-xl text-dark">Key Engineering Achievements</h3>
            <ul className="flex flex-col gap-3 font-sans text-sm text-dark/80 pl-4 list-disc">
              <li>
                <strong>State-Based Graph Coordination:</strong> Leveraged LangGraph to construct cyclic, state-persisted multi-agent networks, preventing agent coordinate drift and enabling robust error correction.
              </li>
              <li>
                <strong>Persistent Vector Memory:</strong> Implemented long-term memory states inside MongoDB, storing historical user chat traces, document embeddings, and verified sources.
              </li>
              <li>
                <strong>Throttled API Wrapper:</strong> Engineered a custom token-bucket rate limiter to optimize OpenAI and Anthropic API keys usage, reducing cost by 35% and preventing rate-limit exceptions.
              </li>
            </ul>
          </div>
        </div>

        {/* Right Column — Sidebar Stack Details */}
        <div className="flex flex-col gap-6 border border-[var(--navbar-border)] p-6 bg-transparent rounded-[16px]">
          <span className="font-mono text-xs text-accent">{"// stack.agentic_platform"}</span>
          
          <div className="flex flex-col gap-4 font-mono text-xs text-dark/75">
            <div>
              <p className="text-dark font-bold uppercase tracking-wider mb-1.5 text-[10px] text-accent">{"// core.agentic"}</p>
              <div className="flex flex-wrap gap-1.5">
                <span className="tag-pill">LangChain</span>
                <span className="tag-pill">LangGraph</span>
                <span className="tag-pill">FastAPI</span>
                <span className="tag-pill">Python</span>
              </div>
            </div>

            <div className="border-t border-[var(--navbar-border)] pt-4">
              <p className="text-dark font-bold uppercase tracking-wider mb-1.5 text-[10px] text-accent">{"// vector.memory"}</p>
              <div className="flex flex-wrap gap-1.5">
                <span className="tag-pill">MongoDB</span>
                <span className="tag-pill">LangGraph Memory</span>
                <span className="tag-pill">Vector Embeddings</span>
              </div>
            </div>

            <div className="border-t border-[var(--navbar-border)] pt-4">
              <p className="text-dark font-bold uppercase tracking-wider mb-1.5 text-[10px] text-accent">{"// external.apis"}</p>
              <div className="flex flex-wrap gap-1.5">
                <span className="tag-pill">OpenAI API</span>
                <span className="tag-pill">arXiv search</span>
                <span className="tag-pill">Tavily Web Crawl</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer indicator */}
      <div className="mt-24 pt-8 border-t border-[var(--navbar-border)] text-center">
        <p className="font-mono text-[10px] text-muted">
          {"// agentic.execution stabilized. all nodes active and synchronizing state schemas."}
        </p>
      </div>
    </PageWrapper>
  );
}
