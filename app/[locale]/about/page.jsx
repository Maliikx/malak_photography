import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { pageAlternates } from "@/i18n/alternates";
import AnimatedLine from "@/components/AnimatedLine";
import BookingButton from "@/components/BookingButton";
import Reveal from "@/components/Reveal";
import { photos as p } from "@/app/data/photos";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });
  return { title: t("metaTitle"), description: t("metaDescription"), alternates: pageAlternates(locale, "/about") };
}

export default async function About({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();

  return (
    <div className="page">
      <div className="flex flex-col gap-6 mb-16">
        <span className="eyebrow">{t("about.eyebrow")}</span>
        <AnimatedLine />
      </div>

      <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-20 items-start">
        <h1 className="uppercase font-light leading-[0.85] text-[clamp(4.5rem,15vw,15rem)]">
          Malak
          <br />
          Omar,
        </h1>
        <div className="flex flex-col gap-6 text-lg sm:text-xl text-white/80 leading-relaxed lg:pt-6">
          <Reveal as="p">{t("about.p1")}</Reveal>
          <Reveal as="p" delay={100}>{t("about.p2")}</Reveal>
          <Reveal delay={200} className="flex flex-wrap items-center gap-6 pt-4">
            <BookingButton
              className="bg-accent text-black uppercase font-semibold text-sm tracking-wider px-6 py-3"
              hoverStyle="bg-white text-black"
            >
              {t("common.bookSession")}
            </BookingButton>
            <Link href="/portfolio" className="text-sm uppercase tracking-wider text-white/70 hover:text-white">
              {t("common.seeWork")} →
            </Link>
          </Reveal>
        </div>
      </div>

      <div className="mt-28 lg:mt-40 grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <Reveal className="relative aspect-[2/3] w-full max-w-md border-[6px] border-white bg-white -rotate-2">
          <div className="relative h-full w-full overflow-hidden">
            <Image src={p.coupleBlueDress} alt={t("alt.coupleBlueDress")} fill sizes="(max-width: 1024px) 90vw, 30vw" placeholder="blur" className="object-cover" />
          </div>
        </Reveal>
        <div className="flex flex-col gap-10">
          <Reveal as="span" className="eyebrow">{t("about.how")}</Reveal>
          <ol className="flex flex-col">
            {["1", "2", "3", "4"].map((n, i) => (
              <Reveal as="li" key={n} delay={i * 80} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-white/20 py-6">
                <span className="text-white/40 tabular-nums">0{n}</span>
                <div>
                  <h2 className="text-2xl mb-2">{t(`about.steps.${n}.title`)}</h2>
                  <p className="text-white/65 leading-relaxed">{t(`about.steps.${n}.text`)}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
