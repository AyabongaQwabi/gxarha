import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { Button } from "@/components/ui/button";
export function FeaturedRelease() {
  const featured = siteConfig.albums.find((a) => a.featured) ?? siteConfig.albums[1];

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 lg:px-6">
      <h2 className="section-title mb-10 text-2xl tracking-widest text-gxarha-red">
        Featured Release
      </h2>
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div className="relative aspect-square max-w-md overflow-hidden border border-gxarha-red/30">
          <Image
            src={featured.cover}
            alt={featured.title}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 400px"
            priority
          />
        </div>
        <div className="space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-gxarha-red">
            {featured.type}
          </span>
          <h3 className="section-title text-3xl text-white md:text-4xl">
            {featured.title}
          </h3>
          {"producer" in featured && featured.producer && (
            <p className="text-sm text-gxarha-muted">{featured.producer}</p>
          )}
          {"description" in featured && featured.description && (
            <p className="text-sm leading-relaxed text-white/70">{featured.description}</p>
          )}
          <div className="flex flex-wrap gap-3 pt-2">
            <Button href={siteConfig.social.spotify} external className="gap-2">
              <Play className="h-4 w-4 fill-current" />
              Play Now
            </Button>
            <Button href={siteConfig.social.spotify} external variant="outline">
              Listen on Spotify
            </Button>
            <Button href={siteConfig.social.youtube} external variant="outline">
              Watch on YouTube
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AlbumGrid() {
  return (
    <section className="bg-gxarha-gray py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="mb-10 flex items-center justify-between gap-4">
          <h2 className="section-title text-2xl tracking-widest text-gxarha-red">
            All Projects
          </h2>
          <Link
            href={siteConfig.social.spotify}
            className="cursor-pointer text-xs font-bold uppercase tracking-widest text-gxarha-red transition-colors duration-200 hover:text-white"
          >
            View All Releases →
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {siteConfig.albums.map((album) => (
            <article
              key={album.title}
              className="card-border group cursor-pointer bg-black/40 p-4 transition-colors duration-200 hover:bg-black/60"
            >
              <div className="relative mb-4 aspect-square overflow-hidden">
                <Image
                  src={album.cover}
                  alt={album.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 20vw"
                />
              </div>
              <h3 className="text-xs font-bold uppercase tracking-wide text-white">
                {album.title}
              </h3>
              <p className="mt-1 text-[10px] uppercase tracking-widest text-gxarha-muted">
                {album.type} · {album.year}
                {album.tracks > 1 ? ` · ${album.tracks} Tracks` : ""}
              </p>
              <Button
                href={siteConfig.social.spotify}
                external
                variant="outline"
                className="mt-4 w-full px-3 py-2 text-[10px]"
              >
                Listen on Spotify
              </Button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TopTracks() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 lg:px-6">
      <h2 className="section-title mb-10 text-2xl tracking-widest text-gxarha-red">
        Top Tracks
      </h2>
      <div className="grid gap-10 lg:grid-cols-3">
        <div className="card-border bg-gxarha-gray p-6">
          <div className="relative mb-4 h-20 w-20 overflow-hidden">
            <Image
              src="/assets/songs/gxarha-season.jpg"
              alt="Gxarha Top Tracks"
              fill
              className="object-cover"
              sizes="80px"
            />
          </div>
          <h3 className="font-bold text-white">Gxarha Top Tracks</h3>
          <p className="mt-1 text-xs text-gxarha-muted">Curated playlist</p>
          <Button
            href={siteConfig.social.spotify}
            external
            className="mt-4 w-full text-[10px]"
          >
            Play on Spotify
          </Button>
        </div>

        <ol className="space-y-0">
          {siteConfig.topTracks.map((track, i) => (
            <li
              key={track.title}
              className="flex cursor-pointer items-center gap-4 border-b border-white/10 py-4 transition-colors duration-200 hover:bg-white/5"
            >
              <span className="w-6 text-sm font-bold text-gxarha-red">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="flex-1 text-sm text-white">{track.title}</span>
              <span className="text-xs text-gxarha-muted">{track.duration}</span>
            </li>
          ))}
        </ol>

        <div className="relative hidden min-h-80 overflow-hidden lg:block">
          <Image
            src="/assets/remove_bg/714164710_18598609879032834_1408349923286129786_n.jpg"
            alt="Gxarha performing"
            fill
            className="object-cover"
            sizes="33vw"
          />
          <div className="absolute inset-0 bg-gxarha-red/20 mix-blend-multiply" />
        </div>
      </div>
    </section>
  );
}

export function ListenAnywhere() {
  return (
    <section className="border-y border-gxarha-red/40 bg-black">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-10 text-center md:flex-row md:text-left lg:px-6">
        <p className="text-sm text-white/80">
          <span className="font-bold text-gxarha-red">Listen Anywhere</span> — Stream
          Gxarha&apos;s music on your favourite platform.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-bold uppercase tracking-widest text-white/50">
          <span>Spotify</span>
          <span>YouTube</span>
          <span>Apple Music</span>
          <span>Deezer</span>
        </div>
      </div>
    </section>
  );
}
