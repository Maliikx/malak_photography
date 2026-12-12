import { Inter } from "next/font/google";
import "./globals.css";
import Frame from "@/components/sections/Frame";
import Footer from "@/components/sections/Footer";
import Preloader from "@/components/Preloader";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata = {
  metadataBase: new URL("https://malak-photography.vercel.app"),
  title: {
    default: "Malak Photography — Wedding & Portrait Photographer in Germany",
    template: "%s — Malak Photography",
  },
  description:
    "Malak Omar is a photographer based in Germany capturing weddings, portraits, events and fashion with a natural, documentary style. Book your session online.",
  openGraph: {
    type: "website",
    siteName: "Malak Photography",
    locale: "en_US",
  },
};

export const viewport = {
  themeColor: "#000000",
};

// Runs before first paint: if the intro already played in this tab session,
// hide the preloader immediately instead of flashing it.
const introScript = `try{if(sessionStorage.getItem('mp-intro-seen')==='1')document.documentElement.classList.add('intro-seen')}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body className={`${inter.className} antialiased`}>
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:top-4 focus:left-1/2 focus:-translate-x-1/2 focus:bg-white focus:text-black focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <Preloader />
        <Frame />
        <main id="content" className="relative z-5 bg-black min-h-svh">
          {/* Soft fade under the fixed header; lives in <main> so it never covers the footer */}
          <div aria-hidden="true" className="sticky top-0 z-10 -mb-24 sm:-mb-28 h-24 sm:h-28 bg-gradient-to-b from-black/80 to-transparent pointer-events-none" />
          {children}
          <p className="py-20 sm:py-28 text-center eyebrow">
            Scroll to book <span aria-hidden="true">↓</span>
          </p>
        </main>
        <Footer />
      </body>
    </html>
  );
}
