"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import sessions, { categories } from "../data/sessions";
import AnimatedLine from "@/components/AnimatedLine";
import AlbumStrip from "./AlbumStrip";


export default function PortfolioList() {
  const router = useRouter();
  const params = useSearchParams();
  const active = categories.includes(params.get("category")) ? params.get("category") : "all";
  const list = active === "all" ? sessions : sessions.filter((s) => s.category === active);

  const select = (c) =>
    router.replace(c === "all" ? "/portfolio" : `/portfolio?category=${c}`, { scroll: false });

  return (
    <>
      <header className="flex flex-col gap-8 mb-16 lg:mb-24">
        <span className="eyebrow">(Portfolio)</span>
        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-light leading-none">Selected work</h1>
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => select(c)}
              aria-pressed={active === c}
              className={`px-4 py-1.5 rounded-full border text-sm uppercase tracking-wider cursor-pointer transition-colors ${
                active === c
                  ? "bg-white text-black border-white"
                  : "border-white/30 text-white/70 hover:border-white hover:text-white"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </header>

      <div className="flex flex-col gap-24 lg:gap-32">
        {list.map((session) => {
          const n = sessions.indexOf(session) + 1;
          return (
            <article key={session.id} className="flex flex-col gap-6">
              <AnimatedLine />
              <div className="flex items-end justify-between gap-4">
                <div className="flex items-baseline gap-4">
                  <span className="text-sm text-white/40 tabular-nums">{String(n).padStart(2, "0")}</span>
                  <div>
                    <h2 className="text-2xl sm:text-4xl uppercase">{session.title}</h2>
                    <p className="text-xs uppercase tracking-[0.18em] text-white/55 mt-1">
                      {session.category} · {session.images.length} photos
                    </p>
                  </div>
                </div>
                <Link
                  href={`/portfolio/${session.id}`}
                  className="shrink-0 border border-white/60 px-4 py-2 text-xs sm:text-sm uppercase tracking-wider hover:bg-white hover:text-black transition-colors"
                >
                  View album →
                </Link>
              </div>

              <AlbumStrip session={session} />
            </article>
          );
        })}
      </div>
    </>
  );
}
