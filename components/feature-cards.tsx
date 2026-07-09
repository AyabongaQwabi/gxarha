import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const cards = [
  {
    title: "Music",
    description: "Albums. Singles. Mixtapes. Videos.",
    href: "/music",
    cta: "Explore Music",
    image: "/assets/songs/ndim-idyan-apha-makwedin.jpg",
  },
  {
    title: "Ghetto Kids Club",
    description: "Developing independent artists. Building futures.",
    href: "/ghetto-kids-club",
    cta: "Join the Movement",
    image: "/assets/media/ghetto-kids-club.jpg",
  },
  {
    title: "Impact",
    description: "Advocacy. Empowerment. Changing lives.",
    href: "/impact",
    cta: "Our Mission",
    image: "/assets/remove_bg/730921074_18604599844032834_7482622668133124170_n.jpg",
  },
  {
    title: "Brands & Business",
    description: "Clothing. Partnerships. Entrepreneurship.",
    href: "/brands",
    cta: "View Brands",
    image: "/assets/clothing/492849229_9575882829173435_8838204417687271309_n.jpg",
  },
];

export function FeatureCards() {
  return (
    <section className="mx-auto grid max-w-7xl gap-4 px-4 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:px-6">
      {cards.map((card) => (
        <Link
          key={card.title}
          href={card.href}
          className="card-border group relative flex min-h-44 cursor-pointer overflow-hidden bg-gxarha-gray"
        >
          {/* Text — left half */}
          <div className="relative z-10 flex flex-1 flex-col justify-between gap-3 p-5">
            <div className="space-y-2">
              <h3 className="section-title text-2xl leading-none text-white">
                {card.title}
              </h3>
              <p className="text-xs text-white/70">{card.description}</p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-gxarha-red transition-colors duration-200 group-hover:text-white">
              {card.cta}
              <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-1" />
            </span>
          </div>

          {/* Photo — right half */}
          <div className="relative w-2/5 shrink-0 overflow-hidden">
            <Image
              src={card.image}
              alt=""
              fill
              className="object-cover grayscale transition-all duration-300 group-hover:scale-105 group-hover:grayscale-0"
              sizes="(max-width: 768px) 40vw, 12vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-gxarha-gray via-transparent to-transparent" />
          </div>
        </Link>
      ))}
    </section>
  );
}
