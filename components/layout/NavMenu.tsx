"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { sendContactEmail } from "@/lib/contact";
import { useLanguage } from "@/lib/language";
import { siteConfig } from "@/lib/site";

// The panel has 3 views: the tiles, the big film, and the contact form.
type View = "tiles" | "film" | "contact";

// A tile with a title and a small line under it. With an "image" it gets a photo as background,
// without one it is white.
function Tile({ href, title, text, image, onClick }: { href: string; title: string; text: string; image?: string; onClick: () => void }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`group relative flex h-full flex-col justify-end overflow-hidden rounded-[10px] p-4 transition-colors duration-300 ${
        image ? "bg-graphite text-white" : "bg-white hover:bg-graphite hover:text-white"
      }`}
    >
      {image && (
        <>
          <Image src={image} alt="" fill sizes="240px" className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none" />
          {/* A dark fade, so the white words can be read on the photo. */}
          <span aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-graphite/90 via-graphite/45 to-transparent" />
        </>
      )}
      <span className="relative text-sm font-medium">{title}</span>
      {/* "group-hover" = when the mouse is on the whole tile, not only on this text. */}
      <span className={`relative mt-0.5 text-xs transition-colors duration-300 ${image ? "text-white/80" : "text-grey group-hover:text-white/70"}`}>{text}</span>
    </Link>
  );
}

// The round button in the corner of the film tile: two arrows pointing out.
function ExpandIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 4H4v5 M15 4h5v5 M9 20H4v-5 M15 20h5v-5" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
      <rect x="2.5" y="5" width="19" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}

function BackIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M19 12H5 M11 6l-6 6 6 6" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <path d="M6 6l12 12 M18 6L6 18" />
    </svg>
  );
}

// "Slide to contact us". The real slider is an invisible range input (0 to 100),
// so it also works with a keyboard. The parts you see are drawn underneath it.
function ContactSlider({ label, onDone }: { label: string; onDone: () => void }) {
  const [value, setValue] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const isDone = value === 100;

  // At the end: let the white fill finish first, then show the contact form.
  useEffect(() => {
    if (!isDone) return;
    const timer = setTimeout(onDone, 400);
    return () => clearTimeout(timer);
  }, [isDone, onDone]);

  // Let go too early and the handle slides back to the start.
  const letGo = () => {
    setIsDragging(false);
    if (!isDone) setValue(0);
  };

  // How far the handle has moved. 84px = the handle (72px) + 6px space on both sides.
  const moved = `(100% - 84px) * ${value / 100}`;

  return (
    <div className="relative h-full overflow-hidden rounded-full bg-graphite/10 outline-offset-2 outline-deep-teal has-focus-visible:outline-2">
      <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center text-sm">
        <span className="text-shine">{label}</span>
      </span>

      {/* The white fill. It follows a little behind the handle and gets brighter. */}
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 rounded-r-[16px] bg-white transition-all duration-300 ease-out motion-reduce:transition-none"
        style={{ width: `calc(84px + ${moved})`, opacity: value / 100 }}
      />

      {/* The round handle. It only glides by itself when you are not holding it. */}
      <span
        aria-hidden="true"
        className={`absolute top-1.5 flex h-[72px] w-[72px] items-center justify-center rounded-full bg-white ${
          isDragging ? "" : "transition-[left] duration-500 ease-out motion-reduce:transition-none"
        }`}
        style={{ left: `calc(6px + ${moved})` }}
      >
        <MailIcon />
      </span>

      <input
        type="range"
        min={0}
        max={100}
        value={value}
        aria-label={label}
        disabled={isDone}
        // Close enough to the end counts as the end.
        onChange={(event) => setValue(Number(event.target.value) >= 95 ? 100 : Number(event.target.value))}
        onPointerDown={() => setIsDragging(true)}
        onPointerUp={letGo}
        onPointerCancel={letGo}
        onBlur={letGo}
        className="contact-slider absolute inset-x-1.5 inset-y-0 h-full w-[calc(100%-12px)]"
      />
    </div>
  );
}
// The contact form that appears after the slider. It lives inside the panel.
function ContactForm({ onBack }: { onBack: () => void }) {
  const { t } = useLanguage();
  const menu = t.nav.panel;
  // Where we are: filling in the form, sending it, sent, or something went wrong.
  const [status, setStatus] = useState<"form" | "sending" | "sent" | "failed">("form");

  const send = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); // Stops the browser from reloading the page.
    const form = new FormData(event.currentTarget);
    setStatus("sending");
    // Wait for the server's answer. A lost connection also counts as failed.
    const worked = await sendContactEmail(form).catch(() => false);
    setStatus(worked ? "sent" : "failed");
  };

  const inputClass =
    "w-full rounded-[10px] border border-graphite/10 bg-white/80 px-3.5 py-3 text-sm text-graphite outline-none placeholder:text-grey/80 focus:border-deep-teal";

  if (status === "sent") {
    return (
      <div className="animate-cookie-in flex flex-col items-center px-4 py-10 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-sm">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 12.5l5 5L20 6.5" />
          </svg>
        </span>
        <h3 className="standard-subheading mt-4">{menu.sentTitle}</h3>
        <p className="mt-1 text-sm text-grey">{menu.sentText}</p>
        <button
          type="button"
          onClick={onBack}
          className="standard-button mt-5 border border-graphite"
        >
          <span className="underline-slide">{menu.back}</span>
        </button>
      </div>
    );
  }

  return (
    <form className="animate-cookie-in px-4 pb-1 pt-1" onSubmit={send}>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onBack}
          aria-label={menu.back}
          className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white shadow-sm"
        >
          <BackIcon />
        </button>
        <h3 className="standard-subheading">{menu.contactTitle}</h3>
      </div>

      <div className="mt-4 space-y-2">
        {/* The server uses each "name" to find the text that was typed. */}
        <input name="name" required maxLength={100} autoComplete="name" placeholder={menu.fullName} aria-label={menu.fullName} className={inputClass} />
        <input name="email" required type="email" maxLength={200} autoComplete="email" placeholder={menu.email} aria-label={menu.email} className={inputClass} />
        {/* rows=4 makes a box 4 lines tall. resize-none stops visitors stretching it. */}
        <textarea name="message" required maxLength={5000} rows={4} placeholder={menu.message} aria-label={menu.message} className={`${inputClass} resize-none`} />
        {/* A trap for spam robots: people never see this field. */}
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      </div>

      {/* Only shown when sending failed. The typed text stays in the form. */}
      <p role="alert" className="text-sm leading-relaxed">
        {status === "failed" && (
          <span className="mt-3 block">
            {menu.sendFailed}{" "}
            <a href={`mailto:${siteConfig.contactEmail}`} className="font-medium underline underline-offset-2">
              {siteConfig.contactEmail}
            </a>
          </span>
        )}
      </p>

      <button
        type="submit"
        disabled={status === "sending"}
        className="standard-button mt-3 w-full bg-graphite text-white disabled:cursor-wait disabled:opacity-60"
      >
        <span className="underline-slide">{status === "sending" ? menu.sending : menu.send}</span>
      </button>
    </form>
  );
}

export function NavMenu({ isOpen, startWithContact, onClose }: { isOpen: boolean; startWithContact: boolean; onClose: () => void }) {
  const { t } = useLanguage();
  const menu = t.nav.panel;
  const [view, setView] = useState<View>("tiles");
  // useCallback keeps this the same function every time, so the slider's timer isn't restarted.
  const showContact = useCallback(() => setView("contact"), []);

  // Opening picks the first view. Closing returns to the tiles for next time.
  // (React's way to reset state when a prop changes: do it while rendering.)
  const [prevOpen, setPrevOpen] = useState(isOpen);
  if (isOpen !== prevOpen) {
    setPrevOpen(isOpen);
    setView(isOpen && startWithContact ? "contact" : "tiles");
  }

  // Each row fades down a little later than the row above it, as the panel opens downward.
  const row = (delay: number) => ({
    className: `transition-all ease-out motion-reduce:transition-none ${
      isOpen ? "translate-y-0 opacity-100 duration-500" : "translate-y-6 opacity-0 duration-150"
    }`,
    style: { transitionDelay: isOpen ? `${delay}ms` : "0ms" },
  });
  const [products, film, contact] = [row(150), row(250), row(350)];

  return (
    // On short screens the content scrolls inside the menu, without showing a scrollbar.
    <div className="max-h-[calc(100svh-136px)] overflow-y-auto [scrollbar-width:none]">
      {view === "tiles" && (
        <div className="px-2">
          <div {...products} className={`grid h-36 grid-cols-2 gap-2 ${products.className}`}>
            <Tile href="/toppers" title={t.nav.shopNow} text={menu.shopText} image="/images/sections/forma-on-bed.jpg" onClick={onClose} />
            <Tile href="/#how-it-works" title={t.nav.howItWorks} text={menu.howText} onClick={onClose} />
          </div>

          {/* The film tile. Clicking it swaps the panel to the big film view. */}
          <div {...film} className={`mt-2 ${film.className}`}>
            <button
              type="button"
              onClick={() => setView("film")}
              className="relative block h-44 w-full cursor-pointer overflow-hidden rounded-[10px] bg-graphite text-left text-white"
            >
              {/* The video only loads while the menu is open. */}
              {isOpen && (
                <video src="/videos/sensowell-film.mp4" autoPlay muted loop playsInline aria-hidden="true" className="h-full w-full object-cover" />
              )}
              <span aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-graphite/70 to-transparent" />
              <span className="absolute bottom-4 left-4 text-sm font-medium">{menu.film}</span>
              <span aria-hidden="true" className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-graphite shadow">
                <ExpandIcon />
              </span>
            </button>
          </div>

          {/* The slider is last: nothing sits under it. Finishing it opens the form. */}
          <div {...contact} className={`mt-2 h-[84px] ${contact.className}`}>
            {/* A new "key" makes React start the slider fresh each time the menu opens or closes. */}
            <ContactSlider key={String(isOpen)} label={menu.contact} onDone={showContact} />
          </div>
        </div>
      )}

      {view === "film" && (
        <div className="animate-cookie-in px-2">
          <div className="flex items-center justify-between px-2 py-2">
            <h3 className="standard-subheading">{menu.filmTitle}</h3>
            <button
              type="button"
              onClick={() => setView("tiles")}
              aria-label={t.nav.closeMenu}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white shadow-sm"
            >
              <CloseIcon />
            </button>
          </div>
          {/* The expanded film: tall, and it starts playing right away. */}
          <div className="overflow-hidden rounded-[10px] bg-graphite">
            <video
              src="/videos/sensowell-film.mp4"
              autoPlay
              muted
              loop
              playsInline
              aria-label={menu.film}
              className="h-[min(440px,58svh)] w-full object-cover"
            />
          </div>
        </div>
      )}

      {view === "contact" && <ContactForm onBack={() => setView("tiles")} />}
    </div>
  );
}
