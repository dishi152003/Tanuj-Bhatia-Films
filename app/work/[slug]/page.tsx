import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  SlidersHorizontal,
} from "lucide-react";
import { FILM_PROJECTS } from "../../data/studio";
import { ARCHIVE_PHOTOS } from "../../data/archive";
import { FilmDetailActions } from "../../components/FilmDetailActions";

export function generateStaticParams() {
  return FILM_PROJECTS.map((film) => ({
    slug: film.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const film = FILM_PROJECTS.find((p) => p.id === slug);
  if (!film) {
    return { title: "Film Not Found" };
  }

  return {
    title: film.title,
    description: film.summary,
    openGraph: {
      title: `${film.title} — Tanuj Bhatia Films`,
      description: film.summary,
      images: [
        {
          url: film.image,
          alt: film.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${film.title} — Tanuj Bhatia Films`,
      description: film.summary,
      images: [film.image],
    },
  };
}

export default async function FilmDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = FILM_PROJECTS.findIndex((p) => p.id === slug);
  if (idx === -1) notFound();

  const film = FILM_PROJECTS[idx];
  const prevFilm =
    FILM_PROJECTS[(idx - 1 + FILM_PROJECTS.length) % FILM_PROJECTS.length];
  const nextFilm = FILM_PROJECTS[(idx + 1) % FILM_PROJECTS.length];

  // Show curated related stills for NDA & Operation Maa
  const relatedStills =
    film.id === "nda"
      ? ARCHIVE_PHOTOS.filter((p) => p.category === "NDA").slice(0, 6)
      : [];

  return (
    <main className="min-h-screen w-full bg-[#0b0b0a] text-[#eee9e0] pt-24 md:pt-28 pb-24 px-5 md:px-10 lg:px-14">
      <div className="mx-auto w-full max-w-[1460px]">
        {/* Breadcrumb / Back bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#eee9e0]/10 pb-5">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#eee9e0]/75 uppercase hover:text-[#e6c16a] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to All Films</span>
          </Link>

          <div className="flex items-center gap-5">
            <span className="font-mono text-[9px] tracking-[0.2em] text-[#7c756b] tabular-nums uppercase">
              {film.index} / {String(FILM_PROJECTS.length).padStart(2, "0")} ·{" "}
              {film.take}
            </span>
            <a
              href={film.driveViewUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[9px] tracking-[0.18em] text-[#b48b70] uppercase hover:text-[#e6c16a] transition-colors"
            >
              <span>Open on Drive</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

        {/* Title & Category */}
        <div className="mb-8 max-w-4xl">
          <p className="font-mono text-[10px] tracking-[0.24em] text-[#b48b70] uppercase">
            {film.categoryLabel} · {film.year} · {film.fileSize}
          </p>
          <h1 className="mt-3 font-sans text-[clamp(2.4rem,5.8vw,4.8rem)] font-bold leading-[0.94] tracking-[-0.04em] text-[#f3efe6]">
            {film.title}
          </h1>
        </div>

        {/* Embedded Google Drive Screening Player */}
        <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#eee9e0]/12 bg-black">
          <iframe
            src={film.drivePreviewUrl}
            title={film.title}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            className="h-full w-full border-0"
          />
        </div>

        {/* Synopsis + Credits Grid */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <p className="font-mono text-[10px] tracking-[0.24em] text-[#989186] uppercase">
              Synopsis
            </p>
            <p className="text-[16px] md:text-[18px] font-light leading-[1.7] text-[#cfc8bc] max-w-2xl">
              {film.summary}
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <FilmDetailActions title={film.title} />

              {film.id === "operation-maa" && (
                <Link
                  href="/#colour-suite"
                  className="inline-flex items-center gap-2 rounded-full border border-[#eee9e0]/20 px-5 py-3 font-mono text-[10px] tracking-[0.18em] text-[#eee9e0]/85 uppercase transition-colors hover:border-[#e6c16a] hover:text-[#e6c16a]"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  <span>Compare Raw vs Grade</span>
                </Link>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 border-t border-[#eee9e0]/10 pt-8 lg:border-t-0 lg:pt-0 lg:border-l lg:pl-10">
            <p className="font-mono text-[10px] tracking-[0.24em] text-[#989186] uppercase mb-6">
              Film Details &amp; Credits
            </p>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-6">
              {film.credits.map((credit) => (
                <div key={credit.label}>
                  <dt className="font-mono text-[9px] tracking-[0.18em] text-[#7c756b] uppercase">
                    {credit.label}
                  </dt>
                  <dd className="mt-1.5 text-sm font-light text-[#f3efe6]">
                    {credit.value}
                  </dd>
                </div>
              ))}
              <div>
                <dt className="font-mono text-[9px] tracking-[0.18em] text-[#7c756b] uppercase">
                  Source File
                </dt>
                <dd className="mt-1.5 text-sm font-light text-[#a8a196]">
                  {film.fileName}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[9px] tracking-[0.18em] text-[#7c756b] uppercase">
                  Category
                </dt>
                <dd className="mt-1.5 text-sm font-light text-[#a8a196]">
                  {film.category}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Related NDA Archive Stills */}
        {relatedStills.length > 0 && (
          <div className="mt-20 border-t border-[#eee9e0]/10 pt-12">
            <div className="mb-8 flex items-baseline justify-between gap-4">
              <h2 className="font-mono text-[10px] tracking-[0.26em] text-[#b48b70] uppercase">
                From the Set &amp; Award Wall
              </h2>
              <Link
                href="/#archive"
                className="font-mono text-[9px] tracking-[0.2em] text-[#989186] uppercase hover:text-[#e6c16a] transition-colors"
              >
                Full Archive →
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedStills.map((still) => (
                <div
                  key={still.id}
                  className="overflow-hidden border border-[#eee9e0]/10 bg-[#12110f]"
                >
                  <div className="relative aspect-[16/10] w-full">
                    <Image
                      src={still.src}
                      alt={still.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className={`object-cover ${still.objectPos ?? "object-center"
                        } film-still`}
                    />
                  </div>
                  <p className="p-3.5 text-xs font-light text-[#a8a196]">
                    {still.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Previous / Next Film Navigation */}
        <div className="mt-20 grid grid-cols-1 gap-6 border-t border-[#eee9e0]/10 pt-10 sm:grid-cols-2">
          <Link
            href={`/work/${prevFilm.id}`}
            className="group flex items-center gap-4 text-left"
          >
            <ArrowLeft className="h-4 w-4 text-[#7c756b] transition-transform group-hover:-translate-x-1 group-hover:text-[#e6c16a]" />
            <div>
              <p className="font-mono text-[9px] tracking-[0.2em] text-[#7c756b] uppercase">
                Previous Film
              </p>
              <p className="mt-1 text-lg font-light text-[#f3efe6] group-hover:text-[#e6c16a] transition-colors">
                {prevFilm.title}
              </p>
            </div>
          </Link>

          <Link
            href={`/work/${nextFilm.id}`}
            className="group flex items-center justify-end gap-4 text-right"
          >
            <div>
              <p className="font-mono text-[9px] tracking-[0.2em] text-[#7c756b] uppercase">
                Next Film
              </p>
              <p className="mt-1 text-lg font-light text-[#f3efe6] group-hover:text-[#e6c16a] transition-colors">
                {nextFilm.title}
              </p>
            </div>
            <ArrowRight className="h-4 w-4 text-[#7c756b] transition-transform group-hover:translate-x-1 group-hover:text-[#e6c16a]" />
          </Link>
        </div>
      </div>
    </main>
  );
}
