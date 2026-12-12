import { routing } from "./routing";

const href = (locale, path) =>
  locale === routing.defaultLocale ? path : `/${locale}${path === "/" ? "" : path}`;

// canonical + hreflang links for a page, e.g. pageAlternates("en", "/portfolio")
export function pageAlternates(locale, path) {
  return {
    canonical: href(locale, path),
    languages: {
      ...Object.fromEntries(routing.locales.map((l) => [l, href(l, path)])),
      "x-default": href(routing.defaultLocale, path),
    },
  };
}
