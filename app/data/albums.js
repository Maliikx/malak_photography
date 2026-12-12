import albums from "./albums.generated";

// Order the filter buttons follow; unknown categories are appended.
const KNOWN = ["weddings", "portraits", "events", "fashion", "commercial"];

export const categories = [
  "all",
  ...KNOWN.filter((c) => albums.some((a) => a.category === c)),
  ...[...new Set(albums.map((a) => a.category))].filter((c) => !KNOWN.includes(c)),
];

export const getAlbum = (slug) => albums.find((a) => a.slug === slug);

export default albums;
