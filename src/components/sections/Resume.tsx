"use client";

import { personalInfo } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { GlassCard } from "@/components/ui/GlassCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { HiDocumentArrowDown } from "react-icons/hi2";

export function Resume() {
  return (
    <section id="resume" className="section-padding section-snap relative">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <SectionHeading
            subtitle="Resume"
            title="Download CV"
            description="Get a detailed overview of my education, experience, skills, and projects."
          />
        </ScrollReveal>

        <ScrollReveal direction="scale">
          <GlassCard className="p-8 md:p-12">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-8">
              <div className="flex items-start gap-5 min-w-0">
                <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center shrink-0">
                  <HiDocumentArrowDown className="w-7 h-7 text-white/80" />
                </div>
                <div className="text-left min-w-0">
                  <h3 className="text-2xl md:text-3xl font-semibold">{personalInfo.name}</h3>
                  <p className="text-accent text-base md:text-lg mt-2 leading-relaxed">
                    Data Analyst · Python Developer · Mechatronics Engineer
                  </p>
                </div>
              </div>

              <MagneticButton
                href={personalInfo.resumePath}
                variant="primary"
                download
                className="shrink-0 self-start sm:self-center !px-6 !py-3"
              >
                <HiDocumentArrowDown className="w-5 h-5 shrink-0" />
                <span>Download Resume (PDF)</span>
              </MagneticButton>
            </div>
          </GlassCard>
        </ScrollReveal>
      </div>
    </section>
  );
}
