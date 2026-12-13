"use client";

import { motion } from "framer-motion";
import Header from "./Header";
import Main from "./Main";
import About from "./About";
import QuantumSecurity from "./QuantumSecurity";
import Expertise from "./Expertise";
import Industries from "./Industries";
import Banking from "./Banking";
import Advisory from "./Advisory";
import EngineeringWork from "./EngineeringWork";
import Blog from "./Blog";
import Footer from "./Footer";

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7 } },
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
        <motion.section variants={sectionVariants} className="snap-start">
          <Main />
        </motion.section>

        <motion.section variants={sectionVariants} className="snap-start">
          <About />
        </motion.section>

        <motion.section variants={sectionVariants} className="snap-start">
          <QuantumSecurity />
        </motion.section>

        <motion.section variants={sectionVariants} className="snap-start">
          <Expertise />
        </motion.section>

        <motion.section variants={sectionVariants} className="snap-start">
          <Industries />
        </motion.section>

        <motion.section variants={sectionVariants} className="snap-start">
          <Banking />
        </motion.section>

        <motion.section variants={sectionVariants} className="snap-start">
          <Advisory />
        </motion.section>

        <motion.section variants={sectionVariants} className="snap-start">
          <EngineeringWork />
        </motion.section>

        <motion.section variants={sectionVariants} className="snap-start">
          <Blog />
        </motion.section>

        <motion.section variants={sectionVariants} className="snap-start">
          <Footer />
        </motion.section>
      </motion.main>
    </div>
  );
}
