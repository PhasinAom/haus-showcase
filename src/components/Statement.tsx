"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const lines = [
  { text: "ELEVATED", align: "left" },
  { text: "ESSENTIALS", align: "right" },
  { text: "FOR THE", align: "center" },
  { text: "CONSIDERED", align: "left" },
  { text: "FEW.", align: "right" },
];

export default function Statement() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  const bgOpacity = useTransform(scrollYProgress, [0.1, 0.4, 0.7, 0.9], [0, 1, 1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#09090B] px-8 md:px-16 py-32"
    >
      {/* Subtle grain texture via gradient */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          opacity: bgOpacity,
          background: "radial-gradient(ellipse 80% 50% at 50% 50%, #CA8A0408, transparent)",
        }}
      />

      {/* Stacked statement lines */}
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        {lines.map((line, i) => {
          const y = useTransform(
            scrollYProgress,
            [0.05 + i * 0.04, 0.25 + i * 0.04],
            ["60px", "0px"]
          );
          const opacity = useTransform(
            scrollYProgress,
            [0.05 + i * 0.04, 0.25 + i * 0.04],
            [0, 1]
          );

          return (
            <div
              key={line.text}
              className={`flex ${
                line.align === "right"
                  ? "justify-end"
                  : line.align === "center"
                  ? "justify-center"
                  : "justify-start"
              }`}
            >
              <motion.span
                style={{ y, opacity, fontFamily: "var(--font-bodoni)" }}
                className="block font-serif italic leading-none select-none"
              >
                <span
                  className="text-[14vw] md:text-[12vw] text-[#FAFAFA] tracking-tight"
                  style={{
                    fontFamily: "var(--font-bodoni)",
                    WebkitTextStroke: i % 2 === 0 ? "0px" : "1px rgba(250,250,250,0.3)",
                    color: i % 2 === 0 ? "#FAFAFA" : "transparent",
                  }}
                >
                  {line.text}
                </span>
              </motion.span>
            </div>
          );
        })}
      </div>

      {/* Bottom label */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="relative z-10 mt-20 flex items-center gap-4 max-w-7xl mx-auto w-full"
      >
        <span className="w-12 h-px bg-[#CA8A04] block" />
        <span className="text-xs tracking-[0.3em] uppercase text-[#CA8A04]">
          Since 2020 · Paris
        </span>
      </motion.div>
    </section>
  );
}
