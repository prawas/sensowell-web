"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/site";

const bars = [0, 1, 2, 3, 4];

// How long the bars need to cover the whole screen, in milliseconds.
const COVER_TIME = 700;
// How long the screen stays covered before it opens, so there is time to see the logo.
const HOLD_TIME = 350;

// Five graphite bars that cover the screen, then slide away one by one (bottom bar first).
// The logo sits in the middle while the screen is covered.
// They show every time the site is opened, and when someone clicks a link inside the site.
// The movements are in globals.css: bars-in and bars-out.
export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  // "out" = sliding away. "in" = covering the screen. It starts with "out", so the
  // very first thing a visitor sees is a covered screen that opens up.
  const [phase, setPhase] = useState<"in" | "out">("out");

  // The address changed, so the new page is ready behind the bars: open up.
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setPhase("out");
  }

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      // Leave these alone: other websites, email links, downloads and "open in a new tab".
      if (!link || link.origin !== location.origin || link.target === "_blank" || link.hasAttribute("download")) return;
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      // Stop the link from working right away. First cover the screen, then go there ourselves.
      event.preventDefault();
      const { pathname: path, search, hash } = new URL(link.href);
      const wantsLessMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
      setPhase("in");

      setTimeout(
        () => {
          // A new page starts at the top. Nobody sees this jump, because the bars are in front.
          if (!hash) window.scrollTo(0, 0);
          router.push(path + search + hash);

          // A link to a place on this same page: the address path stays the same,
          // so we jump there and open up ourselves.
          if (path === location.pathname) {
            document.getElementById(hash.slice(1))?.scrollIntoView();
            setPhase("out");
          }
        },
        wantsLessMotion ? 0 : COVER_TIME,
      );
    };

    // "true" means we hear the click before the link itself does.
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, [router]);

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[70] overflow-hidden motion-reduce:hidden ${phase === "out" ? "pointer-events-none" : ""}`}
    >
      {bars.map((bar) => (
        <div
          key={bar}
          className={`absolute inset-x-0 h-[calc(20%+1px)] bg-graphite-rich ${phase === "in" ? "animate-bars-in" : "animate-bars-out"}`}
          style={{
            top: `${bar * 20}%`,
            // Every bar shows its own slice of one big background, so together they look like one.
            backgroundSize: "100% 500%",
            backgroundPosition: `0 ${bar * 25}%`,
            // The bottom bar starts, each bar above it follows a little later.
            animationDelay: `${(phase === "in" ? 0 : HOLD_TIME) + (4 - bar) * 70}ms`,
          }}
        />
      ))}

      {/* After the bars in the code, so it is drawn on top of them. */}
      <div className="absolute inset-0 flex items-center justify-center">
        <Image
          src={siteConfig.logo.white}
          alt=""
          width={448}
          height={252}
          loading="eager"
          className={`h-auto w-[min(80vw,420px)] ${phase === "in" ? "animate-logo-in" : "animate-logo-out"}`}
          style={{ animationDelay: `${phase === "in" ? 300 : HOLD_TIME}ms` }}
        />
      </div>
    </div>
  );
}
