"use client";

import { motion } from "framer-motion";
import Section, { CtaLink } from "./Section";

const capabilities = [
  {
    title: "Core Banking & Enterprise Infrastructure",
    description:
      "Mission-critical transactional databases, banking storage infrastructure, enterprise integration and infrastructure migration.",
  },
  {
    title: "Trading & Digital Asset Infrastructure",
    description:
      "Low-latency trading gateways, transaction-processing engines, cross-chain liquidity infrastructure and asset rebalancing.",
  },
  {
    title: "Financial Applications & Data Systems",
    description:
      "Credit-processing workflows, credit-scoring systems, quantitative research, financial analytics and high-volume transactional data pipelines.",
  },
  {
    title: "Cryptographic Security & Operational Resilience",
    description:
      "Hardware-backed security, confidential computing, cryptographic architecture and post-quantum readiness.",
  },
];

export default function Banking() {
  return (
    <Section
      id="banking"
      title="Banking & Financial Infrastructure"
      subtitle="Engineering for financial and security-critical systems."
    >
      <p className="text-gray-300 text-base md:text-lg leading-relaxed max-w-3xl mb-4">
        Our team&apos;s experience spans traditional banking infrastructure,
        enterprise financial applications, high-performance trading platforms
        and digital asset systems.
      </p>
      <p className="text-gray-300 text-base md:text-lg leading-relaxed max-w-3xl mb-10">
        We combine expertise in mission-critical financial infrastructure with
        modern cryptography, distributed architectures and emerging
        quantum-security technologies.
      </p>

      <div className="grid md:grid-cols-2 gap-5 mb-10">
        {capabilities.map((item, i) => (
          <motion.article
            key={item.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: i * 0.06 }}
            className="rounded-2xl border border-white/10 bg-[#101223]/60 p-6"
          >
            <h3 className="font-orbitron text-lg text-cyan-300 mb-3">
              {item.title}
            </h3>
            <p className="text-gray-400 leading-relaxed">{item.description}</p>
          </motion.article>
        ))}
      </div>

      <CtaLink href="/#contact" variant="primary">
        Discuss Your Infrastructure
      </CtaLink>
    </Section>
  );
}
