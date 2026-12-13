"use client";

import { motion } from "framer-motion";

const ecosystems = [
  { name: "Bitcoin", src: "/ecosystems/bitcoin.svg" },
  { name: "Ethereum", src: "/ecosystems/ethereum.svg" },
  { name: "Polkadot", src: "/ecosystems/polkadot.svg" },
  { name: "Starknet", src: "/ecosystems/starknet.svg" },
  { name: "Solana", src: "/ecosystems/solana.svg" },
  { name: "Zcash", src: "/ecosystems/zcash.svg" },
  { name: "BOB — Build on Bitcoin", src: "/ecosystems/bob.svg" },
  { name: "SORA", src: "/ecosystems/sora.svg" },
  { name: "Kusama", src: "/ecosystems/kusama.svg" },
  { name: "Sui", src: "/ecosystems/sui.svg" },
];

export default function EcosystemLogos() {
  return (
    <div className="mt-16 pt-12 border-t border-white/10">
      <motion.h3
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="font-orbitron text-xl md:text-2xl text-[#d5dee8] mb-8 text-center"
      >
        Ecosystems we&apos;ve contributed to
      </motion.h3>

      <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-x-6 gap-y-8 items-center justify-items-center">
        {ecosystems.map((eco, i) => (
          <motion.li
            key={eco.name}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: i * 0.04 }}
            className="flex flex-col items-center gap-2"
          >
            <img
              src={eco.src}
              alt={`${eco.name} logo`}
              width={40}
              height={40}
              className="h-9 w-9 object-contain opacity-75 brightness-0 invert"
              loading="lazy"
            />
            <span className="sr-only">{eco.name}</span>
            <span
              aria-hidden
              className="text-[11px] text-gray-500 text-center leading-tight max-w-[7.5rem]"
            >
              {eco.name}
            </span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
