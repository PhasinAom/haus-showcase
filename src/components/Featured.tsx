"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useScroll } from "framer-motion";
import MagneticButton from "./MagneticButton";

const slides = [
  {
    leftImg: "/Features%2803%29/Linen%20Hero.png",
    rightImg: null,
    leftContent: null,
    rightContent: {
      num: "01 / 03",
      title: "The Linen\nCoat",
      sub: "Outerwear — SS26",
      desc: "Woven in Northern Italy from 100% undyed linen. Structured yet fluid.",
      price: "€ 680",
    },
  },
  {
    leftImg: null,
    rightImg: "/Features%2803%29/Cachmere%20Hero.png",
    leftContent: {
      num: "02 / 03",
      title: "Cashmere\nKnit",
      sub: "Knitwear — SS26",
      desc: "Grade-A Mongolian cashmere. Relaxed rib, dropped shoulder.",
      price: "€ 420",
    },
    rightContent: null,
  },
  {
    leftImg: "/Features%2803%29/Silk%20Slip%20Hero.png",
    rightImg: null,
    leftContent: null,
    rightContent: {
      num: "03 / 03",
      title: "Silk Slip\nDress",
      sub: "Dresses — SS26",
      desc: "19mm silk charmeuse. Bias-cut for natural movement.",
      price: "€ 490",
    },
  },
];

const ANIM_MS = 900;

function SlideContent({ content }: { content: NonNullable<(typeof slides)[0]["leftContent"]> }) {
  return (
    <div className="flex flex-col justify-center h-full px-12 md:px-16 bg-[#09090B]">
      <span className="text-xs tracking-[0.3em] uppercase text-[#CA8A04] block mb-8">
        {content.num}
      </span>
      <h2
        className="font-serif italic text-[#FAFAFA] text-4xl lg:text-5xl xl:text-7xl leading-tight mb-6 whitespace-pre-line"
        style={{ fontFamily: "var(--font-bodoni)" }}
      >
        {content.title}
      </h2>
      <p className="text-[#FAFAFA]/40 text-xs tracking-[0.2em] uppercase mb-4">{content.sub}</p>
      <p className="text-[#FAFAFA]/60 text-sm leading-relaxed max-w-xs mb-10">{content.desc}</p>
      <MagneticButton
        href="#"
        className="inline-flex self-start items-center gap-3 border border-[#FAFAFA]/30 text-[#FAFAFA] text-xs tracking-widest uppercase px-7 py-3.5 hover:bg-[#FAFAFA] hover:text-[#09090B] transition-all duration-300 cursor-pointer"
      >
        Shop — {content.price}
      </MagneticButton>
    </div>
  );
}

export default function Featured() {
  const [current, setCurrent] = useState(0);
  const containerRef  = useRef<HTMLDivElement>(null);
  const currentRef    = useRef(0);   // mirrors state for use inside callbacks
  const targetRef     = useRef(0);   // where scroll wants us to be
  const animating     = useRef(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Walk one step at a time toward target — ensures every slide is shown
  const animateToTarget = useCallback(() => {
    if (animating.current) return;
    const c = currentRef.current;
    const t = targetRef.current;
    if (c === t) return;

    animating.current = true;
    const next = c + (t > c ? 1 : -1);
    currentRef.current = next;
    setCurrent(next);

    setTimeout(() => {
      animating.current = false;
      animateToTarget(); // continue if still not at target
    }, ANIM_MS);
  }, []);

  useEffect(() => {
    return scrollYProgress.on("change", (v) => {
      const zone = Math.min(Math.floor(v * slides.length), slides.length - 1);
      if (zone === targetRef.current) return;
      targetRef.current = zone;
      animateToTarget();
    });
  }, [scrollYProgress, animateToTarget]);

  return (
    // Tall container — same trick as Story section, browser can't skip it
    <div
      ref={containerRef}
      id="featured"
      style={{ height: "420vh" }}
    >
      <div className="sticky top-0 h-screen overflow-hidden bg-[#09090B]">

        {/* Section label */}
        <div className="absolute top-8 left-8 z-30 text-xs tracking-[0.3em] uppercase text-[#FAFAFA]/20">
          03 — Featured
        </div>

        {/* Dot nav — vertical on desktop, horizontal on mobile */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 z-30 hidden md:flex flex-col gap-3">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className="cursor-pointer"
              aria-label={`Slide ${i + 1}`}
            >
              <span
                className="block rounded-full transition-all duration-300"
                style={{
                  width: i === current ? "20px" : "4px",
                  height: "4px",
                  background: i === current ? "#CA8A04" : "rgba(250,250,250,0.2)",
                }}
              />
            </button>
          ))}
        </div>

        {/* Mobile dot nav — bottom center */}
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-30 flex md:hidden flex-row gap-3">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className="cursor-pointer"
              aria-label={`Slide ${i + 1}`}
            >
              <span
                className="block rounded-full transition-all duration-300"
                style={{
                  width: "4px",
                  height: i === current ? "20px" : "4px",
                  background: i === current ? "#CA8A04" : "rgba(250,250,250,0.2)",
                }}
              />
            </button>
          ))}
        </div>

        {/* Slides */}
        {slides.map((slide, i) => {
          const visible    = current === i;
          const leftTrans  = visible ? "translateY(0)" : "translateY(100%)";
          const rightTrans = visible ? "translateY(0)" : "translateY(-100%)";
          const mobTrans   = visible ? "translateY(0)" : "translateY(100%)";
          const transition = `transform ${ANIM_MS}ms cubic-bezier(0.76,0,0.24,1)`;

          // For mobile: pick whichever side has the image and the content
          const imgSrc  = slide.leftImg || slide.rightImg;
          const content = slide.leftContent || slide.rightContent;

          return (
            <div key={i} className="absolute inset-0">

              {/* ── Mobile: full-width image + text overlay ── */}
              <div
                className="md:hidden absolute inset-0"
                style={{ transform: mobTrans, transition }}
              >
                <div className="relative w-full h-full">
                  {imgSrc && (
                    <img src={imgSrc} alt={content?.title ?? ""} className="w-full h-full object-cover" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/60 to-transparent" />
                  {content && (
                    <div className="absolute bottom-0 left-0 right-0 px-8 pb-28">
                      <span className="text-[10px] tracking-[0.3em] uppercase text-[#CA8A04] block mb-4">
                        {content.num}
                      </span>
                      <h2
                        className="font-serif italic text-[#FAFAFA] text-4xl leading-tight mb-3 whitespace-pre-line"
                        style={{ fontFamily: "var(--font-bodoni)" }}
                      >
                        {content.title}
                      </h2>
                      <p className="text-[#FAFAFA]/40 text-[10px] tracking-[0.2em] uppercase mb-3">
                        {content.sub}
                      </p>
                      <p className="text-[#FAFAFA]/65 text-sm leading-relaxed mb-7">
                        {content.desc}
                      </p>
                      <a
                        href="#"
                        className="inline-flex items-center gap-3 border border-[#FAFAFA]/30 text-[#FAFAFA] text-[10px] tracking-widest uppercase px-6 py-3 cursor-pointer"
                      >
                        Shop — {content.price}
                      </a>
                    </div>
                  )}
                </div>
              </div>

              {/* ── Desktop: 50/50 split ── */}
              <div
                className="hidden md:block absolute top-0 left-0 w-1/2 h-full"
                style={{ transform: leftTrans, transition }}
              >
                {slide.leftImg ? (
                  <div className="relative w-full h-full">
                    <img src={slide.leftImg} alt={slide.rightContent?.title ?? ""} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-[#09090B]/20" />
                  </div>
                ) : slide.leftContent ? (
                  <SlideContent content={slide.leftContent} />
                ) : (
                  <div className="w-full h-full bg-[#09090B]" />
                )}
              </div>

              <div
                className="hidden md:block absolute top-0 left-1/2 w-1/2 h-full"
                style={{ transform: rightTrans, transition }}
              >
                {slide.rightImg ? (
                  <div className="relative w-full h-full">
                    <img src={slide.rightImg} alt={slide.leftContent?.title ?? ""} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-[#09090B]/20" />
                  </div>
                ) : slide.rightContent ? (
                  <SlideContent content={slide.rightContent} />
                ) : (
                  <div className="w-full h-full bg-[#09090B]" />
                )}
              </div>
            </div>
          );
        })}

        {/* Center divider (desktop only) */}
        <div className="hidden md:block absolute top-0 left-1/2 -translate-x-px w-px h-full bg-[#FAFAFA]/8 z-20 pointer-events-none" />

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2 pointer-events-none">
          <div className="w-px h-10 bg-gradient-to-b from-transparent to-[#FAFAFA]/30" />
          <span className="text-[#FAFAFA]/25 text-[10px] tracking-[0.3em] uppercase">
            {current < slides.length - 1 ? "Scroll" : "Continue"}
          </span>
        </div>
      </div>
    </div>
  );
}
