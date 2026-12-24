"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Grain } from "@/components/ui/Grain";
import { useLanguage } from "@/lib/language";
import { cornerReviews, leftReviews, rightReviews, type Review } from "@/lib/reviews";

// Where each big review sits. Phones only have room for the first and the last one.
// "short:" is for low screens, like a phone held sideways.
const corners = [
  "left-4 top-24 md:left-[3%] md:top-[17%] short:top-28",
  "hidden md:flex md:right-[7%] md:top-[14%] short:hidden",
  "hidden md:flex md:bottom-[13%] md:left-[7%] short:hidden",
  "bottom-8 right-4 md:bottom-[17%] md:right-[3%] short:bottom-6",
];

function Stars({ count }: { count: number }) {
  return (
    <span role="img" aria-label={`${count}/5`} className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg key={star} viewBox="0 0 20 20" className={`h-3.5 w-3.5 ${star > count ? "opacity-25" : ""}`} fill="currentColor" aria-hidden="true">
          <path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L10 14.9l-5.2 2.8 1-5.9L1.5 7.7l5.9-.8z" />
        </svg>
      ))}
    </span>
  );
}

// One review: a photo, a name and stars. On the right side it is mirrored.
function ReviewCard({ review, isRight, isBig }: { review: Review; isRight: boolean; isBig: boolean }) {
  return (
    <div className={`flex items-center gap-3 ${isRight ? "flex-row-reverse text-right" : ""}`}>
      {/* alt is empty: the name next to the photo already says who it is. */}
      <Image
        src={`/images/reviews/${review.name.toLowerCase()}.jpg`}
        alt=""
        width={128}
        height={128}
        className={`shrink-0 rounded-[8px] object-cover ${isBig ? "h-20 w-20 lg:h-28 lg:w-28" : "h-14 w-14 lg:h-20 lg:w-20"}`}
      />
      <div className={`flex flex-col gap-2 ${isRight ? "items-end" : "items-start"}`}>
        <p className={`font-heading font-extrabold uppercase leading-none tracking-tight ${isBig ? "text-base lg:text-xl" : "text-sm lg:text-base"}`}>{review.name}</p>
        <Stars count={review.stars} />
      </div>
    </div>
  );
}

// An endless line of reviews. The list is there twice: when the first half has moved away,
// the second half is in exactly the same place, so the jump back to the start is invisible.
// On phones it is a row that moves sideways, on bigger screens a column that moves up or down.
function MovingReviews({ reviews, isRight, isMoving }: { reviews: Review[]; isRight: boolean; isMoving: boolean }) {
  return (
    <ul
      className="flex w-max animate-reviews-left motion-reduce:animate-none md:w-auto md:animate-reviews-up md:flex-col"
      // The right side moves the other way.
      style={{ animationPlayState: isMoving ? "running" : "paused", animationDirection: isRight ? "reverse" : "normal" }}
    >
      {[...reviews, ...reviews].map((review, index) => (
        <li key={index} aria-hidden={index >= reviews.length} className="flex w-[52vw] shrink-0 items-center md:h-[25svh] md:w-auto">
          <div className="w-full">
            <ReviewCard review={review} isRight={isRight} isBig={false} />
          </div>
        </li>
      ))}
    </ul>
  );
}

export function ReviewsSection() {
  const { language, t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);

  // The section is a small show with stages. Scrolling only picks the stage, CSS does the moving.
  // 0 = empty, 1 = headline, 2 = four reviews, 3 = one word + moving reviews, 4 = only the word.
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const updateStage = () => {
      const section = sectionRef.current;
      if (!section) return;
      // How many screens we have scrolled into the section.
      const screens = -section.getBoundingClientRect().top / window.innerHeight;
      if (screens > 1.1) setStage(4);
      else if (screens > 0.6) setStage(3);
      else if (screens > 0.2) setStage(2);
      else if (screens > -0.25) setStage(1);
      else setStage(0);
    };

    updateStage();
    window.addEventListener("scroll", updateStage, { passive: true });
    window.addEventListener("resize", updateStage);
    return () => {
      window.removeEventListener("scroll", updateStage);
      window.removeEventListener("resize", updateStage);
    };
  }, []);

  const { line1, big, line3 } = t.reviews;
  // The Dutch and German big words are twice as long, so they need smaller letters.
  const bigSize = language === "en" ? "text-[min(24vw,21svh)] md:text-[min(11.5vw,21svh)] short:text-[8vw]" : "text-[min(13vw,21svh)] md:text-[min(7vw,21svh)] short:text-[5vw]";
  const smallSize = "heading-size short:text-[4.5vw]";

  // startAt = how many letters came before this line, so the lines appear one after the other.
  const lines = [
    { text: line1, startAt: 0, look: `${smallSize} ${stage >= 3 ? "opacity-0 blur-sm" : ""}` },
    { text: big, startAt: line1.length, look: `${bigSize} ${stage === 3 ? "opacity-35" : ""}` },
    { text: line3, startAt: line1.length + big.length, look: `${smallSize} ${stage >= 3 ? "opacity-0 blur-sm" : ""}` },
  ];

  return (
    // -mt-[100vh] makes it slide over the 3D topper. Its own last screen is room for
    // "Our users" to slide over this section in the same way.
    <section id="reviews" ref={sectionRef} className="relative z-10 -mt-[100vh] h-[310vh] text-graphite">
      <div className="sticky top-0 h-svh overflow-hidden bg-day">
        <Grain />

        {/* 1. The headline. Every letter fades in a little later than the one before it.
            Screen readers get the normal sentence instead of loose letters. */}
        <h2 aria-label={`${line1} ${big} ${line3}`} className="standard-heading absolute inset-0 flex flex-col items-center justify-center text-center short:pt-16">
          {lines.map((line) => (
            <span key={line.startAt} aria-hidden="true" className={`block whitespace-pre transition-[opacity,filter] duration-500 motion-reduce:transition-none ${line.look}`}>
              {[...line.text].map((letter, index) => (
                <span
                  key={index}
                  className={`inline-block transition-[opacity,translate] duration-500 ease-out motion-reduce:transition-none ${
                    stage >= 1 ? "" : "translate-x-3 translate-y-4 opacity-0"
                  }`}
                  style={{ transitionDelay: stage >= 1 ? `${(line.startAt + index) * 35}ms` : "0ms" }}
                >
                  {letter}
                </span>
              ))}
            </span>
          ))}
        </h2>

        {/* 2. Four big reviews that appear one by one around the headline. */}
        {cornerReviews.map((review, index) => (
          <div
            key={review.name}
            className={`absolute flex transition-[opacity,filter,scale] duration-500 motion-reduce:transition-none ${corners[index]} ${
              stage === 2 ? "" : "scale-95 opacity-0 blur-sm"
            }`}
            style={{ transitionDelay: stage === 2 ? `${index * 200}ms` : "0ms" }}
          >
            <ReviewCard review={review} isRight={index % 2 === 1} isBig />
          </div>
        ))}

        {/* 3. The moving reviews: above and below the word on phones, left and right on bigger screens. */}
        <div className={`transition-opacity duration-700 motion-reduce:transition-none ${stage === 3 ? "" : "opacity-0"}`}>
          <div className="absolute left-4 top-28 md:left-[4%] md:top-0 short:max-md:top-24">
            <MovingReviews reviews={leftReviews} isRight={false} isMoving={stage === 3} />
          </div>
          <div className="absolute bottom-10 left-4 short:max-md:bottom-4 md:bottom-auto md:left-auto md:right-[4%] md:top-0">
            <MovingReviews reviews={rightReviews} isRight isMoving={stage === 3} />
          </div>
        </div>
      </div>
    </section>
  );
}
