import Image from "next/image";
import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  description?: string;
  quote?: string;
  backgroundImage: string;
  portraitImage?: string;
  align?: "left" | "center";
  children?: React.ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  description,
  quote,
  backgroundImage,
  portraitImage,
  align = "left",
  children,
}: PageHeroProps) {
  return (
    <section className="relative min-h-[85vh] overflow-hidden pt-20">
      <Image
        src={backgroundImage}
        alt=""
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30" />

      <div
        className={cn(
          "relative mx-auto flex max-w-7xl flex-col gap-10 px-4 py-16 lg:min-h-[calc(85vh-5rem)] lg:flex-row lg:items-center lg:px-6",
          align === "center" && "items-center text-center",
        )}
      >
        <div
          className={cn(
            "flex-1 space-y-6",
            align === "center" && "mx-auto max-w-3xl",
          )}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gxarha-red">
            {eyebrow}
          </p>
          <h1 className="hero-title text-6xl text-white sm:text-7xl md:text-8xl lg:text-9xl">
            {title}
          </h1>
          {subtitle && (
            <p className="red-bar text-xs md:text-sm">{subtitle}</p>
          )}
          {description && (
            <p className="max-w-xl text-sm leading-relaxed text-white/80 md:text-base">
              {description}
            </p>
          )}
          {children}
        </div>

        {(portraitImage || quote) && (
          <div className="flex flex-1 flex-col items-center gap-8 lg:items-end">
            {portraitImage && (
              <div className="relative h-72 w-56 overflow-hidden rounded-sm border border-gxarha-red/30 sm:h-96 sm:w-72">
                <Image
                  src={portraitImage}
                  alt="Gxarha"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 224px, 288px"
                />
              </div>
            )}
            {quote && (
              <blockquote className="max-w-sm text-right">
                <span className="text-4xl leading-none text-gxarha-red">&ldquo;</span>
                <p className="script-signature text-2xl leading-snug text-gxarha-red md:text-3xl">
                  {quote}
                </p>
                <footer className="script-signature mt-2 text-lg text-gxarha-red">
                  — Gxarha
                </footer>
              </blockquote>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

interface HomeHeroProps {
  stats: Array<{ value: string; label: string }>;
}

export function HomeHero({ stats }: HomeHeroProps) {
  return (
    <section className="relative min-h-screen overflow-hidden pt-20">
      <Image
        src="/assets/hero-backgrounds/home.png"
        alt=""
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-12 lg:grid-cols-2 lg:items-center lg:px-6 lg:py-20">
        <div className="space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gxarha-red">
            Artist. Entrepreneur. Community Builder.
          </p>
          <h1 className="hero-title text-7xl text-white sm:text-8xl md:text-9xl">
            GXARHA
          </h1>
          <p className="red-bar">Building Music. Building Brands. Building People.</p>
          <p className="max-w-lg text-sm leading-relaxed text-white/80 md:text-base">
            Proudly Xhosa. Proudly South African. From the Eastern Cape to the nation — a
            movement in music, business and community.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button href="/music" className="gap-2">
              <Play className="h-4 w-4 fill-current" />
              Listen Now
            </Button>
            <Button href="/bookings" variant="outline">
              Book Gxarha
            </Button>
          </div>
        </div>

        <div className="flex flex-col items-center gap-8 lg:items-end">
          <Image
            src="/assets/overlays/eastern-cape-to-the-nation.png"
            alt="Eastern Cape to the Nation"
            width={280}
            height={120}
            className="h-auto w-48 object-contain md:w-64"
          />
          <ul className="w-full max-w-xs space-y-4">
            {stats.map((stat) => (
              <li
                key={stat.label}
                className="flex items-baseline gap-3 border-b border-white/10 pb-3"
              >
                <span className="section-title text-2xl text-gxarha-red md:text-3xl">
                  {stat.value}
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-widest text-white/70">
                  {stat.label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
