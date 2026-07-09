import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Ghetto Kids Club",
  description: "Developing independent artists and building futures in the Eastern Cape.",
};

export default function GhettoKidsClubPage() {
  return (
    <>
      <PageHero
        eyebrow="Developing Artists. Building Futures."
        title="GHETTO KIDS CLUB"
        subtitle="Where Talent Meets Opportunity."
        description="A movement dedicated to nurturing independent artists, providing platforms and building the next generation of Eastern Cape hip-hop."
        backgroundImage="/assets/media/ghetto-kids-club.jpg"
        align="center"
      />
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-20 lg:grid-cols-2 lg:px-6">
        <div className="relative aspect-video overflow-hidden">
          <Image
            src="/assets/media/ghetto-kids-club-2.jpeg"
            alt="Ghetto Kids Club"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
        <div className="flex flex-col justify-center space-y-6">
          <h2 className="section-title text-3xl tracking-widest text-white">
            Join the Movement
          </h2>
          <p className="text-sm leading-relaxed text-gxarha-muted">
            Ghetto Kids Club is more than a name — it&apos;s a community of artists,
            creators and dreamers pushing Eastern Cape hip-hop forward through the
            Ghetto Kids Club Hip Hop Show and grassroots development programs.
          </p>
          <Button href="/contact">Get Involved</Button>
        </div>
      </section>
    </>
  );
}
