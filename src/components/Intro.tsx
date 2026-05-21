"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Intro() {
  const [visible, setVisible] = useState(true);
  const [phase, setPhase] = useState<"logo" | "exit">("logo");

  useEffect(() => {
    // Lock scroll during intro
    document.body.style.overflow = "hidden";

    const t1 = setTimeout(() => setPhase("exit"), 1800);
    const t2 = setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = "";
    }, 2800);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[9998] flex items-center justify-center bg-[#09090B] overflow-hidden"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Curtain panels — split top/bottom */}
          <motion.div
            className="absolute inset-x-0 top-0 bg-[#09090B] z-10"
            initial={{ height: "50%" }}
            animate={phase === "exit" ? { height: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          />
          <motion.div
            className="absolute inset-x-0 bottom-0 bg-[#09090B] z-10"
            initial={{ height: "50%" }}
            animate={phase === "exit" ? { height: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          />

          {/* Logo */}
          <div className="relative z-20 text-center overflow-hidden">
            <motion.div
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            >
              <span
                className="text-[#FAFAFA] text-5xl md:text-7xl tracking-[0.3em] uppercase"
                style={{ fontFamily: "var(--font-bodoni)" }}
              >
                HAUS
              </span>
            </motion.div>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
              className="h-px bg-[#FAFAFA]/30 mt-4 origin-left"
            />

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="text-[#FAFAFA]/40 text-xs tracking-[0.4em] uppercase mt-3"
              style={{ fontFamily: "var(--font-jost)" }}
            >
              SS 2026
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
