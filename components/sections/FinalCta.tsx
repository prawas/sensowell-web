"use client";

import { Stars } from "@/components/ui/Stars";
import { useLanguage } from "@/lib/language";
import Image from 'next/image'
import Link from "next/link";

export function FinalCta() {
    const { t } = useLanguage();
    return (
        // Same inset and round corners as the hero after it shrinks.
        <section className="relative mx-5 mt-4 overflow-hidden rounded-[32px] bg-night">
            <Stars />

             
                <p
                    aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-16 md:top-[109px] text-center font-heading font-extrabold
             leading-none tracking-tighter text-white/5 text-[21vw] xl:text-[300px]"
                >
                    {t.finalCta.eyebrow}
                </p>
                <div className="relative mx-auto flex max-w-[1920px] flex-col items-center px-4 pt-[calc(5rem+21vw)] md:pt-[422px] text-center sm:px-6 lg:px-20 z-10">
                    <h2 className="font-extrabold leading-[1.12] tracking-tight text-white text-4xl md:text-[64px]">
                        {t.finalCta.heading}
                    </h2>

                    <Link
                        href="/toppers"
                        className="mt-10 inline-flex items-center gap-3 rounded-[15px] bg-white py-[18px] pl-7 pr-6
               font-medium text-graphite"
                    >
                        <span className="underline-slide">{t.finalCta.button}</span> <span aria-hidden="true">›</span>
                    </Link>
                </div>
          

            <div className="relative w-[180%] left-1/2 -translate-x-1/2 md:w-full md:left-0 md:translate-x-0 -mt-12">
                <Image
                    src="/images/sections/earth.png"
                    alt=""
                    width={2880}
                    height={1080}
                    sizes="100vw"
                    className="w-full h-auto mt-8"
                    
                />
            </div>
<div
  aria-hidden="true"
  className="pointer-events-none absolute inset-x-0 bottom-0 h-[260px] bg-linear-to-b from-transparent via-night/75 via-60% to-night"
/>
        </section>
    );
}