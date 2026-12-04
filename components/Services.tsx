"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { services, waLink } from "@/lib/content";
import { SectionTitle } from "./UI";

export default function Services() {
  const tabs = Object.keys(services);
  const [tab, setTab] = useState(tabs[0]);

  return (
    <section id="services" className="mx-auto max-w-6xl px-5 py-24">
      <SectionTitle eyebrow="Services & Pricing" title="Crafted for every occasion" sub="Starting prices shown. Final price depends on design and length." />
      <div className="mb-10 flex flex-wrap justify-center gap-3">
        {tabs.map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`relative rounded-full px-6 py-2.5 text-sm font-semibold transition-colors ${tab === t ? "text-white" : "glass hover:bg-blush"}`}>
            {tab === t && <motion.span layoutId="tab" className="gloss-btn absolute inset-0 rounded-full" />}
            <span className="relative z-10">{t}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.35 }} className="grid gap-5 sm:grid-cols-2">
          {services[tab].map((s, i) => (
            <motion.div key={s.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} whileHover={{ y: -6, rotateX: 2 }} className="glass group rounded-3xl p-6 shadow-sm transition-shadow hover:shadow-xl">
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-serif text-2xl font-semibold">{s.name}</h3>
                <p className="shimmer-text whitespace-nowrap font-serif text-2xl font-bold">{s.price}</p>
              </div>
              <p className="mt-1 text-sm text-espresso/60">⏱ {s.duration}</p>
              <p className="mt-3 text-espresso/75">{s.desc}</p>
              <a href={waLink(`Hi! I'd like to book: ${s.name}`)} target="_blank" rel="noreferrer" className="mt-5 inline-block text-sm font-semibold text-deeprose underline-offset-4 group-hover:underline">
                Book this →
              </a>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
