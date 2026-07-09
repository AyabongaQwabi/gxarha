import { siteConfig } from "@/lib/site-config";

export function FeaturedOn() {
  return (
    <section className="border-y border-white/10 bg-gxarha-gray-light">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-4 py-8 md:flex-row md:items-center lg:px-6">
        <span className="shrink-0 text-xs font-bold uppercase tracking-[0.2em] text-gxarha-red">
          As Featured On
        </span>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          {siteConfig.featuredOn.map((outlet) => (
            <span
              key={outlet}
              className="text-xs font-semibold uppercase tracking-widest text-white/50 transition-colors duration-200 hover:text-white"
            >
              {outlet}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
