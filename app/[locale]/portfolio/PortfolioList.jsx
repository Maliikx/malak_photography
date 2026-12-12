"use client";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import albums, { categories } from "@/app/data/albums";
import AnimatedLine from "@/components/AnimatedLine";
import AlbumStrip from "./AlbumStrip";

export default function PortfolioList() {
  const t = useTranslations();
  const router = useRouter();
  const params = useSearchParams();
  const requested = params.get("category");
  const active = categories.includes(requested) ? requested : "all";
  const list = active === "all" ? albums : albums.filter((a) => a.category === active);
  // Known categories are translated; custom category folders show their name.
  const label = (c) => (t.has(`categories.${c}`) ? t(`categories.${c}`) : c.replace(/[-_]+/g, " "));

  const select = (c) =>
    router.replace(c === "all" ? "/portfolio" : `/portfolio?category=${c}`, { scroll: false });

  return (
    <>
      <header className="flex flex-col gap-8 mb-16 lg:mb-24">
        <span className="eyebrow">{t("portfolio.eyebrow")}</span>
        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-light leading-none">{t("portfolio.title")}</h1>
        {categories.length > 2 && (
        <div role="group" aria-label={t("portfolio.filter")} className="flex flex-wrap gap-2">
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
              {label(c)}
            </button>
          ))}
        </div>
        )}
      </header>

      {list.length === 0 && <p className="text-white/60">{t("portfolio.empty")}</p>}

      <div className="flex flex-col gap-24 lg:gap-32">
        {list.map((album) => {
          const n = albums.indexOf(album) + 1;
          return (
            <article key={album.slug} className="flex flex-col gap-6">
              <AnimatedLine />
              <div className="flex items-end justify-between gap-4">
                <div className="flex items-baseline gap-4">
                  <span className="text-sm text-white/40 tabular-nums">{String(n).padStart(2, "0")}</span>
                  <div>
                    <h2 className="text-2xl sm:text-4xl uppercase">{album.title}</h2>
                    <p className="text-xs uppercase tracking-[0.18em] text-white/55 mt-1">
                      {album.category && `${label(album.category)} · `}
                      {t("portfolio.photos", { count: album.images.length })}
                    </p>
                  </div>
                </div>
                <Link
                  href={`/portfolio/${album.slug}`}
                  className="shrink-0 border border-white/60 px-4 py-2 text-xs sm:text-sm uppercase tracking-wider hover:bg-white hover:text-black transition-colors"
                >
                  {t("portfolio.viewAlbum")} →
                </Link>
              </div>
              <AlbumStrip album={album} />
            </article>
          );
        })}
      </div>
    </>
  );
}
