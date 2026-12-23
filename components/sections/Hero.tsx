"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/language";

// The homepage hero: a looping video, with the headline and buttons on top.
export function Hero() {
  const { t } = useLanguage();
  // 0 means the page is at the top. 1 means the hero has finished shrinking.
  const [progress, setProgress] = useState(0);

  // As the user scrolls, move progress from 0 to 1.
  useEffect(() => {
    const updateProgress = () => {
      // The shrink finishes after scrolling about half a screen.
      const scrollRoom = window.innerHeight * 0.45;
      const next = Math.min(1, Math.max(0, window.scrollY / scrollRoom));
      setProgress(next);
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  // Full screen, because the navbar sits on top of the hero instead of above it.
  const heroHeight = "100svh";
  // These grow with the scroll, so the hero pulls in and shrinks noticeably.
  const inset = progress * 48;
  const radius = progress * 36;
  const shrink = progress * 96;
  const panelHeight = `calc(${heroHeight} - ${shrink}px)`;

  return (
    // White background only shows in the gap once the hero pulls in as you scroll.
    <section className="bg-white">
      <div
        className="relative isolate overflow-hidden text-white"
        style={{
          minHeight: panelHeight,
          marginLeft: inset,
          marginRight: inset,
          borderRadius: radius,
        }}
      >
        {/* Decorative background. muted is required or the browser will block autoplay. */}
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src="/videos/hero.mp4"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        />

        {/* Dark fade at the bottom so the white text stays readable. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-graphite via-graphite/35 to-transparent"
        />

        <div
          className="relative z-10 flex flex-col justify-end px-6 pb-10 sm:px-10 lg:px-16 lg:pb-32"
          style={{ minHeight: panelHeight }}
        >
          <h1 className="max-w-3xl font-heading text-5xl font-medium leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            {t.hero.line1}
            <br />
            {t.hero.line2}
          </h1>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70 sm:text-base">
            {t.hero.description}
          </p>

          <div className="mt-6 flex items-center gap-5">
            <Link
              href="/forma"
              className="inline-flex items-center justify-center rounded-[5px] bg-white px-8 py-[14px] font-body text-[15px] font-medium leading-none text-graphite"
            >
              <span className="underline-slide">{t.hero.shopNow}</span>
            </Link>
            <Link
              href="/how-it-works"
              className="text-[13px] font-medium uppercase tracking-wider text-white"
            >
              <span className="underline-redraw">{t.hero.howItWorks}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
