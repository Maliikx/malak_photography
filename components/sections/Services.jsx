import Image from "next/image";
import Link from "next/link";
import { photos as p, SIZES } from "@/app/data/photos";
import Reveal from "../Reveal";

const SERVICES = [
  {
    title: "Events",
    href: "/portfolio",
    text: "Birthdays, engagements, launches and get-togethers. Candid coverage of the atmosphere, the details and the people.",
    images: [p.opt4, p.opt2, p.opt1],
  },
  {
    title: "Weddings",
    href: "/portfolio?category=weddings",
    text: "From getting ready to the last dance. Natural storytelling of your day, with time set aside for relaxed couple portraits.",
    images: [p.wed6, p.wed1, p.wed3],
  },
  {
    title: "Portraits",
    href: "/portfolio?category=portraits",
    text: "Individual, couple, family and fashion portraits, on location around Germany or wherever feels like you.",
    images: [p.opt3, p.fashion, p.portraits],
  },
];

// Back / middle / front print positions; the back two fan out on hover or focus.
const LAYERS = [
  "z-0 rotate-[-4deg] group-hover:-translate-x-[38%] group-hover:rotate-[-10deg] group-focus-visible:-translate-x-[38%] group-focus-visible:rotate-[-10deg]",
  "z-0 rotate-[5deg] group-hover:translate-x-[38%] group-hover:rotate-[10deg] group-focus-visible:translate-x-[38%] group-focus-visible:rotate-[10deg]",
  "z-10 rotate-[-1deg] group-hover:-translate-y-3 group-focus-visible:-translate-y-3",
];

export default function Services() {
  return (
    <section className="page !pt-32 pb-10">
      <div className="flex items-end justify-between gap-6 mb-16 lg:mb-24">
        <div className="flex flex-col gap-4">
          <Reveal as="span" className="eyebrow">(01) — Services</Reveal>
          <Reveal as="h2" className="text-4xl sm:text-5xl xl:text-6xl font-light">What I photograph</Reveal>
        </div>
        <Link href="/portfolio" className="hidden sm:block text-sm uppercase tracking-wider text-white/70 hover:text-white">
          Full portfolio →
        </Link>
      </div>

      <div className="grid gap-20 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12">
        {SERVICES.map((s, i) => (
          <Reveal key={s.title} delay={i * 120}>
            <Link href={s.href} className="group flex flex-col items-center gap-10 outline-none">
              <div className="relative w-[62%] aspect-[2/3]">
                {s.images.map((img, j) => (
                  <div
                    key={j}
                    className={`absolute inset-0 border-[5px] border-white bg-white shadow-2xl transition-transform duration-700 ease-out-expo ${LAYERS[j]}`}
                  >
                    <div className="relative h-full w-full overflow-hidden">
                      <Image src={img.src} alt={j === 2 ? img.alt : ""} fill sizes={SIZES.card} placeholder="blur" className="object-cover" />
                    </div>
                  </div>
                ))}
              </div>
              <div className="w-full flex flex-col gap-3 border-t border-white/20 pt-5">
                <div className="flex items-baseline justify-between">
                  <h3 className="text-2xl uppercase tracking-wide">{s.title}</h3>
                  <span className="text-sm text-white/50 tabular-nums">0{i + 1}</span>
                </div>
                <p className="text-white/65 leading-relaxed">{s.text}</p>
                <span className="text-sm uppercase tracking-wider text-accent">
                  Explore <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
