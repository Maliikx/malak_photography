import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations();
  return (
    <div className="page min-h-[70svh] flex flex-col items-start justify-center gap-6">
      <span className="eyebrow">(404)</span>
      <h1 className="text-5xl sm:text-7xl font-light">{t("notFound.title")}</h1>
      <p className="text-white/70">{t("notFound.text")}</p>
      <Link href="/portfolio" className="border border-white px-5 py-3 uppercase text-sm tracking-wider hover:bg-white hover:text-black transition-colors">
        {t("common.seeWork")} →
      </Link>
    </div>
  );
}
