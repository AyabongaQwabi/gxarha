import { HomeHero } from "@/components/page-hero";
import { FeaturedOn } from "@/components/featured-on";
import { FeatureCards } from "@/components/feature-cards";
import { Newsletter } from "@/components/newsletter";
import { siteConfig } from "@/lib/site-config";

export default function HomePage() {
  return (
    <>
      <HomeHero stats={siteConfig.homeStats} />
      <FeaturedOn />
      <FeatureCards />
      <Newsletter />
    </>
  );
}
