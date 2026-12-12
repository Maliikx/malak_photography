"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { photos as p } from "@/app/data/photos";
import Reveal from "@/components/Reveal";

// One print per step. Hovering / tapping a step brings its print to the top;
// otherwise the pile slowly shuffles through on its own.
const PRINTS = ["coupleBlueDress", "wed6", "port2", "opt3"];
const STEPS = ["1", "2", "3", "4"];
// Resting pose of the prints underneath the top one (by depth 1, 2, 3).
const UNDER = [
  "translate(-9%, 3%) rotate(-7deg)",
  "translate(8%, 5%) rotate(6deg)",
  "translate(-3%, 7%) rotate(-2deg)",
];

export default function HowItWorks() {
  const t = useTranslations();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      if (!document.hidden) setActive((a) => (a + 1) % PRINTS.length);
    }, 3200);
    return () => clearInterval(id);
  }, [paused, active]);

  return (
    <div className="mt-28 lg:mt-40 grid gap-16 lg:grid-cols-[1.3fr_1fr] lg:gap-24 items-center">
      <div className="flex flex-col gap-10 order-2 lg:order-1">
        <Reveal as="span" className="eyebrow">{t("about.how")}</Reveal>
        <ol className="flex flex-col" onMouseLeave={() => setPaused(false)}>
          {STEPS.map((n, i) => (
            <Reveal as="li" key={n} delay={i * 80}>
              <button
                type="button"
                onMouseEnter={() => {
                  setActive(i);
                  setPaused(true);
                }}
                onFocus={() => {
                  setActive(i);
                  setPaused(true);
                }}
                onBlur={() => setPaused(false)}
                onClick={() => setActive(i)}
                aria-pressed={active === i}
                className="w-full text-left grid grid-cols-[3rem_1fr] gap-4 border-t border-white/20 py-6 cursor-pointer group"
              >
                <span className={`tabular-nums transition-colors ${active === i ? "text-accent" : "text-white/40"}`}>0{n}</span>
                <span className="block">
                  <span className={`block text-2xl mb-2 transition-colors ${active === i ? "text-white" : "text-white/70 group-hover:text-white"}`}>
                    {t(`about.steps.${n}.title`)}
                  </span>
                  <span className="block text-white/65 leading-relaxed">{t(`about.steps.${n}.text`)}</span>
                </span>
              </button>
            </Reveal>
          ))}
        </ol>
      </div>

      {/* The pile of prints */}
      <Reveal className="order-1 lg:order-2 w-full flex justify-center">
        <button
          type="button"
          onClick={() => setActive((a) => (a + 1) % PRINTS.length)}
          aria-label={t(`about.steps.${STEPS[active]}.title`)}
          className="relative w-[68vw] max-w-[22rem] lg:w-full aspect-[2/3] cursor-pointer"
        >
          {PRINTS.map((key, i) => {
            const depth = (i - active + PRINTS.length) % PRINTS.length; // 0 = on top
            return (
              <span
                key={key}
                aria-hidden={depth !== 0}
                className="absolute inset-0 border-[6px] border-white bg-white shadow-[0_30px_70px_rgba(0,0,0,.55)] transition-transform duration-700 ease-out-expo"
                style={{
                  zIndex: PRINTS.length - depth,
                  transform: depth === 0 ? "rotate(-1.5deg)" : UNDER[depth - 1],
                }}
              >
                <span className="relative block h-full w-full overflow-hidden">
                  <Image
                    src={p[key]}
                    alt={depth === 0 ? t(`alt.${key}`) : ""}
                    fill
                    sizes="(max-width: 1024px) 70vw, 30vw"
                    placeholder="blur"
                    className={`object-cover transition-[filter] duration-700 ${depth === 0 ? "" : "brightness-75"}`}
                  />
                </span>
              </span>
            );
          })}
        </button>
      </Reveal>
    </div>
  );
}
