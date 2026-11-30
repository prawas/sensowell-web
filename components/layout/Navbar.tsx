// This file runs in the browser, because it needs to remember things (like "is the menu open?").
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { siteConfig } from "@/lib/site";

export function Navbar() {
  // The list of links. They live in lib/site.ts, so change them there.
  const links = siteConfig.nav;

  // Which page are we on right now? For example "/about".
  const currentPage = usePathname();

  // Is the phone menu open? It starts closed (false).
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        {/* The logo. Clicking it takes you home. */}
        <Link href="/" className="text-xl font-semibold">
          {siteConfig.name}
        </Link>

        {/* The links, for big screens only. */}
        <ul className="hidden gap-8 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={currentPage === link.href ? "text-brand-600" : "text-zinc-700 hover:text-brand-600"}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* The menu button, for phones only. Tap it to open or close the menu. */}
        <button onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu" className="text-2xl md:hidden">
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* The phone menu. It only shows when menuOpen is true. */}
      {menuOpen && (
        <ul className="border-t border-zinc-200 px-4 py-3 md:hidden">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={currentPage === link.href ? "block py-2 text-brand-600" : "block py-2 text-zinc-700"}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
