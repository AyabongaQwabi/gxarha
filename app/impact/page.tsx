import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { QuoteBanner } from "@/components/about-sections";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Impact",
  description: "Advocacy, empowerment and community impact by Gxarha.",
};

const impactAreas = [
  {
    title: "Albinism Advocacy",
    description:
      "Raising awareness and promoting empowerment for people living with albinism across South Africa.",
  },
  {
    title: "Youth Empowerment",
    description:
      "Mentoring young artists and entrepreneurs through Ghetto Kids Club and community programs.",
  },
  {
    title: "Community Building",
    description:
      "Creating platforms and opportunities that uplift Eastern Cape communities through culture and business.",
  },
  {
    title: "Cultural Pride",
    description:
      "Celebrating Xhosa heritage and South African identity through music, media and entrepreneurship.",
  },
];

export default function ImpactPage() {
  return (
    <>
      <PageHero
        eyebrow="Advocacy. Empowerment. Changing Lives."
        title="IMPACT"
        subtitle="Purpose Beyond the Stage."
        description={siteConfig.description}
        backgroundImage="/assets/remove_bg/735205323_1522535048757932_6541079585369482572_n (1).jpeg"
        align="center"
      />
      <section className="mx-auto max-w-7xl px-4 py-20 lg:px-6">
        <div className="grid gap-6 sm:grid-cols-2">
          {impactAreas.map((area) => (
            <article
              key={area.title}
              className="card-border bg-gxarha-gray p-8 transition-colors duration-200 hover:bg-gxarha-gray-light"
            >
              <div className="mb-4 h-1 w-10 bg-gxarha-red" />
              <h2 className="section-title text-xl text-white">{area.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-gxarha-muted">
                {area.description}
              </p>
            </article>
          ))}
        </div>
      </section>
      <QuoteBanner />
    </>
  );
}
