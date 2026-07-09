import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import { Check, GraduationCap } from "lucide-react";

export function Timeline() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 lg:px-6">
      <div className="mb-12 text-center">
        <h2 className="section-title text-3xl tracking-widest text-white md:text-4xl">
          Our Journey
        </h2>
        <p className="mt-3 text-sm text-gxarha-muted">
          A story of growth, purpose & impact.
        </p>
      </div>

      <div className="relative">
        <div className="absolute left-0 right-0 top-8 hidden h-0.5 bg-gxarha-red md:block" />
        <div className="grid gap-10 md:grid-cols-4">
          {siteConfig.timeline.map((item) => (
            <div key={item.year} className="relative text-center">
              <div className="mx-auto mb-4 flex h-4 w-4 items-center justify-center rounded-full border-2 border-gxarha-red bg-black md:mb-8" />
              <div className="relative mx-auto mb-4 h-32 w-full overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover grayscale"
                  sizes="(max-width: 768px) 100vw, 25vw"
                />
              </div>
              <p className="text-xs font-bold uppercase tracking-widest text-gxarha-red">
                {item.year}
              </p>
              <h3 className="section-title mt-1 text-lg text-white">{item.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-gxarha-muted">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function RolesGrid() {
  return (
    <section className="bg-gxarha-gray py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="mb-12 grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="section-title text-3xl tracking-widest text-white md:text-4xl">
              Who Is Gxarha?
            </h2>
            <p className="mt-2 text-sm text-gxarha-red">
              More than an artist. A multi-dimensional leader.
            </p>
          </div>
          <p className="text-sm leading-relaxed text-gxarha-muted">
            A Xhosa South African hip-hop artist, radio presenter, entrepreneur and
            founder of Ghetto Kids Club — dedicated to building brands, empowering
            communities and creating lasting impact beyond the music.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.roles.map((role) => (
            <div
              key={role.title}
              className="card-border cursor-default bg-black/40 p-6 transition-colors duration-200 hover:bg-black/60"
            >
              <div className="mb-3 h-1 w-8 bg-gxarha-red" />
              <h3 className="text-sm font-bold uppercase tracking-wide text-white">
                {role.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-gxarha-muted">
                {role.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function EducationSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 lg:px-6">
      <h2 className="section-title mb-12 text-center text-3xl tracking-widest text-white md:text-4xl">
        Discipline Beyond the Stage
      </h2>
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src="/assets/remove_bg/649319419_18574303090032834_7707395706841691534_n.jpg"
            alt="Gxarha studying"
            fill
            className="object-cover grayscale"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
        <div className="space-y-4">
          <GraduationCap className="h-8 w-8 text-gxarha-red" />
          <ul className="space-y-4">
            {siteConfig.education.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-gxarha-red" />
                <span className="text-sm text-white/80">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function QuoteBanner() {
  return (
    <section className="relative min-h-[50vh] overflow-hidden">
      <Image
        src="/assets/media/club-perfomance.jpg"
        alt=""
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-black/70" />
      <div className="relative mx-auto flex min-h-[50vh] max-w-4xl flex-col items-center justify-center px-4 py-20 text-center lg:px-6">
        <span className="text-6xl text-gxarha-red">&ldquo;</span>
        <p className="section-title text-2xl leading-tight text-white md:text-4xl">
          {siteConfig.quote.toUpperCase()}
        </p>
        <footer className="script-signature mt-6 text-3xl text-gxarha-red">
          — Gxarha
        </footer>
      </div>
    </section>
  );
}
