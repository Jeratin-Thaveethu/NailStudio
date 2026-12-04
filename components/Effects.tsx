"use client";

import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";

export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.1 });
    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);
  return null;
}

type Spark = { id: number; x: number; y: number };

export function SparkleCursor() {
  const [sparks, setSparks] = useState<Spark[]>([]);
  const id = useRef(0);
  const last = useRef(0);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) return;
    const move = (e: MouseEvent) => {
      const now = performance.now();
      if (now - last.current < 70) return;
      last.current = now;
      const s = { id: id.current++, x: e.clientX, y: e.clientY };
      setSparks((p) => [...p.slice(-12), s]);
      setTimeout(() => setSparks((p) => p.filter((x) => x.id !== s.id)), 800);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[90]" aria-hidden>
      {sparks.map((s) => (
        <span
          key={s.id}
          className="absolute text-rose animate-ping"
          style={{ left: s.x - 6, top: s.y - 6, fontSize: 12, animationDuration: "0.8s", animationIterationCount: 1 }}
        >
          ✦
        </span>
      ))}
    </div>
  );
}
