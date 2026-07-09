import Image from "next/image";
import { siteConfig } from "@/lib/site-config";

export function FeaturedOn() {
  return (
    <section className="border-y border-white/10 bg-gxarha-black">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 py-10 lg:px-6">
        <span className="shrink-0 text-xs font-bold uppercase tracking-[0.2em] text-gxarha-red">
          As Featured On
        </span>
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-6">
          {siteConfig.featuredOn.map((outlet) =>
            outlet.logo ? (
              <div
                key={outlet.name}
                className="flex h-12 w-28 items-center justify-center rounded-md bg-white/90 px-3 opacity-70 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0 md:h-14 md:w-32"
              >
                <div className="relative h-full w-full">
                  <Image
                    src={outlet.logo}
                    alt={outlet.name}
                    fill
                    className="object-contain"
                    sizes="128px"
                  />
                </div>
              </div>
            ) : (
              <span
                key={outlet.name}
                className="section-title text-base uppercase tracking-widest text-white/50 transition-colors duration-300 hover:text-white md:text-lg"
              >
                {outlet.name}
              </span>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
