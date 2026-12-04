"use client";

import Image from "next/image";
import { business, waLink } from "@/lib/content";
import { Reveal, SectionTitle } from "./UI";

const cards = [
  {
    img: "/img/studio.png",
    title: "At the Studio",
    points: ["Full shade wall with 200+ gel colours", "Relaxing, hygienic setup", "Ideal for intricate bridal sets", "Near Spice Garden Road, Varthur Main Rd"],
    cta: "Book Studio Visit",
    msg: "Hi! I'd like to book a Studio Visit.",
  },
  {
    img: "/img/home.png",
    title: "Home Service",
    points: ["Hygienic portable kit brought to you", "Flexible evening slots till 11:30 PM", `Covering ${business.homeAreas.join(", ")}`, "Comfort of your own sofa"],
    cta: "Book Home Service",
    msg: "Hi! I'd like to book a Home Service.",
  },
];

export default function ServiceModes() {
  return (
    <section id="home-service" className="mx-auto max-w-6xl px-5 py-24">
      <SectionTitle eyebrow="Your choice" title="Studio or doorstep" sub="Same glam finish, wherever you are comfortable." />
      <div className="grid gap-8 md:grid-cols-2">
        {cards.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.15}>
            <div className="group overflow-hidden rounded-[2rem] bg-white shadow-lg transition-shadow hover:shadow-2xl">
              <div className="relative aspect-[3/2] overflow-hidden">
                <Image src={c.img} alt={c.title} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
              </div>
              <div className="p-7">
                <h3 className="font-serif text-3xl font-semibold">{c.title}</h3>
                <ul className="mt-4 space-y-2 text-espresso/75">
                  {c.points.map((p) => (
                    <li key={p} className="flex gap-2"><span className="text-rose">✦</span>{p}</li>
                  ))}
                </ul>
                <a href={waLink(c.msg)} target="_blank" rel="noreferrer" className="gloss-btn mt-6 inline-block rounded-full px-6 py-3 font-semibold">
                  {c.cta}
                </a>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
