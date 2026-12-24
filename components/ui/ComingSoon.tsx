"use client";

import { Grain } from "@/components/ui/Grain";
import { openContactForm } from "@/lib/contact-form";
import { useLanguage } from "@/lib/language";

type PageLink = "/toppers" | "/forma-natural-4" | "/forma-natural-7" | "/veloria-comfort" | "/sleep-app";

// A simple page for things that aren't ready yet. The title is the same text as the footer link.
export function ComingSoon({ page }: { page: PageLink }) {
  const { language, t } = useLanguage();

  return (
    <main className="relative flex min-h-svh flex-col items-center justify-center bg-day px-6 py-32 text-center text-graphite">
      <Grain />
      {/* "capitalize" gives every word a capital letter. Only English titles are written that way. */}
      <h1 className={`standard-heading heading-size relative ${language === "en" ? "capitalize" : ""}`}>{t.footer.links[page]}</h1>
      <p className="standard-text relative mt-4 max-w-md">{t.comingSoon.text}</p>
      <button type="button" onClick={openContactForm} className="standard-button relative mt-6 bg-graphite text-white">
        <span className="underline-slide">{t.footer.links["/contact"]}</span>
      </button>
    </main>
  );
}
