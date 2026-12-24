"use client";

import { motion } from "framer-motion";
import { projects, personalInfo } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ProjectImage } from "@/components/ui/ProjectImage";
import { FaGithub } from "react-icons/fa6";

export function Projects() {
  return (
    <section id="projects" className="section-padding section-snap relative w-full">
      <div className="max-w-7xl mx-auto w-full">
        <ScrollReveal>
          <SectionHeading
            subtitle="Projects"
            title="Selected Work"
            description="A collection of data analytics, automation, robotics, and AI projects."
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 lg:gap-8 w-full">
          {projects.map((project, i) => (
            <ScrollReveal key={project.title} delay={i * 0.08} direction="up">
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="group relative flex h-full w-full min-w-0 flex-col overflow-hidden rounded-[20px] sm:rounded-[24px] lg:rounded-[28px] glass"
              >
                {/* Fixed aspect-ratio container — prevents collapse on mobile */}
                <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-black/40">
                  <ProjectImage
                    src={project.image}
                    alt={project.title}
                    priority={i < 2}
                    className="group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                </div>

                <div className="relative flex flex-1 flex-col p-5 sm:p-6 md:p-8 min-w-0">
                  <h3 className="text-lg sm:text-xl md:text-2xl font-semibold mb-2 sm:mb-3 break-words">
                    {project.title}
                  </h3>
                  <p className="text-accent text-sm md:text-base leading-relaxed mb-4 sm:mb-5 flex-1">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4 sm:mb-6">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full glass text-accent whitespace-nowrap"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <MagneticButton
                    href={personalInfo.github}
                    variant="secondary"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="self-start !px-6 !py-3 !text-sm"
                  >
                    <FaGithub className="w-5 h-5 shrink-0" />
                    <span>GitHub</span>
                  </MagneticButton>
                </div>
              </motion.article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
