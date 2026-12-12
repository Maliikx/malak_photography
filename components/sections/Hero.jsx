"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { photos as p, SIZES } from "@/app/data/photos";
import { onAppReady } from "@/lib/appReady";
import BookingButton from "../BookingButton";

gsap.registerPlugin(ScrollTrigger);

const SLIDES = [
  { key: "wed4", label: "weddings" },
  { key: "port2", label: "portraits" },
  { key: "fashion", label: "fashion" },
  { key: "opt3", label: "couples" },
  { key: "portraits", label: "street" },
  { key: "wed7", label: "weddings" },
].map((s) => ({ ...s, src: p[s.key] }));
const INTERVAL = 4200;

export default function Hero() {
  const t = useTranslations();
  const root = useRef(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  // Entrance: shutter opens with a soft flash once the preloader is gone.
  useEffect(() => {
    const ctx = gsap.context(() => {});
    const off = onAppReady(() => {
      ctx.add(() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const d = reduce ? 0.01 : 1;
        gsap
          .timeline({ defaults: { ease: "expo.out" }, onComplete: () => setPlaying(true) })
          .to(".hero-shutter", { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2 * d, ease: "expo.inOut" }, 0.1)
          .fromTo(".hero-flash", { opacity: 0.55 }, { opacity: 0, duration: 0.9 * d, ease: "power2.out" }, 0.75)
          .to(".hero-fade", { opacity: 1, duration: 1.2 * d, stagger: 0.08 }, 0.6)
          .to(".hero-line > *", { y: 0, duration: 1.1 * d, stagger: 0.08 }, 0.7);

        // Scroll: the frame drifts back and dims as the page takes over.
        gsap.to(".hero-stage", {
          scale: 0.92,
          opacity: 0.35,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
    });
    return () => {
      off();
      ctx.revert();
    };
  }, []);

  // Auto-advance, paused while the tab is hidden.
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % SLIDES.length);
    }, INTERVAL);
    return () => clearInterval(id);
  }, [playing, index]);

  const current = SLIDES[index];

  return (
    <section
      ref={root}
      aria-label={t("hero.label")}
      className="relative h-svh min-h-[560px] w-full overflow-hidden"
    >
      {/* Ambient background: a tiny, heavily blurred copy of the current photo */}
      <div className="hero-fade absolute inset-0" aria-hidden="true">
        {SLIDES.map((s, i) => (
          <Image
            key={i}
            src={s.src}
            alt=""
            fill
            sizes={SIZES.heroBg}
            quality={40}
            loading="eager"
            className="object-cover scale-125 blur-3xl brightness-[.4] saturate-125 transition-opacity duration-[1.4s]"
            style={{ opacity: i === index ? 1 : 0 }}
          />
        ))}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,.85)_100%)]" />
      </div>

      <div className="relative h-full flex flex-col items-center justify-center gap-6 px-5 pt-20 pb-24 sm:pb-16 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-end lg:gap-12 lg:px-28 lg:pb-[max(4rem,calc((100svh-68svh)/2))] lg:pt-0">
        {/* Left: headline (desktop) */}
        <div className="hidden lg:flex flex-col gap-5 self-end max-w-sm">
          <span className="hero-fade eyebrow">{t("hero.eyebrow")}</span>
          <h1 className="text-4xl xl:text-5xl leading-[1.05] font-light">
            <span className="hero-line block overflow-hidden"><span>{t("hero.line1")}</span></span>
            <span className="hero-line block overflow-hidden"><span>{t("hero.line2")}</span></span>
            <span className="hero-line block overflow-hidden"><span className="italic">{t("hero.line3")}</span></span>
          </h1>
        </div>

        {/* Centre: the viewfinder */}
        <div className="hero-stage relative">
          <div className="hero-shutter relative h-[min(52svh,115vw)] sm:h-[min(58svh,115vw)] lg:h-[68svh] aspect-[2/3] overflow-hidden bg-neutral-900">
            {SLIDES.map((s, i) => (
              <div
                key={i}
                className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
                style={{ opacity: i === index ? 1 : 0 }}
                aria-hidden={i !== index}
              >
                <Image
                  src={s.src}
                  alt={t(`alt.${s.key}`)}
                  fill
                  sizes={SIZES.hero}
                  priority={i === 0}
                  loading={i === 0 ? undefined : "eager"}
                  placeholder="blur"
                  className="object-cover"
                  style={
                    i === index && playing
                      ? { animation: `kenburns ${INTERVAL + 1200}ms ease-out both` }
                      : undefined
                  }
                />
              </div>
            ))}
            <div className="hero-flash absolute inset-0 bg-white opacity-0 pointer-events-none" />
            {/* viewfinder ticks */}
            <div className="absolute inset-3 pointer-events-none" aria-hidden="true">
              <span className="absolute top-0 left-0 w-4 h-4 border-t border-l border-white/80" />
              <span className="absolute top-0 right-0 w-4 h-4 border-t border-r border-white/80" />
              <span className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-white/80" />
              <span className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-white/80" />
              <span className="absolute top-1/2 left-1/2 w-5 h-px -translate-x-1/2 bg-white/60" />
              <span className="absolute top-1/2 left-1/2 h-5 w-px -translate-y-1/2 bg-white/60" />
            </div>
          </div>

          {/* Caption + progress segments */}
          <div className="hero-fade mt-3 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-white/70">
            <span aria-live="polite">{t(`hero.slides.${current.label}`)}</span>
            <span className="tabular-nums">
              {String(index + 1).padStart(2, "0")} / {String(SLIDES.length).padStart(2, "0")}
            </span>
          </div>
          <div className="hero-fade mt-2 flex gap-1.5">
            {SLIDES.map((s, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={t("hero.showPhoto", { n: i + 1, label: t(`hero.slides.${s.label}`) })}
                className="group relative h-4 flex-1 cursor-pointer"
              >
                <span className="absolute inset-x-0 top-1/2 h-px bg-white/25 group-hover:bg-white/50" />
                <span
                  key={i === index ? `on-${index}` : "off"}
                  className="absolute inset-x-0 top-1/2 h-px origin-left bg-white"
                  style={
                    i < index
                      ? { transform: "scaleX(1)" }
                      : i === index && playing
                        ? { animation: `segment ${INTERVAL}ms linear both` }
                        : { transform: "scaleX(0)" }
                  }
                />
              </button>
            ))}
          </div>
        </div>

        {/* Mobile headline */}
        <h1 className="lg:hidden [@media(max-height:620px)]:hidden text-center text-2xl sm:text-3xl font-light leading-tight">
          <span className="hero-line block overflow-hidden"><span>{t("hero.mobile1")}</span></span>
          <span className="hero-line block overflow-hidden"><span className="italic">{t("hero.mobile2")}</span></span>
        </h1>

        {/* Right: calls to action */}
        <div className="hero-fade flex items-center gap-5 lg:flex-col lg:items-end lg:self-end lg:gap-4">
          <BookingButton
            className="bg-accent text-black uppercase font-semibold text-sm tracking-wider px-6 py-3"
            hoverStyle="bg-white text-black"
          >
            {t("common.bookSession")}
          </BookingButton>
          <Link
            href="/portfolio"
            className="group text-sm uppercase tracking-wider text-white/80 hover:text-white"
          >
            {t("common.seeWork")}{" "}
            <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="hero-fade hidden sm:flex absolute bottom-10 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-white/60 lg:hidden">
        {t("hero.scroll")}
        <span className="block h-10 w-px bg-white/70" style={{ animation: "scroll-cue 2.2s ease-in-out infinite" }} />
      </div>
    </section>
  );
}
