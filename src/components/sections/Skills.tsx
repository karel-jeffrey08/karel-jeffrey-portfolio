"use client";

import { skills } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ProgressCircle } from "@/components/ui/ProgressCircle";

export function Skills() {
  return (
    <section id="skills" className="section-padding section-snap relative">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <SectionHeading subtitle="Skills" title="Technical Expertise" />
        </ScrollReveal>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-6 sm:gap-8 md:gap-10">
          {skills.map((skill, i) => (
            <ScrollReveal key={skill.name} delay={i * 0.08} direction="scale">
              <ProgressCircle name={skill.name} level={skill.level} delay={i * 0.1} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
