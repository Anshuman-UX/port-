"use client";

import { useState, useEffect } from "react";

interface TextScrambleProps {
  text: string;
  className?: string;
  delay?: number;
}

export default function TextScramble({
  text,
  className = "",
  delay = 200,
}: TextScrambleProps) {
  const [display, setDisplay] = useState(() =>
    text
      .split("")
      .map((c) => (c === " " ? " " : "#"))
      .join("")
  );

  useEffect(() => {
    const chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#@!%^*<>+-=~{}[]|";
    let frame = 0;
    const totalFrames = 32;
    const frameDelay = 35; // 35ms for high frame-rate, fluid scrambling

    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        setDisplay(
          text
            .split("")
            .map((char, i) => {
              if (char === " ") return " ";
              
              // Wave progression from left to right
              const startFrame = (i / text.length) * (totalFrames * 0.65);
              
              // Resolve phase
              if (frame > startFrame + 8) {
                return char; // fully resolved to original text
              }
              
              // Scramble phase
              if (frame > startFrame) {
                return chars[Math.floor(Math.random() * chars.length)];
              }
              
              // Initial block phase
              return "#";
            })
            .join("")
        );
        if (++frame > totalFrames + 8) {
          setDisplay(text);
          clearInterval(interval);
        }
      }, frameDelay);

      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(timeout);
  }, [text, delay]);

  return <span className={className}>{display}</span>;
}
