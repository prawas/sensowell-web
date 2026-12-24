"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/lib/language";

// The photos, in the order they appear.
// key = finds the description in lib/language.tsx. group = decides the headline and text.
// focus = which part stays visible when the photo is cropped (left/right, top/bottom).
const photos = [
  { key: "place", group: "women", src: "/images/how/place.png", focus: "52% 30%" },
  { key: "grandmother", group: "seniors", src: "/images/users/grandmother.jpg", focus: "50% 22%" },
  { key: "racer", group: "athletes", src: "/images/users/racer.png", focus: "54% 20%" },
  { key: "couple", group: "couples", src: "/images/users/couple.png", focus: "40% 60%" },
  { key: "gym", group: "athletes", src: "/images/users/gym.png", focus: "50% 8%" },
  { key: "coach", group: "families", src: "/images/users/coach.png", focus: "25% 60%" },
  { key: "runner", group: "athletes", src: "/images/users/runner.jpg", focus: "62% 45%" },
] as const;

// To look endless, the row starts with copies of the last 3 photos and ends with copies
// of the first 3. Seven photos fit on a big screen, so you never see one twice.
const copies = 3;
const row = [...photos.slice(-copies), ...photos, ...photos.slice(0, copies)];

// The row and the frame slide in exactly the same way, so they stay together.
const slide = "transition-transform duration-700 ease-[cubic-bezier(0.7,0,0.2,1)] motion-reduce:transition-none";

export function UsersSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  // active = the photo on the screen now. previous = the one before it, which stays
  // behind the new photo while that one grows.
  const [{ active, previous }, setShown] = useState({ active: 0, previous: 0 });

  useEffect(() => {
    const updateActive = () => {
      const section = sectionRef.current;
      if (!section) return;
      // The last screen of scrolling is for the next section, which slides over this one.
      const scrollRoom = section.offsetHeight - window.innerHeight * 2;
      const scrolled = -section.getBoundingClientRect().top;
      const progress = Math.min(1, Math.max(0, scrolled / scrollRoom));
      // Turn the progress (0 to 1) into the nearest photo number (0 to the last photo).
      const next = Math.round(progress * (photos.length - 1));
      setShown((shown) => (shown.active === next ? shown : { active: next, previous: shown.active }));
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  // The headline and text belong to the group of the photo on the screen.
  const group = photos[active].group;
  const words = t.users.groups[group];

  return (
    // One screen, plus a bit of scrolling (25vh) for every step to a next photo,
    // plus one more screen in which the next section slides over this one.
    // -mt-[100vh] pulls this section up by one screen, so it slides over the reviews
    // like a curtain. z-10 keeps it on top.
    <section ref={sectionRef} className="relative z-10 -mt-[100vh] bg-graphite text-white" style={{ height: `${200 + (photos.length - 1) * 25}vh` }}>
      {/* This screen stays in place while the user scrolls the section. */}
      <div className="sticky top-0 isolate h-svh overflow-hidden">
        {/* 1. The big photos, all on top of each other. The new one grows from the middle. */}
        {photos.map((photo, index) => (
          <div
            key={photo.key}
            className={`absolute inset-0 ${
              index === active ? "z-[2] animate-photo-grow motion-reduce:animate-none" : index === previous ? "z-[1]" : "invisible"
            }`}
          >
            <Image src={photo.src} alt="" fill sizes="100vw" quality={75} className="object-cover" style={{ objectPosition: photo.focus }} />
            {/* A see-through graphite layer, so the white words can be read on every photo. */}
            <div className="absolute inset-0 bg-graphite/45" />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-graphite/60 to-transparent" />
          </div>
        ))}

        {/* 2. The row of small photos, with the bright frame in the middle.
            --thumb is the width of one small photo: 3 fit on a phone, 7 on bigger screens. */}
        <div className="absolute inset-x-0 top-[44%] z-[3] [--thumb:calc(100vw/3)] md:[--thumb:calc(100vw/7)]">
          <ul
            aria-hidden="true"
            className={`absolute left-1/2 top-0 flex ${slide}`}
            style={{ transform: `translate(calc(var(--thumb) * ${-(copies + active + 0.5)}), -50%)` }}
          >
            {row.map((photo, index) => (
              <li key={index} className="relative aspect-16/9 w-(--thumb) shrink-0">
                <Image src={photo.src} alt="" fill sizes="(min-width: 768px) 15vw, 34vw" className="object-cover brightness-75" style={{ objectPosition: photo.focus }} />
              </li>
            ))}
          </ul>

          {/* The frame does not move. The photos slide past inside it. */}
          <div className="absolute left-1/2 top-0 aspect-3/2 w-[calc(var(--thumb)*1.28)] -translate-x-1/2 -translate-y-1/2 border border-white">
            <div className="h-full overflow-hidden">
              <ul className={`flex h-full ${slide}`} style={{ transform: `translateX(${-active * 100}%)` }}>
                {photos.map((photo, index) => (
                  <li key={photo.key} aria-hidden={index !== active} className="relative h-full w-full shrink-0">
                    <Image src={photo.src} alt={t.users.alts[photo.key]} fill sizes="(min-width: 768px) 19vw, 43vw" className="object-cover" style={{ objectPosition: photo.focus }} />
                  </li>
                ))}
              </ul>
            </div>
            {/* The four little squares on the corners. */}
            {["-left-1 -top-1", "-right-1 -top-1", "-bottom-1 -left-1", "-bottom-1 -right-1"].map((corner) => (
              <span key={corner} aria-hidden="true" className={`absolute h-[7px] w-[7px] bg-white ${corner}`} />
            ))}
          </div>
        </div>

        {/* 3. The headline and its text, bottom left. When the group changes, the new "key"
            makes React build this block again, so the fade-in plays again. */}
        <div
          key={group}
          className="absolute inset-x-6 bottom-8 z-[3] animate-cookie-in motion-reduce:animate-none md:inset-x-16 md:bottom-12 md:flex md:items-end md:justify-between md:gap-10 short:bottom-5"
        >
          <h2 className="standard-heading text-[min(11vw,12svh)] md:text-[min(7.5vw,13svh)]">
            {words.line1}
            <br />
            {words.line2}
          </h2>
          <p className="standard-text mt-4 max-w-[340px] md:mt-0 md:pb-1">{words.text}</p>
        </div>
      </div>
    </section>
  );
}
