import Image from "next/image";
import { Play } from "lucide-react";
import { MediaSectionHeader } from "@/components/section-header";
import { siteConfig } from "@/lib/site-config";

interface MediaCardProps {
  image: string;
  title: string;
  subtitle: string;
  meta?: string;
  showPlay?: boolean;
}

function MediaCard({ image, title, subtitle, meta, showPlay }: MediaCardProps) {
  return (
    <article className="card-border group cursor-pointer overflow-hidden bg-gxarha-gray transition-colors duration-200 hover:border-gxarha-red">
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 25vw"
        />
        <div className="absolute inset-0 bg-black/40" />
        {showPlay && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-black/50 transition-colors duration-200 group-hover:border-gxarha-red group-hover:bg-gxarha-red">
              <Play className="h-5 w-5 fill-white text-white" />
            </div>
          </div>
        )}
      </div>
      <div className="space-y-1 p-4">
        <h3 className="text-xs font-bold uppercase tracking-wide text-white">{title}</h3>
        <p className="text-[10px] text-gxarha-muted">{subtitle}</p>
        {meta && (
          <p className="text-[10px] font-semibold uppercase tracking-widest text-gxarha-red">
            {meta}
          </p>
        )}
      </div>
    </article>
  );
}

export function MediaGrids() {
  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-20 lg:px-6">
      <section>
        <MediaSectionHeader title="Television Features" viewAllLabel="View All TV" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.mediaTv.map((item) => (
            <MediaCard
              key={item.title}
              image={item.image}
              title={item.title}
              subtitle={`${item.outlet} — Live Interview & Performance`}
              meta={item.year}
              showPlay
            />
          ))}
        </div>
      </section>

      <section>
        <MediaSectionHeader title="Radio Appearances" viewAllLabel="View All Radio" />
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {siteConfig.mediaRadio.map((item) => (
            <MediaCard
              key={item.title}
              image={item.image}
              title={item.title}
              subtitle={item.show}
            />
          ))}
        </div>
      </section>

      <section>
        <MediaSectionHeader title="Press & Articles" viewAllLabel="View All Press" />
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {siteConfig.mediaPress.map((item) => (
            <MediaCard
              key={item.title}
              image={item.image}
              title={item.title}
              subtitle={item.outlet}
              meta={item.date}
            />
          ))}
        </div>
      </section>

      <section>
        <MediaSectionHeader title="Podcasts & Video Interviews" viewAllLabel="View All" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.mediaPodcasts.map((item) => (
            <MediaCard
              key={item.title}
              image={item.image}
              title={item.title}
              subtitle={item.episode}
              meta={item.year}
              showPlay
            />
          ))}
        </div>
      </section>
    </div>
  );
}
