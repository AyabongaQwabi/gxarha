import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { Button } from "@/components/ui/button";
import { SocialIcons } from "@/components/social-icons";
import { Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-2 lg:grid-cols-4 lg:px-6">
        <div className="space-y-4">
          <Image
            src="/assets/overlays/gxarha-logo.png"
            alt="Gxarha"
            width={140}
            height={48}
            className="h-10 w-auto"
          />
          <p className="max-w-xs text-sm leading-relaxed text-gxarha-muted">
            {siteConfig.tagline} Proudly Xhosa. Proudly South African.
          </p>
          <SocialIcons />
        </div>

        <div>
          <h3 className="section-title mb-4 text-sm tracking-widest text-white">
            Quick Links
          </h3>
          <div className="grid grid-cols-2 gap-x-4 gap-y-2">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="cursor-pointer text-sm text-gxarha-muted transition-colors duration-200 hover:text-gxarha-red"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="section-title mb-4 text-sm tracking-widest text-white">
            Contact
          </h3>
          <a
            href={`mailto:${siteConfig.email}`}
            className="flex cursor-pointer items-center gap-2 text-sm text-gxarha-muted transition-colors duration-200 hover:text-gxarha-red"
          >
            <Mail className="h-4 w-4 text-gxarha-red" />
            {siteConfig.email}
          </a>
          <a
            href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
            className="flex cursor-pointer items-center gap-2 text-sm text-gxarha-muted transition-colors duration-200 hover:text-gxarha-red"
          >
            <Phone className="h-4 w-4 text-gxarha-red" />
            {siteConfig.phone}
          </a>
          <p className="flex items-center gap-2 text-sm text-gxarha-muted">
            <MapPin className="h-4 w-4 text-gxarha-red" />
            {siteConfig.location}
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="section-title text-sm tracking-widest text-white">
            Book Gxarha
          </h3>
          <p className="text-sm text-gxarha-muted">
            Available for live performances, events, and collaborations.
          </p>
          <Button href="/bookings" variant="ghost">
            Book Now
          </Button>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-gxarha-muted md:flex-row lg:px-6">
          <p>© {new Date().getFullYear()} Gxarha. All Rights Reserved.</p>
          <p>
            Built with <span className="text-gxarha-red">♥</span> for the culture.
          </p>
        </div>
      </div>
    </footer>
  );
}
