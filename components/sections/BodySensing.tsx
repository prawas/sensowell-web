"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/lib/language";

// Where each text sits around the mannequin. The words are in lib/language.tsx.
const stats = [
  { key: "breathing", position: "left-[8%] top-[30%]" },
  { key: "heartRate", position: "right-[8%] top-[30%]" },
  { key: "movement", position: "left-[8%] top-[64%]" },
  { key: "sleepStages", position: "right-[8%] top-[64%]" },
] as const;

// Gives 0 before "start", 1 after "end", and a smooth value in between.
function step(progress: number, start: number, end: number) {
  const x = Math.min(1, Math.max(0, (progress - start) / (end - start)));
  return x * x * (3 - 2 * x);
}

export function BodySensing() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  // 0 = the section just filled the screen. 1 = the end of the section.
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const section = sectionRef.current;
      if (!section) return;
      const scrollRoom = section.offsetHeight - window.innerHeight;
      const scrolled = -section.getBoundingClientRect().top;
      setProgress(Math.min(1, Math.max(0, scrolled / scrollRoom)));
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  // The timeline. Change these numbers to move each part earlier or later.
  const titleOut = step(progress, 0.08, 0.25);
  const panelUp = step(progress, 0.1, 0.55);
  const zoomOut = step(progress, 0.1, 0.65);
  const detailsIn = step(progress, 0.65, 0.8);

  return (
    // The section is 3 screens tall, so there is room to scroll.
    <section ref={sectionRef} className="relative h-[300vh] bg-white text-graphite">
      {/* This screen stays in place while the user scrolls the section. */}
      <div className="sticky top-0 h-svh overflow-hidden">
        {/* 1. Headline on the white background. */}
        <h2
          className="absolute inset-x-0 top-[15svh] px-6 text-center font-heading text-[28px] font-medium leading-tight tracking-tight md:text-6xl"
          style={{ opacity: 1 - titleOut }}
        >
          {t.bodySensing.line1}
          <br />
          {t.bodySensing.line2}
        </h2>

        {/* 2. Cream panel. It starts below the screen and slides up. */}
        <div
          className="absolute inset-x-2 inset-y-0 rounded-[32px] bg-sand"
          style={{ transform: `translateY(${(1 - panelUp) * 100}%)` }}
        />

        {/* 3. Mannequin. It starts large (only the head fits) and scales down.
            --zoom is the starting size. Phones need a bigger one. */}
        <div
          className="absolute left-1/2 aspect-[505/1024] h-[50svh] origin-top [--zoom:3.8] md:h-[76svh] md:[--zoom:2.6]"
          style={{
            top: `${34 - zoomOut * 19}svh`,
            transform: `translateX(-50%) scale(calc(1 + (var(--zoom) - 1) * ${1 - zoomOut}))`,
          }}
        >
          <Image
            src="/images/sections/mannequin.png"
            alt={t.bodySensing.imageAlt}
            fill
            sizes="1000px"
            className="object-contain"
          />

          {/* Teal sensor lines on the mouth, chest and hips. */}
          <svg
            viewBox="0 0 505 1024"
            className="absolute inset-0 h-full w-full overflow-visible"
            style={{ opacity: detailsIn }}
            fill="none"
            stroke="#0e7c7b"
            strokeWidth="2"
            aria-hidden="true"
          >
            <circle cx="253" cy="205" r="24" />
            <circle cx="253" cy="205" r="44" opacity="0.6" />
            <circle cx="253" cy="205" r="66" opacity="0.3" />

            <circle cx="290" cy="410" r="7" fill="#0e7c7b" />
            <circle cx="290" cy="410" r="20" opacity="0.5" />

            <path d="M84 730 Q64 790 84 850 M421 730 Q441 790 421 850" />
            <path d="M62 710 Q36 790 62 870 M443 710 Q469 790 443 870" opacity="0.5" />
          </svg>
        </div>

        {/* 4. Texts beside the mannequin, for big screens. */}
        <div className="hidden md:block" style={{ opacity: detailsIn }}>
          {stats.map((stat) => (
            <div key={stat.key} className={`absolute w-[22%] max-w-[240px] text-center ${stat.position}`}>
              <h3 className="text-2xl font-medium">{t.bodySensing.stats[stat.key].title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-grey">{t.bodySensing.stats[stat.key].text}</p>
            </div>
          ))}
        </div>

        {/* The same texts under the mannequin, for phones. */}
        <div
          className="absolute inset-x-6 top-[68svh] grid grid-cols-2 gap-x-4 gap-y-3 text-center md:hidden"
          style={{ opacity: detailsIn }}
        >
          {stats.map((stat) => (
            <div key={stat.key}>
              <h3 className="text-base font-medium">{t.bodySensing.stats[stat.key].title}</h3>
              <p className="mt-0.5 text-xs leading-snug text-grey">{t.bodySensing.stats[stat.key].text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
