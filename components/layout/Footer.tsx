import Link from "next/link";
import { siteConfig } from "@/lib/site";

// Footer shown at the bottom of every page (rendered in app/layout.tsx).
// Uses the same links as the Navbar, from lib/site.ts.
export function Footer() {
  return (
    <footer className="mt-auto border-t border-zinc-200 py-10 text-sm text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
        <p>
          © {new Date().getFullYear()} {siteConfig.name}
        </p>
        <ul className="flex gap-6">
          {siteConfig.nav.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="hover:text-brand-600">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
