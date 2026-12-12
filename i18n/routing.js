import { defineRouting } from "next-intl/routing";

// German is the default and lives at "/"; English at "/en".
// On a first visit the browser language decides (Accept-Language);
// a language picked with the switcher is remembered in a cookie.
export const routing = defineRouting({
  locales: ["de", "en"],
  defaultLocale: "de",
  localePrefix: "as-needed",
});
