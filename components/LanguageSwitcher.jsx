"use client";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

// "DE / EN" toggle. Keeps the current page and query (e.g. ?category=weddings).
export default function LanguageSwitcher({ className = "" }) {
  const locale = useLocale();
  const t = useTranslations("common");
  const pathname = usePathname();
  const router = useRouter();

  const go = (next) => {
    if (next === locale) return;
    router.replace(pathname + window.location.search, { locale: next, scroll: false });
  };

  return (
    <div role="group" aria-label={t("language")} className={`flex items-center gap-1 text-xs uppercase tracking-wider ${className}`}>
      {routing.locales.map((l, i) => (
        <span key={l} className="flex items-center gap-1">
          {i > 0 && <span aria-hidden="true" className="text-white/30">/</span>}
          <button
            type="button"
            lang={l}
            onClick={() => go(l)}
            aria-pressed={l === locale}
            aria-label={l === locale ? l.toUpperCase() : t("switchTo")}
            className={`px-1 py-1 cursor-pointer transition-colors ${l === locale ? "text-white" : "text-white/45 hover:text-white"}`}
          >
            {l}
          </button>
        </span>
      ))}
    </div>
  );
}
