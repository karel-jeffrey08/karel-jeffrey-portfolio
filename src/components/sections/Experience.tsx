"use client";

import { experiences } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { GlassCard } from "@/components/ui/GlassCard";
import { HiBriefcase } from "react-icons/hi2";

export function Experience() {
  return (
    <section id="experience" className="section-padding section-snap relative">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <SectionHeading subtitle="Experience" title="Professional Path" />
        </ScrollReveal>

        <div className="space-y-8">
          {experiences.map((exp, i) => (
            <ScrollReveal key={exp.title} delay={i * 0.15} direction="up">
              <GlassCard className="p-8 md:p-10">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center shrink-0">
                    <HiBriefcase className="w-5 h-5 text-white/80" />
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-semibold">{exp.title}</h3>
                    <p className="text-accent mt-1">{exp.company}</p>
                    <p className="text-sm text-accent/70 mt-1">{exp.period}</p>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-accent uppercase tracking-wider mb-4">
                    Responsibilities
                  </p>
                  <ul className="grid sm:grid-cols-2 gap-3">
                    {exp.responsibilities.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 text-white/80 text-sm md:text-base"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-white/60 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </GlassCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
