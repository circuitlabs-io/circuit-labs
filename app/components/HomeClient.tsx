"use client";

import { motion } from "framer-motion";
import Header from "./Header";
import Main from "./Main";
import Expertise from "./Expertise";
import ResearchDevelopment from "./ResearchDevelopment";
import Team from "./Team";
import Blog from "./Blog";
import Footer from "./Footer";

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const sectionVariants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function HomeClient() {
  return (
    <div className="min-h-screen scroll-smooth">
      <Header />

      <motion.main
        className="w-full bg-[#0a0c16] text-gray-300"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        <motion.section variants={sectionVariants}>
          <Main />
        </motion.section>

        <motion.section variants={sectionVariants}>
          <Expertise />
        </motion.section>

        <motion.section variants={sectionVariants}>
          <ResearchDevelopment />
        </motion.section>

        <motion.section variants={sectionVariants}>
          <Team />
        </motion.section>

        <motion.section variants={sectionVariants}>
          <Blog />
        </motion.section>

        <motion.section variants={sectionVariants}>
          <Footer />
        </motion.section>
      </motion.main>
    </div>
  );
}
