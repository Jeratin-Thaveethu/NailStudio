"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { lookCategories, looks, waLink, type LookItem } from "@/lib/content";
import { SectionTitle } from "./UI";

export default function Lookbook({ preview = false }: { preview?: boolean }) {
  const [cat, setCat] = useState("All");
  const [active, setActive] = useState<LookItem | null>(null);
  const shown = preview ? looks.slice(0, 5) : cat === "All" ? looks : looks.filter((l) => l.category === cat);
  const moreLook = looks[5];

  return (
    <section id="lookbook" className="bg-gradient-to-b from-ivory to-blush/60 py-24">
      <div className="mx-auto max-w-7xl px-5">
        <SectionTitle eyebrow="Lookbook" title="Designs we love" sub="AI-generated design inspiration. Tap a design and get the look on WhatsApp." />
        {!preview && (
          <div className="mb-10 flex flex-wrap justify-center gap-2">
            {lookCategories.map((c) => (
              <button key={c} onClick={() => setCat(c)} className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${cat === c ? "gloss-btn" : "glass hover:bg-white"}`}>
                {c}
              </button>
            ))}
          </div>
        )}
        <motion.div layout className={`${preview ? "columns-2" : "columns-1 sm:columns-2"} gap-5 lg:columns-3 [&>*]:mb-5`}>
          <AnimatePresence>
            {shown.map((l, index) => (
              <motion.button layout key={l.src} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} onClick={() => setActive(l)} className="group relative block w-full break-inside-avoid overflow-hidden rounded-3xl text-left shadow-md">
                <Image src={l.src} alt={l.title} width={1024} height={1536} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className={`${preview ? (index % 2 === 0 ? "aspect-[4/5]" : "aspect-[4/6]") + " object-cover" : "h-auto"} w-full transition-transform duration-700 group-hover:scale-110`} />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-espresso/70 via-transparent to-transparent p-5 opacity-0 transition-opacity group-hover:opacity-100">
                  <div className="text-white">
                    <p className="font-serif text-xl">{l.title}</p>
                    <p className="text-xs uppercase tracking-widest text-rose">{l.category}</p>
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
          {preview && moreLook && (
            <Link href="/lookbook" className="group relative block w-full break-inside-avoid overflow-hidden rounded-3xl shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-deeprose">
              <Image src={moreLook.src} alt="" width={1024} height={1536} sizes="(min-width:1024px) 33vw, 50vw" className="aspect-[4/6] w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-espresso/60 text-center text-white">
                <span className="font-serif text-3xl font-semibold sm:text-4xl">View more</span>
                <span className="text-sm">Explore the full lookbook →</span>
              </span>
            </Link>
          )}
        </motion.div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActive(null)} className="fixed inset-0 z-[100] flex items-center justify-center bg-espresso/85 p-5 backdrop-blur-sm">
            <motion.div initial={{ scale: 0.85 }} animate={{ scale: 1 }} exit={{ scale: 0.85 }} onClick={(e) => e.stopPropagation()} className="max-h-full w-full max-w-lg overflow-hidden rounded-3xl bg-ivory">
              <Image src={active.src} alt={active.title} width={1024} height={1536} className="h-auto max-h-[65vh] w-full object-contain" />
              <div className="flex items-center justify-between gap-3 p-5">
                <div>
                  <p className="font-serif text-xl">{active.title}</p>
                  <p className="text-xs text-espresso/60">{active.category}</p>
                </div>
                <a href={waLink(`Hi! I want this look: ${active.title}`)} target="_blank" rel="noreferrer" className="gloss-btn rounded-full px-5 py-2.5 text-sm font-semibold">
                  Get this look
                </a>
              </div>
            </motion.div>
            <button aria-label="Close" className="absolute right-5 top-5 text-3xl text-white">✕</button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
