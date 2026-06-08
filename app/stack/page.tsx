import PageWrapper from "@/components/PageWrapper";
import LogoLoop from "@/components/ui/LogoLoop";
import TextScramble from "@/components/TextScramble";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiMongodb,
  SiDocker,
  SiPython,
  SiPytorch,
  SiFastapi,
  SiPostman,
  SiGithub,
} from "react-icons/si";

const techLogos = [
  { node: <SiReact />, title: "React", href: "https://react.dev" },
  { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org" },
  { node: <SiTypescript />, title: "TypeScript", href: "https://www.typescriptlang.org" },
  { node: <SiTailwindcss />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
  { node: <SiNodedotjs />, title: "Node.js", href: "https://nodejs.org" },
  { node: <SiMongodb />, title: "MongoDB", href: "https://mongodb.com" },
  { node: <SiDocker />, title: "Docker", href: "https://docker.com" },
  { node: <SiPython />, title: "Python", href: "https://python.org" },
  { node: <SiPytorch />, title: "PyTorch", href: "https://pytorch.org" },
  { node: <SiFastapi />, title: "FastAPI", href: "https://fastapi.tiangolo.com" },
  { node: <SiPostman />, title: "Postman", href: "https://postman.com" },
  { node: <SiGithub />, title: "GitHub", href: "https://github.com/anshuman-nayak" },
];

const stackGroups = [
  {
    name: "BACKEND",
    borderClass: "border-l-2 border-l-blue-500",
    badge: "Core Stack",
    badgeClass: "bg-blue-500/10 text-blue-500 border border-blue-500/20",
    isCore: true,
    proficiencies: [
      { name: "Node.js", percent: "90%" },
      { name: "Express.js", percent: "90%" },
      { name: "REST APIs", percent: "100%" },
      { name: "GraphQL", percent: "60%" },
      { name: "WebSockets", percent: "70%" },
    ],
  },
  {
    name: "DATABASE & INFRA",
    displayName: "DEVOPS & INFRA",
    borderClass: "border-l-2 border-l-amber-500",
    badge: "Core Stack",
    badgeClass: "bg-amber-500/10 text-amber-500 border border-amber-500/20",
    isCore: true,
    proficiencies: [
      { name: "MongoDB", percent: "90%" },
      { name: "Docker", percent: "70%" },
      { name: "Nginx", percent: "60%" },
      { name: "GitHub Actions", percent: "70%" },
      { name: "Linux / Bash", percent: "80%" },
    ],
  },
  {
    name: "AI / ML / AGENTIC",
    borderClass: "border-l-2 border-l-teal-500",
    badge: "Exploring",
    badgeClass: "bg-teal-500/10 text-teal-500 border border-teal-500/20",
    isCore: false,
    proficiencies: [
      { name: "Python", percent: "100%" },
      { name: "PyTorch", percent: "80%" },
      { name: "FastAPI", percent: "90%" },
      { name: "LangChain/Graph", percent: "90%" },
      { name: "LLM APIs", percent: "100%" },
    ],
  },
  {
    name: "EMBEDDED & ROBOTICS",
    borderClass: "border-l-2 border-l-green-500",
    badge: "Learning",
    badgeClass: "bg-green-500/10 text-green-500 border border-green-500/20",
    isCore: false,
    proficiencies: [
      { name: "Raspberry Pi", percent: "80%" },
      { name: "ROS", percent: "60%" },
      { name: "C++", percent: "70%" },
      { name: "Arduino", percent: "80%" },
    ],
  },
  {
    name: "FRONTEND",
    borderClass: "border-l-2 border-l-purple-500",
    badge: null,
    badgeClass: null,
    isCore: false,
    proficiencies: [
      { name: "React.js", percent: "90%" },
      { name: "Next.js", percent: "90%" },
      { name: "Tailwind CSS", percent: "100%" },
      { name: "TypeScript", percent: "80%" },
      { name: "HTML/CSS", percent: "100%" },
    ],
  },
  {
    name: "MLOPS & TOOLING",
    displayName: "CLOUD & TOOLING",
    borderClass: "border-l-2 border-l-[#ff7f50]",
    badge: null,
    badgeClass: null,
    isCore: false,
    proficiencies: [
      { name: "MLflow / DVC", percent: "70%" },
      { name: "Weights & Biases", percent: "80%" },
      { name: "Streamlit / Gradio", percent: "90%" },
      { name: "Git / GitHub", percent: "100%" },
      { name: "Postman", percent: "90%" },
    ],
  },
];

export default function StackPage() {
  return (
    <PageWrapper className="flex flex-col min-h-screen py-16 md:py-24">
      {/* Header */}
      <div className="relative mb-12">
        <span className="ghost-number hidden md:block">04</span>
        <span className="font-mono text-xs text-muted block mb-2 relative z-10">
          {"// section.stack"}
        </span>
        <h1 className="font-sans font-bold text-[56px] md:text-[80px] text-dark leading-none text-left relative z-10">
          <TextScramble text="Stack" delay={200} />
        </h1>
        <p className="font-sans text-[15px] text-dark/70 mt-3 relative z-10 max-w-[480px]">
          Six fields. Measured system proficiency. Structured entirely around production-grade delivery frameworks.
        </p>
      </div>

      {/* Infinite LogoLoop Ribbon Ticker */}
      <div className="w-full mb-12 py-5 border-y border-[var(--navbar-border)] overflow-hidden relative select-none">
        <LogoLoop
          logos={techLogos}
          speed={60}
          direction="left"
          logoHeight={34}
          gap={48}
          scaleOnHover
          fadeOut
          fadeOutColor="var(--bg-color)"
          ariaLabel="Tech stack dynamic loop ticker"
          className="text-dark/65 hover:text-accent transition-colors duration-300 cursor-none"
        />
      </div>

      {/* Stack grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
        {stackGroups.map((group) => (
          <div
            key={group.name}
            className={`flex flex-col border border-[var(--navbar-border)] p-6 bg-transparent ${group.borderClass} ${
              group.isCore ? "md:col-span-2 md:p-8" : ""
            }`}
          >
            <div className="flex justify-between items-center mb-4 border-b border-[var(--navbar-border)] pb-2">
              <p className="font-mono text-xs text-accent uppercase tracking-widest">
                {"// stack." + (group.displayName || group.name).toLowerCase().replace(/[^a-z0-9]/g, '_')}
              </p>
              {group.badge && (
                <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-medium border ${group.badgeClass}`}>
                  {group.badge}
                </span>
              )}
            </div>
            
            <div className="flex flex-col gap-4 font-mono text-xs text-dark/70">
              {group.proficiencies.map((item) => (
                <div key={item.name} className="flex items-center justify-between gap-4">
                  <span className="text-dark font-medium w-[140px] shrink-0 truncate">{item.name}</span>
                  <div className="flex items-center gap-3 flex-1 justify-end max-w-[200px]">
                    <div className="w-full bg-zinc-200 dark:bg-zinc-800/40 h-1.5 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-accent rounded-full transition-all duration-500"
                        style={{ width: item.percent }}
                      />
                    </div>
                    <span className="text-dark font-semibold min-w-[35px] text-right">{item.percent}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Footer Info */}
      <div className="mt-16 text-center border-t border-[var(--navbar-border)] pt-8">
        <p className="font-mono text-xs text-muted">
          {"// stack.proficiency checks updated. active learning triggers on vector indexes and distributed clusters."}
        </p>
      </div>
    </PageWrapper>
  );
}

