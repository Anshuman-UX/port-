"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import CardNav from "./ui/CardNav";

const navItems = [
  {
    label: "About",
    bgColor: "var(--card-bg)",
    textColor: "var(--text-color)",
    links: [
      { label: "Home", href: "/", ariaLabel: "Home Page" },
      { label: "Biography", href: "/about", ariaLabel: "Biography & Coordinates" },
    ],
  },
  {
    label: "Credentials",
    bgColor: "var(--card-bg)",
    textColor: "var(--text-color)",
    links: [
      { label: "Featured Work", href: "/work", ariaLabel: "Featured Projects" },
      { label: "Technical Stack", href: "/stack", ariaLabel: "Tech Stack & Skills" },
      { label: "Journey", href: "/journey", ariaLabel: "My Journey Timeline" },
    ],
  },
  {
    label: "Connect",
    bgColor: "var(--card-bg)",
    textColor: "var(--text-color)",
    links: [
      { label: "Secure Email", href: "/contact", ariaLabel: "Send secure email" },
      { label: "GitHub Profile", href: "https://github.com/Anshuman-UX", ariaLabel: "GitHub profile link" },
      { label: "LinkedIn Profile", href: "https://linkedin.com", ariaLabel: "LinkedIn profile link" },
      { label: "Download Resume", href: "/resume.pdf", ariaLabel: "Download Resume" },
    ],
  },
];


export default function Navbar() {
  const pathname = usePathname();
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* ===== FLOATING DYNAMIC CARD NAVBAR ===== */}
      <CardNav items={navItems} />

      {/* ===== BOTTOM STATUS BAR ===== */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-[var(--navbar-bg)] border-t border-[var(--navbar-border)] h-10 flex items-center px-4 md:px-8">
        <div className="flex items-center justify-between w-full font-mono text-[11px]">
          {/* Left — path */}
          <span className="text-[#555]">
            {pathname === "/" ? "~/home" : `~/portfolio${pathname}`}
          </span>

          {/* Right — time + cursor */}
          <div className="flex items-center gap-3">
            <span className="text-[#444] hidden sm:inline">{time}</span>
            <span className="text-accent terminal-cursor">$</span>
          </div>
        </div>
      </div>
    </>
  );
}
