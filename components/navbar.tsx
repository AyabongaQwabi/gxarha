"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { siteConfig } from "@/lib/site-config";
import { Button } from "@/components/ui/button";
import { SocialIcons } from "@/components/social-icons";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-transparent">
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-6 px-4 lg:px-8">
        <Link href="/" className="relative z-10 shrink-0 cursor-pointer">
          <Image
            src="/assets/overlays/gxarha-logo.png"
            alt="Gxarha"
            width={120}
            height={40}
            className="h-8 w-auto object-contain md:h-10"
            priority
          />
        </Link>

        <nav
          className={cn(
            "fixed inset-0 top-[72px] flex flex-col gap-1 bg-black/95 p-6 transition-transform duration-200 lg:static lg:inset-auto lg:top-auto lg:flex lg:flex-1 lg:flex-row lg:items-center lg:justify-center lg:gap-7 lg:bg-transparent lg:p-0",
            open ? "translate-x-0" : "translate-x-full lg:translate-x-0",
          )}
          aria-label="Main navigation"
        >
          {siteConfig.nav.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "cursor-pointer whitespace-nowrap py-2 text-[13px] font-medium uppercase transition-colors duration-200 lg:py-0",
                  active
                    ? "text-gxarha-red lg:border-b-2 lg:border-gxarha-red lg:pb-1"
                    : "text-white hover:text-gxarha-red",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="relative z-10 flex items-center gap-5">
          <SocialIcons className="hidden xl:flex" iconClassName="h-[18px] w-[18px]" />
          <Button href="/bookings" variant="ghost" className="hidden px-6 py-2.5 text-[13px] tracking-normal sm:inline-flex">
            Book Gxarha
          </Button>
          <button
            type="button"
            className="cursor-pointer rounded p-2 text-white lg:hidden"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
    </header>
  );
}
