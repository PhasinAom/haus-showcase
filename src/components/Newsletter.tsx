"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section className="py-32 px-8 md:px-16 border-t border-[#E4E4E7]">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="text-xs tracking-[0.3em] uppercase text-[#71717A] block mb-6">
            05 — Stay Close
          </span>
          <h2
            className="font-serif italic text-4xl md:text-5xl text-[#09090B] leading-tight"
            style={{ fontFamily: "var(--font-bodoni)" }}
          >
            New arrivals. <br /> No noise.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          {submitted ? (
            <p className="text-[#3F3F46] text-sm tracking-wide">
              Thank you — you&apos;ll hear from us soon.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex border-b border-[#09090B]">
                <label htmlFor="email" className="sr-only">Email address</label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="flex-1 bg-transparent py-3 text-sm text-[#09090B] placeholder:text-[#A1A1AA] outline-none tracking-wide"
                />
                <button
                  type="submit"
                  className="text-xs tracking-widest uppercase text-[#09090B] pl-4 hover:text-[#EC4899] transition-colors duration-200 cursor-pointer"
                >
                  Subscribe →
                </button>
              </div>
              <p className="text-[#A1A1AA] text-xs tracking-wide">
                Seasonal drops only. Unsubscribe anytime.
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
