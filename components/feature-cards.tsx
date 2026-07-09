import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const cards = [
  {
    title: "Music",
    description: "Albums. Singles.\nMixtapes. Videos.",
    href: "/music",
    cta: "Explore Music",
    image: "/assets/media/club-perfomance.jpg",
  },
  {
    title: "Ghetto Kids Club",
    description: "Developing independent\nartists. Building futures.",
    href: "/ghetto-kids-club",
    cta: "Join the Movement",
    image: "/assets/media/ghetto-kids-club.jpg",
  },
  {
    title: "Impact",
    description: "Advocacy. Empowerment.\nChanging lives.",
    href: "/impact",
    cta: "Our Mission",
    image: "/assets/media/ghetto-kids-club-2.jpeg",
  },
  {
    title: "Brands & Business",
    description: "Clothing. Partnerships.\nEntrepreneurship.",
    href: "/brands",
    cta: "View Brands",
    image: "/assets/clothing/492849229_9575882829173435_8838204417687271309_n.jpg",
  },
];

export function FeatureCards() {
  return (
    <section className="mx-auto grid max-w-[1440px] gap-6 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4 lg:px-16">
      {cards.map((card) => (
        <Link
          key={card.title}
          href={card.href}
          className="group relative flex h-[300px] cursor-pointer items-end overflow-hidden border border-gxarha-red"
        >
          <Image
            src={card.image}
            alt=""
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
          {/* Dark gradient from left */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />

          <div className="relative z-10 flex flex-col gap-3 p-7">
            <h3 className="section-title max-w-[8ch] text-[34px] uppercase text-white">
              {card.title}
            </h3>
            <p className="whitespace-pre-line text-[13px] leading-snug text-[#d5d5d5]">
              {card.description}
            </p>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-gxarha-red transition-colors duration-200 group-hover:text-white">
              {card.cta}
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      ))}
    </section>
  );
}
