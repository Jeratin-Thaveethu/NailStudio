"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionTitle({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <Reveal className="mx-auto mb-12 max-w-2xl text-center">
      <p className="mb-2 text-sm font-semibold uppercase tracking-[0.3em] text-rosegold">{eyebrow}</p>
      <h2 className="font-serif text-4xl font-semibold sm:text-5xl">{title}</h2>
      {sub && <p className="mt-4 text-espresso/70">{sub}</p>}
    </Reveal>
  );
}

export function Marquee() {
  const items = ["Gel Extensions", "Bridal Nail Art", "Chrome & Cat-Eye", "3D Charms", "Builder Gel", "French Ombré", "Home Service", "Open Till 11:30 PM"];
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-rosegold/30 bg-espresso py-4 text-ivory">
      <div className="marquee flex w-max gap-10 whitespace-nowrap font-serif text-2xl">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10">
            {t} <span className="text-rose">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
