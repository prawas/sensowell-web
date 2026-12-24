"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { OPEN_CONTACT_EVENT } from "@/lib/contact-form";
import { useLanguage, type Language } from "@/lib/language";
import { siteConfig } from "@/lib/site";
import { CartPanel } from "./CartPanel";
import { NavMenu } from "./NavMenu";

// Flag icons for the three languages.
function Flag({ code }: { code: Language }) {
  if (code === "nl") {
    return (
      <svg viewBox="0 0 60 30" className="h-4 w-6 rounded-[2px]" aria-hidden="true">
        <rect width="60" height="10" y="0" fill="#AE1C28" />
        <rect width="60" height="10" y="10" fill="#FFFFFF" />
        <rect width="60" height="10" y="20" fill="#21468B" />
      </svg>
    );
  }
  if (code === "de") {
    return (
      <svg viewBox="0 0 60 30" className="h-4 w-6 rounded-[2px]" aria-hidden="true">
        <rect width="60" height="10" y="0" fill="#000000" />
        <rect width="60" height="10" y="10" fill="#DD0000" />
        <rect width="60" height="10" y="20" fill="#FFCE00" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 60 30" className="h-4 w-6 rounded-[2px]" aria-hidden="true">
      <rect width="60" height="30" fill="#012169" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" strokeWidth="4" />
      <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
      <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  );
}

// Small arrow next to the flag. It points down, because the list opens downward.
function ChevronDown() {
  return (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Shopping cart icon (handle, basket, and two wheels).
function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 4h3l2.2 10.2a1 1 0 0 0 1 .8h9.6a1 1 0 0 0 1-.8L21 7H6" />
      <circle cx="9.5" cy="19.5" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="17.5" cy="19.5" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

const languageOptions: { code: Language; label: string }[] = [
  { code: "en", label: "English" },
  { code: "nl", label: "Nederlands" },
  { code: "de", label: "Deutsch" },
];

export function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  // true = the menu opens with the contact form instead of the tiles.
  const [startWithContact, setStartWithContact] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  // 0 = top of the page, 1 = bottom. The bar fills up with this value.
  const [scrollProgress, setScrollProgress] = useState(0);
  // Closing by dragging: where the drag started (null = not dragging),
  // and how many pixels the panel has been pulled up.
  const [dragStart, setDragStart] = useState<number | null>(null);
  const [pulledUp, setPulledUp] = useState(0);
  // Points to the language button and its list.
  const langRef = useRef<HTMLDivElement>(null);

  // Work out how far down the page the visitor is, as a number from 0 to 1.
  useEffect(() => {
    const updateProgress = () => {
      const room = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(room > 0 ? Math.min(1, Math.max(0, window.scrollY / room)) : 0);
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  // While the language list is open, close it when the user clicks anywhere outside it.
  useEffect(() => {
    if (!langOpen) return;

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!langRef.current?.contains(event.target as Node)) setLangOpen(false);
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, [langOpen]);

  // "Contact us" in the footer sends a signal. Then the menu opens with the contact form.
  useEffect(() => {
    const openContact = () => {
      setPulledUp(0);
      setLangOpen(false);
      setCartOpen(false);
      setStartWithContact(true);
      setMenuOpen(true);
    };

    window.addEventListener(OPEN_CONTACT_EVENT, openContact);
    return () => window.removeEventListener(OPEN_CONTACT_EVENT, openContact);
  }, []);

  // The Escape key closes whatever is open.
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      setCartOpen(false);
      setLangOpen(false);
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, []);

  // Let go of the grab bar: pulled up far enough closes the menu, otherwise it drops back.
  const endDrag = () => {
    if (dragStart === null) return;
    setDragStart(null);
    if (pulledUp > 80) {
      setMenuOpen(false);
      setCartOpen(false);
    }
    else setPulledUp(0);
  };

  return (
    <>
      {/* Darkens the page behind the open menu. Clicking it closes the menu. */}
      <div
        aria-hidden="true"
        onClick={() => setMenuOpen(false)}
        className={`fixed inset-0 z-40 bg-graphite/50 transition-opacity duration-500 ${
          menuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Fixed to the top center. Glass look: see-through white + blur. */}
      <header className="fixed left-1/2 top-3 z-50 w-[min(540px,calc(100vw-24px))] -translate-x-1/2 text-graphite md:top-5">
        <nav
          className={`relative rounded-[18px] border border-white/50 shadow-[0_12px_40px_rgba(31,41,55,0.18)] backdrop-blur-xl backdrop-saturate-150 transition-colors duration-300 ${
            menuOpen ? "bg-white/70" : "bg-white/55"
          }`}
        >
          {/* Scroll tracker: a soft fill that grows from the left as you scroll down.
              The outer box has the same shape as the whole bar, so nothing can stick out.
              (17px = the bar's 18px corners minus its 1px border.)
              The fill is as tall as the navbar, so it also covers the menu when that is open. */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[17px]">
            <div
              className="h-full bg-graphite/15 transition-[width] duration-100 ease-linear"
              style={{ width: `${scrollProgress * 100}%` }}
            />
          </div>

          {/* The bar itself, always visible: logo, language, cart, hamburger. */}
          <div className="relative z-10 flex h-[68px] items-center pl-3 pr-2 sm:gap-2 sm:px-4 md:h-[72px] md:gap-3 md:px-6">
            <Link
              href="/"
              onClick={() => {
                setMenuOpen(false);
                setCartOpen(false);
              }}
              className="mr-auto"
              aria-label={siteConfig.logo.alt}
            >
              {/* The logo file has empty space around it, so it sits in a small window. */}
              <span className="relative block h-[24px] w-[142px] overflow-hidden sm:h-[26px] sm:w-[160px] md:h-[28px] md:w-[176px]">
                <Image
                  src={siteConfig.logo.black}
                  alt=""
                  width={193}
                  height={109}
                  className="absolute left-1/2 top-1/2 h-[87px] w-[153px] max-w-none -translate-x-1/2 -translate-y-1/2 sm:h-[95px] sm:w-[168px] md:h-[109px] md:w-[193px]"
                  priority
                />
              </span>
            </Link>

            <div ref={langRef} className="relative">
              <button
                type="button"
                onClick={() => setLangOpen(!langOpen)}
                aria-label={t.nav.changeLanguage}
                aria-expanded={langOpen}
                className="flex h-11 cursor-pointer items-center gap-1.5 px-1 sm:gap-2 sm:px-2"
              >
                <Flag code={language} />
                <ChevronDown />
              </button>

              {/* The language list. It opens below the bar. */}
              {langOpen && (
                <ul className="absolute right-0 top-[calc(100%+12px)] z-20 w-40 rounded-[12px] border border-white/40 bg-white/90 p-1.5 text-sm shadow-xl backdrop-blur-xl">
                  {languageOptions.map((option) => (
                    <li key={option.code}>
                      <button
                        type="button"
                        onClick={() => {
                          setLanguage(option.code);
                          setLangOpen(false);
                        }}
                        className={`flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-left hover:bg-graphite/5 ${
                          language === option.code ? "bg-graphite/10 font-medium" : ""
                        }`}
                      >
                        <Flag code={option.code} />
                        <span>{option.label}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <button
              type="button"
              aria-label={t.nav.cart}
              aria-expanded={cartOpen}
              onClick={() => {
                setLangOpen(false);
                setMenuOpen(false);
                setCartOpen(!cartOpen);
              }}
              className="flex h-11 w-9 cursor-pointer items-center justify-center sm:w-11"
            >
              <CartIcon />
            </button>

            {/* Two lines that turn into an X when the menu is open. */}
            <button
              type="button"
              aria-label={menuOpen ? t.nav.closeMenu : t.nav.menu}
              aria-expanded={menuOpen}
              aria-controls="nav-menu"
              onClick={() => {
                setPulledUp(0);
                setCartOpen(false);
                setStartWithContact(false);
                setMenuOpen(!menuOpen);
              }}
              className="relative h-11 w-11 shrink-0 cursor-pointer rounded-[12px] bg-white shadow-sm"
            >
              <span className={`absolute left-[14px] top-[21px] h-[1.5px] w-4 bg-current transition-transform duration-300 ${menuOpen ? "rotate-45" : "-translate-y-[3px]"}`} />
              <span className={`absolute left-[14px] top-[21px] h-[1.5px] w-4 bg-current transition-transform duration-300 ${menuOpen ? "-rotate-45" : "translate-y-[3px]"}`} />
            </button>
          </div>

          {/* The menu opens downward: this grid row goes from 0 to full height.
              "inert" means the hidden links can't be clicked or reached with Tab. */}
          <div
            id="nav-menu"
            inert={!menuOpen}
            className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
              menuOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
            }`}
          >
            <div className="overflow-hidden">
              {/* A negative margin pulls the bottom edge up while dragging. */}
              <div className="overflow-hidden">
                <div
                  className={dragStart === null ? "transition-[margin] duration-500 ease-out motion-reduce:transition-none" : ""}
                  style={{ marginBottom: -pulledUp }}
                >
                  <NavMenu isOpen={menuOpen} startWithContact={startWithContact} onClose={() => setMenuOpen(false)} />
                </div>
              </div>

              {/* The grab bar. Drag it up to close the menu. */}
              <div
                aria-hidden="true"
                className="flex h-7 cursor-grab touch-none items-center justify-center active:cursor-grabbing"
                onPointerDown={(event) => {
                  // Keep following the finger or mouse, even when it leaves the bar.
                  event.currentTarget.setPointerCapture(event.pointerId);
                  setDragStart(event.clientY);
                }}
                onPointerMove={(event) => {
                  if (dragStart !== null) setPulledUp(Math.max(0, dragStart - event.clientY));
                }}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
              >
                <span className="h-1 w-16 rounded-full bg-graphite/30" />
              </div>
            </div>
          </div>
        </nav>
      </header>

      <CartPanel isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
