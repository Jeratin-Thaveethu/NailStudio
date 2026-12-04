import { business, waLink } from "@/lib/content";
import { Reveal, SectionTitle } from "./UI";

export default function Location() {
  const dirs = `https://www.google.com/maps/dir/?api=1&destination=${business.lat},${business.lng}`;
  return (
    <section id="location" className="mx-auto max-w-6xl px-5 py-24">
      <SectionTitle eyebrow="Visit us" title="Find the studio" />
      <div className="grid gap-8 md:grid-cols-5">
        <Reveal className="md:col-span-2">
          <div className="glass h-full rounded-[2rem] p-7">
            <h3 className="font-serif text-2xl font-semibold">{business.name}</h3>
            <p className="mt-4 text-espresso/75">📍 {business.address}</p>
            <p className="mt-3 text-espresso/75">🕘 {business.hours}</p>
            <p className="mt-3 text-espresso/75">📞 {business.phoneDisplay}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={dirs} target="_blank" rel="noreferrer" className="gloss-btn rounded-full px-5 py-2.5 text-sm font-semibold">Get Directions</a>
              <a href={`tel:${business.phoneTel}`} className="rounded-full border border-deeprose px-5 py-2.5 text-sm font-semibold text-deeprose hover:bg-blush">Call</a>
              <a href={waLink("Hi!")} target="_blank" rel="noreferrer" className="rounded-full border border-deeprose px-5 py-2.5 text-sm font-semibold text-deeprose hover:bg-blush">WhatsApp</a>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.15} className="md:col-span-3">
          <iframe
            title="NAILART Glam Studio map"
            src={`https://www.google.com/maps?q=${business.lat},${business.lng}&z=16&output=embed`}
            className="h-96 w-full rounded-[2rem] border-0 shadow-lg md:h-full md:min-h-[24rem]"
            loading="lazy"
          />
        </Reveal>
      </div>
    </section>
  );
}
