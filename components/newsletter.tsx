import Image from "next/image";
import { siteConfig } from "@/lib/site-config";

interface NewsletterProps {
  title?: string;
  description?: string;
  backgroundImage?: string;
  variant?: "split" | "banner";
}

export function Newsletter({
  title = "Join the Movement",
  description = "Get updates on new music, shows & more.",
  backgroundImage,
  variant = "split",
}: NewsletterProps) {
  if (variant === "banner" && backgroundImage) {
    return (
      <section className="relative overflow-hidden">
        <Image src={backgroundImage} alt="" fill className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-black/75" />
        <div className="relative mx-auto max-w-2xl px-4 py-20 text-center lg:px-6">
          <h2 className="section-title mb-3 text-3xl text-white md:text-4xl">{title}</h2>
          <p className="mb-8 text-sm text-white/70">{description}</p>
          <form className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row">
            <label htmlFor="newsletter-email-banner" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email-banner"
              type="email"
              placeholder="Enter your email address"
              className="flex-1 border border-white/20 bg-black/50 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-gxarha-red focus:outline-none"
            />
            <button
              type="submit"
              className="cursor-pointer bg-gxarha-red px-6 py-3 text-xs font-bold uppercase tracking-widest text-white transition-colors duration-200 hover:bg-gxarha-red-dark"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-gxarha-black">
      <div className="mx-auto flex max-w-[1440px] flex-col items-start gap-10 px-4 py-8 lg:flex-row lg:items-center lg:justify-between lg:px-16">
        <blockquote className="flex items-start gap-4">
          <span className="section-title text-[60px] leading-none text-gxarha-red">
            &ldquo;
          </span>
          <div className="pt-2">
            <p className="section-title max-w-md text-xl uppercase leading-tight text-white">
              {siteConfig.quote.toUpperCase()}
            </p>
            <footer className="script-signature mt-1 text-3xl text-gxarha-red">
              — Gxarha
            </footer>
          </div>
        </blockquote>

        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <div className="shrink-0">
            <h2 className="text-sm font-bold uppercase tracking-wide text-white">
              {title}
            </h2>
            <p className="text-xs text-gxarha-muted">{description}</p>
          </div>
          <form className="flex w-full flex-col gap-3 sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              placeholder="Enter your email"
              className="w-full border border-[#333] bg-[#1a1a1a] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-gxarha-red focus:outline-none sm:w-[300px]"
            />
            <button
              type="submit"
              className="cursor-pointer bg-gxarha-red px-6 py-3 text-xs font-bold uppercase tracking-wide text-white transition-colors duration-200 hover:bg-gxarha-red-dark"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
