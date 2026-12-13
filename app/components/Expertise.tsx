"use client";

import { motion } from "framer-motion";
import {
  KeyRound,
  Lock,
  Cpu,
  Network,
  Landmark,
  GitBranch,
} from "lucide-react";
import Section from "./Section";
import EcosystemLogos from "./EcosystemLogos";

const items = [
  {
    icon: KeyRound,
    title: "Cryptography & Quantum Technologies",
    description:
      "Cryptographic protocols, zero-knowledge proofs, post-quantum migration architecture, QKD integration and quantum programming.",
  },
  {
    icon: Lock,
    title: "Confidential Computing",
    description:
      "Hardware-backed security, trusted execution environments, secure key management and remote attestation.",
  },
  {
    icon: Cpu,
    title: "Rust & Systems Engineering",
    description:
      "High-performance software, concurrent systems, low-latency infrastructure and compiler development.",
  },
  {
    icon: Network,
    title: "Distributed Systems & Enterprise Architecture",
    description:
      "Peer-to-peer networks, scalable backend infrastructure, enterprise integration and decentralised AI systems.",
  },
  {
    icon: Landmark,
    title: "Financial Infrastructure",
    description:
      "Mission-critical banking systems, financial applications, high-frequency trading and digital asset infrastructure.",
  },
  {
    icon: GitBranch,
    title: "Blockchain & Cross-Chain Engineering",
    description:
      "Blockchain protocols, custom runtimes, virtual machines, cross-chain messaging, bridges and light clients.",
  },
];

export default function Expertise() {
  return (
    <Section id="expertise" title="Expertise">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-5xl">
        {items.map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: Math.min(i * 0.05, 0.3) }}
              className="h-full rounded-2xl border border-white/10 bg-[#101223]/70 p-7 md:p-8 hover:border-cyan-400/40 transition-colors flex flex-col"
            >
              <Icon
                className="w-6 h-6 text-cyan-400 mb-5 shrink-0"
                strokeWidth={1.5}
                aria-hidden
              />
              <h3 className="font-lora text-xl md:text-2xl text-[#d5dee8] mb-4 leading-snug font-medium tracking-tight">
                {item.title}
              </h3>
              <p className="text-base text-gray-400 leading-relaxed">
                {item.description}
              </p>
            </motion.article>
          );
        })}
      </div>

      <EcosystemLogos />
    </Section>
  );
}
