import Link from "next/link";
import Lookbook from "@/components/Lookbook";

export default function LookbookPage() {
  return (
    <main>
      <header className="flex items-center justify-between gap-4 bg-ivory px-5 py-5 sm:px-10">
        <Link href="/" className="font-serif text-2xl font-semibold tracking-wide">
          NAILART <span className="shimmer-text">Glam</span>
        </Link>
        <Link href="/#lookbook" className="text-sm font-medium text-deeprose hover:underline">
          ← Back to home
        </Link>
      </header>
      <h1 className="sr-only">Nail art lookbook</h1>
      <Lookbook />
    </main>
  );
}
