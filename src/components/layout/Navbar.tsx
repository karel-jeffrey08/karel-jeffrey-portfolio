"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { navLinks, personalInfo } from "@/data/portfolio";
import { useScrollDirection } from "@/hooks/useScrollDirection";
import { cn } from "@/lib/utils";

const applePop = { type: "spring" as const, stiffness: 520, damping: 28, mass: 0.55 };
const appleSoft = { type: "spring" as const, stiffness: 380, damping: 32, mass: 0.75 };

export function Navbar() {
  const { scrollDirection, scrollY } = useScrollDirection();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const hidden = scrollDirection === "down" && scrollY > 100;

  useEffect(() => {
    const sectionIds = navLinks.map((link) => link.href.replace("#", ""));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <AnimatePresence>
        {!hidden && (
          <motion.nav
            initial={{ y: -80, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -80, opacity: 0, scale: 0.96 }}
            transition={appleSoft}
            className="fixed top-4 sm:top-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1rem)] sm:w-[calc(100%-2rem)] max-w-5xl"
          >
            <div className="glass-strong rounded-[28px] px-3 sm:px-4 py-2.5 sm:py-3 flex items-center justify-between gap-3 border border-white/10">
              <motion.a
                href="#home"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ ...applePop, delay: 0.05 }}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="relative shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-2xl glass flex items-center justify-center text-sm font-semibold tracking-tight border border-white/10 z-10"
                data-cursor="hover"
              >
                {personalInfo.initials}
              </motion.a>

              <motion.div
                className="hidden lg:flex items-center gap-2 flex-wrap justify-center"
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: 0.04, delayChildren: 0.06 } },
                }}
              >
                {navLinks.map((link) => (
                  <NavGlassLink
                    key={link.href}
                    href={link.href}
                    label={link.label}
                    isActive={activeSection === link.href}
                    isHovered={hoveredLink === link.href}
                    onHoverStart={() => setHoveredLink(link.href)}
                    onHoverEnd={() => setHoveredLink(null)}
                  />
                ))}
              </motion.div>

              <div className="hidden md:flex lg:hidden items-center gap-1.5 overflow-x-auto max-w-[70%] scrollbar-none">
                {navLinks.map((link) => (
                  <NavGlassLink
                    key={link.href}
                    href={link.href}
                    label={link.label}
                    isActive={activeSection === link.href}
                    isHovered={hoveredLink === link.href}
                    onHoverStart={() => setHoveredLink(link.href)}
                    onHoverEnd={() => setHoveredLink(null)}
                    compact
                  />
                ))}
              </div>

              <motion.button
                onClick={() => setMobileOpen(!mobileOpen)}
                whileHover={{ scale: 1.08, y: -2 }}
                whileTap={{ scale: 0.9 }}
                transition={applePop}
                className="md:hidden shrink-0 w-10 h-10 rounded-2xl glass flex flex-col items-center justify-center gap-1.5 border border-white/10"
                aria-label="Toggle menu"
              >
                <span
                  className={cn(
                    "block w-4 h-[1.5px] bg-white transition-transform duration-300",
                    mobileOpen && "rotate-45 translate-y-[5px]"
                  )}
                />
                <span
                  className={cn(
                    "block w-4 h-[1.5px] bg-white transition-opacity duration-300",
                    mobileOpen && "opacity-0"
                  )}
                />
                <span
                  className={cn(
                    "block w-4 h-[1.5px] bg-white transition-transform duration-300",
                    mobileOpen && "-rotate-45 -translate-y-[5px]"
                  )}
                />
              </motion.button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.92 }}
            transition={applePop}
            className="fixed top-[4.5rem] left-3 right-3 z-40 md:hidden glass-strong rounded-[24px] p-4 border border-white/10"
          >
            <div className="grid grid-cols-2 gap-2.5">
              {navLinks.map((link, i) => (
                <MobileNavGlassLink
                  key={link.href}
                  href={link.href}
                  label={link.label}
                  isActive={activeSection === link.href}
                  delay={i * 0.05}
                  onNavigate={() => setMobileOpen(false)}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function NavGlassLink({
  href,
  label,
  isActive,
  isHovered,
  onHoverStart,
  onHoverEnd,
  compact = false,
}: {
  href: string;
  label: string;
  isActive: boolean;
  isHovered: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  compact?: boolean;
}) {
  return (
    <motion.a
      href={href}
      variants={{
        hidden: { opacity: 0, scale: 0.75, y: 8 },
        visible: { opacity: 1, scale: 1, y: 0 },
      }}
      animate={{
        scale: isActive ? 1.06 : 1,
        y: isActive ? -3 : 0,
      }}
      whileHover={{
        scale: isActive ? 1.1 : 1.08,
        y: -5,
      }}
      whileTap={{ scale: 0.92, y: 0 }}
      transition={applePop}
      onHoverStart={onHoverStart}
      onHoverEnd={onHoverEnd}
      style={{ zIndex: isActive || isHovered ? 20 : 1 }}
      className={cn(
        "relative rounded-2xl font-medium border whitespace-nowrap isolate",
        compact ? "px-3 py-2 text-xs" : "px-4 py-2.5 text-sm",
        isActive
          ? "glass text-white border-white/30"
          : "glass text-accent border-white/10 hover:text-white hover:border-white/20"
      )}
      data-cursor="hover"
    >
      <span className="relative z-10">{label}</span>
    </motion.a>
  );
}

function MobileNavGlassLink({
  href,
  label,
  isActive,
  delay,
  onNavigate,
}: {
  href: string;
  label: string;
  isActive: boolean;
  delay: number;
  onNavigate: () => void;
}) {
  return (
    <motion.a
      href={href}
      initial={{ opacity: 0, scale: 0.8, y: 12 }}
      animate={{ opacity: 1, scale: isActive ? 1.03 : 1, y: 0 }}
      whileHover={{ scale: 1.06, y: -3 }}
      whileTap={{ scale: 0.94 }}
      transition={{ ...applePop, delay }}
      onClick={onNavigate}
      className={cn(
        "relative glass rounded-2xl px-4 py-3.5 text-sm font-medium text-center border isolate",
        isActive
          ? "text-white border-white/30"
          : "text-accent border-white/10 hover:text-white hover:border-white/20"
      )}
    >
      {label}
    </motion.a>
  );
}
