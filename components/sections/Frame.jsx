"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Menu from "../Menu";
import MalaksLogo from "./MalaksLogo";
import { isAppReady, onAppReady } from "@/lib/appReady";

gsap.registerPlugin(ScrollTrigger);

const LOGO_RATIO = 44.85 / 22.27; // viewBox width / height

// Where the logo lives: big in the middle of the screen, or small in the corner.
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
  const tweenRef = useRef(null);
  const firstRun = useRef(true);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const el = logoRef.current;
    const wasFirst = firstRun.current;
    firstRun.current = false;

    // Convert the server-rendered "centred" CSS into equivalent GSAP values
    // in the same frame, so nothing visibly jumps.
    if (el.dataset.centered === "true") {
      el.removeAttribute("data-centered");
      gsap.set(el, logoMetrics().center);
    }

    tweenRef.current?.scrollTrigger?.kill();
    tweenRef.current?.kill();
    tweenRef.current = null;

    const attachScroll = () => {
      // Home: scrolling shrinks the logo from the centre into the corner.
      tweenRef.current = gsap.fromTo(
        el,
        { x: () => logoMetrics().center.x, y: () => logoMetrics().center.y, width: () => logoMetrics().center.width },
        {
          x: 0,
          y: 0,
          width: () => logoMetrics().corner.width,
          ease: "power1.inOut",
          immediateRender: false,
          scrollTrigger: {
            start: 0,
            end: () => window.innerHeight * 0.8,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        }
      );
    };

    let cleanup = () => {};
    if (isHome) {
      if (wasFirst) {
        gsap.set(el, logoMetrics().center);
        attachScroll();
        ScrollTrigger.refresh();
      } else {
        gsap.to(el, {
          ...logoMetrics().center,
          duration: 0.9,
          ease: "expo.inOut",
          onComplete: attachScroll,
        });
      }
    } else {
      const toCorner = () =>
        gsap.to(el, { ...logoMetrics().corner, duration: wasFirst ? 1.1 : 0.7, ease: "expo.inOut" });
      if (wasFirst && !isAppReady()) {
        gsap.set(el, logoMetrics().center);
        cleanup = onAppReady(toCorner);
      } else {
        toCorner();
      }
      const onResize = () => gsap.set(el, logoMetrics().corner);
      window.addEventListener("resize", onResize);
      const prev = cleanup;
      cleanup = () => {
        prev();
        window.removeEventListener("resize", onResize);
      };
    }
    return cleanup;
  }, [isHome]);

  // Close the menu whenever the route changes.
  useEffect(() => setIsMenuOpen(false), [pathname]);

  return (
    <>
      <Menu isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      <button
        type="button"
        onClick={() => setIsMenuOpen((o) => !o)}
        aria-expanded={isMenuOpen}
        aria-controls="site-menu"
        className={`fixed z-8 top-3 right-3 sm:top-5 sm:right-5 w-16 h-12 sm:w-20 sm:h-20 border-r-3 border-t-3 border-white flex items-center justify-center text-sm sm:text-base cursor-pointer transition-colors duration-300 ${
          isMenuOpen ? "bg-white text-black" : "hover:bg-white/10"
        }`}
      >
        {isMenuOpen ? "Close" : "Menu"}
      </button>

      <div className="fixed z-6 inset-0 pointer-events-none">
        <div ref={logoRef} className="site-logo" data-centered="true">
          <MalaksLogo />
        </div>

        <Link
          href="/"
          aria-label="Malak Photography, home"
          className="fixed top-3 left-3 sm:top-5 sm:left-5 w-32 h-16 sm:w-44 sm:h-20 pointer-events-auto"
        />

        <div className={`${corner} top-3 left-3 sm:top-5 sm:left-5 border-l-3 border-t-3`} />
        <div className={`${corner} bottom-3 right-3 sm:bottom-5 sm:right-5 border-r-3 border-b-3`} />
        <div
          className={`${corner} bottom-3 left-3 sm:bottom-5 sm:left-5 border-l-3 border-b-3 flex items-center pl-2 sm:pl-3 text-[10px] sm:text-xs leading-tight mix-blend-difference`}
        >
          Based in Germany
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
