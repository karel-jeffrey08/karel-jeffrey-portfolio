"use client";

import { useEffect, useRef } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";
import { useIsMobile } from "@/hooks/useMediaQuery";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
}

export function HeroInteractiveBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5, active: false });
  const isMobile = useIsMobile();

  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);
  const springGlowX = useSpring(glowX, { stiffness: 60, damping: 20 });
  const springGlowY = useSpring(glowY, { stiffness: 60, damping: 20 });

  const orb1X = useSpring(0, { stiffness: 40, damping: 18 });
  const orb1Y = useSpring(0, { stiffness: 40, damping: 18 });
  const orb2X = useSpring(0, { stiffness: 35, damping: 16 });
  const orb2Y = useSpring(0, { stiffness: 35, damping: 16 });
  const orb3X = useSpring(0, { stiffness: 30, damping: 14 });
  const orb3Y = useSpring(0, { stiffness: 30, damping: 14 });

  useEffect(() => {
    const section = document.getElementById("home");
    if (!section) return;

    const handleMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      const inView =
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom &&
        e.clientX >= rect.left &&
        e.clientX <= rect.right;

      if (!inView) {
        mouseRef.current.active = false;
        return;
      }

      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      mouseRef.current = { x, y, active: true };

      glowX.set(x * 100);
      glowY.set(y * 100);

      const dx = (x - 0.5) * 2;
      const dy = (y - 0.5) * 2;

      orb1X.set(dx * 28);
      orb1Y.set(dy * 28);
      orb2X.set(dx * -22);
      orb2Y.set(dy * -18);
      orb3X.set(dx * 16);
      orb3Y.set(dy * -24);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [glowX, glowY, orb1X, orb1Y, orb2X, orb2Y, orb3X, orb3Y]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let particles: Particle[] = [];
    const particleCount = isMobile ? 18 : 35;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };

    const initParticles = () => {
      particles = Array.from({ length: particleCount }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        size: Math.random() * 1.2 + 0.4,
      }));
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const mouse = mouseRef.current;
      const mx = mouse.x * canvas.width;
      const my = mouse.y * canvas.height;

      particles.forEach((p, i) => {
        if (mouse.active && !isMobile) {
          const dx = p.x - mx;
          const dy = p.y - my;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 140 && dist > 0) {
            const force = (140 - dist) / 140;
            p.vx += (dx / dist) * force * 0.015;
            p.vy += (dy / dist) * force * 0.015;
          }
        }

        p.vx *= 0.99;
        p.vy *= 0.99;
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(255, 255, 255, ${0.06 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });

      animationId = requestAnimationFrame(animate);
    };

    resize();
    initParticles();
    animate();

    const observer = new ResizeObserver(() => {
      resize();
      initParticles();
    });
    observer.observe(container);

    return () => {
      cancelAnimationFrame(animationId);
      observer.disconnect();
    };
  }, [isMobile]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden pointer-events-none z-0"
      aria-hidden="true"
    >
      {/* Mouse-following soft spotlight */}
      {!isMobile && (
        <motion.div
          className="absolute w-[min(480px,70vw)] h-[min(480px,70vw)] rounded-full opacity-[0.07]"
          style={{
            left: springGlowX,
            top: springGlowY,
            x: "-50%",
            y: "-50%",
            background:
              "radial-gradient(circle, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.15) 40%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
      )}

      {/* Parallax glass orbs */}
      <motion.div
        style={{ x: orb1X, y: orb1Y }}
        className="absolute top-[15%] left-[10%] w-32 h-32 md:w-44 md:h-44 rounded-full border border-white/[0.06] bg-white/[0.02] backdrop-blur-sm"
      />
      <motion.div
        style={{ x: orb2X, y: orb2Y }}
        className="absolute top-[55%] right-[8%] w-24 h-24 md:w-36 md:h-36 rounded-full border border-white/[0.05] bg-white/[0.015] backdrop-blur-sm"
      />
      <motion.div
        style={{ x: orb3X, y: orb3Y }}
        className="absolute bottom-[20%] left-[20%] w-20 h-20 md:w-28 md:h-28 rounded-full border border-white/[0.04] bg-white/[0.01] backdrop-blur-sm"
      />

      {/* Ambient floating rings */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(90vw,600px)] h-[min(90vw,600px)] rounded-full border border-white/[0.03]"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(75vw,480px)] h-[min(75vw,480px)] rounded-full border border-dashed border-white/[0.025]"
      />

      {/* Interactive particle network */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full opacity-50"
      />

      {/* Bottom fade into page */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black to-transparent" />
    </div>
  );
}
