import type { Metadata } from "next";
import { Download } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { MediaGrids } from "@/components/media-grids";
import { Newsletter } from "@/components/newsletter";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Media",
  description: "Television, radio, press and podcast appearances by Gxarha.",
};

export default function MediaPage() {
  return (
    <>
      <PageHero
        eyebrow="Seen. Heard. Respected."
        title="MEDIA"
        subtitle="The Voice. The Message. The Movement."
        description="From television and radio to press features and podcasts — Gxarha's message reaches across platforms and communities."
        quote="It's bigger than me. It's about the people and the purpose."
        backgroundImage="/assets/remove_bg/730921074_18604599844032834_7482622668133124170_n.jpg"
      >
        <Button href="#" variant="ghost" className="gap-2">
          <Download className="h-4 w-4" />
          View Press Kit
        </Button>
      </PageHero>
      <MediaGrids />
      <Newsletter
        variant="banner"
        title="Stay Updated"
        description="Get the latest interviews, features and media appearances delivered straight to your inbox."
        backgroundImage="/assets/media/club-perfomance.jpg"
      />
    </>
  );
}
