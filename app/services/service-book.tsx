"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { business, waLink } from "@/lib/content";
import styles from "./service-book.module.css";

const chapters = [
  {
    title: "Colour & structure",
    image: "/img/extensions.png",
    imageAlt: "Nail extension inspiration",
    caption: "Designed to last.",
    services: ["Gel Polish", "Soft Gel Nail Extensions", "Acrylic Nail Extensions", "Gel Extensions", "Overlay", "Refilling"],
  },
  {
    title: "Artful details",
    image: "/img/gallery/glitter-rose-gold-ombre.png",
    imageAlt: "Rose gold nail art inspiration",
    caption: "A little detail.",
    services: ["Nail Art", "Ombre", "Glitter", "French", "Cat Eye", "Chrome Ombre", "Chrome Full Nails"],
  },
  {
    title: "Finishing touches",
    image: "/img/gallery/ext-3d-charms.png",
    imageAlt: "Nail art with decorative charms",
    caption: "Make it yours.",
    services: ["3D with Chrome", "Myler", "Stone", "Marble Art", "7D", "Nail Stickers"],
  },
  {
    title: "Removal & care",
    image: "/img/gallery/minimal-milky-nude.png",
    imageAlt: "Milky nude nail inspiration",
    caption: "A fresh start.",
    services: ["Gel Polish Removal", "Nail Extensions Removal"],
  },
];

const sheetCount = chapters.length + 2;

function Cover() {
  return (
    <div className={styles.cover}>
      <div>
        <p className={styles.coverEyebrow}>NAILART presents</p>
        <h2>The<br /><span>nail service</span><br />book</h2>
        <p className={styles.coverEyebrow}>Shapes · colour · detail</p>
      </div>
    </div>
  );
}

function Chapter({ chapter, number, active }: { chapter: typeof chapters[number]; number: number; active: boolean }) {
  return (
    <div className={styles.chapter}>
      <div className={styles.chapterHeading}>
        <h2>{chapter.title}</h2>
        <div className={styles.chapterHeadingDetail}>
          <div className={styles.chapterThumb}>
            <Image src={chapter.image} alt="" fill sizes="64px" className={styles.photoImage} />
          </div>
          <span>0{number} / 04</span>
        </div>
      </div>
      <div className={styles.serviceList}>
        {chapter.services.map((service) => (
          <div className={styles.service} key={service}>
            <h3>{service}</h3>
            <a
              href={waLink(`Hi! I'd like to ask about booking ${service}.`)}
              target="_blank"
              rel="noreferrer"
              tabIndex={active ? undefined : -1}
              aria-label={`Ask about booking ${service} on WhatsApp`}
            >
              Book <span aria-hidden="true">↗</span>
            </a>
          </div>
        ))}
      </div>
      <p className={styles.chapterNote}>Choose a service to ask about booking on WhatsApp.</p>
    </div>
  );
}

function Photo({ chapter }: { chapter: typeof chapters[number] }) {
  return (
    <div className={styles.photo}>
      <Image src={chapter.image} alt={chapter.imageAlt} fill sizes="(max-width: 700px) 90vw, 45vw" className={styles.photoImage} />
      <p>{chapter.caption}<span>NAILART Glam Studio</span></p>
    </div>
  );
}

function Closing({ active }: { active: boolean }) {
  return (
    <div className={styles.closing}>
      <p className={styles.eyebrow}>Your appointment</p>
      <h2>Let&apos;s make<br />something lovely.</h2>
      <p>Choose your favourite service and we&apos;ll help you plan your next nail appointment.</p>
      <div className={styles.contacts}>
        <span><b>Hours</b> · {business.hours}</span>
        <span><b>Call</b> · {business.phoneDisplay}</span>
        <span><b>Visit</b> · Marathahalli, Bengaluru</span>
      </div>
      <a className={styles.appointment} href={waLink("Hi! I'd like to book an appointment.")} target="_blank" rel="noreferrer" tabIndex={active ? undefined : -1}>Book on WhatsApp ↗</a>
    </div>
  );
}

export default function ServiceBook() {
  const [current, setCurrent] = useState(0);
  const touchStart = useRef<number | null>(null);
  const forward = useCallback(() => setCurrent((page) => Math.min(page + 1, sheetCount)), []);
  const back = useCallback(() => setCurrent((page) => Math.max(page - 1, 0)), []);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") forward();
      if (event.key === "ArrowLeft") back();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [back, forward]);

  const sheets = [
    {
      front: <Cover />,
      back: (
        <div className={styles.welcome}>
          <p className={styles.eyebrow}>A note from the studio</p>
          <p className={styles.welcomeQuote}>Not just nails.<br />A reflection of you.</p>
          <p>Every shade, every detail, every finish is designed to celebrate your individuality.</p>
          <span>— NAILART Glam Studio</span>
        </div>
      ),
    },
    ...chapters.map((chapter, index) => ({
      front: <Chapter chapter={chapter} number={index + 1} active={current === index + 1} />,
      back: <Photo chapter={chapter} />,
    })),
    {
      front: <Closing active={current === sheetCount - 1} />,
      back: <div className={styles.backCover}><p>Beautiful<br />at every turn.</p><span>NAILART Glam Studio</span></div>,
    },
  ];

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <Link href="/" className={styles.brand}>NAILART <span>Glam Studio</span></Link>
        <Link href="/#services" className={styles.homeLink}>← Back to home</Link>
      </header>
      <div className={styles.intro}>
        <p className={styles.eyebrow}>The studio edit</p>
        <h1>Open the service book</h1>
        <p>A little guide to beautifully considered nails.</p>
      </div>
      <section
        className={styles.stage}
        aria-label="Interactive service menu book"
        onTouchStart={(event) => { touchStart.current = event.changedTouches[0].screenX; }}
        onTouchEnd={(event) => {
          if (touchStart.current === null) return;
          const delta = event.changedTouches[0].screenX - touchStart.current;
          touchStart.current = null;
          if (delta < -40) forward();
          if (delta > 40) back();
        }}
      >
        <div className={styles.book}>
          <div className={styles.board} />
          <div className={styles.spine} />
          {sheets.map((sheet, index) => (
            <div
              key={index}
              className={`${styles.page} ${index < current ? styles.flipped : ""} ${current === sheetCount && index === sheetCount - 1 ? styles.lastPage : ""}`}
              style={{ zIndex: index < current ? sheetCount + index + 1 : sheetCount - index }}
            >
              <div className={styles.face} aria-hidden={current !== index}>{sheet.front}</div>
              <div className={`${styles.face} ${styles.back}`} aria-hidden={current !== index + 1}>{sheet.back}</div>
            </div>
          ))}
        </div>
      </section>
      <div className={styles.controls}>
        <button type="button" onClick={back} disabled={current === 0} aria-label="Previous page">←</button>
        <span className={styles.progress} aria-live="polite">{current === 0 ? "Cover" : current === sheetCount ? "Back cover" : `Page ${current} / ${sheetCount - 1}`}</span>
        <button type="button" onClick={forward} disabled={current === sheetCount} aria-label="Next page">→</button>
      </div>
      <p className={styles.hint}>Use the arrows or swipe to turn each page</p>
    </main>
  );
}
