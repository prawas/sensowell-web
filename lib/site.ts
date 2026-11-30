import type { NavLink } from "@/types";

/** Site-wide settings. Edit here instead of hunting through components. */
export const siteConfig = {
  name: "Sensowell",
  description: "Sensowell website",
  nav: [

    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/contact", label: "Contact" },
  ] satisfies NavLink[],
  cta: { href: "/contact", label: "Get started" } satisfies NavLink,
};
