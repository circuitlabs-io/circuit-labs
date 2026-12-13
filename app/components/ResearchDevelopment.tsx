"use client";

import Section from "./Section";

type Initiative = {
  title: string;
  description: string;
};

const initiatives: Initiative[] = [
  {
    title: "Quantum Last Mile",
    description:
      "Developing architectures for integrating quantum key distribution into existing digital infrastructure, extending quantum-generated key material to applications, authentication protocols and computing environments.",
  },
];

export default function ResearchDevelopment() {
  return (
    <Section
      id="rd"
      title="Research & Development"
      subtitle="Our research focuses on quantum security, cryptographic architectures and hardware-backed trust."
    >
      <div className="flex flex-col gap-12 max-w-3xl">
        {initiatives.map((initiative) => (
          <article key={initiative.title}>
            <h3 className="font-lora text-xl md:text-2xl text-[#d5dee8] mb-4 font-medium tracking-tight">
              {initiative.title}
            </h3>
            <p className="text-gray-400 text-base md:text-lg leading-relaxed">
              {initiative.description}
            </p>
          </article>
        ))}
      </div>
    </Section>
  );
}
