import {
  CassetteTape,
  Mic2,
  Music2,
  Sparkles,
  Star,
  Youtube,
} from "lucide-react";
import { siteConfig } from "@/lib/site-config";

const iconMap = {
  star: Star,
  youtube: Youtube,
  spotify: Music2,
  mic: Mic2,
  album: Music2,
  cassette: CassetteTape,
};

function SpotifyIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02z" />
    </svg>
  );
}

export function StatsBar() {
  return (
    <section className="border-y border-white/10 bg-gxarha-gray">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 md:grid-cols-3 lg:grid-cols-6 lg:px-6">
        {siteConfig.stats.map((stat) => {
          const Icon =
            stat.icon === "spotify"
              ? SpotifyIcon
              : iconMap[stat.icon as keyof typeof iconMap] ?? Sparkles;
          return (
            <div key={stat.label} className="flex flex-col items-center gap-2 text-center">
              <Icon className="h-5 w-5 text-gxarha-red" />
              <span className="section-title text-3xl text-white">{stat.value}</span>
              <span className="text-[10px] font-semibold uppercase tracking-widest text-gxarha-muted">
                {stat.label}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
