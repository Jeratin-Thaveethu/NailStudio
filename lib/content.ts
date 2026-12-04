export const business = {
  name: "NAILART Glam Studio",
  tagline: "HOME service also available",
  phoneDisplay: "099863 65924",
  phoneTel: "+919986365924",
  whatsapp: "919986365924",
  rating: 4.9,
  reviewCount: 131,
  hours: "9:00 AM – 11:30 PM, every day",
  address:
    "CRM, Sowbhagya, Varthur Main Rd, near Spice Garden Road, Lakshminarayana Pura, Marathahalli, Bengaluru 560037",
  lat: 12.9564601,
  lng: 77.7099746,
  mapsLink: "https://maps.app.goo.gl/WzCYgC5tzqSubHg59",
  homeAreas: ["Marathahalli", "Brookefield", "Whitefield", "Kundalahalli", "Bellandur"],
};

export const waLink = (text: string) =>
  `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`;

export type Service = { name: string; duration: string; price: string; desc: string };

// Prices and durations are placeholders — replace with the studio's real rate card.
export const services: Record<string, Service[]> = {
  Extensions: [
    { name: "Soft Gel Extensions", duration: "90–120 min", price: "₹1,500", desc: "Lightweight, natural-looking length." },
    { name: "Acrylic Extensions", duration: "90–120 min", price: "₹1,400", desc: "Strong, durable, perfect for long shapes." },
    { name: "Polygel Extensions", duration: "90 min", price: "₹1,800", desc: "Flexible strength with a flawless finish." },
    { name: "Refills & Safe Removal", duration: "45–60 min", price: "₹700", desc: "Keep your set fresh, remove without damage." },
  ],
  "Gel & Care": [
    { name: "Classic Gel Manicure", duration: "45–60 min", price: "₹600", desc: "High-gloss colour that lasts weeks." },
    { name: "Builder Gel (BIAB) Overlay", duration: "60–75 min", price: "₹1,100", desc: "Strengthens natural nails." },
    { name: "French Ombré", duration: "60–75 min", price: "₹900", desc: "Soft, seamless, always elegant." },
    { name: "Cuticle & Spa Care", duration: "40 min", price: "₹500", desc: "Pamper hands with a relaxing treatment." },
  ],
  "Custom Nail Art": [
    { name: "Chrome / Cat-Eye", duration: "60–90 min", price: "₹900", desc: "Mirror shine and magnetic depth." },
    { name: "3D Charms & Crystals", duration: "90 min", price: "₹1,200", desc: "Statement sparkle, made to order." },
    { name: "Minimalist Line Art", duration: "60 min", price: "₹800", desc: "Delicate, modern hand-painted designs." },
    { name: "Bridal & Festive Sets", duration: "120–150 min", price: "₹2,500", desc: "Full custom sets for your big day." },
  ],
};

export type LookItem = { src: string; title: string; category: string };
export const looks: LookItem[] = [
  { src: "/img/gallery/bridal-red-gold-mehendi.png", title: "Red & Gold Mehendi", category: "Bridal" },
  { src: "/img/gallery/pastel-lavender-dots.png", title: "Lavender Micro Dots", category: "Pastel & Minimal" },
  { src: "/img/gallery/chrome-glazed-donut.png", title: "Glazed Pearl Chrome", category: "Chrome & Glitter" },
  { src: "/img/gallery/ext-coffin-ombre.png", title: "Baby Boomer Coffin", category: "Extensions" },
  { src: "/img/gallery/bridal-pearl-lace.png", title: "Ivory Pearl Lace", category: "Bridal" },
  { src: "/img/gallery/minimal-micro-french.png", title: "Micro French Tips", category: "Pastel & Minimal" },
  { src: "/img/gallery/chrome-silver-mirror.png", title: "Silver Mirror Chrome", category: "Chrome & Glitter" },
  { src: "/img/gallery/ext-stiletto-black.png", title: "Black Velvet Stilettos", category: "Extensions" },
  { src: "/img/gallery/bridal-kundan-maroon.png", title: "Kundan Maroon Glam", category: "Bridal" },
  { src: "/img/gallery/pastel-rainbow-french.png", title: "Pastel Rainbow French", category: "Pastel & Minimal" },
  { src: "/img/gallery/chrome-cat-eye-emerald.png", title: "Emerald Cat-Eye", category: "Chrome & Glitter" },
  { src: "/img/gallery/ext-square-french.png", title: "Long Square French", category: "Extensions" },
  { src: "/img/gallery/bridal-blush-floral.png", title: "Blush 3D Florals", category: "Bridal" },
  { src: "/img/gallery/minimal-negative-space.png", title: "Negative Space Lines", category: "Pastel & Minimal" },
  { src: "/img/gallery/glitter-rose-gold-ombre.png", title: "Rose-Gold Glitter Fade", category: "Chrome & Glitter" },
  { src: "/img/gallery/ext-almond-aura.png", title: "Aura Almond Extensions", category: "Extensions" },
  { src: "/img/gallery/bridal-champagne-shimmer.png", title: "Champagne Shimmer French", category: "Bridal" },
  { src: "/img/gallery/pastel-daisy.png", title: "Daisy Garden", category: "Pastel & Minimal" },
  { src: "/img/gallery/chrome-aurora.png", title: "Aurora Holo Chrome", category: "Chrome & Glitter" },
  { src: "/img/gallery/ext-3d-charms.png", title: "3D Charms & Bows", category: "Extensions" },
  { src: "/img/gallery/bridal-crystal-coffin.png", title: "Crystal Bridal Coffin", category: "Bridal" },
  { src: "/img/gallery/pastel-rose-quartz-marble.png", title: "Rose Quartz Marble", category: "Pastel & Minimal" },
  { src: "/img/gallery/glitter-midnight-galaxy.png", title: "Midnight Galaxy", category: "Chrome & Glitter" },
  { src: "/img/gallery/ext-tortoiseshell.png", title: "Tortoiseshell Almond", category: "Extensions" },
  { src: "/img/gallery/bridal-white-gold-leaf.png", title: "White & Gold Leaf", category: "Bridal" },
  { src: "/img/gallery/pastel-sage-hearts.png", title: "Sage & Tiny Hearts", category: "Pastel & Minimal" },
  { src: "/img/gallery/chrome-pink-cat-eye.png", title: "Pink Velvet Cat-Eye", category: "Chrome & Glitter" },
  { src: "/img/gallery/ext-butterfly-ballerina.png", title: "Butterfly Ballerina", category: "Extensions" },
  { src: "/img/gallery/chrome-gold-swirl.png", title: "Gold Chrome Swirls", category: "Chrome & Glitter" },
  { src: "/img/gallery/minimal-milky-nude.png", title: "Milky Nude Gloss", category: "Pastel & Minimal" },
];
export const lookCategories = ["All", "Bridal", "Pastel & Minimal", "Chrome & Glitter", "Extensions"];

// Sample testimonials — replace with real Google reviews.
export const reviews = [
  { name: "Priya S.", text: "Best nail art in Marathahalli! Affordable and the finish lasted over a month." },
  { name: "Ananya R.", text: "Booked a late-night slot after office and the home service was so convenient." },
  { name: "Meghana K.", text: "My bridal nails were a dream. So neat, so detailed. Highly recommend!" },
  { name: "Sneha D.", text: "Hygienic, friendly and super talented. The extensions look completely natural." },
];
