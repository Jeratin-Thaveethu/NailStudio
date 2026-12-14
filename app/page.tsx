import Header from "@/components/Header";
import Hero from "@/components/Hero";
import SignatureStyles from "@/components/SignatureStyles";
import Lookbook from "@/components/Lookbook";
import ServiceModes from "@/components/ServiceModes";
import Reviews from "@/components/Reviews";
import Booking from "@/components/Booking";
import Location from "@/components/Location";
import { Footer, FloatingWhatsApp } from "@/components/Footer";
import { Marquee } from "@/components/UI";
import { SmoothScroll, SparkleCursor } from "@/components/Effects";

export default function Home() {
  return (
    <main>
      <SmoothScroll />
      <SparkleCursor />
      <Header />
      <Hero />
      <Marquee />
      <SignatureStyles />
      <Lookbook preview />
      <ServiceModes />
      <Reviews />
      <Booking />
      <Location />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
