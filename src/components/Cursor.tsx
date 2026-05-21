"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function Cursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const [hovered, setHovered] = useState(false);
  const [clicking, setClicking] = useState(false);
  const [hidden, setHidden] = useState(false);

  const springConfig = { stiffness: 180, damping: 22, mass: 0.6 };
  const x = useSpring(cursorX, springConfig);
  const y = useSpring(cursorY, springConfig);

  // Fast dot (no spring)
  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      dotX.set(e.clientX);
      dotY.set(e.clientY);
    };

    const onEnter = () => setHidden(false);
    const onLeave = () => setHidden(true);

    const onDown = () => setClicking(true);
    const onUp = () => setClicking(false);

    const trackHover = () => {
      document.querySelectorAll("a, button, [data-cursor]").forEach((el) => {
        el.addEventListener("mouseenter", () => setHovered(true));
        el.addEventListener("mouseleave", () => setHovered(false));
      });
    };

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseenter", onEnter);
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);

    // Re-run on DOM changes (dynamically added links)
    const observer = new MutationObserver(trackHover);
    observer.observe(document.body, { childList: true, subtree: true });
    trackHover();

    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseenter", onEnter);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      observer.disconnect();
    };
  }, [cursorX, cursorY, dotX, dotY]);

  return (
    <>
      {/* Large trailing circle */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full mix-blend-difference"
        style={{
          x,
          y,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: hovered ? 64 : clicking ? 20 : 40,
          height: hovered ? 64 : clicking ? 20 : 40,
          backgroundColor: hovered ? "#FAFAFA" : "#09090B",
          opacity: hidden ? 0 : 1,
        }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      />

      {/* Small fast dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full bg-[#CA8A04]"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
          width: 5,
          height: 5,
        }}
        animate={{ opacity: hidden ? 0 : 1 }}
      />
    </>
  );
}
