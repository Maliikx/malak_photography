"use client";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { useTranslations } from "next-intl";

// Full-screen photo viewer: arrows / swipe to navigate, Esc to close.
export default function Lightbox({ images, alt, index, onIndex, onClose, title }) {
  const t = useTranslations("lightbox");
  const touch = useRef(null);
  const closeRef = useRef(null);
  const n = images.length;
  const go = (d) => onIndex((index + d + n) % n);

  useEffect(() => {
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    const opener = document.activeElement;
    closeRef.current?.focus();
    return () => {
      html.style.overflow = prevOverflow;
      opener?.focus?.({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // Render the current photo plus both neighbours (hidden) so they are already loaded.
  const visible = [index, (index + 1) % n, (index - 1 + n) % n];

  // Portal to <body> so it sits above the fixed header/menu button.
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t("label", { title, n: index + 1, total: n })}
      className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex flex-col"
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - (touch.current ?? 0);
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
      }}
    >
      <div className="flex items-center justify-between px-5 py-4 text-sm uppercase tracking-wider">
        <span className="tabular-nums text-white/70">
          {String(index + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
        </span>
        <button ref={closeRef} type="button" onClick={onClose} className="cursor-pointer px-3 py-2 hover:text-accent">
          {t("close")} ✕
        </button>
      </div>

      <div className="relative flex-1 mx-2 sm:mx-20 mb-6" onClick={onClose}>
        {[...new Set(visible)].map((i) => (
          <Image
            key={i}
            src={images[i]}
            alt={alt(i)}
            fill
            sizes="100vw"
            placeholder="blur"
            className={`object-contain transition-opacity duration-300 ${i === index ? "opacity-100" : "opacity-0"}`}
            onClick={(e) => e.stopPropagation()}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={() => go(-1)}
        aria-label={t("previous")}
        className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 items-center justify-center text-2xl cursor-pointer hover:text-accent"
      >
        ←
      </button>
      <button
        type="button"
        onClick={() => go(1)}
        aria-label={t("next")}
        className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 items-center justify-center text-2xl cursor-pointer hover:text-accent"
      >
        →
      </button>
    </div>,
    document.body
  );
}
