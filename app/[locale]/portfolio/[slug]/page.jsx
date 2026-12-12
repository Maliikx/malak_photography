import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { pageAlternates } from "@/i18n/alternates";
import albums, { getAlbum } from "@/app/data/albums";
import AlbumGallery from "./AlbumGallery";
import AnimatedLine from "@/components/AnimatedLine";

export const dynamicParams = false;

// Known categories are translated; other category folders show their name.
const categoryLabel = (t, c) =>
  !c ? null : t.has(`categories.${c}`) ? t(`categories.${c}`) : c.replace(/[-_]+/g, " ");

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => albums.map((a) => ({ locale, slug: a.slug })));
}

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const album = getAlbum(slug);
  if (!album) return {};
  const t = await getTranslations({ locale });
  const category = categoryLabel(t, album.category);
  return {
    title: album.title,
    description: category ? t("album.metaDescription", { title: album.title, category }) : t("portfolio.metaDescription"),
    alternates: pageAlternates(locale, `/portfolio/${slug}`),
    openGraph: { images: [album.cover.src] },
  };
}

export default async function AlbumPage({ params }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const album = getAlbum(slug);
  if (!album) notFound();
  const t = await getTranslations();
  const category = categoryLabel(t, album.category);

  const i = albums.indexOf(album);
  const prev = albums[(i - 1 + albums.length) % albums.length];
  const next = albums[(i + 1) % albums.length];

  return (
    <div className="page">
      <header className="flex flex-col gap-6 mb-14 lg:mb-20">
        <Link href="/portfolio" className="eyebrow hover:text-white w-fit">
          ← {t("album.back")}
        </Link>
        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-light uppercase leading-none">{album.title}</h1>
        <p className="text-xs uppercase tracking-[0.18em] text-white/55">
          {category && `${category} · `}
          {t("portfolio.photos", { count: album.images.length })}
        </p>
        <AnimatedLine />
      </header>

      <AlbumGallery images={album.images} title={album.title} />

      {albums.length > 1 && (
        <nav aria-label={t("album.more")} className="mt-24 grid grid-cols-2 gap-6 border-t border-white/20 pt-8">
          <Link href={`/portfolio/${prev.slug}`} className="group flex flex-col gap-1">
            <span className="eyebrow">← {t("album.previous")}</span>
            <span className="text-xl sm:text-3xl uppercase group-hover:text-accent transition-colors">{prev.title}</span>
          </Link>
          <Link href={`/portfolio/${next.slug}`} className="group flex flex-col gap-1 items-end text-right">
            <span className="eyebrow">{t("album.next")} →</span>
            <span className="text-xl sm:text-3xl uppercase group-hover:text-accent transition-colors">{next.title}</span>
          </Link>
        </nav>
      )}
    </div>
  );
}
