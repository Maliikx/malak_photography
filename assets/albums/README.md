# Adding a portfolio album

**Put a folder of photos in here, commit, push. That's it.**
Vercel rebuilds the site and the album appears on the portfolio page (German and English).

```
assets/albums/
  weddings/                  <- category folder (optional): becomes a filter button
    Amal-&-Maher/            <- album folder: the name is the album title
      IMG_0001.jpg
      IMG_0002.jpg
      cover.jpg              <- optional: cover photo shown first on the portfolio page
  Hochzeit-Müller/           <- an album can also sit here directly, without a category
```

## Naming
- The folder name becomes the title, dashes and underscores become spaces:
  `Coffee-with-Cassie` → "Coffee with Cassie". Spaces, `&` and umlauts are fine.
- Want to control the order? Start folder names with a number: `01_Amal-&-Maher`, `02_Caravan`.
  The number is hidden on the site.
- Photos appear in file-name order (`IMG_0001`, `IMG_0002`, …).

## Categories
`weddings`, `portraits`, `events`, `fashion`, `commercial` are translated on the German site
(Hochzeiten, Porträts, Events, Mode, Business). Any other category folder works too and is shown by its name.

## Photos
- JPG, PNG, WebP, AVIF and TIFF all work, straight from the camera or Lightroom.
  The build rotates them the right way up, resizes them for the web and creates the small versions,
  so you don't need to resize anything yourself.
- **iPhone HEIC photos are not supported**: export them as JPG (on the iPhone: Settings → Camera → Formats → "Most Compatible",
  or export as JPG from Photos/Lightroom).
- A photo that can't be read is skipped (the rest of the album still goes live) and listed in the
  Vercel build log under `[albums] ⚠`.
- Tip: exporting at about 2500 px on the long side keeps the GitHub repository small. Larger files work, they just take up more space.

## Removing or renaming
Delete or rename the folder and push. The old album disappears automatically.
Note: renaming an album changes its web address (`/portfolio/amal-and-maher`).

## Working locally
`npm run dev` prepares the albums when it starts. If you add a folder while it is running,
run `npm run albums` (or restart `npm run dev`).
