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
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-black/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 lg:px-6">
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
            "fixed inset-0 top-[57px] flex flex-col gap-1 bg-black/95 p-6 transition-transform duration-200 lg:static lg:inset-auto lg:top-auto lg:flex lg:flex-1 lg:flex-row lg:items-center lg:justify-center lg:gap-1 lg:bg-transparent lg:p-0",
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
                  "cursor-pointer px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.15em] transition-colors duration-200 md:text-[11px]",
                  active
                    ? "text-gxarha-red"
                    : "text-white/80 hover:text-gxarha-red",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="relative z-10 flex items-center gap-3">
          <SocialIcons className="hidden xl:flex" />
          <Button href="/bookings" variant="ghost" className="hidden sm:inline-flex px-4 py-2 text-[10px]">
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
