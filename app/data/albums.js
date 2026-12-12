import albums from "./albums.generated";

// Order the filter buttons follow; other category folders are appended.
const KNOWN = ["weddings", "portraits", "events", "fashion", "commercial"];
const used = [...new Set(albums.map((a) => a.category).filter(Boolean))];

export const categories = ["all", ...KNOWN.filter((c) => used.includes(c)), ...used.filter((c) => !KNOWN.includes(c))];

export const getAlbum = (slug) => albums.find((a) => a.slug === slug);

export default albums;
