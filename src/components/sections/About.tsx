"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { aboutText, stats } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { GlassCard } from "@/components/ui/GlassCard";

export function About() {
  return (
    <section id="about" className="section-padding section-snap relative">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <SectionHeading subtitle="About Me" title="Crafting Intelligence" />
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <ScrollReveal direction="left" delay={0.1}>
            <div className="flex justify-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="relative w-64 h-64 md:w-80 md:h-80"
              >
                <div className="absolute inset-0 rounded-full glass" />
                <div className="absolute inset-3 rounded-full overflow-hidden bg-white">
                  <Image
                    src="/profile.png"
                    alt="Karel Jeffrey J"
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 256px, 320px"
                    priority
                  />
                </div>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute -inset-4 rounded-full border border-white/5 border-dashed"
                />
              </motion.div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.2}>
            <div className="space-y-6 text-accent text-base md:text-lg leading-relaxed">
              <p>{aboutText.intro}</p>
              <p>{aboutText.expertise}</p>
              <p className="text-white/80">{aboutText.goal}</p>
            </div>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-16 md:mt-20">
          {stats.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={0.1 * i} direction="scale">
              <GlassCard className="p-6 text-center" tilt={false}>
                <motion.p
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1, type: "spring" }}
                  className="text-3xl md:text-4xl font-bold text-white mb-2"
                >
                  {stat.value}
                </motion.p>
                <p className="text-sm text-accent">{stat.label}</p>
              </GlassCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
