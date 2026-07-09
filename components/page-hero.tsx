import Image from "next/image";
import { Play, Youtube, AudioLines, Mic, Disc3 } from "lucide-react";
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

const statIcons = [Youtube, AudioLines, Mic, Disc3];

export function HomeHero({ stats }: HomeHeroProps) {
  return (
    <section className="relative overflow-hidden pt-20 lg:min-h-screen">
      <Image
        src="/assets/hero-backgrounds/home.png"
        alt=""
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />
      {/* Cinematic red/black wash matching the design */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/60" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_40%,rgba(227,30,36,0.25),transparent_60%)]" />

      {/* Portrait cutout — centered, anchored to the bottom, sitting behind the copy */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center lg:left-1/2 lg:right-auto lg:-translate-x-1/2">
        <Image
          src="/assets/overlays/gxarha6.png"
          alt="Gxarha"
          width={620}
          height={840}
          priority
          className="h-[52vh] w-auto max-w-none object-contain object-bottom drop-shadow-2xl sm:h-[62vh] lg:h-[88vh]"
        />
      </div>

      <div className="relative z-20 mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 lg:min-h-[calc(100vh-5rem)] lg:grid-cols-2 lg:px-6 lg:py-16">
        {/* Left — headline block */}
        <div className="space-y-6 text-center lg:text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gxarha-red">
            Artist. Entrepreneur. Community Builder.
          </p>
          <h1 className="hero-title text-7xl text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)] sm:text-8xl md:text-9xl">
            GXARHA
          </h1>
          <p className="red-bar mx-auto text-xs sm:text-sm lg:mx-0">
            Building Music. Building Brands. Building People.
          </p>
          <p className="mx-auto max-w-lg text-sm leading-relaxed text-white/80 md:text-base lg:mx-0">
            Proudly Xhosa. Proudly South African. From the Eastern Cape to the nation — a
            movement in music, business and community.
          </p>
          <div className="flex flex-wrap justify-center gap-4 lg:justify-start">
            <Button href="/music" className="gap-2">
              <Play className="h-4 w-4 fill-current" />
              Listen Now
            </Button>
            <Button href="/bookings" variant="outline">
              Book Gxarha
            </Button>
          </div>
        </div>

        {/* Right — script overlay + stats card */}
        <div className="flex flex-col items-center gap-8 lg:items-end">
          <Image
            src="/assets/overlays/eastern-cape-to-the-nation.png"
            alt="Eastern Cape to the Nation"
            width={280}
            height={120}
            className="h-auto w-44 object-contain md:w-60"
          />
          <ul className="w-full max-w-xs space-y-2 rounded-md border border-white/10 bg-black/60 p-4 backdrop-blur-sm">
            {stats.map((stat, index) => {
              const Icon = statIcons[index % statIcons.length];
              return (
                <li
                  key={stat.label}
                  className="flex items-center gap-3 rounded-sm px-2 py-2 transition-colors duration-200 hover:bg-white/5"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-gxarha-red/15 text-gxarha-red">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="section-title text-2xl leading-none text-white md:text-3xl">
                    {stat.value}
                  </span>
                  <span className="text-[10px] font-semibold uppercase leading-tight tracking-widest text-white/70">
                    {stat.label}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
