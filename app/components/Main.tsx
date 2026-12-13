"use client";

import { motion } from "framer-motion";
import { CtaLink } from "./Section";

export default function Main() {
  return (
    <section
      id="home"
      className="relative min-h-[85vh] w-full scroll-mt-24 px-6 md:px-12 py-28 bg-[#0a0c16] flex items-center"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-24 right-[-10%] h-[420px] w-[420px] rounded-full bg-cyan-500/5 blur-3xl" />
        <div className="absolute bottom-10 left-[-5%] h-[320px] w-[320px] rounded-full bg-blue-600/10 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative mx-auto w-full max-w-6xl"
      >
        <h1 className="max-w-4xl text-3xl sm:text-5xl md:text-6xl mb-6 leading-tight font-orbitron text-[#e8eef8]">
          Engineering the next generation of{" "}
          <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            secure infrastructure
          </span>
          .
        </h1>

        <p className="text-gray-300 text-base sm:text-lg md:text-xl leading-relaxed max-w-3xl mb-5">
          Circuit Labs is an independent engineering and research company
          specialising in cryptography, quantum security and high-performance
          distributed systems.
        </p>

        <p className="text-gray-400 text-base md:text-lg leading-relaxed max-w-3xl">
          We combine scientific expertise with production engineering experience
          across financial, enterprise and decentralised infrastructure.
        </p>

        <div className="mt-8">
          <CtaLink href="/#contact" variant="secondary">
            Get in Touch
          </CtaLink>
        </div>
      </motion.div>
    </section>
  );
}
