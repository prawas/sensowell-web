import type { NavLink } from "@/types";
import { showReviews } from "@/lib/reviews";

// No link to the reviews when that section is hidden (see lib/reviews.ts).
const reviewLinks: "/#reviews"[] = showReviews ? ["/#reviews"] : [];


/** Site-wide settings. Edit here instead of hunting through components. */
export const siteConfig = {
  name: "Sensowell",
  description: "Sensowell website",
  // Messages from the contact form go here.
  contactEmail: "info@sensowell.com",
  // The company address, shown in the footer. It stays the same in every language.
  address: ["MJ Ventures GmbH", "Siechenstrasse 39c", "33378 Rheda Wiedenbrück"],
  logo: {
    white: "/images/brand/logo_white.png",
    black: "/images/brand/logo_black.png",
    alt: "Sensowell"
  },
  nav: [
    { href: "/#how-it-works", label: "How it works" },
    ...reviewLinks.map((href) => ({ href, label: "Reviews" })),
  ] satisfies NavLink[],
  cta: { href: "/toppers", label: "Shop now" } satisfies NavLink,



  footer: {
    // The visible text for these titles and links is in lib/language.tsx.
    columns: [
      { title: "shop", links: ["/toppers", "/forma-natural-4", "/forma-natural-7", "/veloria-comfort"] },
      { title: "explore", links: ["/sleep-app", "/#film", "/#how-it-works", ...reviewLinks] },
      { title: "support", links: ["/contact"] },
      { title: "legal", links: ["/privacy", "/cookies"] },
    ] as const,

    payments: [                      // 7 images, not links
      { src: '/images/brand/amex.png', alt: "amex" },
      { src: '/images/brand/applepay.png', alt: "apple-pay" },
      { src: '/images/brand/googlepay.png', alt: "google-pay" },
      { src: '/images/brand/klarna.png', alt: "klarna" },
      { src: '/images/brand/mastercard.png', alt: "mastercard" },
      { src: '/images/brand/paypal.png', alt: "paypal" },
      { src: '/images/brand/visa.png', alt: "visa" },

    ],
  }


};
