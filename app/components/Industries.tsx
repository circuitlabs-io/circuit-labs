"use client";

import { motion } from "framer-motion";
import { Building2, Radio, Server, Coins } from "lucide-react";
import Section from "./Section";

const industries = [
  {
    icon: Building2,
    title: "Banking & Financial Services",
    description:
      "Cryptographic resilience, financial infrastructure, secure transaction processing and post-quantum readiness.",
  },
  {
    icon: Radio,
    title: "Telecommunications & Quantum Networks",
    description:
      "Integration of quantum communication infrastructure, secure key delivery and enterprise endpoint protection.",
  },
  {
    icon: Server,
    title: "Enterprise & Digital Infrastructure",
    description:
      "Confidential computing, distributed architectures, enterprise integrations and security-critical software.",
  },
  {
    icon: Coins,
    title: "Blockchain & Digital Assets",
    description:
      "Protocol development, cross-chain interoperability, privacy-preserving technologies and cryptographic infrastructure.",
  },
];

export default function Industries() {
  return (
    <Section
      id="industries"
      title="Industries"
      subtitle="We support organisations navigating cryptographic risk, secure infrastructure modernisation and advanced systems engineering."
    >
      <div className="grid sm:grid-cols-2 gap-5">
        {industries.map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 hover:border-blue-400/40 transition-colors"
            >
              <Icon
                className="w-5 h-5 text-blue-400 mb-4"
                strokeWidth={1.5}
                aria-hidden
              />
              <h3 className="font-orbitron text-xl text-[#d5dee8] mb-3">
                {item.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">{item.description}</p>
            </motion.article>
          );
        })}
      </div>
    </Section>
  );
}
