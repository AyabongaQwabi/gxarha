import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import {
  AmbassadorBrands,
  OwnedBrands,
  CollaborateSection,
} from "@/components/brands-sections";

export const metadata: Metadata = {
  title: "Brands",
  description: "Brand ambassador partnerships and owned brands by Gxarha.",
};

export default function BrandsPage() {
  return (
    <>
      <PageHero
        eyebrow="Building Brands. Creating Impact."
        title="BRANDS & BUSINESS"
        subtitle="Entrepreneurship Is Part of the Mission."
        description="Purpose-driven brands, quality partnerships and community impact — building legacy beyond the music."
        quote="It's not just about the brand, it's about the legacy."
        backgroundImage="/assets/remove_bg/714164710_18598609879032834_1408349923286129786_n.jpg"
        portraitImage="/assets/overlays/not-just-about-brand.png"
      />
      <AmbassadorBrands />
      <OwnedBrands />
      <CollaborateSection />
    </>
  );
}
