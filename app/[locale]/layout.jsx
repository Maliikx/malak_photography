import { Inter } from "next/font/google";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import "../globals.css";
import { routing } from "@/i18n/routing";
import { pageAlternates } from "@/i18n/alternates";
import Frame from "@/components/sections/Frame";
import Footer from "@/components/sections/Footer";
import Preloader from "@/components/Preloader";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    metadataBase: new URL("https://malak-photography.vercel.app"),
    title: { default: t("title"), template: "%s — Malak Photography" },
    description: t("description"),
    alternates: pageAlternates(locale, "/"),
    openGraph: { type: "website", siteName: "Malak Photography", locale: t("ogLocale") },
  };
}

export const viewport = { themeColor: "#000000" };

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("common");

  return (
    <html lang={locale}>
      <body className={`${inter.className} antialiased`}>
        <NextIntlClientProvider>
          <a
            href="#content"
            className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:top-4 focus:left-1/2 focus:-translate-x-1/2 focus:bg-white focus:text-black focus:px-4 focus:py-2"
          >
            {t("skip")}
          </a>
          <Preloader />
          <Frame />
          <main id="content" className="relative z-5 bg-black min-h-svh">
            {/* Soft fade under the fixed header; lives in <main> so it never covers the footer */}
            <div aria-hidden="true" className="sticky top-0 z-10 -mb-24 sm:-mb-28 h-24 sm:h-28 bg-gradient-to-b from-black/80 to-transparent pointer-events-none" />
            {children}
            <p className="py-20 sm:py-28 text-center eyebrow">
              {t("scrollToBook")} <span aria-hidden="true">↓</span>
            </p>
          </main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
