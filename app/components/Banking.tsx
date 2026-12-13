"use client";

import Section, { CtaLink } from "./Section";

export default function Banking() {
  return (
    <Section
      id="banking"
      title="Banking & Financial Infrastructure"
      subtitle="Engineering for financial and security-critical systems."
    >
      <div className="max-w-3xl rounded-2xl border border-white/10 bg-[#101223]/50 p-6 md:p-8">
        <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-8">
          Our team&apos;s experience spans mission-critical banking
          infrastructure, enterprise financial applications, credit-scoring
          systems, low-latency trading platforms and digital asset
          infrastructure. We combine this experience with expertise in
          cryptographic security, confidential computing and post-quantum
          migration architecture.
        </p>

        <CtaLink href="/#contact" variant="primary">
          Discuss Your Infrastructure
        </CtaLink>
      </div>
    </Section>
  );
}
