"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  getCookieChoice,
  OPEN_COOKIES_EVENT,
  saveCookieChoice,
  type CookieChoice,
} from "@/lib/cookies";
import { useLanguage } from "@/lib/language";

const nothingAllowed: CookieChoice = { statistics: false, externalMedia: false };
const everythingAllowed: CookieChoice = { statistics: true, externalMedia: true };

const rows = ["essential", "statistics", "externalMedia"] as const;
type Row = (typeof rows)[number];

// The button used in the cookie box. The line animation is in globals.css.
function CookieButton({
  label,
  onClick,
  filled = false,
  className = "",
}: {
  label: string;
  onClick: () => void;
  filled?: boolean;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`cursor-pointer rounded-[5px] border border-graphite px-5 py-[14px] text-[15px] font-medium leading-none ${
        filled ? "bg-graphite text-white" : "text-graphite"
      } ${className}`}
    >
      <span className="underline-slide">{label}</span>
    </button>
  );
}

export function CookieBanner() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  // "card" is the small first box. "panel" is the one with the switches.
  const [view, setView] = useState<"card" | "panel">("card");
  // The switches. They start off, because the visitor must turn them on.
  const [choice, setChoice] = useState<CookieChoice>(nothingAllowed);
  const [openRows, setOpenRows] = useState<Row[]>(["essential"]);

  useEffect(() => {
    // Show the box shortly after the page opens, but only if there is no saved choice.
    const timer = setTimeout(() => {
      if (!getCookieChoice()) setIsOpen(true);
    }, 600);

    // Open the switches when the visitor clicks "Cookie settings" in the footer.
    const openPanel = () => {
      setChoice(getCookieChoice() ?? nothingAllowed);
      setView("panel");
      setIsOpen(true);
    };
    window.addEventListener(OPEN_COOKIES_EVENT, openPanel);

    return () => {
      clearTimeout(timer);
      window.removeEventListener(OPEN_COOKIES_EVENT, openPanel);
    };
  }, []);

  const save = (newChoice: CookieChoice) => {
    saveCookieChoice(newChoice);
    setChoice(newChoice);
    setIsOpen(false);
  };

  // The X is not a choice, so new visitors go back to the first box.
  const closePanel = () => {
    if (getCookieChoice()) setIsOpen(false);
    else setView("card");
  };

  const toggleRow = (row: Row) => {
    setOpenRows(openRows.includes(row) ? openRows.filter((r) => r !== row) : [...openRows, row]);
  };

  // The text at the top, used in both views. It ends with the privacy policy link.
  const introText = (
    <>
      {t.cookies.text}{" "}
      <Link href="/privacy">
        {t.cookies.view} <span className="underline underline-offset-2">{t.cookies.privacyPolicy}</span>
      </Link>
    </>
  );

  return (
    <div
      role="dialog"
      aria-labelledby="cookie-title"
      inert={!isOpen}
      className={`fixed inset-x-3 bottom-3 z-[60] rounded-[5px] border border-graphite/10 bg-white text-graphite shadow-xl transition-all duration-500 ease-out motion-reduce:transition-none sm:left-auto sm:right-5 sm:bottom-5 ${
        view === "card" ? "sm:w-[420px]" : "sm:w-[560px]"
      } ${isOpen ? "visible translate-y-0 opacity-100" : "invisible translate-y-6 opacity-0"}`}
    >
      {view === "card" ? (
        <div className="animate-cookie-in p-6">
          <h2 id="cookie-title" className="text-2xl font-medium tracking-tight">
            {t.cookies.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed">{introText}</p>

          {/* Accept and Decline look the same on purpose: refusing must be just as easy. */}
          <div className="mt-5 grid grid-cols-2 gap-2">
            <CookieButton filled label={t.cookies.accept} onClick={() => save(everythingAllowed)} />
            <CookieButton filled label={t.cookies.decline} onClick={() => save(nothingAllowed)} />
            <CookieButton label={t.cookies.manage} onClick={() => setView("panel")} className="col-span-2" />
          </div>
        </div>
      ) : (
        <div className="flex max-h-[min(600px,calc(100svh-24px))] animate-cookie-in flex-col">
          <div className="flex items-start justify-between gap-4 p-5 pb-4">
            <div>
              <h2 id="cookie-title" className="text-2xl font-medium tracking-tight">
                {t.cookies.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed">{introText}</p>
            </div>
            <button type="button" aria-label={t.cookies.close} onClick={closePanel} className="cursor-pointer p-1 leading-none">
              ✕
            </button>
          </div>

          {/* Only this part scrolls, so the buttons always stay visible. */}
          <div className="min-h-0 flex-1 space-y-2 overflow-y-auto px-5">
            {rows.map((row) => {
              const isRowOpen = openRows.includes(row);
              const isOn = row === "essential" || choice[row];

              return (
                <div key={row} className="overflow-hidden rounded-[5px] border border-graphite/10">
                  <div className="flex items-center justify-between gap-3 bg-graphite/10 px-4">
                    <button
                      type="button"
                      aria-expanded={isRowOpen}
                      onClick={() => toggleRow(row)}
                      className="flex flex-1 cursor-pointer items-center gap-3 py-3.5 text-left text-sm font-medium"
                    >
                      <svg
                        viewBox="0 0 16 16"
                        className={`h-3.5 w-3.5 transition-transform duration-300 ${isRowOpen ? "rotate-180" : ""}`}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        aria-hidden="true"
                      >
                        <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {t.cookies.rows[row].title}
                    </button>

                    {row === "essential" ? (
                      <span className="text-xs">{t.cookies.alwaysOn}</span>
                    ) : (
                      <button
                        type="button"
                        role="switch"
                        aria-checked={isOn}
                        aria-label={t.cookies.rows[row].title}
                        onClick={() => setChoice({ ...choice, [row]: !isOn })}
                        className="flex cursor-pointer items-center gap-2 py-2 text-xs"
                      >
                        {isOn ? t.cookies.on : t.cookies.off}
                        <span
                          className={`h-5 w-9 rounded-[5px] p-0.5 transition-colors duration-300 ${
                            isOn ? "bg-deep-teal" : "bg-graphite/50"
                          }`}
                        >
                          <span
                            className={`block h-4 w-4 rounded-[3px] bg-white transition-transform duration-300 ${
                              isOn ? "translate-x-4" : ""
                            }`}
                          />
                        </span>
                      </button>
                    )}
                  </div>

                  {/* Growing a grid row from 0 to full size makes the text slide open. */}
                  <div
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                      isRowOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden" aria-hidden={!isRowOpen}>
                      <p className="px-4 py-3 text-sm leading-relaxed">{t.cookies.rows[row].text}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-2 p-5 pt-4">
            <CookieButton filled label={t.cookies.accept} onClick={() => save(everythingAllowed)} className="flex-1 whitespace-nowrap" />
            <CookieButton filled label={t.cookies.decline} onClick={() => save(nothingAllowed)} className="flex-1 whitespace-nowrap" />
            <CookieButton label={t.cookies.save} onClick={() => save(choice)} className="flex-1 whitespace-nowrap" />
          </div>
        </div>
      )}
    </div>
  );
}
