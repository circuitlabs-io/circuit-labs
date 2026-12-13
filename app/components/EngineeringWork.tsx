"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Section from "./Section";
import EcosystemLogos from "./EcosystemLogos";

type Project = {
  title: string;
  description: string;
  tags: string[];
  href?: string;
  note: "engagement" | "prior";
};

const projects: Project[] = [
  {
    title: "Zcash Names",
    description:
      "Protocol security review, AMD SEV-SNP confidential computing architecture, remote attestation, cryptographic protocol research and mainnet launch readiness.",
    tags: ["Confidential Computing", "Cryptography", "Rust", "Zcash"],
    href: "/blog/zcash-names-tee",
    note: "engagement",
  },
  {
    title: "Raiku",
    description:
      "Core Solana transaction-processing infrastructure, asynchronous engine services, transaction bundle processing and validator communication.",
    tags: ["Rust", "Distributed Systems", "Solana", "gRPC"],
    note: "prior",
  },
  {
    title: "BOB — Build on Bitcoin",
    description:
      "Production cross-chain asset rebalancing infrastructure, transaction monitoring and recursive zero-knowledge proof aggregation using RISC Zero and Kailua.",
    tags: ["Bitcoin", "Rust", "Interoperability", "Zero-Knowledge"],
    note: "prior",
  },
  {
    title: "StarkWare",
    description:
      "Cryptographic research, Cairo virtual machine development, Bitcoin interoperability and contributions to Starknet sequencing and execution infrastructure.",
    tags: ["Cryptography", "Starknet", "Virtual Machines", "Bitcoin"],
    note: "prior",
  },
  {
    title: "Parity Technologies",
    description:
      "Substrate runtime development, cross-chain messaging, ecosystem infrastructure, decentralised identity and technical advisory.",
    tags: ["Rust", "Substrate", "Polkadot", "XCM"],
    note: "prior",
  },
  {
    title: "Soramitsu",
    description:
      "SORA blockchain infrastructure, Polkadot and Kusama federated bridges, BEEFY light-client development, trustless bridge components, Sui interoperability and runtime upgrades.",
    tags: ["Rust", "Cross-Chain Bridges", "BEEFY", "Substrate", "Move"],
    note: "prior",
  },
];

export default function EngineeringWork() {
  return (
    <Section
      id="work"
      title="Selected Engineering Work"
      subtitle="Our collective engineering experience spans cryptographic research, production blockchain infrastructure, confidential computing and high-performance distributed systems."
    >
      <p className="text-sm text-gray-500 mb-8 max-w-3xl">
        Entries marked as prior experience reflect professional contributions by
        team members before or alongside Circuit Labs engagements, and are not
        presented as Circuit Labs clients or official partners.
      </p>

      <div className="grid md:grid-cols-2 gap-5">
        {projects.map((project, i) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: Math.min(i * 0.05, 0.3) }}
            className="rounded-2xl border border-white/10 bg-[#101223]/70 p-6 flex flex-col"
          >
            <div className="flex items-start justify-between gap-3 mb-3">
              <h3 className="font-orbitron text-xl text-[#d5dee8]">
                {project.title}
              </h3>
              <span className="shrink-0 rounded-md border border-white/10 px-2 py-0.5 text-[10px] uppercase tracking-wide text-gray-500">
                {project.note === "engagement"
                  ? "Circuit Labs"
                  : "Prior experience"}
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-1">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-cyan-400/20 bg-cyan-500/5 px-2 py-0.5 text-[11px] text-cyan-300/90"
                >
                  {tag}
                </span>
              ))}
            </div>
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
