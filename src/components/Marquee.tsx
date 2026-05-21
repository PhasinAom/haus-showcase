"use client";

import { motion } from "framer-motion";

interface MarqueeProps {
  text?: string;
  speed?: number;
  inverted?: boolean;
}

const DEFAULT_TEXT = "HAUS · SS26 · ELEVATED ESSENTIALS · CONSIDERED COLLECTIONS · MADE TO LAST · ";

export default function Marquee({ text = DEFAULT_TEXT, speed = 35, inverted = false }: MarqueeProps) {
  // Repeat enough times to fill any screen width
  const repeated = Array(6).fill(text).join("");

  return (
    <div
      className={`overflow-hidden py-4 border-y ${
        inverted
          ? "bg-[#09090B] border-[#1C1917] text-[#FAFAFA]/30"
          : "bg-[#FAFAFA] border-[#E4E4E7] text-[#09090B]/25"
      }`}
    >
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: speed,
          ease: "linear",
          repeat: Infinity,
        }}
      >
        {/* Two identical sets so the loop is seamless */}
        {[0, 1].map((i) => (
          <span
            key={i}
            className="text-xs tracking-[0.35em] uppercase font-light mr-0"
            style={{ fontFamily: "var(--font-jost)" }}
          >
            {repeated}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
