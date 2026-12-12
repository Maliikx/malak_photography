// Central photo registry.
// Static imports give Next.js the real width/height and a tiny blurred
// placeholder (blurDataURL) for every image at build time, and the files are
// served from /_next/static with immutable caching.
import coupleBlueDress from "@/assets/photos/couple-blue-dress.jpeg";
import fashion from "@/assets/photos/fashion.jpeg";
import opt1 from "@/assets/photos/opt1.jpeg";
import opt2 from "@/assets/photos/opt2.jpeg";
import opt3 from "@/assets/photos/opt3.jpeg";
import opt4 from "@/assets/photos/opt4.jpeg";
import port2 from "@/assets/photos/port2.jpeg";
import portraits from "@/assets/photos/portraits.jpeg";
import wed1 from "@/assets/photos/wed1.jpeg";
import wed3 from "@/assets/photos/wed3.jpeg";
import wed4 from "@/assets/photos/wed4.jpeg";
import wed6 from "@/assets/photos/wed6.jpeg";
import wed7 from "@/assets/photos/wed7.jpeg";

// Site imagery (hero, services, about). Alt texts live in messages/*.json under "alt".
// Portfolio albums come from assets/albums instead (see app/data/albums.js).
export const photos = {
  coupleBlueDress: coupleBlueDress,
  fashion: fashion,
  opt1: opt1,
  opt2: opt2,
  opt3: opt3,
  opt4: opt4,
  port2: port2,
  portraits: portraits,
  wed1: wed1,
  wed3: wed3,
  wed4: wed4,
  wed6: wed6,
  wed7: wed7,
};

// `sizes` strings shared by the components and the preloader so that
// warmed-up URLs are exactly the ones the page later asks for.
export const SIZES = {
  hero: "(max-width: 768px) 80vw, 40vh",
  heroBg: "10vw",
  stack: "(max-width: 768px) 85vw, 40vw",
  card: "(max-width: 640px) 70vw, (max-width: 1024px) 30vw, 22vw",
  strip: "(max-width: 640px) 60vw, (max-width: 1024px) 35vw, 22vw",
  album: "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
};
