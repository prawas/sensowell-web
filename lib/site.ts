import type { NavLink } from "@/types";


/** Site-wide settings. Edit here instead of hunting through components. */
export const siteConfig = {
  name: "Sensowell",
  description: "Sensowell website",
  logo: {
    white: "/images/brand/logo_white.png",
    black: "/images/brand/logo_black.png",
    alt: "Sensowell"
  },
  nav: [

    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/contact", label: "Contact" },
  ] satisfies NavLink[],
  cta: { href: "/contact", label: "Get started" } satisfies NavLink,



  footer: {
    columns: [
      {
        title: "Shop", links: [
          { href: '/forma', label: 'Forma' },
          { href: '/veloria', label: 'Veloria' },
          { href: '/models', label: 'Compare models' }
        ]

      },
      {
        title: "Learn", links: [
          { href: '/how-it-works', label: 'How it works' },
          { href: '/membership', label: 'Membership' },
          { href: '/faq', label: 'FAQ' }]
      },
      {
        title: "Company", links: [{ href: '/about', label: 'About' },
        { href: '/contact', label: 'Contact' }]
      },
      {
        title: "Legal", links: [
          { href: '/impressum', label: 'Impressum' },
          { href: '/privacy', label: 'Privacy' },
          { href: '/terms', label: 'Terms' },
          { href: '/cookies', label: 'Cookie settings' }]
      },
    ],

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
