import { Suspense } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageAlternates } from "@/i18n/alternates";
import PortfolioList from "./PortfolioList";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "portfolio" });
  return { title: t("metaTitle"), description: t("metaDescription"), alternates: pageAlternates(locale, "/portfolio") };
}

export default async function PortfolioPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <div className="page">
      <Suspense>
        <PortfolioList />
      </Suspense>
    </div>
  );
}
