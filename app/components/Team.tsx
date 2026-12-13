"use client";

import { motion } from "framer-motion";
import { Github, Linkedin } from "lucide-react";
import Section from "./Section";

export type TeamMember = {
  name: string;
  role: string;
  photoSrc?: string;
  biography: string;
  qualification: string;
  github?: string;
  linkedin?: string;
};

export const teamMembers: TeamMember[] = [
  {
    name: "Lana Ivina",
    role: "Founder & Principal Engineer",
    biography:
      "Specialises in quantum security, cryptographic protocols, confidential computing and blockchain infrastructure. Previously at StarkWare and Parity Technologies, with engineering contributions to BOB, Raiku and Zcash Names.",
    qualification: "MSc in Mathematical Physics",
    github: "https://github.com/lana-shanghai",
  },
  {
    name: "Dmitrii Bushuev",
    role: "Principal Systems & Protocol Engineer",
    biography:
      "Specialises in high-performance Rust, cross-chain interoperability, blockchain protocols and low-latency trading systems. Previously developed bridge infrastructure at Soramitsu and supported mission-critical banking systems at VTB.",
    qualification: "MSc in Physics",
    github: "https://github.com/N1ghtStorm",
  },
  {
    name: "Alexander Kalankhodzhaev",
    role: "Principal Software Architect",
    biography:
      "Specialises in distributed systems, enterprise architecture, blockchain infrastructure and decentralised AI. Former Solutions Engineer at Parity Technologies, with financial systems engineering experience at Uralsib Bank and Ernst & Young.",
    qualification: "Master's in Business Informatics",
    github: "https://github.com/kalaninja",
  },
];

function MemberCard({ member }: { member: TeamMember }) {
  return (
    <article className="h-full rounded-2xl border border-white/10 bg-[#101223]/70 p-6 flex flex-col">
      {member.photoSrc ? (
        <div className="mb-5 aspect-[4/5] w-full rounded-xl border border-white/10 bg-[#0a0c16] overflow-hidden">
          <img
            src={member.photoSrc}
            alt={`Portrait of ${member.name}`}
            className="h-full w-full object-cover"
          />
        </div>
      ) : null}

      <h3 className="font-lora text-xl text-[#d5dee8] font-medium tracking-tight">
        {member.name}
      </h3>
      <p className="text-cyan-400/90 text-sm mt-1 mb-4">{member.role}</p>
      <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-1">
        {member.biography}
      </p>
      <p className="text-xs text-gray-500 italic mb-4">{member.qualification}</p>

      {(member.github || member.linkedin) && (
        <div className="mt-auto flex gap-3">
          {member.github ? (
            <a
              href={member.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${member.name} on GitHub`}
              className="text-gray-400 hover:text-cyan-300 transition-colors"
            >
              <Github className="w-4 h-4" strokeWidth={1.5} />
            </a>
          ) : null}
          {member.linkedin ? (
            <a
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${member.name} on LinkedIn`}
              className="text-gray-400 hover:text-cyan-300 transition-colors"
            >
              <Linkedin className="w-4 h-4" strokeWidth={1.5} />
            </a>
          ) : null}
        </div>
      )}
    </article>
  );
}

export default function Team({
  members = teamMembers,
}: {
  members?: TeamMember[];
}) {
  return (
    <Section id="team" title="Team">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {members.map((member, i) => (
          <motion.div
            key={member.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className="h-full"
          >
            <MemberCard member={member} />
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
