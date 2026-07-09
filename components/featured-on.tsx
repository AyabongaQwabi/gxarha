import { siteConfig } from "@/lib/site-config";

export function FeaturedOn() {
  return (
    <section className="border-y border-white/10 bg-gxarha-black">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-6 md:flex-row lg:px-6">
        <span className="shrink-0 text-xs font-bold uppercase tracking-[0.2em] text-gxarha-red">
          As Featured On
        </span>
        <div className="flex flex-1 flex-wrap items-center justify-center gap-x-8 gap-y-3 md:justify-between">
          {siteConfig.featuredOn.map((outlet) => (
            <span
              key={outlet}
              className="section-title text-base uppercase tracking-widest text-white/60 transition-colors duration-200 hover:text-white md:text-lg"
            >
              {outlet}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
