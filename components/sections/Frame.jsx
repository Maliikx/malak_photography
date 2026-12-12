"use client";
import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import LanguageSwitcher from "../LanguageSwitcher";
import gsap from "gsap";
import Menu from "../Menu";
import MalaksLogo from "./MalaksLogo";
import { isAppReady, onAppReady } from "@/lib/appReady";

const LOGO_RATIO = 44.85 / 22.27; // viewBox width / height

// Where the logo lives: big in the middle of the screen (intro), or small in the corner.
function logoMetrics() {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const small = vw < 640;
  const base = small ? 110 : 150;
  const offset = small ? 20 : 30;
  const big = Math.min(760, vw * 0.8);
  return {
    corner: { x: 0, y: 0, width: base },
    center: {
      x: (vw - big) / 2 - offset,
      y: (vh - big / LOGO_RATIO) / 2 - offset,
      width: big,
    },
  };
}

const corner = "fixed w-12 h-12 sm:w-20 sm:h-20 border-white pointer-events-none";

function Frame() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const logoRef = useRef(null);
  const pathname = usePathname();
  const t = useTranslations("common");

  // The signature starts big in the centre (it is the loading screen's logo),
  // then flies into the corner the moment loading finishes, on every page.
  useEffect(() => {
    const el = logoRef.current;
    // Every full page load plays the intro; client-side navigation keeps the frame mounted.
    const intro = !isAppReady();

    // Swap the server-rendered centred CSS for equivalent GSAP values.
    el.removeAttribute("data-centered");
    const toCorner = () =>
      gsap.to(el, { ...logoMetrics().corner, duration: 1.1, ease: "expo.inOut" });

    let off = () => {};
    if (intro) {
      gsap.set(el, logoMetrics().center);
      off = onAppReady(toCorner);
    } else {
      gsap.set(el, logoMetrics().corner);
    }

    const onResize = () => isAppReady() && gsap.set(el, logoMetrics().corner);
    window.addEventListener("resize", onResize);
    return () => {
      off();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // Close the menu whenever the route changes.
  useEffect(() => setIsMenuOpen(false), [pathname]);

  return (
    <>
      <Menu isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      <div className="fixed z-8 top-3 right-3 sm:top-5 sm:right-5 flex items-stretch gap-2 sm:gap-4">
        <LanguageSwitcher />
        <button
          type="button"
          onClick={() => setIsMenuOpen((o) => !o)}
          aria-expanded={isMenuOpen}
          aria-controls="site-menu"
          className={`min-w-16 px-2 h-12 sm:min-w-20 sm:h-20 border-r-3 border-t-3 border-white flex items-center justify-center text-sm sm:text-base cursor-pointer transition-colors duration-300 ${
            isMenuOpen ? "bg-white text-black" : "hover:bg-white/10"
          }`}
        >
          {isMenuOpen ? t("close") : t("menu")}
        </button>
      </div>

      <div className="fixed z-6 inset-0 pointer-events-none">
        <div ref={logoRef} className="site-logo" data-centered="true">
          <MalaksLogo />
        </div>

        <Link
          href="/"
          aria-label={t("home")}
          className="fixed top-3 left-3 sm:top-5 sm:left-5 w-32 h-16 sm:w-44 sm:h-20 pointer-events-auto"
        />

        <div className={`${corner} top-3 left-3 sm:top-5 sm:left-5 border-l-3 border-t-3`} />
        <div className={`${corner} bottom-3 right-3 sm:bottom-5 sm:right-5 border-r-3 border-b-3`} />
        <div
          className={`${corner} bottom-3 left-3 sm:bottom-5 sm:left-5 border-l-3 border-b-3 flex items-center pl-2 sm:pl-3 text-[10px] sm:text-xs leading-tight mix-blend-difference`}
        >
          {t("basedIn")}
        </div>
        <div className="hidden sm:flex fixed bottom-4 inset-x-0 justify-center text-sm mix-blend-difference">
          <span>
            <span className="font-black">Photo</span>graphy
          </span>
        </div>
      </div>
    </>
  );
}

export default Frame;
