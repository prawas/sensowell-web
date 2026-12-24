"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Grain } from "@/components/ui/Grain";
import { useLanguage } from "@/lib/language";

// The four labels, from top to bottom. "side" = where the label stands on wide screens.
// x and y are spots on the mannequin picture, as a percentage of its width and height.
const stats = [
  { key: "breathing", side: "left", x: 50, y: 20 },
  { key: "heartRate", side: "right", x: 57, y: 40 },
  { key: "sleepStages", side: "right", x: 50, y: 54 },
  { key: "movement", side: "left", x: 42, y: 76 },
] as const;

// Gives 0 before "start", 1 after "end", and a smooth value in between.
function step(progress: number, start: number, end: number) {
  const x = Math.min(1, Math.max(0, (progress - start) / (end - start)));
  return x * x * (3 - 2 * x);
}

export function BodySensing() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const mannequinRef = useRef<HTMLDivElement>(null);
  const labelsRef = useRef<HTMLUListElement>(null);
  const markersRef = useRef<SVGSVGElement>(null);
  // 0 = the section just filled the screen. 1 = the end of the section.
  const [progress, setProgress] = useState(0);
  // Which label the mouse is on. null = none.
  const [hovered, setHovered] = useState<string | null>(null);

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

  // After every scroll, place the numbered dots and the lines.
  // The mannequin moves and shrinks, so the spots have to be measured again.
  useEffect(() => {
    const screen = screenRef.current;
    const mannequin = mannequinRef.current;
    const labels = labelsRef.current;
    const markers = markersRef.current;
    if (!screen || !mannequin || !labels || !markers) return;

    const screenBox = screen.getBoundingClientRect();
    const bodyBox = mannequin.getBoundingClientRect();
    const isPortrait = screenBox.width < screenBox.height;
    const lastY = { left: 0, right: 0 };

    stats.forEach((stat, index) => {
      const label = labels.children[index] as HTMLElement;
      const marker = markers.children[index] as SVGGElement;
      // Where this spot is on the screen, inside the sticky section.
      const x = bodyBox.left - screenBox.left + (bodyBox.width * stat.x) / 100;
      const y = bodyBox.top - screenBox.top + (bodyBox.height * stat.y) / 100;

      label.dataset.hot = marker.dataset.hot = String(hovered === stat.key);
      marker.querySelector("g")?.setAttribute("transform", `translate(${x} ${y})`);

      const line = marker.querySelector("line");
      line?.setAttribute("visibility", isPortrait ? "hidden" : "visible");
      // Upright screens: the labels are a fixed list, and only the numbers sit on the body.
      if (isPortrait) {
        label.style.transform = "";
        return;
      }

      // Wide screens: the label follows the height of its spot, without touching the one above it.
      const room = label.offsetHeight + 16;
      const labelY = Math.min(screenBox.height - room - 24, Math.max(y - 12, 100, lastY[stat.side]));
      lastY[stat.side] = labelY + room;
      label.style.transform = `translateY(${labelY}px)`;
      const lineStart = stat.side === "left" ? label.offsetLeft + label.offsetWidth + 12 : label.offsetLeft - 12;
      line?.setAttribute("x1", String(lineStart));
      line?.setAttribute("y1", String(labelY + 12));
      line?.setAttribute("x2", String(x));
      line?.setAttribute("y2", String(y));
    });
  }, [progress, hovered, detailsIn]);

  return (
    // The section is 2 screens tall, so there is room to scroll.
    <section ref={sectionRef} className="relative h-[200vh] bg-white text-graphite">
      {/* This screen stays in place while the user scrolls the section. */}
      <div ref={screenRef} className="sticky top-0 h-svh overflow-hidden">
        {/* 1. Headline on the white background. */}
        <h2
          className="absolute inset-x-0 top-[15svh] standard-heading heading-size px-6 text-center short:top-[104px] short:text-[22px]"
          style={{ opacity: 1 - titleOut }}
        >
          {t.bodySensing.line1}
          <br />
          {t.bodySensing.line2}
        </h2>

        {/* 2. Day gradient panel. It starts below the screen and slides up. */}
        <div
          className="absolute inset-x-2 inset-y-0 overflow-hidden rounded-[32px] bg-day"
          style={{ transform: `translateY(${(1 - panelUp) * 100}%)` }}
        >
          <Grain />
        </div>

        {/* 3. Mannequin. It starts large (only the head fits) and scales down.
            --zoom is the starting size. Phones need a bigger one. */}
        <div
          ref={mannequinRef}
          className="absolute left-1/2 aspect-[505/1024] h-[46svh] origin-top [--zoom:3.8] md:h-[72svh] md:[--zoom:2.6]"
          style={{
            top: `${32 - zoomOut * 16}svh`,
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
        </div>

        {/* 4. Numbered dots and lines, the same look as the topper labels. */}
        <svg
          ref={markersRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-300"
          style={{ opacity: detailsIn }}
        >
          {stats.map((stat, index) => (
            <g key={stat.key} className="group">
              <line className="stroke-graphite/30 group-data-[hot=true]:stroke-deep-teal" />
              <g
                className="pointer-events-auto cursor-pointer"
                onPointerEnter={() => setHovered(stat.key)}
                onPointerLeave={() => setHovered(null)}
              >
                <circle r="11" className="fill-white stroke-graphite/20 group-data-[hot=true]:fill-soft-mint" />
                <text textAnchor="middle" dy="4" className="fill-graphite font-heading text-[11px] font-extrabold">
                  {index + 1}
                </text>
              </g>
            </g>
          ))}
        </svg>

        {/* 5. The labels: a list at the bottom on upright screens, beside the mannequin on wide ones. */}
        <ul
          ref={labelsRef}
          className="absolute inset-x-5 bottom-5 grid grid-cols-2 gap-x-4 gap-y-3 landscape:inset-0 landscape:block md:bottom-8"
          style={{ opacity: detailsIn }}
        >
          {stats.map((stat, index) => (
            <li
              key={stat.key}
              className={`group landscape:absolute landscape:top-0 landscape:w-[min(22vw,240px)] ${
                stat.side === "left" ? "landscape:left-[4vw]" : "landscape:right-[4vw] landscape:text-right"
              }`}
              onPointerEnter={() => setHovered(stat.key)}
              onPointerLeave={() => setHovered(null)}
            >
              <h3 className="standard-subheading transition-colors duration-300 group-data-[hot=true]:text-deep-teal max-md:text-sm short:text-sm">
                <span className="text-deep-teal landscape:hidden">{index + 1}. </span>
                {t.bodySensing.stats[stat.key].title}
              </h3>
              <p className="mt-1 text-xs leading-snug text-grey md:mt-2 md:text-sm short:mt-1 short:text-xs">
                {t.bodySensing.stats[stat.key].text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
