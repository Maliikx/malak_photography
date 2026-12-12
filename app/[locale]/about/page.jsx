import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { pageAlternates } from "@/i18n/alternates";
import AnimatedLine from "@/components/AnimatedLine";
import BookingButton from "@/components/BookingButton";
import Reveal from "@/components/Reveal";
import HowItWorks from "./HowItWorks";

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

      <HowItWorks />
    </div>
  );
}
