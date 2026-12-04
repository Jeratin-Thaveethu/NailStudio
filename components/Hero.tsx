"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { business, waLink } from "@/lib/content";

const words = "Editorial Nail Art & Extensions".split(" ");

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <section id="top" ref={ref} className="relative isolate min-h-screen overflow-hidden bg-gradient-to-br from-blush via-ivory to-[#f3dfd8]">
      <div className="absolute -left-24 top-20 -z-10 h-80 w-80 rounded-full bg-rose/40 blur-3xl floaty" />
      <div className="absolute -right-20 bottom-10 -z-10 h-96 w-96 rounded-full bg-rosegold/30 blur-3xl floaty" style={{ animationDelay: "2s" }} />
      {["✦", "✧", "✦", "✧", "✦"].map((s, i) => (
        <span key={i} className="floaty absolute -z-10 text-rosegold/70" style={{ left: `${10 + i * 19}%`, top: `${18 + (i % 3) * 22}%`, animationDelay: `${i * 0.9}s`, fontSize: 18 + i * 4 }}>
          {s}
        </span>
      ))}

      <div className="mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-5 pb-16 pt-28 lg:grid-cols-2">
        <div>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mb-4 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-sm">
            <span className="text-deeprose">★ {business.rating}</span> on Google · {business.reviewCount}+ reviews
          </motion.p>
          <h1 className="font-serif text-5xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">
            {words.map((w, i) => (
              <span key={i} className="inline-block overflow-hidden pr-3 align-bottom">
                <motion.span
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.3 + i * 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className={`inline-block ${i > 1 ? "shimmer-text" : ""}`}
                >
                  {w}
                </motion.span>
              </span>
            ))}
            <br />
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }} className="text-3xl italic text-deeprose sm:text-4xl">
              at our Marathahalli studio or your doorstep
            </motion.span>
          </h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }} className="mt-6 max-w-xl text-lg text-espresso/75">
            Gel extensions, bridal nail art, builder gel and custom designs. Open {business.hours}.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4 }} className="mt-8 flex flex-wrap gap-4">
            <a href={waLink("Hi! I'd like to book a Studio Visit.")} target="_blank" rel="noreferrer" className="gloss-btn rounded-full px-7 py-3.5 font-semibold transition-transform hover:scale-105">
              Book Studio Visit
            </a>
            <a href={waLink("Hi! I'd like to book a Home Service.")} target="_blank" rel="noreferrer" className="rounded-full border-2 border-deeprose px-7 py-3.5 font-semibold text-deeprose transition-colors hover:bg-deeprose hover:text-white">
              Book Home Service
            </a>
          </motion.div>
          <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.7 }} className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-espresso/70">
            <li>★ 4.9 Google rating</li>
            <li>🏠 Home service available</li>
            <li>🌙 Open till 11:30 PM</li>
          </motion.ul>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.9, rotate: 3 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1, delay: 0.4 }} className="relative mx-auto w-full max-w-xl">
          <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-rose/50 to-rosegold/40 blur-2xl" />
          <motion.div style={{ y }} className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] border-4 border-white shadow-2xl">
            <motion.div style={{ scale }} className="absolute inset-0">
              <Image src="/img/hero.png" alt="Pink chrome nail art with gold foil" fill priority sizes="(min-width:1024px) 40vw, 90vw" className="object-cover" />
            </motion.div>
          </motion.div>
          <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 4 }} className="glass absolute -left-4 bottom-10 rounded-2xl px-4 py-3 shadow-lg">
            <p className="font-serif text-2xl text-deeprose">200+</p>
            <p className="text-xs">gel shades</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
