import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { SocialIcons } from "@/components/social-icons";
import { siteConfig } from "@/lib/site-config";
import { Mail, MapPin, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Gxarha for bookings, partnerships and enquiries.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get In Touch"
        title="CONTACT"
        subtitle="Let's Connect."
        description="Whether it's a booking, partnership or just a message — we'd love to hear from you."
        backgroundImage="/assets/hero-backgrounds/about.png"
        align="center"
      />
      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-20 lg:grid-cols-2 lg:px-6">
        <div className="space-y-8">
          <div className="space-y-4">
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex cursor-pointer items-center gap-4 text-white transition-colors duration-200 hover:text-gxarha-red"
            >
              <Mail className="h-5 w-5 text-gxarha-red" />
              <span>{siteConfig.email}</span>
            </a>
            <a
              href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
              className="flex cursor-pointer items-center gap-4 text-white transition-colors duration-200 hover:text-gxarha-red"
            >
              <Phone className="h-5 w-5 text-gxarha-red" />
              <span>{siteConfig.phone}</span>
            </a>
            <p className="flex items-center gap-4 text-white/80">
              <MapPin className="h-5 w-5 text-gxarha-red" />
              {siteConfig.location}
            </p>
          </div>
          <SocialIcons />
        </div>

        <form className="card-border space-y-4 bg-gxarha-gray p-8">
          <div>
            <label htmlFor="name" className="mb-2 block text-xs font-bold uppercase tracking-widest text-white">
              Name
            </label>
            <input
              id="name"
              type="text"
              className="w-full border border-white/20 bg-black px-4 py-3 text-sm text-white focus:border-gxarha-red focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="email" className="mb-2 block text-xs font-bold uppercase tracking-widest text-white">
              Email
            </label>
            <input
              id="email"
              type="email"
              className="w-full border border-white/20 bg-black px-4 py-3 text-sm text-white focus:border-gxarha-red focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="message" className="mb-2 block text-xs font-bold uppercase tracking-widest text-white">
              Message
            </label>
            <textarea
              id="message"
              rows={5}
              className="w-full resize-none border border-white/20 bg-black px-4 py-3 text-sm text-white focus:border-gxarha-red focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full cursor-pointer bg-gxarha-red px-6 py-3 text-xs font-bold uppercase tracking-widest text-white transition-colors duration-200 hover:bg-gxarha-red-dark"
          >
            Send Message
          </button>
        </form>
      </section>
    </>
  );
}
