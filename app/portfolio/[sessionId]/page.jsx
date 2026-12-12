import Link from "next/link";
import { notFound } from "next/navigation";
import sessions, { getSession } from "../../data/sessions";
import AlbumGallery from "./AlbumGallery";
import AnimatedLine from "@/components/AnimatedLine";

export const dynamicParams = false;

export function generateStaticParams() {
  return sessions.map((s) => ({ sessionId: s.id }));
}

export async function generateMetadata({ params }) {
  const { sessionId } = await params;
  const session = getSession(sessionId);
  if (!session) return {};
  return {
    title: session.title,
    description: `${session.title}: a ${session.category} session by Malak Photography.`,
    openGraph: { images: [session.cover.src.src] },
  };
}

export default async function SessionPage({ params }) {
  const { sessionId } = await params;
  const session = getSession(sessionId);
  if (!session) notFound();

  const i = sessions.indexOf(session);
  const prev = sessions[(i - 1 + sessions.length) % sessions.length];
  const next = sessions[(i + 1) % sessions.length];

  return (
    <div className="page">
      <header className="flex flex-col gap-6 mb-14 lg:mb-20">
        <Link href="/portfolio" className="eyebrow hover:text-white w-fit">
          ← All work
        </Link>
        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-light uppercase leading-none">{session.title}</h1>
        <p className="text-xs uppercase tracking-[0.18em] text-white/55">
          {session.category} · {session.images.length} photos
        </p>
        <AnimatedLine />
      </header>

      <AlbumGallery images={session.images} title={session.title} />

      <nav aria-label="More albums" className="mt-24 grid grid-cols-2 gap-6 border-t border-white/20 pt-8">
        <Link href={`/portfolio/${prev.id}`} className="group flex flex-col gap-1">
          <span className="eyebrow">← Previous</span>
          <span className="text-xl sm:text-3xl uppercase group-hover:text-accent transition-colors">{prev.title}</span>
        </Link>
        <Link href={`/portfolio/${next.id}`} className="group flex flex-col gap-1 items-end text-right">
          <span className="eyebrow">Next →</span>
          <span className="text-xl sm:text-3xl uppercase group-hover:text-accent transition-colors">{next.title}</span>
        </Link>
      </nav>
    </div>
  );
}
