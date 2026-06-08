"use client";

import { useTheme } from "./ThemeProvider";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    
    const activeMode = theme === "light" ? "LIGHT" : "DARK";
    const chars = "01#@!X%";
    let frame = 0;
    
    const interval = setInterval(() => {
      setDisplayText(
        `[ MODE // ${activeMode.split("").map((c, i) => 
          frame > i ? c : chars[Math.floor(Math.random() * chars.length)]
        ).join("")} ]`
      );
      
      if (++frame > activeMode.length) {
        setDisplayText(`[ MODE // ${activeMode} ]`);
        clearInterval(interval);
      }
    }, 45);

    return () => clearInterval(interval);
  }, [theme, mounted]);

  if (!mounted) {
    return (
      <span className="font-mono text-xs text-muted select-none">
        [ MODE // LIGHT ]
      </span>
    );
  }

  return (
    <button
      onClick={toggleTheme}
      className="font-mono text-xs text-dark hover:text-accent select-none border border-transparent hover:border-accent/30 px-2 py-1 transition-all duration-200"
      title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
    >
      {displayText || `[ MODE // ${theme === "light" ? "LIGHT" : "DARK"} ]`}
    </button>
  );
}
