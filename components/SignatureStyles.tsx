import Image from "next/image";
import Link from "next/link";
import { SectionTitle } from "@/components/UI";

const featuredServices = [
  { title: "Gel Polish", src: "/img/gallery/minimal-milky-nude.png" },
  { title: "Soft Gel Extensions", src: "/img/gallery/ext-almond-aura.png" },
  { title: "Acrylic Extensions", src: "/img/gallery/ext-square-french.png" },
  { title: "Ombre", src: "/img/gallery/ext-coffin-ombre.png" },
  { title: "Chrome", src: "/img/gallery/chrome-aurora.png" },
  { title: "Cat Eye", src: "/img/gallery/chrome-cat-eye-emerald.png" },
];

export default function SignatureStyles() {
  return (
    <section id="services" className="overflow-hidden bg-gradient-to-b from-blush/60 via-ivory to-[#f8ece5] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5">
        <SectionTitle
          eyebrow="Made for you"
          title="Explore Our Services"
          sub="From glossy colour to custom nail art, find your next favourite."
        />

        <div className="overflow-x-auto pb-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-deeprose" tabIndex={0} aria-label="Scroll to explore our featured nail services">
          <div className="relative mx-auto grid min-w-[790px] max-w-5xl grid-cols-6 gap-3 px-5 pt-1">
            <div aria-hidden="true" className="absolute left-5 right-5 top-3 h-2 rounded-full bg-gradient-to-b from-[#f3c7a8] via-[#a85e3d] to-[#e9ae83] shadow-[0_3px_5px_rgba(89,48,35,0.28)]" />
            <span aria-hidden="true" className="absolute left-2 top-1.5 z-10 h-5 w-5 rounded-full border-2 border-[#b77756] bg-gradient-to-br from-[#ffe2c9] to-[#9b563b] shadow-md" />
            <span aria-hidden="true" className="absolute right-2 top-1.5 z-10 h-5 w-5 rounded-full border-2 border-[#b77756] bg-gradient-to-br from-[#ffe2c9] to-[#9b563b] shadow-md" />

            {featuredServices.map((style) => (
              <figure key={style.title} className="relative flex flex-col items-center pt-12">
                <span aria-hidden="true" className="absolute top-3 h-9 w-[3px] rounded-full bg-gradient-to-r from-[#9d5a40] via-[#f2c5a5] to-[#a75e42] shadow-sm" />
                <span aria-hidden="true" className="absolute top-10 z-10 h-4 w-4 rounded-full border-[3px] border-[#b77756] bg-[#fff4e9] shadow-sm" />
                <div className="relative h-[218px] w-[112px] overflow-hidden rounded-[50%_50%_44%_44%/22%_22%_12%_12%] border-[3px] border-white/90 bg-white shadow-[0_12px_24px_rgba(82,48,39,0.18)] transition-transform duration-500 hover:-translate-y-1 hover:rotate-1">
                  <Image
                    src={style.src}
                    alt={`${style.title} nail art`}
                    fill
                    sizes="112px"
                    className="object-cover"
                  />
                  <span aria-hidden="true" className="pointer-events-none absolute inset-2 rounded-[inherit] border border-white/35" />
                </div>
                <figcaption className="mt-4 text-center font-serif text-lg italic text-espresso">
                  {style.title}
                </figcaption>
                <span aria-hidden="true" className="mt-2 h-px w-6 bg-deeprose/70" />
              </figure>
            ))}
          </div>
        </div>

        <div className="mt-6 text-center">
          <Link href="/services" className="inline-flex items-center gap-2 font-medium text-deeprose underline decoration-rosegold/60 underline-offset-4 transition-colors hover:text-espresso">
            Explore all services <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
