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
    <section className="border-t border-white/10">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-2 lg:px-6">
        <blockquote className="space-y-4">
          <span className="text-6xl leading-none text-gxarha-red">&ldquo;</span>
          <p className="section-title text-2xl leading-tight text-white md:text-3xl">
            {siteConfig.quote.toUpperCase()}
          </p>
          <footer className="script-signature text-2xl text-gxarha-red">— Gxarha</footer>
        </blockquote>

        <div className="space-y-4">
          <h2 className="section-title text-2xl tracking-widest text-white">{title}</h2>
          <p className="text-sm text-gxarha-muted">{description}</p>
          <form className="flex flex-col gap-3 sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              placeholder="Enter your email"
              className="flex-1 border border-white/20 bg-gxarha-gray px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-gxarha-red focus:outline-none"
            />
            <button
              type="submit"
              className="cursor-pointer bg-gxarha-red px-6 py-3 text-xs font-bold uppercase tracking-widest text-white transition-colors duration-200 hover:bg-gxarha-red-dark"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
