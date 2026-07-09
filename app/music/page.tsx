import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import {
  FeaturedRelease,
  AlbumGrid,
  TopTracks,
  ListenAnywhere,
} from "@/components/music-sections";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Music",
  description: "Albums, singles, mixtapes and videos from Gxarha.",
};

export default function MusicPage() {
  return (
    <>
      <PageHero
        eyebrow="Real Stories. Real People. Real Music."
        title="MUSIC"
        subtitle="The Sound of the Eastern Cape."
        description="Authentic Xhosa hip-hop rooted in community, culture and purpose — music for the people, about the people."
        quote="I make music for my people, about my people, with a purpose."
        backgroundImage="/assets/hero-backgrounds/b7ca27e6-a455-4eca-9fcc-58c3027fd224.png"
        portraitImage="/assets/remove_bg/649248112_18574032700032834_8362641747483570206_n.jpg"
      />
      <FeaturedRelease />
      <AlbumGrid />
      <TopTracks />
      <ListenAnywhere />
    </>
  );
}
