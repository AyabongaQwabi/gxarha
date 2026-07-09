import Image from "next/image";
import { ArrowRight, Globe, Handshake, Megaphone, ShoppingBag } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/section-header";

export function AmbassadorBrands() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 lg:px-6">
      <SectionHeader
        title="Brand Ambassador"
        subtitle="Proudly representing brands that believe in purpose, quality and the culture."
      />
      <div className="grid gap-6 md:grid-cols-3">
        {siteConfig.ambassadorBrands.map((brand) => (
          <article
            key={brand.name}
            className="card-border group cursor-pointer overflow-hidden bg-gxarha-gray transition-colors duration-200 hover:bg-gxarha-gray-light"
          >
            <div className="relative h-48 overflow-hidden">
              <Image
                src={brand.image}
                alt={brand.name}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
            </div>
            <div className="space-y-2 p-6">
              <h3 className="section-title text-lg text-white">{brand.name}</h3>
              <p className="text-xs text-gxarha-muted">{brand.description}</p>
              <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-gxarha-red">
                View Brand
                <ArrowRight className="h-3 w-3" />
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function OwnedBrands() {
  return (
    <section className="bg-gxarha-gray py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <SectionHeader title="Owned Brands" />
        <div className="grid gap-8 lg:grid-cols-2">
          {siteConfig.ownedBrands.map((brand) => (
            <article
              key={brand.name}
              className="card-border grid cursor-pointer gap-6 bg-black/40 p-6 md:grid-cols-2 md:items-center"
            >
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={brand.photo}
                  alt={brand.name}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 100vw, 25vw"
                />
              </div>
              <div className="space-y-4">
                <div className="relative h-16 w-full">
                  <Image
                    src={brand.image}
                    alt={brand.name}
                    fill
                    className="object-contain object-left"
                    sizes="200px"
                  />
                </div>
                <p className="text-sm leading-relaxed text-gxarha-muted">
                  {brand.description}
                </p>
                <Button href="/brands" variant="ghost" className="text-[10px]">
                  Explore Brand →
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const collabItems = [
  { icon: Handshake, title: "Partnerships" },
  { icon: Megaphone, title: "Collaborations" },
  { icon: ShoppingBag, title: "Product Development" },
  { icon: Globe, title: "Community Impact" },
];

export function CollaborateSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 lg:px-6">
      <div className="card-border grid gap-8 bg-gxarha-gray p-8 lg:grid-cols-[auto_1fr_auto_auto] lg:items-center">
        <div className="relative h-24 w-24 shrink-0 overflow-hidden">
          <Image
            src="/assets/remove_bg/8e586ef0-64ad-495d-b409-3ab1fb1b7032.png"
            alt="Gxarha"
            fill
            className="object-cover object-top"
            sizes="96px"
          />
        </div>
        <div>
          <h2 className="section-title text-2xl tracking-widest text-white">
            Let&apos;s Build Together
          </h2>
          <p className="mt-2 text-sm text-gxarha-muted">
            Open to brand partnerships, collaborations and community-driven projects.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {collabItems.map(({ icon: Icon, title }) => (
            <div key={title} className="text-center">
              <Icon className="mx-auto h-6 w-6 text-gxarha-red" />
              <p className="mt-2 text-[10px] font-bold uppercase tracking-widest text-white">
                {title}
              </p>
            </div>
          ))}
        </div>
        <Button href="/contact" className="shrink-0 whitespace-nowrap">
          Work with Gxarha →
        </Button>
      </div>
    </section>
  );
}
