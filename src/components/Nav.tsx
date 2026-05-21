"use client";

import { useState } from "react";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";

const links = [
  { label: "Collection", href: "#collection" },
  { label: "Story", href: "#story" },
  { label: "Lookbook", href: "#lookbook" },
  { label: "Contact", href: "#contact" },
];

function getScale(i: number, hovered: number | null) {
  if (hovered === null) return 1;
  const d = Math.abs(i - hovered);
  if (d === 0) return 1.55;
  if (d === 1) return 0.85;
  return 0.78;
}

function getOpacity(i: number, hovered: number | null) {
  if (hovered === null) return 1;
  const d = Math.abs(i - hovered);
  if (d === 0) return 1;
  if (d === 1) return 0.55;
  return 0.35;
}

export default function Nav() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 72));

  const textColor = scrolled ? "#09090B" : "#FAFAFA";
  const mutedColor = scrolled ? "rgba(9,9,11,0.4)" : "rgba(250,250,250,0.4)";

  return (
    <>
    <motion.header
      className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-8 md:px-14"
      style={{ height: 64 }}
      animate={{
        background: scrolled ? "rgba(250,250,250,0.92)" : "rgba(0,0,0,0)",
        borderBottomColor: scrolled ? "rgba(228,228,231,0.9)" : "rgba(228,228,231,0)",
        borderBottomWidth: "1px",
        borderBottomStyle: "solid",
        backdropFilter: scrolled ? "blur(14px)" : "blur(0px)",
      }}
      transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {/* ── Logo ── */}
      <motion.a
        href="#hero"
        className="font-serif italic tracking-[0.12em] select-none cursor-pointer"
        style={{ fontFamily: "var(--font-bodoni)", fontSize: "1.25rem" }}
        animate={{ color: textColor }}
        transition={{ duration: 0.4 }}
      >
        HAUS
      </motion.a>

      {/* ── Magnetic links ── */}
      <nav
        className="hidden md:flex items-center"
        onMouseLeave={() => setHovered(null)}
        aria-label="Main navigation"
      >
        {links.map((link, i) => (
          <motion.a
            key={link.label}
            href={link.href}
            onMouseEnter={() => setHovered(i)}
            className="relative px-4 py-1 cursor-pointer overflow-hidden"
            animate={{
              scale: getScale(i, hovered),
              opacity: getOpacity(i, hovered),
            }}
            transition={{ type: "spring", stiffness: 380, damping: 28, mass: 0.6 }}
          >
            {/* Label — switches between upright and italic serif on hover */}
            <motion.span
              className="block text-[11px] tracking-[0.22em] uppercase"
              style={{ fontFamily: hovered === i ? "var(--font-bodoni)" : "var(--font-jost)" }}
              animate={{
                color: textColor,
                fontStyle: hovered === i ? "italic" : "normal",
              }}
              transition={{ duration: 0.25 }}
            >
              {link.label}
            </motion.span>

            {/* Underline slides in from left */}
            <motion.span
              className="absolute bottom-0 left-4 right-4 h-px"
              style={{ background: hovered === i ? "#CA8A04" : "transparent" }}
              initial={{ scaleX: 0, originX: 0 }}
              animate={{ scaleX: hovered === i ? 1 : 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            />
          </motion.a>
        ))}
      </nav>

      {/* ── Right side ── */}
      <div className="flex items-center gap-6">
        {/* Season tag — only visible on hero */}
        <motion.span
          className="hidden md:block text-[9px] tracking-[0.35em] uppercase"
          animate={{
            color: mutedColor,
            opacity: scrolled ? 0 : 1,
          }}
          transition={{ duration: 0.4 }}
          style={{ pointerEvents: "none" }}
        >
          SS26
        </motion.span>

        {/* Shop CTA */}
        <motion.a
          href="#collection"
          className="hidden md:inline-flex items-center gap-2 text-[10px] tracking-[0.28em] uppercase cursor-pointer group"
          animate={{ color: textColor }}
          transition={{ duration: 0.4 }}
        >
          <motion.span
            className="block w-5 h-px origin-left"
            animate={{ background: textColor }}
            transition={{ duration: 0.4 }}
            style={{
              transition: "width 0.3s ease",
            }}
          />
          Shop
        </motion.a>

        {/* Mobile hamburger */}
        <motion.button
          className="md:hidden flex flex-col gap-[5px] cursor-pointer p-3 -mr-3 relative z-10"
          aria-label="Open menu"
          onClick={() => setMenuOpen(true)}
          animate={{ color: textColor }}
        >
          <motion.span
            className="block h-px w-6"
            animate={{ background: textColor }}
          />
          <motion.span
            className="block h-px w-3.5"
            animate={{ background: textColor }}
          />
        </motion.button>
      </div>
    </motion.header>

    {/* Mobile menu overlay */}
    <AnimatePresence>
      {menuOpen && (
        <motion.div
          className="fixed inset-0 z-[100] bg-[#09090B] flex flex-col"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
        >
          {/* Header row */}
          <div className="flex items-center justify-between px-8 h-16">
            <a
              href="#hero"
              className="font-serif italic tracking-[0.12em] text-[#FAFAFA] text-xl"
              style={{ fontFamily: "var(--font-bodoni)" }}
              onClick={() => setMenuOpen(false)}
            >
              HAUS
            </a>
            <button
              onClick={() => setMenuOpen(false)}
              className="cursor-pointer p-3 -mr-3 text-[#FAFAFA]"
              aria-label="Close menu"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <line x1="3" y1="3" x2="17" y2="17" stroke="currentColor" strokeWidth="1.4"/>
                <line x1="17" y1="3" x2="3" y2="17" stroke="currentColor" strokeWidth="1.4"/>
              </svg>
            </button>
          </div>

          {/* Nav links */}
          <nav className="flex flex-col px-8 pt-10 gap-7">
            {links.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                className="font-serif italic text-[#FAFAFA] text-4xl tracking-tight cursor-pointer"
                style={{ fontFamily: "var(--font-bodoni)" }}
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 + i * 0.07, duration: 0.35 }}
              >
                {link.label}
              </motion.a>
            ))}
          </nav>

          {/* Bottom row */}
          <div className="mt-auto px-8 pb-12 flex items-center justify-between">
            <span className="text-[#FAFAFA]/30 text-[10px] tracking-[0.35em] uppercase">SS26</span>
            <a
              href="#collection"
              className="text-[#CA8A04] text-[10px] tracking-[0.28em] uppercase cursor-pointer"
              onClick={() => setMenuOpen(false)}
            >
              Shop
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
    </>
  );
}
