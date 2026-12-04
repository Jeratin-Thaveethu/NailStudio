"use client";

import { motion } from "framer-motion";
import { business, waLink } from "@/lib/content";

export function Footer() {
  return (
    <footer className="bg-espresso px-5 py-10 text-center text-sm text-ivory/70">
      <p className="font-serif text-2xl text-ivory">NAILART <span className="shimmer-text">Glam Studio</span></p>
      <p className="mt-2">{business.tagline} · {business.hours}</p>
      <p className="mt-4">© {business.name}. All rights reserved.</p>
    </footer>
  );
}

export function FloatingWhatsApp() {
  return (
    <motion.a
      href={waLink("Hi! I'd like to book an appointment.")}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 2, type: "spring" }}
      whileHover={{ scale: 1.1 }}
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-2xl text-white shadow-xl"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/50" />
      <span className="relative">💬</span>
    </motion.a>
  );
}
