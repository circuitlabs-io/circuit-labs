"use client";

import { motion } from "framer-motion";
import {
  Shield,
  KeyRound,
  Lock,
  Cpu,
  Network,
  LineChart,
  Blocks,
  GitBranch,
} from "lucide-react";
import Section from "./Section";

const items = [
  {
    icon: Shield,
    title: "Quantum Security & Post-Quantum Cryptography",
    description:
      "Quantum-threat assessment, cryptographic migration architecture, post-quantum security research and integration of quantum key distribution with existing software infrastructure.",
    technologies:
      "PQC, QKD, cryptographic agility, secure key provisioning, quantum risk analysis",
  },
  {
    icon: KeyRound,
    title: "Cryptography & Zero-Knowledge",
    description:
      "Cryptographic protocol research, proof-system integration, recursive proof aggregation and privacy-preserving applications.",
    technologies:
      "STARKs, RISC Zero, Noir, Orchard, digital identity, cryptographic protocol analysis",
  },
  {
    icon: Lock,
    title: "Confidential Computing",
    description:
      "Design and implementation of hardware-backed security architectures, trusted execution environments, secure key management and remote attestation systems.",
    technologies:
      "AMD SEV-SNP, TEEs, confidential virtual machines, remote attestation, enclave security",
  },
  {
    icon: Cpu,
    title: "Rust & High-Performance Engineering",
    description:
      "Development of performance-critical software, low-latency services, concurrent systems and production-grade backend infrastructure.",
    technologies:
      "Rust, Tokio, Rayon, Crossbeam, Axum, Actix, gRPC, multithreading, asynchronous systems",
  },
  {
    icon: Network,
    title: "Distributed Systems & Enterprise Architecture",
    description:
      "Architecture and implementation of resilient distributed applications, peer-to-peer networks, enterprise integrations and scalable backend infrastructure.",
    technologies:
      "libp2p, microservices, Kubernetes, Docker, Terraform, AWS, Kafka, PostgreSQL",
  },
  {
    icon: LineChart,
    title: "Financial Infrastructure & Trading Systems",
    description:
      "Development of financial applications, low-latency trading infrastructure, transaction-processing systems and high-volume data pipelines.",
    technologies:
      "Trading gateways, asset rebalancing, transaction execution, ClickHouse, Oracle, PostgreSQL",
  },
  {
    icon: Blocks,
    title: "Blockchain & Protocol Engineering",
    description:
      "Development of blockchain nodes, custom runtimes, virtual machines, transaction-processing engines and decentralised applications.",
    technologies:
      "Substrate, FRAME, Polkadot SDK, Solana, Cairo, Bitcoin Script, Solidity, EVM, Move",
  },
  {
    icon: GitBranch,
    title: "Cross-Chain Interoperability",
    description:
      "Architecture and implementation of cross-chain communication protocols, asset bridges, light clients and liquidity infrastructure.",
    technologies:
      "XCM, BEEFY, LayerZero, trustless bridges, federated bridges, cross-chain asset management",
  },
];

export default function Expertise() {
  return (
    <Section
      id="expertise"
      title="Our Expertise"
      subtitle="Specialised engineering capabilities across quantum security, cryptography and high-performance systems."
    >
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {items.map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: Math.min(i * 0.05, 0.35) }}
              className="rounded-2xl border border-white/10 bg-[#101223]/70 p-5 hover:border-cyan-400/40 transition-colors"
            >
              <Icon
                className="w-5 h-5 text-cyan-400 mb-4"
                strokeWidth={1.5}
                aria-hidden
              />
              <h3 className="font-orbitron text-base text-[#d5dee8] mb-3 leading-snug">
                {item.title}
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed mb-4">
                {item.description}
              </p>
              <p className="text-xs text-cyan-400/80 leading-relaxed">
                {item.technologies}
              </p>
            </motion.article>
          );
        })}
      </div>
    </Section>
  );
}
