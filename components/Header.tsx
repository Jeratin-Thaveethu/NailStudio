"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { business, waLink } from "@/lib/content";

const links = [
  ["Services", "#services"],
  ["Lookbook", "#lookbook"],
  ["Home Service", "#home-service"],
  ["Reviews", "#reviews"],
  ["Location", "#location"],
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled ? "glass shadow-sm" : ""}`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
        <a href="#top" className="font-serif text-2xl font-semibold tracking-wide">
          NAILART <span className="shimmer-text">Glam</span>
        </a>
        <nav className="hidden items-center gap-7 text-sm font-medium lg:flex">
          {links.map(([l, h]) => (
            <a key={h} href={h} className="relative transition-colors hover:text-deeprose">
              {l}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <a href={`tel:${business.phoneTel}`} className="rounded-full border border-rosegold/50 px-4 py-2 text-sm hover:bg-blush">
            Call Now
          </a>
          <a href={waLink("Hi! I'd like to book an appointment.")} target="_blank" rel="noreferrer" className="gloss-btn rounded-full px-5 py-2 text-sm font-semibold">
            Book via WhatsApp
          </a>
        </div>
        <button aria-label="Menu" onClick={() => setOpen(!open)} className="text-2xl lg:hidden">
          {open ? "✕" : "☰"}
        </button>
      </div>
      {open && (
        <div className="glass flex flex-col gap-4 px-6 py-5 lg:hidden">
          {links.map(([l, h]) => (
            <a key={h} href={h} onClick={() => setOpen(false)} className="text-lg">
              {l}
            </a>
          ))}
          <a href={`tel:${business.phoneTel}`} className="text-lg">Call Now</a>
        </div>
      )}
    </motion.header>
  );
}
