"use client";

import { internship } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { GlassCard } from "@/components/ui/GlassCard";
import { HiAcademicCap } from "react-icons/hi2";

export function Internship() {
  return (
    <section id="internship" className="section-padding section-snap relative">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <SectionHeading subtitle="Internship" title="Hands-On Experience" />
        </ScrollReveal>

        <ScrollReveal direction="scale">
          <GlassCard className="p-8 md:p-12">
            <div className="flex items-start gap-5 mb-8">
              <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center shrink-0">
                <HiAcademicCap className="w-7 h-7 text-white/80" />
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-semibold">{internship.title}</h3>
                <p className="text-accent text-lg mt-1">{internship.company}</p>
                <p className="text-sm text-accent/70 mt-1">{internship.period}</p>
              </div>
            </div>

            <p className="text-accent text-base md:text-lg leading-relaxed mb-8">
              {internship.description}
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {internship.highlights.map((highlight, i) => (
                <HighlightItem key={highlight} text={highlight} delay={i * 0.1} />
              ))}
            </div>
          </GlassCard>
        </ScrollReveal>
      </div>
    </section>
  );
}

function HighlightItem({ text, delay }: { text: string; delay: number }) {
  return (
    <ScrollReveal delay={delay} direction="left">
      <div className="flex items-start gap-3 p-4 rounded-2xl glass">
        <span className="w-2 h-2 rounded-full bg-white mt-2 shrink-0" />
        <p className="text-white/80 text-sm md:text-base">{text}</p>
      </div>
    </ScrollReveal>
  );
}
