"use client";

import { motion } from "framer-motion";
import Section, { CtaLink } from "./Section";

const services = [
  "Post-quantum readiness assessments",
  "Cryptographic infrastructure reviews",
  "Protocol architecture and security reviews",
  "Quantum-security strategy and migration planning",
  "Technical feasibility studies",
  "Proof-of-concept development",
  "Executive briefings and specialised technical workshops",
];

export default function Advisory() {
  return (
    <Section
      id="advisory"
      title="Technical Advisory & Research Services"
      subtitle="Navigating the next generation of cryptographic challenges."
      narrow
    >
      <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-8">
        We help organisations understand emerging security threats, evaluate
        cryptographic technologies and develop practical engineering strategies
        for their infrastructure.
      </p>

      <ul className="space-y-3 mb-10">
        {services.map((item, i) => (
          <motion.li
            key={item}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: i * 0.04 }}
            className="flex gap-3 text-gray-300"
          >
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
            <span>{item}</span>
          </motion.li>
        ))}
      </ul>

      <CtaLink href="/#contact" variant="secondary">
        Discuss an Engagement
      </CtaLink>
    </Section>
  );
}
