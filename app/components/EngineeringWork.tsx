"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Section from "./Section";
import EcosystemLogos from "./EcosystemLogos";

type Project = {
  title: string;
  description: string;
  href?: string;
};

const projects: Project[] = [
  {
    title: "Zcash Names",
    description:
      "Protocol security review, AMD SEV-SNP confidential computing architecture and mainnet launch readiness.",
    href: "/blog/zcash-names-tee",
  },
  {
    title: "Raiku",
    description:
      "Core Solana transaction-processing infrastructure, asynchronous engine services and validator communication.",
  },
  {
    title: "BOB — Build on Bitcoin",
    description:
      "Production cross-chain asset rebalancing and recursive zero-knowledge proof aggregation with RISC Zero and Kailua.",
  },
  {
    title: "StarkWare",
    description:
      "Cryptographic research, Cairo virtual machine development and contributions to Starknet sequencing infrastructure.",
  },
  {
    title: "Parity Technologies",
    description:
      "Substrate runtime development, cross-chain messaging, decentralised identity and technical advisory.",
  },
  {
    title: "Soramitsu",
    description:
      "SORA infrastructure, Polkadot and Kusama federated bridges, BEEFY light clients and runtime upgrades.",
  },
];

export default function EngineeringWork() {
  return (
    <Section
      id="work"
      title="Selected Engineering Work"
      subtitle="Company engagements and previous team contributions across cryptography, confidential computing and high-performance distributed systems."
    >
      <div className="flex flex-col gap-4 max-w-3xl">
        {projects.map((project, i) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: Math.min(i * 0.04, 0.24) }}
            className="border-b border-white/10 pb-5 last:border-b-0"
          >
            <h3 className="font-orbitron text-lg text-[#d5dee8] mb-2">
              {project.title}
            </h3>
            <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-2">
              {project.description}
            </p>
            {project.href ? (
              <Link
                href={project.href}
                className="inline-flex items-center gap-2 text-sm text-[#7eb8c9] hover:text-[#9fd0dd]"
              >
                Read article
                <ArrowRight className="w-4 h-4" />
              </Link>
            ) : null}
          </motion.article>
        ))}
      </div>

      <EcosystemLogos />
    </Section>
  );
}
