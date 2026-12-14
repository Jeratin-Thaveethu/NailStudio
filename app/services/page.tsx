import type { Metadata } from "next";
import ServiceBook from "./service-book";

export const metadata: Metadata = {
  title: "Service Book | NAILART Glam Studio",
};

export default function ServicesPage() {
  return <ServiceBook />;
}
