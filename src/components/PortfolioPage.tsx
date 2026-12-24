"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LoadingScreen } from "@/components/layout/LoadingScreen";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { BackToTop } from "@/components/layout/BackToTop";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { GlassBlobs } from "@/components/background/GlassBlobs";
import { ParticleBackground } from "@/components/background/ParticleBackground";
import { ThreeBackground } from "@/components/background/ThreeBackground";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Internship } from "@/components/sections/Internship";
import { Achievements } from "@/components/sections/Achievements";
import { Certificates } from "@/components/sections/Certificates";
import { Resume } from "@/components/sections/Resume";
import { Contact } from "@/components/sections/Contact";
import { useIsMobile } from "@/hooks/useMediaQuery";

export function PortfolioPage() {
  const [loaded, setLoaded] = useState(false);
  const isMobile = useIsMobile();

  return (
    <>
      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}

      <AnimatePresence>
        {loaded && (
          <motion.div
            initial={{ opacity: 0, filter: "blur(10px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            className="w-full min-w-0 overflow-x-hidden"
          >
            <SmoothScroll>
              <ScrollProgress />
              <GlassBlobs />
              {!isMobile && <ParticleBackground />}
              {!isMobile && <ThreeBackground />}

              <Navbar />

              <main className="relative z-10 w-full min-w-0">
                <Hero />
                <About />
                <Education />
                <Experience />
                <Skills />
                <Projects />
                <Internship />
                <Achievements />
                <Certificates />
                <Resume />
                <Contact />
              </main>

              <Footer />
              <BackToTop />
            </SmoothScroll>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
