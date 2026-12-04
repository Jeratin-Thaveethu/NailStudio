"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { business, reviews } from "@/lib/content";
import { SectionTitle } from "./UI";

export default function Reviews() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % reviews.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="reviews" className="bg-espresso py-24 text-ivory">
      <div className="mx-auto max-w-3xl px-5 text-center">
        <SectionTitle eyebrow="Loved by Bengaluru" title={`${business.rating} ★ from ${business.reviewCount}+ reviews`} />
        <div className="relative min-h-[200px]">
          <AnimatePresence mode="wait">
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.5 }}>
              <p className="text-rose">★★★★★</p>
              <p className="mt-4 font-serif text-3xl leading-snug sm:text-4xl">“{reviews[i].text}”</p>
              <p className="mt-5 text-rosegold">— {reviews[i].name}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="mt-6 flex justify-center gap-2">
          {reviews.map((_, k) => (
            <button key={k} aria-label={`Review ${k + 1}`} onClick={() => setI(k)} className={`h-2 rounded-full transition-all ${k === i ? "w-8 bg-rose" : "w-2 bg-ivory/30"}`} />
          ))}
        </div>
        <a href={business.mapsLink} target="_blank" rel="noreferrer" className="gloss-btn mt-10 inline-block rounded-full px-7 py-3 font-semibold">
          Read & leave a Google review
        </a>
      </div>
    </section>
  );
}
