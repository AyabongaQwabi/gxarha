import Image from "next/image";
import { siteConfig } from "@/lib/site-config";

export function FeaturedOn() {
  return (
    <section className="w-full bg-black">
      <div className="mx-auto flex min-h-[110px] max-w-[1440px] flex-wrap items-center gap-x-10 gap-y-6 px-4 py-6 lg:flex-nowrap lg:px-16">
        <span className="shrink-0 text-[13px] font-bold uppercase tracking-wide text-gxarha-red">
          As Featured On
        </span>
        <div className="flex flex-1 flex-wrap items-center justify-center gap-x-10 gap-y-6 lg:justify-between">
          {siteConfig.featuredOn.map((outlet) =>
            outlet.logo ? (
              <div key={outlet.name} className="relative h-10 w-24 shrink-0">
                <Image
                  src={outlet.logo}
                  alt={outlet.name}
                  fill
                  className={
                    outlet.invert
                      ? "object-contain [filter:grayscale(1)_invert(1)_contrast(1.15)] [mix-blend-mode:screen]"
                      : "object-contain brightness-150 grayscale"
                  }
                  sizes="96px"
                />
              </div>
            ) : (
              <span
                key={outlet.name}
                className="section-title shrink-0 text-lg uppercase leading-none text-white"
              >
                Impuma <span className="border border-white px-1 text-sm">TV</span>
              </span>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
