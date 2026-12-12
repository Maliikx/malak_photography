"use client";
import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import BookingButton from "./BookingButton";
import { CONTACT } from "@/app/data/contact";

const links = [
  { href: "/", key: "home" },
  { href: "/portfolio", key: "portfolio" },
  { href: "/about", key: "about" },
];

const Menu = ({ isMenuOpen, setIsMenuOpen }) => {
  const pathname = usePathname();
  const t = useTranslations();
  const firstLinkRef = useRef(null);

  useEffect(() => {
    if (!isMenuOpen) return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setIsMenuOpen(false);
    window.addEventListener("keydown", onKey);
    firstLinkRef.current?.focus({ preventScroll: true });
    return () => {
      html.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [isMenuOpen, setIsMenuOpen]);

  // Each line slides up from behind a mask, staggered.
  const line = (i) => ({
    className: `block transition-transform duration-700 ease-out-expo ${
      isMenuOpen ? "translate-y-0" : "translate-y-[110%]"
    }`,
    style: { transitionDelay: isMenuOpen ? `${120 + i * 70}ms` : "0ms" },
  });

  return (
    <div
      id="site-menu"
      role="dialog"
      aria-modal="true"
      aria-label={t("nav.label")}
      inert={!isMenuOpen}
      className={`fixed inset-0 z-7 bg-black/70 backdrop-blur-2xl transition-opacity duration-500 ${
        isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <nav className="page h-full flex flex-col justify-between pb-16 sm:pb-24 lg:pb-16">
        <ul className="flex flex-col items-end uppercase text-5xl sm:text-7xl lg:text-8xl leading-[1.05]">
          {links.map(({ href, key }, i) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <li key={href} className="overflow-hidden">
                <Link
                  ref={i === 0 ? firstLinkRef : undefined}
                  href={href}
                  onClick={() => setIsMenuOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`group flex items-baseline gap-3 ${active ? "text-white" : "text-white/55 hover:text-white"} transition-colors`}
                >
                  <span {...line(i)}>
                    <span className="text-xs sm:text-sm align-top mr-2 text-white/40 tabular-nums">
                      0{i + 1}
                    </span>
                    {t(`nav.${key}`)}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex flex-col gap-6">
          <div className="overflow-hidden">
            <span {...line(links.length)}>
              <BookingButton
                className="uppercase text-[clamp(2.5rem,11vw,8rem)] text-accent"
                hoverStyle="text-white"
              >
                {t("common.bookNow")}
              </BookingButton>
            </span>
          </div>
          <ul className="flex flex-col sm:flex-row gap-2 sm:gap-8 text-white/70 text-sm sm:text-base">
            <li><a className="hover:text-white underline-offset-4 hover:underline" href={CONTACT.instagramUrl} target="_blank" rel="noreferrer">Instagram</a></li>
            <li><a className="hover:text-white underline-offset-4 hover:underline" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
            <li><a className="hover:text-white underline-offset-4 hover:underline" href={`tel:${CONTACT.phoneHref}`}>{CONTACT.phone}</a></li>
          </ul>
        </div>
      </nav>
    </div>
  );
};

export default Menu;
