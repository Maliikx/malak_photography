"use client";
import { useEffect, useRef } from "react";
import { getImageProps } from "next/image";
import gsap from "gsap";
import { markAppReady } from "@/lib/appReady";
import sessions from "@/app/data/sessions";
import { SIZES } from "@/app/data/photos";

const SEEN_KEY = "mp-intro-seen";
const MIN_MS = 1200; // long enough for the signature to draw, short enough to feel instant
const MAX_MS = 6000; // never hold people hostage on a slow connection

const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Images that matter for the first screen: anything eager (priority / hero
// slides) plus lazy images already inside the viewport.
function criticalImages() {
  const vh = window.innerHeight;
  return Array.from(document.querySelectorAll("main img")).filter((img) => {
    if (img.loading !== "lazy") return true;
    const r = img.getBoundingClientRect();
    return r.bottom > 0 && r.top < vh && r.width > 0;
  });
}

function whenLoaded(img) {
  if (img.complete && img.naturalWidth > 0) return Promise.resolve();
  return new Promise((resolve) => {
    img.addEventListener("load", resolve, { once: true });
    img.addEventListener("error", resolve, { once: true });
  });
}

const idle = (cb) =>
  "requestIdleCallback" in window
    ? window.requestIdleCallback(cb, { timeout: 2000 })
    : setTimeout(cb, 300);

// After the intro: quietly fetch the rest of the current page and the
// portfolio previews, so scrolling and navigating rarely shows a blank frame.
function warmUp() {
  idle(() => {
    document.querySelectorAll('main img[loading="lazy"]').forEach((img) => {
      img.loading = "eager";
    });
    const seen = new Set();
    sessions.forEach((s) =>
      s.images.slice(0, 5).forEach(({ src }) => {
        if (seen.has(src.src)) return;
        seen.add(src.src);
        const { props } = getImageProps({ src, alt: "", sizes: SIZES.strip });
        const img = new window.Image();
        img.decoding = "async";
        img.sizes = props.sizes;
        img.srcset = props.srcSet;
        img.src = props.src;
      })
    );
  });
}

export default function Preloader() {
  const rootRef = useRef(null);
  const countRef = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {}

    if (seen || !root) {
      if (root) root.style.display = "none";
      markAppReady();
      warmUp();
      return;
    }

    const html = document.documentElement;
    html.style.overflow = "hidden";

    const imgs = criticalImages();
    const total = imgs.length + 1; // +1 for web fonts
    let done = 0;
    const tick = () => done++;
    imgs.forEach((img) => whenLoaded(img).then(tick));
    (document.fonts?.ready ?? Promise.resolve()).then(tick);

    const minMs = reducedMotion() ? 300 : MIN_MS;
    const start = performance.now();
    let shown = 0;
    let raf;
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      cancelAnimationFrame(raf);
      countRef.current.textContent = "100";
      gsap.set(barRef.current, { scaleX: 1 });
      markAppReady(); // let the page start its entrance while the curtain lifts
      gsap
        .timeline({
          onComplete: () => {
            root.style.display = "none";
            html.style.overflow = "";
            try {
              sessionStorage.setItem(SEEN_KEY, "1");
            } catch {}
            warmUp();
          },
        })
        .to(root.querySelectorAll("[data-fade]"), { opacity: 0, duration: 0.25 })
        .to(root, {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: reducedMotion() ? 0.01 : 0.9,
          ease: "expo.inOut",
        }, "<0.05");
    };

    const loop = (now) => {
      const elapsed = Math.max(0, now - start);
      // Real progress, but never faster than the minimum intro time.
      const target = Math.min(done / total, elapsed / minMs) * 100;
      shown = Math.max(0, shown + (target - shown) * 0.14);
      if (target - shown < 0.5) shown = target;
      countRef.current.textContent = String(Math.floor(shown)).padStart(3, "0");
      barRef.current.style.transform = `scaleX(${shown / 100})`;

      if ((shown >= 100 && done >= total) || elapsed > MAX_MS) finish();
      else raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      html.style.overflow = "";
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="preloader fixed inset-0 z-6 bg-black"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
    >
      <div
        data-fade
        className="absolute left-1/2 top-[calc(50%+min(25vw,200px))] -translate-x-1/2 w-[min(60vw,320px)] h-px bg-white/15 overflow-hidden"
      >
        <div
          ref={barRef}
          className="h-full w-full origin-left bg-accent"
          style={{ transform: "scaleX(0)" }}
        />
      </div>
      <div
        data-fade
        className="absolute right-8 bottom-24 sm:right-32 sm:bottom-10 text-right"
      >
        <span className="eyebrow block mb-1">Loading memories</span>
        <span
          ref={countRef}
          className="block font-light tabular-nums leading-none text-6xl sm:text-8xl"
        >
          000
        </span>
      </div>
    </div>
  );
}
