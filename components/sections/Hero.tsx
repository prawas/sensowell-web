"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useState } from "react";

// The homepage hero: a looping video, with the headline and buttons on top.
export function Hero() {
  // 0 means the page is at the top. 1 means the hero has finished shrinking.
  const [progress, setProgress] = useState(0);

  // Measure the navbar so the hero fills the rest of the screen.
  useLayoutEffect(() => {
    const updateOffset = () => {
      const header = document.querySelector("header");
      if (!header) return;
      const offset = Math.round(header.getBoundingClientRect().bottom);
      document.documentElement.style.setProperty("--hero-offset", `${offset}px`);
    };

    updateOffset();
    window.addEventListener("resize", updateOffset);
    return () => {
      window.removeEventListener("resize", updateOffset);
      document.documentElement.style.removeProperty("--hero-offset");
    };
  }, []);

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

  const heroHeight = "calc(100svh - var(--hero-offset, 64px))";
  // These grow with the scroll, so the change follows the user's movement.
  const inset = progress * 20;
  const radius = progress * 32;
  const shrink = progress * 28;
  const panelHeight = `calc(${heroHeight} - ${shrink}px)`;

  return (
    // Dark background shows in the gap once the hero pulls in from the edges.
    <section className="bg-night">
      <div
        className="relative isolate overflow-hidden text-white"
        style={{
          minHeight: panelHeight,
          marginLeft: inset,
          marginRight: inset,
          marginTop: inset / 2,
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
          className="absolute inset-0 bg-linear-to-t from-night via-night/35 to-transparent"
        />

        <div
          className="relative z-10 flex flex-col justify-end px-6 pb-10 sm:px-10 lg:px-16 lg:pb-14"
          style={{ minHeight: panelHeight }}
        >
          <h1 className="max-w-3xl font-heading text-5xl font-medium leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Better Sleep,
            <br />
            Sensed Quietly.
          </h1>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70 sm:text-base">
            A Contactless sensor placed inside the topper tracks your body activity
            during different sleep stages
          </p>

          <div className="mt-6 flex items-center gap-5">
            <Link
              href="/forma"
              className="rounded-full bg-white px-5 py-2.5 text-sm font-medium text-night"
            >
              Shop now
            </Link>
            <Link
              href="/how-it-works"
              className="text-sm text-white underline underline-offset-4"
            >
              How it works
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
