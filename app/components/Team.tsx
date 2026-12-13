"use client";

/**
 * Team section component for Phase 2 publication.
 * Prepared now; not mounted on the homepage until biographies and photos are ready.
 */

import { motion } from "framer-motion";
import { Github, Linkedin } from "lucide-react";
import Section from "./Section";

export type TeamMember = {
  name: string;
  role: string;
  photoSrc?: string;
  biography?: string;
  qualifications?: string[];
  expertise?: string[];
  github?: string;
  linkedin?: string;
};

export const teamMembers: TeamMember[] = [
  {
    name: "Lana Ivina",
    role: "Founder & Principal Engineer",
  },
  {
    name: "Dmitrii Bushuev",
    role: "Systems & Protocol Engineering",
  },
  {
    name: "Alexander Kalankhodzhaev",
    role: "Software Architecture & Distributed Systems",
  },
];

function MemberCard({ member }: { member: TeamMember }) {
  return (
    <article className="rounded-2xl border border-white/10 bg-[#101223]/70 p-6 flex flex-col">
      <div className="mb-5 aspect-square w-full max-w-[220px] rounded-xl border border-white/10 bg-[#0a0c16] overflow-hidden">
        {member.photoSrc ? (
          <img
            src={member.photoSrc}
            alt={`Portrait of ${member.name}`}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="h-full w-full flex items-center justify-center text-gray-600 text-sm">
            Photo forthcoming
          </div>
        )}
      </div>
      <h3 className="font-orbitron text-xl text-[#d5dee8]">{member.name}</h3>
      <p className="text-cyan-400/90 text-sm mt-1 mb-4">{member.role}</p>
      {member.biography ? (
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          {member.biography}
        </p>
      ) : null}
      {member.qualifications?.length ? (
        <ul className="mb-3 space-y-1">
          {member.qualifications.map((item) => (
            <li key={item} className="text-xs text-gray-500">
              {item}
            </li>
          ))}
        </ul>
      ) : null}
      {member.expertise?.length ? (
        <div className="flex flex-wrap gap-2 mb-4">
          {member.expertise.map((item) => (
            <span
              key={item}
              className="rounded-md border border-white/10 px-2 py-0.5 text-[11px] text-gray-400"
            >
              {item}
            </span>
          ))}
        </div>
      ) : null}
      <div className="mt-auto flex gap-3">
        {member.github ? (
          <a
            href={member.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${member.name} on GitHub`}
            className="text-gray-400 hover:text-cyan-300 transition-colors"
          >
            <Github className="w-5 h-5" strokeWidth={1.5} />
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
            <Linkedin className="w-5 h-5" strokeWidth={1.5} />
          </a>
        ) : null}
      </div>
    </article>
  );
}

export default function Team({
  members = teamMembers,
  publish = false,
}: {
  members?: TeamMember[];
  publish?: boolean;
}) {
  if (!publish) return null;

  return (
    <Section
      id="team"
      title="Our Team"
      subtitle="Scientific and engineering leadership across quantum security, cryptography and distributed systems."
    >
      <div className="grid md:grid-cols-3 gap-6">
        {members.map((member, i) => (
          <motion.div
            key={member.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
          >
            <MemberCard member={member} />
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
