"use client";

import { motion } from "framer-motion";
import { Building2, Radio, Server, Coins } from "lucide-react";
import Section, { CtaLink } from "./Section";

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

const bankingCapabilities = [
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

const advisoryServices = [
  "Post-quantum readiness assessments",
  "Cryptographic infrastructure reviews",
  "Protocol architecture and security reviews",
  "Quantum-security strategy and migration planning",
  "Technical feasibility studies",
  "Proof-of-concept development",
  "Executive briefings and specialised technical workshops",
];

export default function Industries() {
  return (
    <Section
      id="industries"
      title="Industries"
      subtitle="We support organisations navigating cryptographic risk, secure infrastructure modernisation and advanced systems engineering."
    >
      <div className="space-y-4 max-w-3xl">
        {industries.map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className="flex gap-4 border-b border-white/10 pb-5 last:border-b-0"
            >
              <Icon
                className="w-5 h-5 text-blue-400 mt-1 shrink-0"
                strokeWidth={1.5}
                aria-hidden
              />
              <div>
                <h3 className="font-orbitron text-lg text-[#d5dee8] mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">{item.description}</p>
              </div>
            </motion.article>
          );
        })}
      </div>

      <div id="banking" className="mt-16 scroll-mt-24 max-w-3xl">
        <h3 className="font-orbitron text-2xl md:text-3xl text-[#d5dee8] mb-3">
          Banking & Financial Infrastructure
        </h3>
        <p className="text-cyan-400/90 text-base mb-4">
          Engineering for financial and security-critical systems.
        </p>
        <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-4">
          Our team&apos;s experience spans traditional banking infrastructure,
          enterprise financial applications, high-performance trading platforms
          and digital asset systems.
        </p>
        <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-8">
          We combine expertise in mission-critical financial infrastructure with
          modern cryptography, distributed architectures and emerging
          quantum-security technologies.
        </p>

        <div className="space-y-5 mb-8">
          {bankingCapabilities.map((item) => (
            <div key={item.title} className="border-l border-cyan-400/30 pl-4">
              <h4 className="font-orbitron text-base text-cyan-300 mb-1">
                {item.title}
              </h4>
              <p className="text-gray-400 leading-relaxed text-sm md:text-base">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <CtaLink href="/#contact" variant="primary">
          Discuss Your Infrastructure
        </CtaLink>
      </div>

      <div id="advisory" className="mt-16 scroll-mt-24 max-w-3xl">
        <h3 className="font-orbitron text-2xl md:text-3xl text-[#d5dee8] mb-3">
          Technical Advisory & Research Services
        </h3>
        <p className="text-cyan-400/90 text-base mb-4">
          Navigating the next generation of cryptographic challenges.
        </p>
        <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-8">
          We help organisations understand emerging security threats, evaluate
          cryptographic technologies and develop practical engineering strategies
          for their infrastructure.
        </p>

        <ul className="space-y-3 mb-8">
          {advisoryServices.map((item) => (
            <li key={item} className="flex gap-3 text-gray-300">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <CtaLink href="/#contact" variant="secondary">
          Discuss an Engagement
        </CtaLink>
      </div>
    </Section>
  );
}
