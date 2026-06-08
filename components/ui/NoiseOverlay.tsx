"use client";
import React, { useRef, useEffect } from "react";

export default function NoiseOverlay({ 
  patternRefreshInterval = 2, 
  patternAlpha = 12 
}: { 
  patternRefreshInterval?: number; 
  patternAlpha?: number 
}) {
  const ref = useRef<HTMLCanvasElement | null>(null);
  
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    
    const ctx = c.getContext("2d", { alpha: true });
    if (!ctx) return;
    
    let f = 0, id = 0;
    const S = 1024;
    
    const resize = () => {
      c.width = S;
      c.height = S;
      c.style.width = "100vw";
      c.style.height = "100vh";
    };
    
    const draw = () => {
      const img = ctx.createImageData(S, S);
      const d = img.data;
      for (let i = 0; i < d.length; i += 4) {
        const v = Math.random() * 255;
        d[i] = v;
        d[i + 1] = v;
        d[i + 2] = v;
        d[i + 3] = patternAlpha;
      }
      ctx.putImageData(img, 0, 0);
    };
    
    const loop = () => {
      if (f % patternRefreshInterval === 0) draw();
      f++;
      id = requestAnimationFrame(loop);
    };
    
    window.addEventListener("resize", resize);
    resize();
    loop();
    
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(id);
    };
  }, [patternRefreshInterval, patternAlpha]);

  return (
    <canvas 
      ref={ref} 
      className="pointer-events-none fixed inset-0 z-50" 
      style={{ imageRendering: "pixelated", opacity: "var(--noise-opacity, 0.2)" }}
    />
  );
}
