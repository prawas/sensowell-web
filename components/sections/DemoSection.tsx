"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Grain } from "@/components/ui/Grain";
import { useLanguage } from "@/lib/language";

// Gives 0 before "start", 1 after "end", and a smooth value in between.
function step(progress: number, start: number, end: number) {
  const x = Math.min(1, Math.max(0, (progress - start) / (end - start)));
  return x * x * (3 - 2 * x);
}

// The company logos at the bottom. The list is shown 3 times in a row,
// so the strip can keep sliding left without running out.
const logos = [
  { name: "Wasdroom", src: "/images/logos/wasdroom-cutout.png", size: "h-10 w-[67px] lg:h-14 lg:w-[93px]" },
  { name: "Kamjo", src: "/images/logos/kamjo-cream.png", size: "h-10 w-[81px] lg:h-14 lg:w-[114px]" },
  { name: "Sensowell", src: "/images/logos/sensowell.png", size: "h-[18px] w-[131px] lg:h-6 lg:w-[175px]" },
];

export function DemoSection() {
  const { language, t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);

  // 0 = the panel is still off the screen. 1 = the day gradient panel has taken over.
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
  const panelIn = step(progress, 0.08, 0.5);
  // The slanted front edge straightens away once the panel has arrived,
  // so the corners are square when it rests.
  const slant = 12 * (1 - step(progress, 0.5, 0.65));
  const textIn = step(progress, 0.55, 0.75);
  // The logos slide left while the visitor scrolls through the day gradient panel.
  const logoShift = step(progress, 0.5, 0.95);

  return (
    // The section is 2 screens tall, so there is room to scroll.
    // -mt-[200vh] lays it over the end of the section before it. That section stays in place
    // and shows through, until the day gradient panel has slid over it.
    // pointer-events-none lets the mouse "go through" the empty, see-through part.
    <section ref={sectionRef} className="pointer-events-none relative z-20 -mt-[200vh] h-[200vh]">
      {/* The footer link "/#film" jumps to this spot, where the panel is fully visible. */}
      <span id="film" aria-hidden="true" className="absolute top-[85vh]" />

      {/* This screen stays in place while the user scrolls the section. */}
      <div className="sticky top-0 h-svh overflow-hidden">
        {/* The day gradient panel. It slides in from the right.
            The cut-off left edge makes the front edge look slanted. */}
        <div
          className="pointer-events-auto absolute inset-0 bg-day text-graphite"
          style={{
            transform: `translateX(${(1 - panelIn) * 105}%)`,
            clipPath: `polygon(${slant}% 0, 100% 0, 100% 100%, 0 100%)`,
          }}
        >
          <Grain />

          {/* Headline and text. Under each other on phones and tablets, side by side on
              big screens, where both are equally tall so the button lines up with the headline. */}
          <div className="absolute inset-x-6 bottom-24 top-[88px] flex flex-col justify-between gap-3 md:top-24 md:gap-6 md:inset-x-16 lg:bottom-auto lg:top-28 lg:flex-row">
            <h2
              className={`standard-heading ${
                // The German words are longer, so they need smaller letters.
                language === "de" ? "text-[min(12vw,12svh)] lg:text-[8vw]" : "text-[min(17vw,12svh)] lg:text-[11vw]"
              }`}
            >
              {t.demo.line1}
              <br />
              {t.demo.line2}
              <br />
              {t.demo.line3}
            </h2>

            {/* One bigger paragraph, one smaller paragraph, then the button. */}
            <div
              className="flex flex-col items-start lg:w-[26vw] lg:pb-[0.6vw] lg:pt-[0.9vw]"
              style={{ opacity: textIn, transform: `translateY(${(1 - textIn) * 16}px)` }}
            >
              <p className="font-heading text-lg font-medium leading-[1.2] lg:text-[1.85vw]">{t.demo.lead}</p>
              <p className="mb-4 mt-3 text-sm leading-snug lg:mb-7 lg:mt-[1.6vw] lg:max-w-[23vw] lg:text-[max(14px,1.1vw)]">{t.demo.body}</p>
              {/* mt-auto pushes the button to the bottom of the column. */}
              <Link
                href="/toppers"
                className="group standard-button bg-graphite text-white lg:mt-auto lg:min-h-14 lg:text-base"
              >
                <span className="underline-slide">{t.demo.button}</span>
                <svg viewBox="0 0 20 16" className="h-4 w-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2.8" aria-hidden="true">
                  <path d="M1 8h16 M11 2l6.5 6L11 14" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Company logos along the bottom. They slide left as you scroll. */}
          <div className="absolute inset-x-6 bottom-6 overflow-hidden md:inset-x-16 md:bottom-10">
            <div className="flex w-max items-center" style={{ transform: `translateX(${-logoShift * 45}vw)` }}>
              {[0, 1, 2].flatMap((set) =>
                logos.map((logo) => (
                  <span key={`${set}-${logo.name}`} className="flex w-[40vw] shrink-0 justify-center lg:w-[18vw]">
                    {/* The logo file works like a stencil: it only decides the shape.
                        bg-current fills it with the text colour, so every logo is graphite. */}
                    <span
                      role="img"
                      aria-label={logo.name}
                      aria-hidden={set > 0}
                      className={`bg-current ${logo.size}`}
                      style={{ mask: `url(${logo.src}) center / contain no-repeat` }}
                    />
                  </span>
                )),
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
