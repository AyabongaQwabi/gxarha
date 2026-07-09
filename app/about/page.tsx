import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { StatsBar } from "@/components/stats-bar";
import {
  Timeline,
  RolesGrid,
  EducationSection,
  QuoteBanner,
} from "@/components/about-sections";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About",
  description: siteConfig.description,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Artist. Entrepreneur. Community Builder."
        title="ABOUT GXARHA"
        description="Building brands, empowering communities and shaping a generation through music, business and purpose-driven leadership."
        backgroundImage="/assets/hero-backgrounds/about.png"
        portraitImage="/assets/remove_bg/ChatGPT Image Jul 9, 2026, 08_06_11 PM.png"
        align="center"
      />
      <StatsBar />
      <Timeline />
      <RolesGrid />
      <EducationSection />
      <QuoteBanner />
    </>
  );
}
