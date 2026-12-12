import { useTranslations } from "next-intl";
import BookingButton from "../BookingButton";
import AnimatedLine from "../AnimatedLine";
import { CONTACT } from "@/app/data/contact";

// Revealed from underneath the page (main scrolls away over it) on screens
// tall enough to show the whole footer; short screens just scroll to it.
const Footer = () => {
  const t = useTranslations();
  return (
    <footer className="relative [@media(min-height:700px)]:sticky bottom-0 min-h-[80svh] bg-accent text-black flex flex-col items-center justify-center gap-10 sm:gap-12 px-5 sm:px-10 lg:px-28 pt-24 pb-16 sm:pb-20">
      <h2 className="text-center uppercase leading-[0.95] text-[clamp(2rem,7vw,7.5rem)] text-balance select-none">
        {t("footer.line1")} <span className="font-bold">{t("footer.line2")}</span>
      </h2>

      <BookingButton
        className="bg-black text-white uppercase font-bold text-2xl sm:text-4xl px-10 py-5 rounded-2xl"
        hoverStyle="bg-white text-black rounded-2xl"
      >
        {t("common.bookNow")}
      </BookingButton>

      <AnimatedLine />

      <ul className="w-full grid gap-3 text-base sm:text-lg lg:grid-cols-3">
        <li className="lg:text-left">
          <span className="font-bold">{t("footer.instagram")} </span>
          <a className="underline-offset-4 hover:underline" href={CONTACT.instagramUrl} target="_blank" rel="noreferrer">
            {CONTACT.instagram}
          </a>
        </li>
        <li className="lg:text-center">
          <span className="font-bold">{t("footer.phone")} </span>
          <a className="underline-offset-4 hover:underline" href={`tel:${CONTACT.phoneHref}`}>{CONTACT.phone}</a>
        </li>
        <li className="lg:text-right break-words">
          <span className="font-bold">{t("footer.email")} </span>
          <a className="underline-offset-4 hover:underline" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        </li>
      </ul>

      <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-2 text-xs opacity-70">
        <p>© {new Date().getFullYear()} Malak Photography</p>
        <p>
          {t("footer.credit")}{" "}
          <a
            href="https://maliikx-dev.vercel.app"
            target="_blank"
            rel="noopener"
            className="font-semibold underline underline-offset-2 hover:opacity-100"
          >
            Maliikx-dev
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
