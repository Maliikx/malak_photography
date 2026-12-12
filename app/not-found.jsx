import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page min-h-[70svh] flex flex-col items-start justify-center gap-6">
      <span className="eyebrow">(404)</span>
      <h1 className="text-5xl sm:text-7xl font-light">Out of frame.</h1>
      <p className="text-white/70">This page doesn’t exist, but the portfolio does.</p>
      <Link href="/portfolio" className="border border-white px-5 py-3 uppercase text-sm tracking-wider hover:bg-white hover:text-black transition-colors">
        See the work →
      </Link>
    </div>
  );
}
