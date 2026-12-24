"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useLanguage } from "@/lib/language";

// The shopping cart. There is no shop connection yet, so it always shows the empty state.
// It is fixed to the right edge of the screen and slides in from the right.
export function CartPanel({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { t } = useLanguage();

  // While the cart is open, the page behind it should not scroll.
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  return (
    <>
      {/* Darkens the page. Clicking it closes the cart. */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`fixed inset-0 z-[65] bg-graphite/50 transition-opacity duration-500 motion-reduce:transition-none ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* "inert" means the closed cart can't be clicked or reached with Tab. */}
      <aside
        role="dialog"
        aria-labelledby="cart-title"
        inert={!isOpen}
        className={`fixed inset-y-0 right-0 z-[66] flex w-[min(100vw,380px)] flex-col bg-white px-6 py-6 text-graphite shadow-[-16px_0_40px_rgba(31,41,55,0.12)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          isOpen ? "translate-x-0" : "pointer-events-none translate-x-full"
        }`}
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id="cart-title" className="font-heading text-xl font-medium tracking-tight">
            {t.nav.cart}
          </h2>
          <button type="button" aria-label={t.nav.closeCart} onClick={onClose} className="cursor-pointer p-1 text-xl leading-none">
            ×
          </button>
        </div>

        <p className="mt-8 text-sm text-grey">{t.nav.cartEmpty}</p>
        <Link href="/toppers" onClick={onClose} className="standard-button mt-5 self-start bg-graphite text-white">
          <span className="underline-slide">{t.nav.shopNow}</span>
        </Link>
      </aside>
    </>
  );
}
