"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useState, type ReactNode, type MouseEvent } from "react";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  download?: boolean;
  target?: string;
  rel?: string;
}

export function MagneticButton({
  children,
  className,
  href,
  onClick,
  variant = "primary",
  download,
  target,
  rel,
}: MagneticButtonProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  const variants = {
    primary: "bg-white text-black hover:bg-white/90",
    secondary: "glass text-white border border-white/20 hover:border-white/40",
    ghost: "text-white/80 hover:text-white hover:bg-white/5",
  };

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * 0.2);
    y.set((e.clientY - centerY) * 0.2);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handleClick = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ripple = {
      id: Date.now(),
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
    setRipples((prev) => [...prev, ripple]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== ripple.id));
    }, 600);
    onClick?.();
  };

  const rippleElements = ripples.map((ripple) => (
    <motion.span
      key={ripple.id}
      initial={{ scale: 0, opacity: 0.5 }}
      animate={{ scale: 4, opacity: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="absolute rounded-full bg-white/30 pointer-events-none"
      style={{
        left: ripple.x - 10,
        top: ripple.y - 10,
        width: 20,
        height: 20,
      }}
    />
  ));

  const sharedProps = {
    style: { x: springX, y: springY },
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    onClick: handleClick,
    whileHover: { scale: 1.05 },
    whileTap: { scale: 0.97 },
    transition: { type: "spring" as const, stiffness: 400, damping: 25 },
    className: cn(
      "relative inline-flex flex-row items-center justify-center gap-2 px-8 py-4 rounded-full text-sm md:text-base font-medium overflow-hidden cursor-pointer transition-colors duration-300 whitespace-nowrap",
      variants[variant],
      className
    ),
    "data-cursor": "hover",
  };

  if (href) {
    return (
      <motion.a
        {...sharedProps}
        href={href}
        download={download}
        target={target}
        rel={rel}
      >
        {rippleElements}
        <span className="relative z-10 inline-flex flex-row items-center justify-center gap-2">
          {children}
        </span>
      </motion.a>
    );
  }

  return (
    <motion.button {...sharedProps} type="button">
      {rippleElements}
      <span className="relative z-10 inline-flex flex-row items-center justify-center gap-2">
        {children}
      </span>
    </motion.button>
  );
}
