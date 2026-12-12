# Malak Photography

Portfolio site for Malak Omar, photographer in Germany. Next.js 15 (App Router), Tailwind CSS 4, GSAP, next-intl.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Adding a portfolio album

Drop a folder of photos into `assets/albums/<category>/<Album-Name>/`; see
[`assets/albums/README.md`](assets/albums/README.md). The folder name becomes the album title
(`Coffee-with-Cassie` → "Coffee with Cassie"). Albums are picked up automatically by
`scripts/generate-albums.mjs`, which runs before every `dev` and `build`.

## Languages

German is the default (`/`), English lives at `/en`. First-time visitors get their browser language;
the DE / EN switch is remembered. All text is in `messages/de.json` and `messages/en.json`
(German uses "Sie").

## Booking

The "Book" buttons open the Cal.com pop-up for `malak-photography/photo-session`
(`app/data/contact.js`).
