"use client";

import { motion } from "framer-motion";
import Section, { CtaLink } from "./Section";

const focus = [
  "Quantum key distribution integration",
  "Hardware-backed endpoint security",
  "Secure cryptographic key provisioning",
  "Enterprise authentication and communications",
  "Cryptographic agility",
  "Protection against harvest-now, decrypt-later threats",
];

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
      <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-10">
        <div>
          <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-4">
            Quantum Last Mile connects quantum key distribution infrastructure
            with enterprise devices, applications and authentication systems.
          </p>
          <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-6">
            Our technology is designed to extend the security benefits of
            quantum-generated cryptographic keys beyond dedicated optical
            networks, enabling their integration into existing enterprise
            infrastructure.
          </p>

          <div className="flex flex-wrap items-center gap-3 mb-8">
            <span className="inline-flex items-center rounded-md border border-amber-400/35 bg-amber-500/10 px-3 py-1 text-xs font-orbitron uppercase tracking-wide text-amber-300">
              In development
            </span>
            <CtaLink href="/#contact" variant="primary">
              Pilot & Technology Partnerships
            </CtaLink>
          </div>

          <h3 className="font-orbitron text-lg text-[#d5dee8] mb-4">
            Technology focus
          </h3>
          <ul className="grid sm:grid-cols-2 gap-3">
            {focus.map((item) => (
              <li
                key={item}
                className="flex gap-2 text-sm md:text-base text-gray-300"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl border border-blue-500/20 bg-gradient-to-b from-[#12162a] to-[#0a0c16] p-6 flex flex-col justify-center"
        >
          <p className="font-orbitron text-xs tracking-[0.18em] uppercase text-blue-300/80 mb-3">
            Flagship technology
          </p>
          <p className="text-[#e8eef8] text-xl md:text-2xl font-lora leading-snug mb-4">
            Extending QKD security to the enterprise edge.
          </p>
          <p className="text-gray-400 text-sm leading-relaxed">
            A security layer between quantum network infrastructure and the
            devices, applications and authentication systems that need
            quantum-generated keys in production environments.
          </p>
        </motion.div>
      </div>

      <PipelineIllustration />
    </Section>
  );
}
