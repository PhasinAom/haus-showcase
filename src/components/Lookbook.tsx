"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const slides = [
  { num: "01", caption: "Morning Light", sub: "Linen & Silk", img: "/Lookbook%2804%29/Morning.png" },
  { num: "02", caption: "Urban Quiet", sub: "Wool & Cotton", img: "/Lookbook%2804%29/Urban.png" },
  { num: "03", caption: "Still Life", sub: "Cashmere & Linen", img: "/Lookbook%2804%29/Still.png" },
  { num: "04", caption: "Evening Form", sub: "Silk & Viscose", img: "/Lookbook%2804%29/Evening.png" },
];

export default function Lookbook() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  const x = useTransform(scrollYProgress, [0, 1], ["5%", "-5%"]);

  return (
    <section ref={ref} id="lookbook" className="py-24 md:py-40 overflow-hidden">
      {/* Header */}
      <div className="px-8 md:px-16 mb-16 max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="text-xs tracking-[0.3em] uppercase text-[#71717A] block mb-4">
            04 — Lookbook
          </span>
          <h2
            className="font-serif italic text-5xl md:text-6xl text-[#09090B]"
            style={{ fontFamily: "var(--font-bodoni)" }}
          >
            SS26 <br /> Editorial
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-[#71717A] text-sm leading-relaxed max-w-xs"
        >
          Photographed in rural France. Styled for the unhurried.
        </motion.p>
      </div>

      {/* Scrolling strip */}
      <div className="overflow-hidden">
        <motion.div
          className="flex gap-6 px-8 md:px-16"
          style={{ x }}
        >
          {slides.map((slide, i) => (
            <motion.div
              key={slide.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="flex-shrink-0 w-64 md:w-80 cursor-pointer group"
            >
              <div className="aspect-[3/4] mb-4 overflow-hidden">
                <img
                  src={slide.img}
                  alt={slide.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
              <p className="text-[#09090B] text-sm tracking-wide">{slide.caption}</p>
              <p className="text-[#71717A] text-xs tracking-widest uppercase mt-0.5">{slide.sub}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
