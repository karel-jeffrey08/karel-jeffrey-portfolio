"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { certificates } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { HiXMark } from "react-icons/hi2";

export function Certificates() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section id="certificates" className="section-padding section-snap relative">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <SectionHeading subtitle="Certificates" title="Credentials" />
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, i) => (
            <ScrollReveal key={cert.title} delay={i * 0.1} direction="scale">
              <motion.div
                whileHover={{
                  rotateY: 5,
                  rotateX: -5,
                  scale: 1.03,
                }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                onClick={() => setSelected(i)}
                className={`relative cursor-pointer rounded-[24px] p-6 md:p-8 bg-gradient-to-br ${cert.color} glass overflow-hidden`}
                style={{ transformPerspective: 800 }}
                data-cursor="hover"
              >
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                  <span className="text-xs font-bold">✓</span>
                </div>
                <p className="text-xs text-accent tracking-wider uppercase mb-3">
                  Certificate
                </p>
                <h3 className="text-lg md:text-xl font-semibold mb-2">{cert.title}</h3>
                <p className="text-sm text-accent">{cert.issuer}</p>
                <p className="text-xs text-accent/60 mt-4">{cert.date}</p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        <AnimatePresence>
          {selected !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="fixed inset-0 z-[80] bg-black/80 backdrop-blur-xl flex items-center justify-center p-6"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0, filter: "blur(10px)" }}
                animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
                exit={{ scale: 0.9, opacity: 0, filter: "blur(10px)" }}
                onClick={(e) => e.stopPropagation()}
                className={`relative max-w-md w-full rounded-[28px] p-10 bg-gradient-to-br ${certificates[selected].color} glass-strong`}
              >
                <button
                  onClick={() => setSelected(null)}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full glass flex items-center justify-center"
                  aria-label="Close preview"
                >
                  <HiXMark className="w-5 h-5" />
                </button>
                <p className="text-sm text-accent tracking-wider uppercase mb-4">
                  Certificate Preview
                </p>
                <h3 className="text-2xl md:text-3xl font-bold mb-3">
                  {certificates[selected].title}
                </h3>
                <p className="text-accent text-lg">{certificates[selected].issuer}</p>
                <p className="text-accent/60 mt-6">{certificates[selected].date}</p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
