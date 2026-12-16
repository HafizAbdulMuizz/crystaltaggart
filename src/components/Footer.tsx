import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, CalendarCheck } from "lucide-react";
import { navItems, siteConfig } from "@/content/site";

export function Footer() {
  return (
    <footer className="relative bg-wine-black text-light-text">
      <div className="pink-divider h-[2px] w-full" />

      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-6">
            <Link href="/" className="inline-block mb-1">
              <Image
                src={siteConfig.images.logo}
                alt="Crystal Taggart"
                width={280}
                height={80}
                className="h-16 sm:h-20 w-auto object-contain"
              />
            </Link>
            <p className="font-serif text-2xl leading-snug text-light-text/90 max-w-md">
              Unlock human potential with technology, philosophy, and meditation
              to reimagine systems and create heaven on earth.
            </p>
            <p className="text-xs uppercase tracking-[0.18em] text-rose-gold">
              {siteConfig.roleLine}
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-rose-gold/30 bg-berry/40 text-light-text/85 hover:border-hot-pink hover:text-hot-pink transition-colors"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a
                href={siteConfig.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-rose-gold/30 bg-berry/40 text-light-text/85 hover:border-hot-pink hover:text-hot-pink transition-colors"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href={siteConfig.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Seeking Gamma YouTube"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-rose-gold/30 bg-berry/40 text-light-text/85 hover:border-hot-pink hover:text-hot-pink transition-colors"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M21.582 6.186a2.506 2.506 0 0 0-1.768-1.768C18.254 4 12 4 12 4s-6.254 0-7.814.418A2.506 2.506 0 0 0 2.418 6.186C2 7.746 2 11 2 11s0 3.254.418 4.814a2.506 2.506 0 0 0 1.768 1.768C5.746 18 12 18 12 18s6.254 0 7.814-.418a2.506 2.506 0 0 0 1.768-1.768C22 14.254 22 11 22 11s0-3.254-.418-4.814zM10 14.5v-7l6 3.5-6 3.5z" />
                </svg>
              </a>
              <a
                href={siteConfig.social.calendly}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Book an Appointment on Calendly"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-rose-gold/30 bg-berry/40 text-light-text/85 hover:border-hot-pink hover:text-hot-pink transition-colors"
              >
                <CalendarCheck className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="lg:col-span-7 grid gap-8 sm:grid-cols-2">
            <div>
              <h2 className="text-xs uppercase tracking-[0.2em] text-rose-gold mb-4">
                Pages
              </h2>
              <ul className="space-y-2.5">
                {navItems
                  .filter((i) => !i.external)
                  .map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="link-sweep text-sm text-light-text/78 hover:text-light-text transition-colors"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xs uppercase tracking-[0.2em] text-rose-gold mb-4">
                Initiatives &amp; Links
              </h2>
              <ul className="space-y-2.5">
                {navItems
                  .filter((i) => i.external)
                  .map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-sweep text-sm text-light-text/78 hover:text-light-text transition-colors"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                      </a>
                    </li>
                  ))}
                <li>
                  <a
                    href={siteConfig.social.chiefInnovationOfficer}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-sweep text-sm text-light-text/78 hover:text-light-text transition-colors"
                  >
                    <span>Chief Innovation Officer</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.social.calendly}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-sweep text-sm text-light-text/78 hover:text-light-text transition-colors"
                  >
                    <span>Book an Appointment</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-rose-gold/15 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-light-text/60">
          <p>{siteConfig.copyright}</p>
          <p>{siteConfig.identityLine}</p>
        </div>
      </div>
    </footer>
  );
}
