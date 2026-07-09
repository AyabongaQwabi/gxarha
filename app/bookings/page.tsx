import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";
import { Mail, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Bookings",
  description: "Book Gxarha for live performances, events and collaborations.",
};

export default function BookingsPage() {
  return (
    <>
      <PageHero
        eyebrow="Live Performances. Events. Collaborations."
        title="BOOKINGS"
        subtitle="Bring the Movement to Your Stage."
        description="Available for festivals, corporate events, club performances, radio appearances and brand collaborations."
        backgroundImage="/assets/media/club-perfomance.jpg"
        align="center"
      >
        <Button href={`mailto:${siteConfig.email}`}>Request Booking</Button>
      </PageHero>
      <section className="mx-auto max-w-3xl px-4 py-20 text-center lg:px-6">
        <p className="text-sm text-gxarha-muted">
          For booking enquiries, reach out directly and our team will get back to you
          within 48 hours.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <a
            href={`mailto:${siteConfig.email}`}
            className="card-border flex cursor-pointer flex-col items-center gap-3 bg-gxarha-gray p-6 transition-colors duration-200 hover:border-gxarha-red"
          >
            <Mail className="h-6 w-6 text-gxarha-red" />
            <span className="text-sm text-white">{siteConfig.email}</span>
          </a>
          <a
            href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
            className="card-border flex cursor-pointer flex-col items-center gap-3 bg-gxarha-gray p-6 transition-colors duration-200 hover:border-gxarha-red"
          >
            <Phone className="h-6 w-6 text-gxarha-red" />
            <span className="text-sm text-white">{siteConfig.phone}</span>
          </a>
        </div>
      </section>
    </>
  );
}
