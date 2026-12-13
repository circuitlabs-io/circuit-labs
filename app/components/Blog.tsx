"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { blogPosts } from "../blog/posts";
import Section from "./Section";

export default function Blog() {
  return (
    <Section
      id="blog"
      title="Research & Publications"
      subtitle="Quantum-security research, technical articles, cryptographic analysis and engineering case studies from the Circuit Labs team."
    >
      <div className="flex flex-col gap-6">
        {blogPosts.map((post) => (
          <motion.article
            key={post.slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl border border-white/15 bg-white/5 backdrop-blur-lg p-6 md:p-8 hover:border-cyan-400/60 transition-colors"
          >
            <h3 className="font-lora text-2xl md:text-3xl mb-3 font-medium tracking-tight">
              <Link
                href={`/blog/${post.slug}`}
                className="text-[#d5dee8] hover:text-[#e8eef5] transition-colors"
              >
                {post.title}
              </Link>
            </h3>
            <p className="text-[#8fa0b5] leading-relaxed mb-5">{post.excerpt}</p>
            <Link
              href={`/blog/${post.slug}`}
              className="inline-flex items-center gap-2 text-[#7eb8c9] hover:text-[#9fd0dd] text-sm font-medium"
            >
              Read post
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
