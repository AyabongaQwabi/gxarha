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
    <section className="relative overflow-hidden pt-[72px] lg:h-[92vh]">
      <Image
        src="/assets/hero-backgrounds/home.png"
        alt=""
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />
      {/* Cinematic dark/red grade to match the concert-poster reference */}
      <div className="absolute inset-0 bg-black/55" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-black/60" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_38%,rgba(211,47,47,0.35),transparent_55%)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-gxarha-black to-transparent" />

      {/* Portrait cutout — centered slightly right, anchored to the bottom, overlapping the headline */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center lg:left-[54%] lg:right-auto lg:-translate-x-1/2">
        <Image
          src="/assets/overlays/gxarha6.png"
          alt="Gxarha"
          width={620}
          height={840}
          priority
          className="h-[52vh] w-auto max-w-none object-contain object-bottom sm:h-[62vh] lg:h-[80vh]"
        />
      </div>

      <div className="relative z-20 mx-auto flex h-full max-w-[1440px] flex-col justify-center gap-10 px-4 py-12 lg:flex-row lg:items-center lg:justify-between lg:px-16 lg:py-0">
        {/* Left — headline block */}
        <div className="max-w-xl space-y-5 text-center lg:text-left">
          <p className="text-[13px] font-medium uppercase text-white">
            <span className="text-gxarha-red">Artist.</span> Entrepreneur. Community Builder.
          </p>
          <h1 className="hero-title text-white [font-size:clamp(72px,14vw,180px)]">
            GXARHA
          </h1>
          <div className="inline-block bg-gxarha-red px-4 py-2">
            <p className="text-xs font-bold uppercase tracking-wide text-white sm:text-sm">
              Building Music. Building Brands. Building People.
            </p>
          </div>
          <p className="mx-auto max-w-md text-[15px] leading-relaxed text-[#e5e5e5] lg:mx-0">
            Proudly Xhosa. Proudly South African. From the Eastern Cape to the nation — a
            movement in music, business and community.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2 lg:justify-start">
            <Button href="/music" className="gap-2 px-7 py-3.5 text-[13px]">
              <Play className="h-4 w-4 fill-current" />
              Listen Now
            </Button>
            <Button href="/bookings" variant="outline" className="px-7 py-3.5 text-[13px]">
              Book Gxarha
            </Button>
          </div>
        </div>

        {/* Right — script overlay + stats panel */}
        <div className="flex flex-col items-center gap-8 lg:items-end lg:self-center">
          <Image
            src="/assets/overlays/eastern-cape-to-the-nation.png"
            alt="Eastern Cape to the Nation"
            width={320}
            height={140}
            className="hidden h-auto w-[280px] object-contain lg:block"
          />
          <ul className="w-[300px] max-w-full border border-white/[0.08] bg-black/55 backdrop-blur-sm">
            {stats.map((stat, index) => {
              const Icon = statIcons[index % statIcons.length];
              return (
                <li
                  key={stat.label}
                  className="flex items-center gap-4 border-b border-white/10 px-5 py-4 last:border-b-0"
                >
                  <Icon className="h-[22px] w-[22px] shrink-0 text-gxarha-red" />
                  <div className="flex flex-col leading-none">
                    <span className="section-title text-[26px] text-white">
                      {stat.value}
                    </span>
                    <span className="mt-1 text-[10px] font-medium uppercase tracking-wide text-gxarha-muted">
                      {stat.label}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
