"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import MagneticButton from "./MagneticButton";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const smooth = useSpring(scrollYProgress, { stiffness: 80, damping: 20 });

  // Image zooms in and drifts up on scroll
  const imgScale  = useTransform(smooth, [0, 1], [1, 1.18]);
  const imgY      = useTransform(smooth, [0, 1], ["0%", "12%"]);

  // "HAUS" letters drift apart on scroll
  const letterSpacing = useTransform(smooth, [0, 0.6], ["0.08em", "0.55em"]);

  // Whole text block rises and fades
  const textY       = useTransform(smooth, [0, 0.7], ["0%", "-22%"]);
  const textOpacity = useTransform(smooth, [0, 0.55], [1, 0]);

  // Overlay darkens slightly as you scroll in, then lightens
  const overlayOpacity = useTransform(smooth, [0, 0.3, 0.7], [0.45, 0.55, 0.3]);

  // Sub-info fades out faster
  const subOpacity = useTransform(smooth, [0, 0.35], [1, 0]);

  return (
    <section ref={ref} className="relative h-screen w-full overflow-hidden bg-[#09090B]" id="hero">

      {/* ── Background image ── */}
      <motion.div
        className="absolute inset-0 w-full h-full"
        style={{ scale: imgScale, y: imgY }}
      >
        <img
          src="/Hero%20Image/ChatGPT%20Image%20May%2020%2C%202026%20at%2011_39_45%20AM.png"
          alt="HAUS SS26"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* ── Gradient overlay ── */}
      <motion.div
        className="absolute inset-0 bg-[#09090B]"
        style={{ opacity: overlayOpacity }}
      />
      {/* Bottom vignette always on */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/80 via-transparent to-[#09090B]/30 pointer-events-none" />

      {/* ── Center text block ── */}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center"
        style={{ y: textY, opacity: textOpacity }}
      >
        {/* Top rule */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
          className="w-24 h-px bg-[#FAFAFA]/30 origin-center mb-8"
        />

        {/* Season label */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-[#FAFAFA]/40 text-[10px] tracking-[0.45em] uppercase mb-6"
        >
          Spring · Summer · 2026
        </motion.p>

        {/* HAUS — huge, letters drift apart on scroll */}
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: "105%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            style={{
              letterSpacing,
              fontFamily: "var(--font-bodoni)",
            }}
            className="font-serif italic text-[#FAFAFA] text-[22vw] md:text-[18vw] leading-none select-none"
          >
            HAUS
          </motion.h1>
        </div>

        {/* Bottom rule */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.7 }}
          className="w-24 h-px bg-[#FAFAFA]/30 origin-center mt-8 mb-10"
        />

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="text-[#FAFAFA]/50 text-xs tracking-[0.3em] uppercase"
        >
          Elevated Essentials
        </motion.p>
      </motion.div>

      {/* ── Bottom bar ── */}
      <motion.div
        className="absolute bottom-0 inset-x-0 px-8 md:px-14 pb-10 flex items-end justify-between"
        style={{ opacity: subOpacity }}
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.3 }}
        >
          <p className="text-[#FAFAFA]/30 text-[10px] tracking-[0.3em] uppercase mb-1">
            Paris · France
          </p>
          <p className="text-[#FAFAFA]/20 text-[10px] tracking-[0.2em] uppercase">
            Est. 2020
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.4 }}
          className="flex flex-col items-center gap-2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-12 bg-gradient-to-b from-transparent via-[#FAFAFA]/40 to-transparent"
          />
          <span className="text-[#FAFAFA]/25 text-[9px] tracking-[0.35em] uppercase">
            Scroll
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.3 }}
        >
          <MagneticButton
            href="#collection"
            className="text-[10px] tracking-[0.3em] uppercase text-[#FAFAFA]/40 hover:text-[#FAFAFA] transition-colors duration-300 cursor-pointer border-b border-[#FAFAFA]/20 pb-0.5 hover:border-[#FAFAFA]/60"
          >
            Explore Collection
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* ── Side labels ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.6 }}
        className="absolute left-6 top-1/2 -translate-y-1/2 -rotate-90 text-[#FAFAFA]/15 text-[9px] tracking-[0.5em] uppercase pointer-events-none"
      >
        Collection SS26
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.6 }}
        className="absolute right-6 top-1/2 -translate-y-1/2 rotate-90 text-[#FAFAFA]/15 text-[9px] tracking-[0.5em] uppercase pointer-events-none"
      >
        Haus · Paris
      </motion.div>
    </section>
  );
}
