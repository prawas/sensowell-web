"use client";

import Image from "next/image";
import { useState } from "react";
import { Grain } from "@/components/ui/Grain";
import { useLanguage } from "@/lib/language";

// The three steps. The words are in lib/language.tsx.
// focus = which part of the photo stays visible when it is cropped.
const steps = [
  { key: "place", src: "/images/how/place.png", focus: "52% 40%" },
  { key: "sleep", src: "/images/how/sleep.png", focus: "50% 45%" },
  { key: "insights", src: "/images/how/insights.png", focus: "60% 40%" },
] as const;

type StepKey = (typeof steps)[number]["key"];

export function HowItWorks() {
  const { t } = useLanguage();
  // Which card is open. null means all three are closed.
  const [open, setOpen] = useState<StepKey | null>(null);

  return (
    // Two screens tall: the first screen stays in place while the 3D topper slides over it.
    // The id is where every "How it works" link goes (/#how-it-works).
    <section id="how-it-works" className="relative h-[200vh] bg-white text-graphite">
      <div className="sticky top-0 flex h-svh flex-col justify-center px-4 pb-4 pt-24 md:px-16 md:pb-8 md:pt-28 short:pb-3 short:pt-24">
        <Grain />
        <h2 className="standard-heading heading-size relative text-center">
          {t.how.title}
        </h2>

        {/* Under each other on phones, side by side on bigger screens.
            The open card takes a bigger share of the space, so the others shrink. */}
        <ul className="relative mx-auto mt-5 flex min-h-0 w-full max-w-[1200px] flex-1 flex-col gap-2.5 md:mt-10 md:max-h-[400px] md:flex-row short:mt-3 short:flex-row">
          {steps.map((step) => {
            const isOpen = open === step.key;
            const card = t.how.cards[step.key];

            return (
              <li
                key={step.key}
                className={`relative min-h-0 min-w-0 basis-0 overflow-hidden rounded-[14px] bg-graphite text-white transition-[flex-grow] duration-700 ease-[cubic-bezier(0.25,0.8,0.25,1)] motion-reduce:transition-none ${
                  isOpen ? "grow-[1.9]" : "grow"
                }`}
              >
                <Image src={step.src} alt="" fill sizes="(min-width: 768px) 600px, 100vw" className="object-cover" style={{ objectPosition: step.focus }} />
                {/* A dark fade at the bottom, so the white text can be read on a bright photo. */}
                <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-graphite/90 via-graphite/45 to-transparent" />

                <span className="absolute left-3 top-3 rounded-full bg-graphite/35 px-3 py-1 text-xs backdrop-blur-md">{card.label}</span>

                <div className="absolute inset-x-4 bottom-3 md:inset-x-6 md:bottom-5">
                  <h3 className="standard-subheading short:text-base">{card.title}</h3>
                  {/* Growing a grid row from 0 to full size slides the text open. */}
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out motion-reduce:transition-none ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden" aria-hidden={!isOpen}>
                      {/* A fixed width stops the lines from jumping while the card grows. */}
                      <p className="pt-1 text-[13px] leading-snug text-white/90 md:w-[min(400px,32vw)] md:pt-2 md:text-base short:pt-1 short:text-xs">{card.text}</p>
                    </div>
                  </div>
                </div>

                {/* The button covers the whole card, so a click anywhere opens or closes it. */}
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-label={card.title}
                  onClick={() => setOpen(isOpen ? null : step.key)}
                  className="absolute inset-0 cursor-pointer rounded-[14px] focus-visible:-outline-offset-4 focus-visible:outline-white"
                >
                  {/* Turning a + by 45 degrees makes it an ×. */}
                  <span className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-graphite/35 backdrop-blur-md transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}>
                    <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                      <path d="M8 2v12 M2 8h12" />
                    </svg>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
