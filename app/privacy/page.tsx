"use client";

import { openContactForm } from "@/lib/contact-form";
import { useLanguage } from "@/lib/language";
import { privacyPolicy } from "@/lib/privacy-policy";

// Turns **bold** and [text](address) into real bold text and links.
function RichText({ text }: { text: string }) {
  // Cut the text into pieces: normal text, bold parts, and links.
  const pieces = text.split(/(\*\*.+?\*\*|\[.+?\]\(.+?\))/);

  return pieces.map((piece, index) => {
    if (piece.startsWith("**")) return <strong key={index}>{piece.slice(2, -2)}</strong>;

    const link = piece.match(/^\[(.+?)\]\((.+?)\)$/);
    // There is no contact page: this link opens the contact form in the menu.
    if (link?.[2] === "/contact") {
      return (
        <button key={index} type="button" onClick={openContactForm} className="cursor-pointer text-teal-dark underline underline-offset-2">
          {link[1]}
        </button>
      );
    }
    if (link) {
      return (
        <a key={index} href={link[2]} className="break-words text-teal-dark underline underline-offset-2">
          {link[1]}
        </a>
      );
    }

    return piece;
  });
}

// Shows a paragraph, or a bullet list when the block is a list.
function PolicyBlock({ block }: { block: string | string[] }) {
  if (typeof block === "string") {
    return (
      <p>
        <RichText text={block} />
      </p>
    );
  }

  return (
    <ul className="list-disc space-y-2 pl-5">
      {block.map((item) => (
        <li key={item}>
          <RichText text={item} />
        </li>
      ))}
    </ul>
  );
}

export default function PrivacyPage() {
  const { language } = useLanguage();
  const policy = privacyPolicy[language];

  return (
    // The top space keeps the title clear of the floating navbar.
    <main lang={language} className="mx-auto w-full max-w-3xl px-6 pb-24 pt-36 leading-relaxed">
      <h1 className="standard-heading heading-size break-words">{policy.title}</h1>
      <p className="mt-3 text-sm text-grey">{policy.updated}</p>

      <div className="mt-8 space-y-4">
        {policy.intro.map((block, index) => (
          <PolicyBlock key={index} block={block} />
        ))}
      </div>

      {policy.sections.map((section) => (
        <section key={section.title} className="mt-10 space-y-4">
          <h2 className="standard-subheading">{section.title}</h2>
          {section.blocks.map((block, index) => (
            <PolicyBlock key={index} block={block} />
          ))}
        </section>
      ))}
    </main>
  );
}
