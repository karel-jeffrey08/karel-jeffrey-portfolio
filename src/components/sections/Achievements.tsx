"use client";

import { achievements } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { motion } from "framer-motion";

export function Achievements() {
  return (
    <section id="achievements" className="section-padding section-snap relative">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <SectionHeading subtitle="Achievements" title="Milestones" />
        </ScrollReveal>

        <div className="relative">
          {/* Desktop center timeline */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-white/10 hidden md:block" />

          {/* Mobile left timeline */}
          <div className="absolute left-[11px] top-0 bottom-0 w-px bg-white/10 md:hidden" />

          <div className="space-y-10 md:space-y-12">
            {achievements.map((item, i) => {
              const isLeft = i % 2 !== 0;

              return (
                <ScrollReveal key={item.title} delay={i * 0.12}>
                  <div className="relative md:grid md:grid-cols-[1fr_24px_1fr] md:items-center md:gap-x-8">
                    {/* Desktop — left column */}
                    <div className="hidden md:flex md:justify-end">
                      {isLeft && <MilestoneCard item={item} align="right" />}
                    </div>

                    {/* Timeline dot */}
                    <div className="absolute left-0 top-6 md:relative md:left-auto md:top-auto flex justify-center z-10">
                      <div className="w-[22px] h-[22px] rounded-full bg-white border-4 border-black shrink-0" />
                    </div>

                    {/* Desktop — right column + mobile card */}
                    <div className="pl-10 md:pl-0 md:flex md:justify-start">
                      <div className="md:hidden w-full">
                        <MilestoneCard item={item} align="left" />
                      </div>
                      {!isLeft && (
                        <div className="hidden md:block">
                          <MilestoneCard item={item} align="left" />
                        </div>
                      )}
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function MilestoneCard({
  item,
  align,
}: {
  item: (typeof achievements)[number];
  align: "left" | "right";
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className={`w-full max-w-md glass rounded-[24px] p-6 md:p-8 ${
        align === "right" ? "md:text-right" : "md:text-left"
      }`}
    >
      <span className="inline-block text-sm text-accent tracking-wider">
        {item.year}
      </span>
      <h3 className="text-xl font-semibold mt-2 mb-3">{item.title}</h3>
      <p className="text-accent text-sm md:text-base leading-relaxed">
        {item.description}
      </p>
    </motion.div>
  );
}
