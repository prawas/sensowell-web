"use client";

import Link from "next/link";
import { openContactForm } from "@/lib/contact-form";
import { openCookieSettings } from "@/lib/cookies";
import { useLanguage } from "@/lib/language";
import { siteConfig } from "@/lib/site";
import Image from "next/image";
import { Grain } from "../ui/Grain";
import { Stars } from "../ui/Stars";

// Footer shown at the bottom of every page (rendered in app/layout.tsx).
// The links come from lib/site.ts, and their text from lib/language.tsx.
export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="mt-auto relative overflow-hidden    bg-graphite-rich py-10 text-sm text-white">
      {/* The only dark part of the site: graphite with soft light, grain and moving stars. */}
      <Grain light />
      <Stars />

      <div className="mx-auto flex w-full max-w-[1920px] flex-col items-center justify-between gap-15 px-4  relative     sm:px-6 lg:px-20">
        {/* columns */}
        <div className="flex justify-between w-full flex-col gap-10 md:flex-row">
          <div>
            <Link href="/">
              <Image
                src={siteConfig.logo.white}
                alt={siteConfig.logo.alt}
                width={160}
                height={32}
              />
            </Link>
            {/* Under the logo, with room between the lines so it does not feel crowded. */}
            <address className="mt-5 text-sm not-italic leading-7 text-white/70">
              {siteConfig.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:gap-14">
            {siteConfig.footer.columns.map((column) => (
              <div key={column.title}>
                <h3 className="mb-3 font-heading text-sm font-extrabold uppercase tracking-tight">{t.footer.titles[column.title]}</h3>
                <ul className="space-y-2">
                  {column.links.map((href) => (
                    <li key={href}>
                      {/* These two open something on this page: the cookie box and the contact form. */}
                      {href === "/cookies" || href === "/contact" ? (
                        <button type="button" className="cursor-pointer text-left text-white/80" onClick={href === "/cookies" ? openCookieSettings : openContactForm}>
                          {t.footer.links[href]}
                        </button>
                      ) : (
                        <Link className="text-white/80" href={href}>
                          {t.footer.links[href]}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="flex w-full flex-col md:flex-row justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}
          </p>

          <ul className="flex gap-3 flex-wrap">
            {siteConfig.footer.payments.map((pay) => (
              <li key={pay.src}>
                <Image src={pay.src} alt={pay.alt} width={48} height={32} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
