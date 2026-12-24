"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { useIsTouchDevice } from "@/hooks/useMediaQuery";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const isTouch = useIsTouchDevice();

  useEffect(() => {
    // Lenis smooth scroll can conflict with native touch scrolling on mobile
    if (isTouch) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, [isTouch]);

  return <>{children}</>;
}
