import Image from "next/image";
import Link from "next/link";
import AnimatedLine from "@/components/AnimatedLine";
import BookingButton from "@/components/BookingButton";
import Reveal from "@/components/Reveal";
import { photos as p } from "../data/photos";

export const metadata = {
  title: "About",
  description: "Meet Malak Omar, a wedding, portrait and event photographer based in Germany.",
};

const STEPS = [
  ["Say hello", "Book a call or a session online, or just send a message. Tell me what you have in mind."],
  ["Plan together", "We pick the place, the time and the light, and talk through the moments that matter to you."],
  ["The shoot", "Relaxed and unhurried. Little posing, lots of real moments."],
  ["Your gallery", "A carefully edited online gallery, ready to download, print and share."],
];

export default function About() {
  return (
    <div className="page">
      <div className="flex flex-col gap-6 mb-16">
        <span className="eyebrow">(About me)</span>
        <AnimatedLine />
      </div>

      <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-20 items-start">
        <h1 className="uppercase font-light leading-[0.85] text-[clamp(4.5rem,15vw,15rem)]">
          Malak
          <br />
          Omar,
        </h1>
        <div className="flex flex-col gap-6 text-lg sm:text-xl text-white/80 leading-relaxed lg:pt-6">
          <Reveal as="p">
            a photographer based in Germany with a love for honest, unposed moments.
            I photograph weddings, portraits, events and fashion, always looking for
            the quiet in-between seconds that tell the real story.
          </Reveal>
          <Reveal as="p" delay={100}>
            My aim is simple: you relax, and I take care of the rest, so the pictures
            feel like you and not like a photoshoot.
          </Reveal>
          <Reveal delay={200} className="flex flex-wrap items-center gap-6 pt-4">
            <BookingButton
              className="bg-accent text-black uppercase font-semibold text-sm tracking-wider px-6 py-3"
              hoverStyle="bg-white text-black"
            >
              Book a session
            </BookingButton>
            <Link href="/portfolio" className="text-sm uppercase tracking-wider text-white/70 hover:text-white">
              See the work →
            </Link>
          </Reveal>
        </div>
      </div>

      <div className="mt-28 lg:mt-40 grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <Reveal className="relative aspect-[2/3] w-full max-w-md border-[6px] border-white bg-white -rotate-2">
          <div className="relative h-full w-full overflow-hidden">
            <Image src={p.coupleBlueDress.src} alt={p.coupleBlueDress.alt} fill sizes="(max-width: 1024px) 90vw, 30vw" placeholder="blur" className="object-cover" />
          </div>
        </Reveal>
        <div className="flex flex-col gap-10">
          <Reveal as="span" className="eyebrow">How it works</Reveal>
          <ol className="flex flex-col">
            {STEPS.map(([title, text], i) => (
              <Reveal as="li" key={title} delay={i * 80} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-white/20 py-6">
                <span className="text-white/40 tabular-nums">0{i + 1}</span>
                <div>
                  <h2 className="text-2xl mb-2">{title}</h2>
                  <p className="text-white/65 leading-relaxed">{text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
