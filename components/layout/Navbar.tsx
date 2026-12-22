"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useLanguage, type Language } from "@/lib/language";
import { siteConfig } from "@/lib/site";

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

// Small arrow next to the flag to show it opens a dropdown.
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
  // Phone menu, language dropdown, and scroll state.
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Watch page scroll: after 24px, expand the bar to full width and turn it white.
  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "/how-it-works", label: t.nav.howItWorks },
    { href: "/#reviews", label: t.nav.reviews },
  ];

  return (
    // Fixed at the top so it always floats over the hero with zero white gap above it.
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-transparent transition-all duration-300 ease-out ${
        isScrolled ? "px-0 py-0" : "px-3 py-3 md:px-5"
      }`}
    >
      <nav
        className={`mx-auto transition-all duration-300 ease-out ${
          isScrolled
            ? "max-w-full rounded-none border-b border-zinc-200 bg-white text-[#1c1c1e] shadow-sm"
            : "max-w-[1440px] rounded-[22px] border border-white/15 bg-[#2c2c2e]/60 text-white backdrop-blur-md"
        }`}
      >
        {/* Fixed-width inner wrapper so the links, logo, and buttons never shift left/right when the bar expands. */}
        <div
          className={`relative mx-auto flex h-[72px] w-full max-w-[1440px] items-center justify-between transition-all duration-300 ease-out ${
            isScrolled ? "px-8 md:px-12" : "px-5 md:px-7"
          }`}
        >
          {/* Left links, hidden on phones. */}
          <ul className="hidden items-center gap-7 md:flex">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`text-[13px] font-medium uppercase tracking-wider transition-colors ${
                    isScrolled ? "text-[#1c1c1e]/85 hover:text-[#1c1c1e]" : "text-white/90 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* On phones the logo sits on the left. On wider screens it stays centered. */}
          <Link href="/" className="md:absolute md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2" aria-label={siteConfig.logo.alt}>
            {/* Swap between white and black logo so it stays readable on both backgrounds. */}
            <span className="relative block h-[24px] w-[142px] overflow-hidden md:h-[28px] md:w-[176px]">
              <Image
                src={isScrolled ? siteConfig.logo.black : siteConfig.logo.white}
                alt=""
                width={193}
                height={109}
                className="absolute left-1/2 top-1/2 h-[87px] w-[153px] max-w-none -translate-x-1/2 -translate-y-1/2 md:h-[109px] md:w-[193px]"
                priority
              />
            </span>
          </Link>

          {/* Right side: hidden on phones (moved into the hamburger menu), shown on md+ screens. */}
          <div className="ml-auto flex items-center gap-5 md:gap-7">
            <div className="relative hidden md:flex md:items-center">
              <button
                type="button"
                onClick={() => setLangOpen(!langOpen)}
                aria-label="Change language"
                aria-expanded={langOpen}
                className={`inline-flex items-center gap-2 transition-colors ${
                  isScrolled ? "text-[#1c1c1e]/85 hover:text-[#1c1c1e]" : "text-white/90 hover:text-white"
                }`}
              >
                <Flag code={language} />
                <ChevronDown />
              </button>

              {/* Dropdown menu with the language flags. */}
              {langOpen && (
                <ul
                  className={`absolute right-0 mt-3 w-36 rounded-xl border p-1.5 text-sm shadow-lg backdrop-blur-md ${
                    isScrolled
                      ? "border-zinc-200 bg-white text-[#1c1c1e]"
                      : "border-white/15 bg-[#2c2c2e]/95 text-white"
                  }`}
                >
                  {languageOptions.map((option) => (
                    <li key={option.code}>
                      <button
                        type="button"
                        onClick={() => {
                          setLanguage(option.code);
                          setLangOpen(false);
                        }}
                        className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left ${
                          isScrolled
                            ? `hover:bg-zinc-100 ${language === option.code ? "bg-zinc-100 font-medium" : ""}`
                            : `hover:bg-white/10 ${language === option.code ? "bg-white/10 font-medium" : ""}`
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

            <button type="button" aria-label="Cart" className="hidden items-center justify-center md:inline-flex">
              <CartIcon />
            </button>
            <Link
              href={siteConfig.cta.href}
              className={`hidden items-center justify-center rounded-[5px] px-8 py-[14px] font-body text-[15px] font-medium leading-none transition-colors md:inline-flex ${
                isScrolled ? "bg-[#1c1c1e] text-white" : "bg-white text-[#1c1c1e]"
              }`}
            >
              {t.nav.shopNow}
            </Link>
            <button
              type="button"
              className="text-2xl leading-none md:hidden"
              aria-label="Menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>
      </nav>

      {/* Phone menu: holds the links, language picker, cart, and shop button. */}
      {menuOpen && (
        <div
          className={`mx-auto mt-2 max-w-[1440px] space-y-4 rounded-2xl border px-5 py-4 backdrop-blur-md md:hidden ${
            isScrolled
              ? "border-zinc-200 bg-white text-[#1c1c1e] shadow-lg"
              : "border-white/15 bg-[#2c2c2e]/85 text-white"
          }`}
        >
          <ul className="space-y-1">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={() => setMenuOpen(false)} className="block py-2 text-[13px] font-medium uppercase tracking-wider">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Language choices inside the phone menu. */}
          <div className={`flex items-center gap-2 border-t pt-3 ${isScrolled ? "border-zinc-200" : "border-white/15"}`}>
            {languageOptions.map((option) => (
              <button
                key={option.code}
                type="button"
                onClick={() => setLanguage(option.code)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm ${
                  isScrolled
                    ? language === option.code
                      ? "bg-zinc-100 font-medium"
                      : "text-[#1c1c1e]/80 hover:bg-zinc-100"
                    : language === option.code
                      ? "bg-white/15 font-medium"
                      : "text-white/80 hover:bg-white/10"
                }`}
              >
                <Flag code={option.code} />
                <span>{option.code.toUpperCase()}</span>
              </button>
            ))}
          </div>

          {/* Cart and Shop now button inside the phone menu. */}
          <div className={`flex items-center gap-3 border-t pt-3 ${isScrolled ? "border-zinc-200" : "border-white/15"}`}>
            <button
              type="button"
              aria-label="Cart"
              className={`inline-flex h-[46px] w-[46px] items-center justify-center rounded-[5px] border ${
                isScrolled ? "border-zinc-300 text-[#1c1c1e]" : "border-white/20 text-white"
              }`}
            >
              <CartIcon />
            </button>
            <Link
              href={siteConfig.cta.href}
              onClick={() => setMenuOpen(false)}
              className={`inline-flex flex-1 items-center justify-center rounded-[5px] py-[14px] pl-6 pr-5 font-body text-[15px] font-medium leading-none ${
                isScrolled ? "bg-[#1c1c1e] text-white" : "bg-white text-[#1c1c1e]"
              }`}
            >
              {t.nav.shopNow}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
