"use client";

import type { ComponentType } from "react";
import { personalInfo } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { GlassCard } from "@/components/ui/GlassCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import {
  HiPhone,
  HiEnvelope,
  HiMapPin,
  HiDocumentArrowDown,
} from "react-icons/hi2";
import { FaLinkedin, FaGithub } from "react-icons/fa6";

const contactItems = [
  {
    icon: HiPhone,
    label: "Phone",
    value: personalInfo.phone,
    href: `tel:${personalInfo.phone.replace(/\s/g, "")}`,
  },
  {
    icon: HiEnvelope,
    label: "Email",
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
  },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    value: "karel-jeffrey-j",
    href: personalInfo.linkedin,
  },
  {
    icon: FaGithub,
    label: "GitHub",
    value: "karel-jeffrey08",
    href: personalInfo.github,
  },
  {
    icon: HiMapPin,
    label: "Location",
    value: personalInfo.location,
    href: undefined,
  },
];

export function Contact() {
  return (
    <section id="contact" className="section-padding section-snap relative">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <SectionHeading
            subtitle="Contact"
            title="Let's Connect"
            description="Open to internships, collaborations, and opportunities in data analytics and software engineering."
          />
        </ScrollReveal>

        <ScrollReveal direction="scale">
          <GlassCard className="p-8 md:p-12">
            <div className="grid sm:grid-cols-2 gap-6 mb-10">
              {contactItems.map((item, i) => (
                <ScrollReveal key={item.label} delay={i * 0.08} direction="up">
                  <ContactItem {...item} />
                </ScrollReveal>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 pt-6 border-t border-white/10">
              <MagneticButton
                href={personalInfo.resumePath}
                variant="primary"
                download
                className="w-full sm:min-w-[200px] justify-center"
              >
                <HiDocumentArrowDown className="w-5 h-5 shrink-0" />
                <span>Download Resume</span>
              </MagneticButton>
              <MagneticButton
                href={`mailto:${personalInfo.email}`}
                variant="primary"
                className="w-full sm:min-w-[200px] justify-center"
              >
                <HiEnvelope className="w-5 h-5 shrink-0" />
                <span>Send Email</span>
              </MagneticButton>
            </div>
          </GlassCard>
        </ScrollReveal>
      </div>
    </section>
  );
}

function ContactItem({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: ComponentType<{ className?: string }>;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-center gap-4 p-4 rounded-2xl glass transition-colors duration-300">
      <div className="w-10 h-10 rounded-xl glass flex items-center justify-center shrink-0">
        <Icon className="w-5 h-5 text-white/80" />
      </div>
      <div>
        <p className="text-xs text-accent uppercase tracking-wider">{label}</p>
        <p className="text-sm md:text-base text-white/90 mt-0.5">{value}</p>
      </div>
    </div>
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" data-cursor="hover">
        {content}
      </a>
    );
  }

  return content;
}
