"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";

const items = [
  { num: "01", name: "The Linen Coat", category: "Outerwear", price: "€ 680", img: "/Collection%2802%29/the%20linen.png" },
  { num: "02", name: "Fluid Trousers", category: "Bottoms", price: "€ 320", img: "/Collection%2802%29/Fluid%20Trousers.png" },
  { num: "03", name: "Cashmere Knit", category: "Knitwear", price: "€ 420", img: "/Collection%2802%29/Cachmere%20Knit.png" },
  { num: "04", name: "Silk Slip Dress", category: "Dresses", price: "€ 490", img: "/Collection%2802%29/Silk%20Slip%20Dress.png" },
  { num: "05", name: "Wide-Leg Denim", category: "Bottoms", price: "€ 280", img: "/Collection%2802%29/Wide%20Long%20Denim.png" },
  { num: "06", name: "Oversized Shirt", category: "Tops", price: "€ 195", img: "/Collection%2802%29/Oversize%20Shirt.png" },
];

function ProductCard({ item, index }: { item: typeof items[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMouse({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 18,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 18,
    });
  };

  // Alternating tilt direction per card
  const initRotate = index % 2 === 0 ? -4 : 4;

  return (
    <motion.div
      initial={{ opacity: 0, y: 70, rotate: initRotate }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 1,
        ease: [0.16, 1, 0.3, 1],
        delay: (index % 3) * 0.12,
      }}
      className="group cursor-pointer"
    >
      {/* Image container */}
      <div
        ref={cardRef}
        className="relative overflow-hidden aspect-[3/4] mb-4 bg-[#F4F4F5]"
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => { setHovered(false); setMouse({ x: 0, y: 0 }); }}
      >
        {/* Parallax image */}
        <motion.img
          src={item.img}
          alt={item.name}
          className="w-full h-full object-cover"
          animate={{
            x: hovered ? mouse.x * -0.6 : 0,
            y: hovered ? mouse.y * -0.6 : 0,
            scale: hovered ? 1.07 : 1,
          }}
          transition={{ type: "spring", stiffness: 130, damping: 18, mass: 0.8 }}
          style={{ willChange: "transform" }}
        />

        {/* Number badge */}
        <motion.span
          className="absolute top-4 left-4 text-xs tracking-widest font-light"
          animate={{ color: hovered ? "#FAFAFA" : "#71717A" }}
          transition={{ duration: 0.3 }}
        >
          {item.num}
        </motion.span>

        {/* Overlay slides up from bottom */}
        <motion.div
          className="absolute inset-x-0 bottom-0 px-5 pt-16 pb-5"
          style={{
            background: "linear-gradient(to top, rgba(9,9,11,0.88) 60%, transparent)",
          }}
          initial={{ y: "100%" }}
          animate={{ y: hovered ? "0%" : "100%" }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-[#FAFAFA] text-sm tracking-wide leading-tight mb-0.5">
            {item.name}
          </p>
          <p className="text-[#FAFAFA]/60 text-xs mb-4">{item.price}</p>
          <button className="w-full bg-[#FAFAFA] text-[#09090B] text-xs tracking-widest uppercase py-3 hover:bg-[#E4E4E7] transition-colors duration-200 cursor-pointer">
            Add to Bag
          </button>
        </motion.div>
      </div>

      {/* Info row */}
      <motion.div
        className="flex items-start justify-between"
        animate={{ y: hovered ? -3 : 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        <div>
          <p className="text-[#09090B] text-sm tracking-wide">{item.name}</p>
          <p className="text-[#71717A] text-xs tracking-widest uppercase mt-0.5">{item.category}</p>
        </div>
        <p className="text-[#09090B] text-sm">{item.price}</p>
      </motion.div>
    </motion.div>
  );
}

export default function Collection() {
  return (
    <section id="collection" className="py-24 md:py-40 px-8 md:px-16 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <span className="text-xs tracking-[0.3em] uppercase text-[#71717A] block mb-4">
              02 — Collection
            </span>
            <h2
              className="font-serif italic text-5xl md:text-6xl text-[#09090B]"
              style={{ fontFamily: "var(--font-bodoni)" }}
            >
              Spring / Summer <br /> 2026
            </h2>
          </motion.div>

          <motion.a
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            href="#"
            className="text-xs tracking-[0.2em] uppercase text-[#3F3F46] border-b border-[#3F3F46] pb-1 self-start md:self-auto hover:text-[#09090B] hover:border-[#09090B] transition-colors duration-200 cursor-pointer"
          >
            View All Pieces
          </motion.a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-14">
          {items.map((item, i) => (
            <ProductCard key={item.num} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
