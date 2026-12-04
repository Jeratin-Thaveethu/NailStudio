"use client";

import { useState } from "react";
import { business, services, waLink } from "@/lib/content";
import { Reveal, SectionTitle } from "./UI";

const slots = ["Morning (9 AM–12 PM)", "Afternoon (12–4 PM)", "Evening (4–7 PM)", "Late Evening (7–11 PM)"];
const allServices = Object.values(services).flat().map((s) => s.name);

const field = "w-full rounded-2xl border border-rosegold/30 bg-white px-4 py-3 outline-none transition focus:border-deeprose focus:ring-2 focus:ring-rose/40";

export default function Booking() {
  const [f, setF] = useState({ mode: "Studio Visit", service: allServices[0], date: "", slot: slots[3], name: "", notes: "" });
  const set = (k: string, v: string) => setF((p) => ({ ...p, [k]: v }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = [
      "Hi NAILART Glam Studio! I'd like to book:",
      `• Type: ${f.mode}`,
      `• Service: ${f.service}`,
      `• Date: ${f.date}`,
      `• Time: ${f.slot}`,
      `• Name: ${f.name}`,
      f.notes && `• Notes: ${f.notes}`,
    ].filter(Boolean).join("\n");
    window.open(waLink(msg), "_blank");
  };

  return (
    <section id="booking" className="bg-gradient-to-br from-blush to-[#f3dfd8] py-24">
      <div className="mx-auto max-w-2xl px-5">
        <SectionTitle eyebrow="Book now" title="Reserve your glam slot" sub="Fill this in and we'll confirm on WhatsApp." />
        <Reveal>
          <form onSubmit={submit} className="glass grid gap-5 rounded-[2rem] p-7 shadow-xl sm:grid-cols-2">
            <div className="sm:col-span-2 grid grid-cols-2 gap-3">
              {["Studio Visit", "Home Service"].map((m) => (
                <button type="button" key={m} onClick={() => set("mode", m)} className={`rounded-2xl py-3 font-semibold transition ${f.mode === m ? "gloss-btn" : "bg-white hover:bg-blush"}`}>
                  {m === "Studio Visit" ? "💅 " : "🏠 "}{m}
                </button>
              ))}
            </div>
            <input required placeholder="Your name" value={f.name} onChange={(e) => set("name", e.target.value)} className={`${field} sm:col-span-2`} />
            <select value={f.service} onChange={(e) => set("service", e.target.value)} className={`${field} sm:col-span-2`}>
              {allServices.map((s) => <option key={s}>{s}</option>)}
            </select>
            <input required type="date" value={f.date} onChange={(e) => set("date", e.target.value)} className={field} />
            <select value={f.slot} onChange={(e) => set("slot", e.target.value)} className={field}>
              {slots.map((s) => <option key={s}>{s}</option>)}
            </select>
            <textarea placeholder={f.mode === "Home Service" ? "Your area / address landmark & design ideas" : "Design ideas (optional)"} value={f.notes} onChange={(e) => set("notes", e.target.value)} rows={3} className={`${field} sm:col-span-2`} />
            <button className="gloss-btn rounded-full py-3.5 text-lg font-semibold transition-transform hover:scale-[1.02] sm:col-span-2">Send on WhatsApp</button>
            <p className="text-center text-xs text-espresso/60 sm:col-span-2">Or call {business.phoneDisplay}</p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
