import Image from "next/image";
import { photos as p, SIZES } from "@/app/data/photos";
import Reveal from "../Reveal";

const STACK = [
  { ...p.nightRain, rotate: "rotate-2" },
  { ...p.barShelf, rotate: "-rotate-2" },
  { ...p.littleGentleman, rotate: "rotate-1" },
  { ...p.coupleBlueDress, rotate: "-rotate-3" },
  { ...p.nightTram, rotate: "rotate-0" },
];

// Quote on one side, a pile of prints that stack on top of each other as you scroll.
export default function Intro() {
  return (
    <section className="page !pt-24 lg:!pt-40 grid gap-16 lg:grid-cols-2 lg:gap-20">
      <div className="lg:sticky lg:top-40 lg:self-start flex flex-col gap-8">
        <Reveal as="span" className="eyebrow">(01) — Approach</Reveal>
        <Reveal as="h2" className="text-4xl sm:text-5xl xl:text-6xl font-light leading-[1.05]">
          “With every flash, <span className="italic">a memory is born.”</span>
        </Reveal>
        <Reveal as="p" delay={100} className="text-lg text-white/70 max-w-md leading-relaxed">
          I’m Malak, a photographer based in Germany. I photograph weddings,
          portraits and events with a quiet, documentary eye — real moments,
          honest light, and pictures you’ll want to hold on to.
        </Reveal>
      </div>

      <div className="flex flex-col items-center gap-[30vh] pb-[10vh]">
        {STACK.map((img, i) => (
          <div
            key={i}
            className={`sticky top-[14vh] w-[78vw] sm:w-[60vw] lg:w-[min(30vw,460px)] aspect-[2/3] border-[6px] border-white bg-white shadow-[0_30px_80px_rgba(0,0,0,.6)] ${img.rotate}`}
          >
            <div className="relative h-full w-full overflow-hidden">
              <Image src={img.src} alt={img.alt} fill sizes={SIZES.stack} placeholder="blur" className="object-cover" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
