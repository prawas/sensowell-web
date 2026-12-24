"use client";

import { useEffect, useRef, useState } from "react";
import { Grain } from "@/components/ui/Grain";
import { useLanguage } from "@/lib/language";
import type { LayerKey, TopperFrame } from "@/lib/topper-scene";

// The layers with a label, from top to bottom. "side" = where the label stands on wide screens.
// The 3D topper also has a cotton layer and a bottom cover. Those have no label.
const layers: { key: Exclude<LayerKey, "cotton" | "base">; side: "left" | "right" }[] = [
  { key: "cover", side: "right" },
  { key: "wool", side: "left" },
  { key: "sensor", side: "right" },
  { key: "core", side: "left" },
];

// The 3D topper. Scrolling opens it and closes it again, dragging turns it.
// This file does the words and labels. The 3D itself is in lib/topper-scene.ts.
export function InsideTopper() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLParagraphElement>(null);
  const labelsRef = useRef<HTMLUListElement>(null);
  const markersRef = useRef<SVGSVGElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;
    let hasLeft = false;
    let stopScene: (() => void) | undefined;
    let wasOpened = false;

    // Runs after every drawing, up to 60 times a second. So we change the page directly
    // here: going through React state this often would be slow.
    const onFrame = ({ open, hovered, isDragging, width, height, points }: TopperFrame) => {
      const labels = labelsRef.current;
      const markers = markersRef.current;
      if (!labels || !markers || !headingRef.current || !hintRef.current) return;
      const isPortrait = width < height;
      const labelsShown = Math.min(1, Math.max(0, (open - 0.6) / 0.3));

      headingRef.current.style.opacity = String(Math.max(0, 1 - open * 5));
      // The hint is only needed before the first opening.
      if (open > 0.1) wasOpened = true;
      hintRef.current.style.opacity = isDragging || wasOpened ? "0" : "1";
      labels.style.opacity = markers.style.opacity = String(labelsShown);
      canvas.style.cursor = isDragging ? "grabbing" : "grab";

      const lastY = { left: 0, right: 0 };
      layers.forEach(({ key, side }, index) => {
        const label = labels.children[index] as HTMLElement;
        const marker = markers.children[index] as SVGGElement;
        const point = points[key];
        label.dataset.hot = marker.dataset.hot = String(hovered === key);
        marker.style.opacity = point.isCovered ? "0" : "1"; // no number on top of another layer
        marker.querySelector("g")?.setAttribute("transform", `translate(${point.x} ${point.y})`);

        // Phones held upright: the labels are a fixed list, and only the numbers move.
        const line = marker.querySelector("line");
        line?.setAttribute("visibility", isPortrait ? "hidden" : "visible");
        if (isPortrait) {
          label.style.transform = "";
          return;
        }

        // Wide screens: the label follows the height of its layer, without touching the one above it.
        const room = label.offsetHeight + 16;
        const y = Math.min(height - room, Math.max(point.y - 12, 100, lastY[side]));
        lastY[side] = y + room;
        label.style.transform = `translateY(${y}px)`;
        const lineStart = side === "left" ? label.offsetLeft + label.offsetWidth + 12 : label.offsetLeft - 12;
        line?.setAttribute("x1", String(lineStart));
        line?.setAttribute("y1", String(y + 12));
        line?.setAttribute("x2", String(point.x));
        line?.setAttribute("y2", String(point.y));
      });
    };

    // The 3D code is big, so it is only downloaded when the visitor gets close.
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        watcher.disconnect();
        import("@/lib/topper-scene")
          .then(({ createTopperScene }) => {
            if (!hasLeft) stopScene = createTopperScene({ canvas, section, onFrame });
          })
          .catch(() => setFailed(true));
      },
      { rootMargin: "150% 0px" },
    );
    watcher.observe(section);

    return () => {
      hasLeft = true;
      watcher.disconnect();
      stopScene?.();
    };
  }, []);

  return (
    // -mt-[100vh] makes it slide over "How it works". Its own last screen is room for
    // the next section to slide over this one.
    <section id="inside" ref={sectionRef} className="relative z-10 -mt-[100vh] h-[340vh] text-white">
      <div className="sticky top-0 h-svh overflow-hidden bg-graphite-stage">
        <Grain light />

        <div ref={headingRef} className="pointer-events-none absolute inset-x-0 top-[15svh] px-6 text-center short:top-[104px]">
          <h2 className="standard-heading heading-size short:text-[22px]">{t.inside.title}</h2>
          <p className="standard-text mx-auto mt-4 max-w-2xl text-balance text-white/70 short:hidden">{t.inside.text}</p>
        </div>

        {/* touch-pan-y: on a phone, up and down scrolls the page and sideways turns the topper. */}
        <canvas ref={canvasRef} role="img" aria-label={t.inside.canvas} className="absolute inset-0 h-full w-full cursor-grab touch-pan-y" />

        {/* The lines and numbered dots on top of the 3D. */}
        <svg ref={markersRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full opacity-0">
          {layers.map(({ key }, index) => (
            <g key={key} className="group transition-opacity duration-300">
              <line className="stroke-white/35 transition-[stroke] duration-300 group-data-[hot=true]:stroke-soft-mint" />
              <g>
                <circle r="11" className={`transition-[fill] duration-300 group-data-[hot=true]:fill-soft-mint ${key === "sensor" ? "fill-soft-mint" : "fill-white"}`} />
                <text textAnchor="middle" dy="4" className="fill-graphite font-heading text-[11px] font-extrabold">
                  {index + 1}
                </text>
              </g>
            </g>
          ))}
        </svg>

        {/* The labels: a list at the bottom on upright screens, beside the topper on wide ones. */}
        <ul
          ref={labelsRef}
          className={`pointer-events-none absolute inset-x-5 bottom-6 grid grid-cols-2 gap-x-5 gap-y-4 md:portrait:inset-x-16 md:portrait:bottom-16 ${
            failed ? "" : "opacity-0 landscape:inset-0 landscape:block"
          }`}
        >
          {layers.map(({ key, side }, index) => (
            <li
              key={key}
              className={`group ${
                failed ? "" : `landscape:absolute landscape:top-0 landscape:w-[min(21vw,270px)] ${side === "left" ? "landscape:left-[4vw]" : "landscape:right-[4vw]"}`
              }`}
            >
              <h3 className="standard-subheading transition-colors duration-300 group-data-[hot=true]:text-soft-mint max-md:text-sm short:text-sm">
                <span className="text-soft-mint landscape:hidden">{index + 1}. </span>
                {t.inside.layers[key].title}
              </h3>
              <p className="mt-1 text-xs leading-snug text-white/70 md:mt-2 md:text-base short:mt-1 short:text-xs">{t.inside.layers[key].text}</p>
            </li>
          ))}
        </ul>

        <p
          ref={hintRef}
          className={`pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/15 bg-graphite/50 px-4 py-2 text-xs text-white/80 backdrop-blur-md transition-opacity duration-300 md:bottom-8 md:text-sm ${
            failed ? "hidden" : ""
          }`}
        >
          {t.inside.hint}
        </p>

        {failed && <p className="absolute inset-x-6 top-1/2 text-center text-sm text-white/70">{t.inside.failed}</p>}
      </div>
    </section>
  );
}
