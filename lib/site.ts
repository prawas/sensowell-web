import type { NavLink } from "@/types";


/** Site-wide settings. Edit here instead of hunting through components. */
export const siteConfig = {
  name: "Sensowell",
  description: "Sensowell website",
  // Messages from the contact form go here.
  contactEmail: "info@sensowell.com",
  logo: {
    white: "/images/brand/logo_white.png",
    black: "/images/brand/logo_black.png",
    alt: "Sensowell"
  },
  nav: [
    { href: "/how-it-works", label: "How it works" },
    { href: "/#reviews", label: "Reviews" },
  ] satisfies NavLink[],
  cta: { href: "/forma", label: "Shop now" } satisfies NavLink,



  footer: {
    // The visible text for these titles and links is in lib/language.tsx.
    columns: [
      { title: "shop", links: ["/forma", "/veloria", "/models"] },
      { title: "learn", links: ["/how-it-works", "/membership", "/faq"] },
      { title: "company", links: ["/about", "/contact"] },
      { title: "legal", links: ["/impressum", "/privacy", "/terms", "/cookies"] },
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
