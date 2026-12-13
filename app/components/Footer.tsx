"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

export default function Footer() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "error" | "success">("idle");

  const handleSendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("error");
      return;
    }

    setStatus("sending");

    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, website }),
      });

      if (res.ok) {
        setStatus("success");
        setName("");
        setEmail("");
        setMessage("");
        setWebsite("");
      } else {
        setStatus("error");
      }
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  const fieldClass =
    "bg-[#101223] border border-white/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-400";

  return (
    <footer
      id="contact"
      className="w-full scroll-mt-24 bg-[#0a0c16] border-t border-white/10 py-20 px-6 md:px-12"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mx-auto w-full max-w-6xl"
      >
        <h3 className="font-orbitron text-3xl sm:text-4xl bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
          Contact
        </h3>
        <p className="text-gray-400 text-sm md:text-base mt-3 max-w-2xl">
          Get in touch to discuss engineering engagements, research
          collaborations and technology partnerships.
        </p>

        <form
          onSubmit={handleSendEmail}
          className="mt-8 flex flex-col gap-3 w-full max-w-xl relative"
        >
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            maxLength={100}
            autoComplete="name"
            className={fieldClass}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            maxLength={254}
            autoComplete="email"
            className={fieldClass}
          />

          <input
            type="text"
            name="website"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="absolute -left-[9999px] w-px h-px opacity-0"
          />

          <textarea
            name="message"
            placeholder="Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            maxLength={5000}
            className={`${fieldClass} resize-none h-28 w-full`}
          />

          <div className="flex flex-wrap gap-3 mt-2 items-center">
            <button
              type="submit"
              disabled={status === "sending"}
              className="bg-gradient-to-r from-blue-600 via-indigo-500 to-blue-400 hover:from-blue-500 hover:via-indigo-400 hover:to-blue-300 active:from-blue-700 active:via-indigo-600 active:to-blue-500 text-white font-medium px-4 py-2 rounded-lg transition-all duration-200"
            >
              {status === "sending" ? "Sending..." : "Send Message"}
            </button>

            {status === "error" && (
              <span className="text-red-400 text-sm">
                Please fill in all fields or try again.
              </span>
            )}
            {status === "success" && (
              <span className="text-green-400 text-sm">
                Message sent successfully!
              </span>
            )}
          </div>
        </form>

        <p className="mt-14 text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} CircuitLabs. All rights reserved.
        </p>
      </motion.div>
    </footer>
  );
}
