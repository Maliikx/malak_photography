import { photos as p } from "./photos";

// Portfolio albums. `cover` is shown on the portfolio page,
// `images` is the full album (the first 5 also form the preview strip).
const sessions = [
  {
    id: "Amal-and-Maher",
    title: "Amal & Maher",
    category: "weddings",
    cover: p.wed1,
    images: [p.wed2, p.wed4, p.wed1, p.wed3, p.wed5, p.wed6, p.wed7],
  },
  {
    id: "Sunny-day",
    title: "Sunny day",
    category: "commercial",
    cover: p.opt2,
    images: [p.opt2, p.port1, p.portraits, p.port2, p.opt1, p.opt4, p.opt3],
  },
  {
    id: "4th-of-july",
    title: "4th of July",
    category: "fashion",
    cover: p.portraits,
    images: [p.portraits, p.fashion, p.port1, p.opt3, p.port2, p.nightTram, p.nightRain],
  },
  {
    id: "Coffee-with-Cassie",
    title: "Coffee with Cassie",
    category: "portraits",
    cover: p.port1,
    images: [p.port1, p.portraits, p.opt2, p.opt3, p.port2, p.barShelf, p.littleGentleman],
  },
  {
    id: "Caravan",
    title: "Caravan",
    category: "portraits",
    cover: p.port2,
    images: [p.port2, p.portraits, p.port1, p.coupleBlueDress, p.opt3, p.fashion, p.opt4],
  },
];

export const categories = ["all", ...new Set(sessions.map((s) => s.category))];

export const getSession = (id) => sessions.find((s) => s.id === id);

export default sessions;
