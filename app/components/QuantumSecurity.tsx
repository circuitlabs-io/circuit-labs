"use client";

import { motion } from "framer-motion";
import Section, { CtaLink } from "./Section";

function PipelineIllustration() {
  const nodes = [
    "Quantum Key Distribution Infrastructure",
    "Circuit Labs Security Layer",
    "Enterprise Applications & Devices",
  ];

  return (
    <div
      className="mt-10 rounded-2xl border border-white/10 bg-[#101223]/80 p-6 md:p-8"
      role="img"
      aria-label="Quantum Key Distribution Infrastructure connects through the Circuit Labs Security Layer to Enterprise Applications and Devices"
    >
      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-4 md:gap-3">
        {nodes.map((label, i) => (
          <div key={label} className="contents">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex-1 rounded-xl border border-cyan-400/25 bg-[#0a0c16] px-4 py-5 text-center"
            >
              <div className="mx-auto mb-3 h-10 w-10 rounded-full border border-cyan-400/40 flex items-center justify-center">
                <div className="h-2 w-2 rounded-full bg-cyan-400" />
              </div>
              <p className="text-sm md:text-base text-gray-200 leading-snug">
                {label}
              </p>
            </motion.div>
            {i < nodes.length - 1 ? (
              <div
                aria-hidden
                className="hidden md:flex items-center justify-center text-cyan-400/70"
              >
                <svg width="36" height="16" viewBox="0 0 36 16" fill="none">
                  <path
                    d="M0 8h28M28 8l-5-5M28 8l-5 5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>
            ) : null}
            {i < nodes.length - 1 ? (
              <div
                aria-hidden
                className="md:hidden flex justify-center text-cyan-400/70"
              >
                <svg width="16" height="28" viewBox="0 0 16 28" fill="none">
                  <path
                    d="M8 0v20M8 20l-5-5M8 20l5-5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function QuantumSecurity() {
  return (
    <Section
      id="quantum-security"
      label="Circuit Labs R&D"
      title="Quantum Last Mile"
      subtitle="Quantum hardware-backed session keys for high-value enterprise devices."
    >
      <p className="text-gray-300 text-base md:text-lg leading-relaxed max-w-3xl mb-6">
        Extending the benefits of quantum key distribution to enterprise
        applications, devices and authentication systems. Currently in
        development.
      </p>

      <div className="flex flex-wrap items-center gap-3">
        <CtaLink href="/#contact" variant="primary">
          Partner With Us
        </CtaLink>
      </div>

      <PipelineIllustration />
    </Section>
  );
}
