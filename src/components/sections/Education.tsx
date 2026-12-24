"use client";

import { education } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { GlassCard } from "@/components/ui/GlassCard";

export function Education() {
  return (
    <section id="education" className="section-padding section-snap relative">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <SectionHeading subtitle="Education" title="Academic Journey" />
        </ScrollReveal>

        <div className="relative">
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-white/10" />

          {education.map((item, i) => (
            <ScrollReveal key={item.degree} delay={i * 0.15} direction="left">
              <div className="relative pl-16 md:pl-20 pb-12 last:pb-0">
                <div className="absolute left-4 md:left-6 top-2 w-4 h-4 rounded-full bg-white border-4 border-black" />

                <GlassCard className="p-8 md:p-10">
                  <span className="text-sm text-accent tracking-wider">{item.period}</span>
                  <h3 className="text-2xl md:text-3xl font-semibold mt-2 mb-1">{item.degree}</h3>
                  <p className="text-lg text-white/80 mb-1">{item.field}</p>
                  <p className="text-accent mb-6">{item.institution}</p>
                  <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2">
                    <span className="text-sm text-accent">CGPA</span>
                    <span className="text-lg font-semibold">{item.cgpa}</span>
                  </div>
                </GlassCard>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
