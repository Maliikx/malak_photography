"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { SIZES } from "@/app/data/photos";
import Reveal from "@/components/Reveal";

// Editorial rhythm for the 5-photo preview strip on large screens.
const LAYOUT = [
  "lg:w-[15%] lg:mt-24",
  "lg:w-[19%]",
  "lg:w-[24%] lg:mt-10",
  "lg:w-[13%] lg:mt-40",
  "lg:w-[19%] lg:mt-4",
];

// Album preview. On large screens all 5 photos fit in a row; below that the
// strip scrolls sideways, so it gets an edge fade, a "Swipe" hint, a position
// bar and a one-time nudge to make that obvious.
export default function AlbumStrip({ album }) {
  const t = useTranslations();
  const scrollRef = useRef(null);
  const [pos, setPos] = useState({ progress: 0, ratio: 1, interacted: false });
  const [nudge, setNudge] = useState(false);
  const images = album.images.slice(0, 5);

  useEffect(() => {
    const el = scrollRef.current;
    const measure = (interacted) =>
      setPos((p) => {
        const max = el.scrollWidth - el.clientWidth;
        return {
          progress: max > 0 ? el.scrollLeft / max : 0,
          ratio: el.scrollWidth ? el.clientWidth / el.scrollWidth : 1,
          interacted: p.interacted || (interacted && el.scrollLeft > 8),
        };
      });
    const onScroll = () => measure(true);
    const onResize = () => measure(false);
    measure(false);
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    // Nudge the strip sideways once, the first time it comes into view.
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          io.disconnect();
          if (!reduce && el.scrollWidth > el.clientWidth) setNudge(true);
        }
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      io.disconnect();
    };
  }, []);

  const scrollable = pos.ratio < 0.99;
  const atEnd = pos.progress > 0.98;

  return (
    <div className="flex flex-col gap-4">
      <div className="relative -mx-5 sm:-mx-10 lg:mx-0">
        <Link
          ref={scrollRef}
          href={`/portfolio/${album.slug}`}
          aria-label={t("portfolio.openAlbum", { title: album.title })}
          className="group/strip px-5 sm:px-10 lg:px-0 flex overflow-x-auto lg:overflow-visible snap-x snap-mandatory scroll-px-5 sm:scroll-px-10 no-scrollbar"
        >
          <div
            className={`flex gap-3 sm:gap-4 lg:w-full ${images.length >= 5 ? "lg:justify-between" : "lg:justify-start lg:gap-10"}`}
            style={nudge ? { animation: "strip-nudge 1.4s cubic-bezier(0.65,0,0.35,1) 0.3s both" } : undefined}
            onAnimationEnd={() => setNudge(false)}
          >
            {images.map((img, i) => (
              <Reveal
                key={i}
                delay={i * 80}
                className={`relative shrink-0 w-[58vw] sm:w-[34vw] ${LAYOUT[i]} aspect-[2/3] snap-start border-4 border-white bg-white overflow-hidden lg:transition-opacity lg:group-hover/strip:opacity-60 lg:hover:!opacity-100`}
              >
                <Image
                  src={img}
                  alt={t("album.alt", { title: album.title, n: i + 1 })}
                  fill
                  sizes={SIZES.strip}
                  placeholder="blur"
                  className="object-cover transition-transform duration-700 ease-out-expo group-hover/strip:scale-[1.03]"
                />
              </Reveal>
            ))}
            {/* Last card on small screens: a clear way into the album */}
            <span className="lg:hidden shrink-0 w-[40vw] sm:w-[24vw] aspect-[2/3] snap-start flex flex-col items-center justify-center gap-2 border border-white/30 text-center text-sm uppercase tracking-wider">
              <span className="text-2xl">→</span>
              {t("portfolio.viewAll")}
              <br />
              {t("portfolio.photos", { count: album.images.length })}
            </span>
          </div>
        </Link>

        {/* Right-edge fade: there is more to see */}
        <div
          aria-hidden="true"
          className={`lg:hidden pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-black to-transparent transition-opacity duration-300 ${
            scrollable && !atEnd ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>

      {/* Swipe hint + position bar (small screens only) */}
      {scrollable && (
        <div aria-hidden="true" className="lg:hidden flex items-center gap-4 text-xs uppercase tracking-[0.18em] text-white/60">
          <span className={`flex items-center gap-2 transition-opacity duration-500 ${pos.interacted ? "opacity-0" : "opacity-100"}`}>
            {t("portfolio.swipe")}
            <span className="inline-block" style={{ animation: "swipe-hint 1.6s ease-in-out infinite" }}>→</span>
          </span>
          <span className="relative h-px flex-1 bg-white/20 overflow-hidden">
            <span
              className="absolute inset-y-0 left-0 bg-white"
              style={{
                width: `${pos.ratio * 100}%`,
                transform: `translateX(${(pos.progress * (1 - pos.ratio) / pos.ratio) * 100}%)`,
              }}
            />
          </span>
        </div>
      )}
    </div>
  );
}
