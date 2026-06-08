"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;

    // 1. Initialize Lenis smooth scroller
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Smooth inertia ease-out curve
      orientation: "vertical",
      gestureOrientation: "vertical",
      touchMultiplier: 1.4,
    });

    // 2. Synchronize Lenis scroll updates directly with GSAP ScrollTrigger
    lenis.on("scroll", () => {
      ScrollTrigger.update();
    });

    // 3. Bind GSAP frame ticker to Lenis requestAnimationFrame
    const updateGsapTicker = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateGsapTicker);
    gsap.ticker.lagSmoothing(0); // Prevents scroll stutters on heavy frames


    // 5. Force layout resize triggers to prevent height mismatches
    const handleResize = () => {
      lenis.resize();
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", handleResize);

    // 6. Use ResizeObserver to observe changes in the document body height
    // This captures route transitions, dynamic image loading, font loading, etc.
    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => {
        lenis.resize();
        ScrollTrigger.refresh();
      });
      resizeObserver.observe(document.body);
    }

    // 7. Reset scroll position immediately on route changes
    lenis.scrollTo(0, { immediate: true });
    
    // Add staggered safety timeouts to refresh dimensions as components mount/render
    const timeouts = [
      setTimeout(() => {
        lenis.resize();
        ScrollTrigger.refresh();
      }, 100),
      setTimeout(() => {
        lenis.resize();
        ScrollTrigger.refresh();
      }, 400),
      setTimeout(() => {
        lenis.resize();
        ScrollTrigger.refresh();
      }, 800),
      setTimeout(() => {
        lenis.resize();
        ScrollTrigger.refresh();
      }, 1500),
    ];

    // 8. Cleanup connections on unmount or pathname changes
    return () => {
      gsap.ticker.remove(updateGsapTicker);
      window.removeEventListener("resize", handleResize);
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
      timeouts.forEach(clearTimeout);
      lenis.destroy();
    };
  }, [pathname]);

  return null;
}

