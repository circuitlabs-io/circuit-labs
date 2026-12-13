"use client";

import { motion } from "framer-motion";
import { CtaLink } from "./Section";

export default function Main() {
  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex items-center justify-center md:justify-start px-6 md:px-12 py-28 bg-[#0a0c16]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-24 right-[-10%] h-[420px] w-[420px] rounded-full bg-cyan-500/5 blur-3xl" />
        <div className="absolute bottom-10 left-[-5%] h-[320px] w-[320px] rounded-full bg-blue-600/10 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="relative flex flex-col max-w-2xl w-full md:ml-[10%]"
      >
        <p className="font-orbitron text-[11px] sm:text-xs tracking-[0.22em] text-cyan-400/80 uppercase mb-5">
          Quantum Security · Cryptography · Systems Engineering
        </p>

        <h1 className="text-3xl sm:text-5xl md:text-6xl mb-6 leading-tight font-orbitron text-[#e8eef8]">
          Engineering the next generation of{" "}
          <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            secure infrastructure
          </span>
          .
        </h1>

        <p className="text-gray-300 text-base sm:text-lg md:text-xl leading-relaxed max-w-xl">
          We develop quantum-secure technologies, cryptographic protocols and
          high-performance distributed systems for enterprises, financial
          institutions and decentralised networks.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <CtaLink href="/#quantum-security" variant="primary">
            Quantum Security
          </CtaLink>
          <CtaLink href="/#expertise" variant="secondary">
            Engineering Services
          </CtaLink>
        </div>
      </motion.div>
    </section>
  );
}
