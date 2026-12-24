"use client";

import { motion } from "framer-motion";
import { personalInfo } from "@/data/portfolio";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

export function Footer() {
  return (
    <footer className="relative py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="h-px w-full glass mb-8" />

        <div className="flex items-center justify-center gap-6 mb-6">
          <motion.a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.1 }}
            className="w-11 h-11 rounded-full glass flex items-center justify-center text-accent hover:text-white transition-colors cursor-pointer"
            aria-label="GitHub profile"
          >
            <FaGithub className="w-5 h-5" />
          </motion.a>
          <motion.a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            whileHover={{ scale: 1.1 }}
            className="w-11 h-11 rounded-full glass flex items-center justify-center text-accent hover:text-white transition-colors cursor-pointer"
            aria-label="LinkedIn profile"
          >
            <FaLinkedin className="w-5 h-5" />
          </motion.a>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-accent text-sm"
        >
          Made with ❤️ by Karel Jeffrey J
        </motion.p>
      </div>
    </footer>
  );
}
