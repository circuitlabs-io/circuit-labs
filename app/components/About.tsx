"use client";

import { motion } from "framer-motion";
import Section from "./Section";

export default function About() {
  return (
    <Section id="about" title="About Circuit Labs" narrow>
      <div className="space-y-5 text-gray-300 text-base sm:text-lg md:text-xl leading-relaxed">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Circuit Labs is an independent engineering and research company
          specialising in{" "}
          <span className="text-cyan-400">quantum security</span>, cryptographic
          protocols, confidential computing and high-performance distributed
          infrastructure.
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Our team combines scientific backgrounds in physics and business
          informatics with extensive experience developing production-grade
          software, financial infrastructure and security-critical systems.
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          We provide specialised engineering expertise across the entire
          development lifecycle, from research and architecture to
          implementation and production deployment.
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          Alongside our engineering engagements, we develop proprietary
          technologies addressing emerging challenges in{" "}
          <span className="text-blue-400">quantum-secure communications</span>{" "}
          and cryptographic infrastructure.
        </motion.p>
      </div>
    </Section>
  );
}
