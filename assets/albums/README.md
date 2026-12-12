# Portfolio albums

Every folder here becomes an album on the portfolio page, automatically.

```
assets/albums/
  weddings/              <- category (used for the filter buttons)
    Amal-&-Maher/        <- album: the folder name is the title ("Amal & Maher")
      01.jpg             <- photos, shown in file-name order
      02.jpg
      cover.jpg          <- optional: used as the cover photo
```

- Dashes and underscores in folder names become spaces: `Coffee-with-Cassie` → "Coffee with Cassie".
- Known categories (translated on the German site): `weddings`, `portraits`, `events`, `fashion`, `commercial`.
  Any other category folder works too; it is shown with its folder name.
- Supported formats: .jpg .jpeg .png .webp .avif. Export photos at around 2000–2500 px on the long side;
  the site creates smaller versions automatically.
- Name files with leading numbers (`01`, `02`, …) to control the order.
