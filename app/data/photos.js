// Central photo registry.
// Static imports give Next.js the real width/height and a tiny blurred
// placeholder (blurDataURL) for every image at build time, and the files are
// served from /_next/static with immutable caching.
import nightRain from "@/assets/photos/night-rain.jpeg";
import barShelf from "@/assets/photos/bar-shelf.jpeg";
import littleGentleman from "@/assets/photos/little-gentleman.jpeg";
import coupleBlueDress from "@/assets/photos/couple-blue-dress.jpeg";
import nightTram from "@/assets/photos/night-tram.jpeg";
import fashion from "@/assets/photos/fashion.jpeg";
import opt1 from "@/assets/photos/opt1.jpeg";
import opt2 from "@/assets/photos/opt2.jpeg";
import opt3 from "@/assets/photos/opt3.jpeg";
import opt4 from "@/assets/photos/opt4.jpeg";
import port1 from "@/assets/photos/port1.jpeg";
import port2 from "@/assets/photos/port2.jpeg";
import portraits from "@/assets/photos/portraits.jpeg";
import wed1 from "@/assets/photos/wed1.jpeg";
import wed2 from "@/assets/photos/wed2.jpeg";
import wed3 from "@/assets/photos/wed3.jpeg";
import wed4 from "@/assets/photos/wed4.jpeg";
import wed5 from "@/assets/photos/wed5.jpeg";
import wed6 from "@/assets/photos/wed6.jpeg";
import wed7 from "@/assets/photos/wed7.jpeg";

const photo = (src, alt) => ({ src, alt });

export const photos = {
  nightRain: photo(nightRain, "Car headlights cutting through rain on a dark street"),
  barShelf: photo(barShelf, "Warmly lit wooden shelf lined with bottles"),
  littleGentleman: photo(littleGentleman, "Little boy in a grey waistcoat and bow tie"),
  coupleBlueDress: photo(coupleBlueDress, "Couple posing, she wears a long blue dress"),
  nightTram: photo(nightTram, "Tram arriving at a rainy station at night"),
  fashion: photo(fashion, "Woman in a camel coat at a lit-up Christmas market"),
  opt1: photo(opt1, "Small bouquet on a café table"),
  opt2: photo(opt2, "Orange roses in a glass vase by the window"),
  opt3: photo(opt3, "Couple wrapped in a blanket, embracing"),
  opt4: photo(opt4, "Glasses hanging above a festive bar"),
  port1: photo(port1, "Black-and-white portrait in a café"),
  port2: photo(port2, "Red-haired woman in a scarf looking up"),
  portraits: photo(portraits, "Young man in a green jacket and cap on a city street"),
  wed1: photo(wed1, "Bride's hands holding a bouquet behind the groom's back"),
  wed2: photo(wed2, "Bride embracing the groom from behind"),
  wed3: photo(wed3, "Bride holding her bouquet and heels"),
  wed4: photo(wed4, "Smiling bride and groom, cheek to cheek"),
  wed5: photo(wed5, "Bride and groom walking hand in hand through a park"),
  wed6: photo(wed6, "Bride and groom foreheads together"),
  wed7: photo(wed7, "Groom holding the bride close in the forest"),
};

// `sizes` strings shared by the components and the preloader so that
// warmed-up URLs are exactly the ones the page later asks for.
export const SIZES = {
  hero: "(max-width: 768px) 80vw, 40vh",
  heroBg: "10vw",
  stack: "(max-width: 768px) 85vw, 40vw",
  card: "(max-width: 640px) 70vw, (max-width: 1024px) 30vw, 22vw",
  strip: "(max-width: 768px) 60vw, 20vw",
  album: "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
};
