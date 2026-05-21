"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const chapters = [
  {
    label: "I — Origin",
    heading: "A conviction,\nnot a trend.",
    body: "HAUS was founded on a simple belief: that a garment should feel as considered in ten years as it does today. We started with one coat, one mill, one principle.",
    img: "/Story%2801%29/ChatGPT%20Image%20May%2020%2C%202026%20at%2011_41_06%20AM.png",
    alt: "HAUS origin",
  },
  {
    label: "II — Craft",
    heading: "Made with\nfewer hands.",
    body: "We work with a small circle of artisans — weavers in Northern Italy, finishers in Lyon, pattern-cutters in Paris. Each chosen for their obsession with the quiet details no one else notices.",
    img: "/Story%2801%29/Craft.png",
    alt: "HAUS craft",
  },
  {
    label: "III — Purpose",
    heading: "Clothes that\noutlast seasons.",
    body: "Every piece is designed for longevity — in construction, in silhouette, in the way it settles into your life. Nothing disposable. Nothing decorative. Everything earned.",
    img: "/Story%2801%29/Purpose.png",
    alt: "HAUS purpose",
  },
];

// Map a scroll range to a 0→1 progress, clamped
function useChapterProgress(
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"],
  start: number,
  end: number
) {
  return useTransform(scrollYProgress, [start, end], [0, 1]);
}

export default function Story() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Outer container drives everything — 500vh gives ~130vh per chapter
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Per-chapter opacity windows (with crossfade overlap)
  const ch0Opacity = useTransform(scrollYProgress, [0, 0.1, 0.28, 0.38], [0, 1, 1, 0]);
  const ch1Opacity = useTransform(scrollYProgress, [0.3, 0.42, 0.58, 0.68], [0, 1, 1, 0]);
  const ch2Opacity = useTransform(scrollYProgress, [0.62, 0.74, 0.92, 1], [0, 1, 1, 1]);

  // Per-chapter Y (subtle rise as it enters)
  const ch0Y = useTransform(scrollYProgress, [0, 0.12], ["30px", "0px"]);
  const ch1Y = useTransform(scrollYProgress, [0.3, 0.42], ["30px", "0px"]);
  const ch2Y = useTransform(scrollYProgress, [0.62, 0.74], ["30px", "0px"]);

  const chOpacities = [ch0Opacity, ch1Opacity, ch2Opacity];
  const chYs        = [ch0Y, ch1Y, ch2Y];

  // Image parallax
  const imgY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  // Gold accent line grows as you scroll through story
  const lineScaleY = useTransform(scrollYProgress, [0, 0.9], [0, 1]);

  // Progress indicator dots
  const dot0 = useTransform(scrollYProgress, [0, 0.28, 0.38], [1, 1, 0.25]);
  const dot1 = useTransform(scrollYProgress, [0.3, 0.42, 0.68], [0.25, 1, 0.25]);
  const dot2 = useTransform(scrollYProgress, [0.62, 0.74, 1], [0.25, 1, 1]);
  const dotOpacities = [dot0, dot1, dot2];

  return (
    <div
      ref={containerRef}
      id="story"
      style={{ height: "500vh" }}
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="grid md:grid-cols-2 h-full">

          {/* ── Left: Text chapters ── */}
          <div className="relative flex flex-col justify-center px-10 md:px-16 md:bg-[#FAFAFA]">

            {/* Mobile: crossfading images as underlay */}
            <div className="absolute inset-0 md:hidden overflow-hidden">
              {chapters.map((ch, i) => (
                <motion.div
                  key={i}
                  className="absolute inset-0"
                  style={{ opacity: chOpacities[i] }}
                >
                  <motion.img
                    src={ch.img}
                    alt={ch.alt}
                    className="w-full h-full object-cover"
                    style={{ y: imgY, scale: 1.08 }}
                  />
                </motion.div>
              ))}
              {/* Gradient overlay for text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/85 via-[#09090B]/55 to-[#09090B]/25 pointer-events-none" />
            </div>

            {/* Section label */}
            <div className="absolute top-10 left-10 md:left-16 z-10">
              <span className="text-xs tracking-[0.3em] uppercase text-[#FAFAFA]/60 md:text-[#A1A1AA]">
                01 — Our Story
              </span>
            </div>

            {/* Chapter dots */}
            <div className="absolute bottom-10 left-10 md:left-16 flex gap-3 items-center z-10">
              {dotOpacities.map((op, i) => (
                <motion.span
                  key={i}
                  style={{ opacity: op }}
                  className="block w-1.5 h-1.5 rounded-full bg-[#CA8A04]"
                />
              ))}
            </div>

            {/* Stacked chapters — all in DOM, opacity/y driven by scroll */}
            <div className="relative z-10">
              {chapters.map((ch, i) => (
                <motion.div
                  key={i}
                  className="absolute inset-0 flex flex-col justify-center"
                  style={{ opacity: chOpacities[i], y: chYs[i] }}
                >
                  <p className="text-[10px] tracking-[0.35em] uppercase text-[#CA8A04] mb-6">
                    {ch.label}
                  </p>

                  <h2
                    className="font-serif italic text-[#FAFAFA] md:text-[#09090B] text-4xl md:text-5xl leading-tight mb-7 whitespace-pre-line"
                    style={{ fontFamily: "var(--font-bodoni)" }}
                  >
                    {ch.heading}
                  </h2>

                  <p className="text-[#FAFAFA]/75 md:text-[#3F3F46] text-sm leading-[1.85] max-w-sm">
                    {ch.body}
                  </p>
                </motion.div>
              ))}

              {/* Spacer so the absolute children have a reference height */}
              <div className="invisible pointer-events-none">
                <p className="text-[10px] mb-6">placeholder</p>
                <h2 className="text-4xl md:text-5xl leading-tight mb-7 whitespace-pre-line">
                  {"Made with\nfewer hands."}
                </h2>
                <p className="text-sm leading-[1.85] max-w-sm">
                  {chapters[1].body}
                </p>
              </div>
            </div>

            {/* Gold accent line (grows from top) */}
            <motion.div
              className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#CA8A04] origin-top z-10"
              style={{ scaleY: lineScaleY }}
            />
          </div>

          {/* ── Right: Crossfading images (desktop only) ── */}
          <div className="relative hidden md:block overflow-hidden bg-[#E4E4E7]">
            {chapters.map((ch, i) => (
              <motion.div
                key={i}
                className="absolute inset-0"
                style={{ opacity: chOpacities[i] }}
              >
                <motion.img
                  src={ch.img}
                  alt={ch.alt}
                  className="w-full h-full object-cover"
                  style={{ y: imgY, scale: 1.08 }}
                />
              </motion.div>
            ))}

            {/* Subtle vignette */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#09090B]/10 via-transparent to-[#09090B]/20 pointer-events-none" />

            {/* Floating chapter label */}
            {chapters.map((ch, i) => (
              <motion.div
                key={i}
                className="absolute bottom-10 right-10 text-right"
                style={{ opacity: chOpacities[i] }}
              >
                <p className="text-[#FAFAFA]/40 text-[10px] tracking-[0.3em] uppercase">
                  {ch.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
