"use client";
import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { SIZES } from "@/app/data/photos";
import Reveal from "@/components/Reveal";
import Lightbox from "@/components/Lightbox";

export default function AlbumGallery({ images, title }) {
  const t = useTranslations("album");
  const [open, setOpen] = useState(null);
  const alt = (i) => t("alt", { title, n: i + 1 });

  return (
    <>
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 lg:gap-8">
        {images.map((img, i) => (
          <Reveal key={i} delay={(i % 3) * 90} className="mb-4 lg:mb-8 break-inside-avoid">
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={t("open", { n: i + 1, total: images.length })}
              className="group relative block w-full overflow-hidden bg-neutral-900 cursor-zoom-in"
            >
              <Image
                src={img}
                alt={alt(i)}
                sizes={SIZES.album}
                placeholder="blur"
                className="w-full h-auto transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
              />
            </button>
          </Reveal>
        ))}
      </div>
      {open !== null && (
        <Lightbox images={images} alt={alt} index={open} onIndex={setOpen} onClose={() => setOpen(null)} title={title} />
      )}
    </>
  );
}
