import type { Metadata } from "next";
import Link from "next/link";
import Compare from "@/components/Compare";

export const metadata: Metadata = {
  title: "Sammenlign · Coche",
  description: "Elbiler som holder koken i kulden, mot Volvo XC40 / EX40",
};

export default function SammenlignPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 pb-12 pt-4 sm:pt-6">
      <header className="card mb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 px-4 py-4 sm:px-6 sm:py-5">
        <div className="min-w-0">
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Sammenlign</h1>
          <p className="text-sm text-muted">Bilene som eierne rangerer over XC40 på vinterrekkevidde · AutoIndex 2026</p>
        </div>
        <Link href="/" className="btn btn-ghost">
          ← Biler
        </Link>
      </header>
      <Compare />
    </div>
  );
}
