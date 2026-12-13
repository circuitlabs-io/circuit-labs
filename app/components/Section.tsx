"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  label?: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  narrow?: boolean;
};

export default function Section({
  id,
  label,
  title,
  subtitle,
  children,
  className = "",
  narrow = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`relative w-full flex flex-col items-center px-6 md:px-12 py-24 bg-[#0a0c16] ${className}`}
    >
      <div className={`w-full ${narrow ? "max-w-4xl" : "max-w-6xl"}`}>
        <div className="mb-10 md:mb-14">
          {label ? (
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-orbitron text-xs sm:text-sm tracking-[0.2em] text-cyan-400/80 uppercase mb-3"
            >
              {label}
            </motion.p>
          ) : null}
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-3xl sm:text-4xl md:text-5xl font-orbitron mb-4 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent"
          >
            {title}
          </motion.h2>
          {subtitle ? (
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-gray-300 text-base md:text-lg leading-relaxed max-w-3xl"
            >
              {subtitle}
            </motion.p>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  );
}

export function CtaLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
}) {
  const base =
    "inline-flex items-center justify-center px-5 py-2.5 rounded-lg font-medium transition-all duration-200 text-sm sm:text-base";
  const styles =
    variant === "primary"
      ? "bg-gradient-to-r from-blue-600 via-indigo-500 to-blue-400 hover:from-blue-500 hover:via-indigo-400 hover:to-blue-300 text-white"
      : "border border-cyan-400/40 bg-cyan-500/10 text-cyan-300 hover:border-cyan-300/70 hover:bg-cyan-400/15";

  return (
    <a href={href} className={`${base} ${styles}`}>
      {children}
    </a>
  );
}
