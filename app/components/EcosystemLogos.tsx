"use client";

import { motion } from "framer-motion";

const ecosystems = [
  { name: "Bitcoin", src: "/ecosystems/bitcoin.svg" },
  { name: "Ethereum", src: "/ecosystems/ethereum.svg" },
  { name: "Polkadot", src: "/ecosystems/polkadot.svg" },
  { name: "Starknet", src: "/ecosystems/starknet.svg" },
  { name: "Solana", src: "/ecosystems/solana.svg" },
  { name: "Zcash", src: "/ecosystems/zcash.svg" },
  { name: "BOB", src: "/ecosystems/bob.svg" },
  { name: "SORA", src: "/ecosystems/sora.svg" },
  { name: "Kusama", src: "/ecosystems/kusama.svg" },
  { name: "Sui", src: "/ecosystems/sui.svg" },
];

export default function EcosystemLogos() {
  return (
    <div className="mt-14 pt-10 border-t border-white/10">
      <h3 className="font-orbitron text-sm md:text-base tracking-wide text-gray-400 mb-8">
        Ecosystems we&apos;ve contributed to
      </h3>
      <ul className="flex flex-wrap gap-x-8 gap-y-8">
        {ecosystems.map((eco, i) => (
          <motion.li
            key={eco.name}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.35, delay: i * 0.03 }}
            className="flex flex-col items-center gap-2.5 w-[4.5rem]"
          >
            <img
              src={eco.src}
              alt=""
              aria-hidden
              width={48}
              height={48}
              className="h-12 w-12 object-contain opacity-80 brightness-0 invert"
              loading="lazy"
            />
            <span className="text-xs text-gray-400 text-center leading-tight">
              {eco.name}
            </span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
