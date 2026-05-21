"use client";

import { motion } from "framer-motion";

const footerLinks = {
  Shop: ["New Arrivals", "Outerwear", "Knitwear", "Bottoms", "Dresses", "Tops"],
  Info: ["Our Story", "Sustainability", "Care Guide", "Size Guide"],
  Connect: ["Instagram", "Newsletter", "Press", "Stockists"],
};

export default function Footer() {
  return (
    <footer className="border-t border-[#E4E4E7] px-8 md:px-16 pt-16 pb-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">

          {/* Brand */}
          <div>
            <span
              className="font-serif text-2xl tracking-[0.15em] uppercase text-[#09090B] block mb-4"
              style={{ fontFamily: "var(--font-bodoni)" }}
            >
              HAUS
            </span>
            <p className="text-[#71717A] text-xs leading-relaxed max-w-[160px]">
              Elevated essentials. Considered collections.
            </p>
          </div>

          {/* Link groups */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <p className="text-xs tracking-[0.2em] uppercase text-[#09090B] mb-5">{group}</p>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-xs text-[#71717A] hover:text-[#09090B] transition-colors duration-200 cursor-pointer tracking-wide"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pt-8 border-t border-[#E4E4E7]">
          <p className="text-[#A1A1AA] text-xs tracking-wide">
            © 2026 HAUS. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy", "Terms", "Cookies"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-[#A1A1AA] text-xs hover:text-[#09090B] transition-colors duration-200 cursor-pointer tracking-wide"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
