"use client";

import { createContext, useContext, useState } from "react";

// The three languages the site supports.
export type Language = "en" | "nl" | "de";

// English is the main list. Add new text here first.
const en = {
  nav: {
    howItWorks: "How it works",
    reviews: "Reviews",
    shopNow: "Shop now",
    closeMenu: "Close menu",
    panel: {
      shopText: "Meet the Forma",
      howText: "The technology",
      film: "See it in action",
      filmTitle: "Our new reel is live.",
      contact: "Slide to contact us",
      contactTitle: "Get in touch",
      fullName: "Your name",
      email: "Email",
      company: "Company",
      message: "Tell us about your project",
      send: "Send",
      sending: "Sending...",
      sendFailed: "Sorry, your message wasn't sent. Please email us at",
      sentTitle: "Thank you",
      sentText: "We'll get back to you soon.",
      back: "Back",
    },
    changeLanguage: "Change language",
    cart: "Cart",
    menu: "Menu",
  },
  hero: {
    line1: "Better Sleep,",
    line2: "Sensed Quietly.",
    description:
      "A Contactless sensor placed inside the topper tracks your body activity during different sleep stages",
    shopNow: "Shop now",
    howItWorks: "How it works",
  },
  bodySensing: {
    line1: "Contactless Sensing,",
    line2: "Across Your Whole Body.",
    imageAlt: "Mannequin showing where the topper senses your body",
    stats: {
      breathing: {
        title: "Breathing",
        text: "Tracks your respiratory rate all night without a wearable",
      },
      heartRate: {
        title: "Heart Rate",
        text: "Captures subtle chest vibrations from inside the topper",
      },
      movement: {
        title: "Movement",
        text: "Detects turns, restlessness, and posture changes quietly",
      },
      sleepStages: {
        title: "Sleep Stages",
        text: "Maps light, deep, and REM cycles automatically every night",
      },
    },
  },
  finalCta: {
    eyebrow: "TONIGHT",
    heading: "Sleep Better.",
    button: "Shop toppers",
  },
  demo: {
    line1: "Monitor",
    line2: "Your",
    line3: "Sleep.",
    lead: "We follow the sleep that matters and capture it with precision, quietness, and care.",
    body: "From dusk to dawn, we believe sleep tracking isn't just data – it's a way to understand your nights, notice patterns, and wake better informed. Quiet sensing changes everything, and great sleep reaches everyone.",
    button: "Get a topper",
  },
  cookies: {
    title: "Cookie preferences",
    text: "We use essential cookies to make this site work. With your permission, we also use cookies for statistics and external media. You can change your choice at any time in the footer.",
    accept: "Accept all",
    decline: "Decline",
    manage: "Manage preferences",
    save: "Save",
    view: "View",
    privacyPolicy: "privacy policy",
    close: "Close",
    on: "On",
    off: "Off",
    alwaysOn: "Always on",
    rows: {
      essential: {
        title: "Essential",
        text: "Needed for basic functions of the website, such as remembering your cookie choice.",
      },
      statistics: {
        title: "Statistics",
        text: "Help us understand how visitors use our website, so we can improve it.",
      },
      externalMedia: {
        title: "External media",
        text: "Allow content from video and social media platforms. These platforms may receive data about your visit.",
      },
    },
  },
  footer: {
    titles: {
      shop: "Shop",
      learn: "Learn",
      company: "Company",
      legal: "Legal",
    },
    // Each link in lib/site.ts finds its text here by its address.
    links: {
      "/forma": "Forma",
      "/veloria": "Veloria",
      "/models": "Compare models",
      "/how-it-works": "How it works",
      "/membership": "Membership",
      "/faq": "FAQ",
      "/about": "About",
      "/contact": "Contact",
      "/impressum": "Impressum",
      "/privacy": "Privacy",
      "/terms": "Terms",
      "/cookies": "Cookie settings",
    },
  },
};

// "Same shape as English". If Dutch or German misses a text, the editor shows an error.
type Translation = typeof en;

const nl: Translation = {
  nav: {
    howItWorks: "Hoe het werkt",
    reviews: "Beoordelingen",
    shopNow: "Koop nu",
    closeMenu: "Menu sluiten",
    panel: {
      shopText: "Ontdek de Forma",
      howText: "De technologie",
      film: "Bekijk het in actie",
      filmTitle: "Onze nieuwe film is live.",
      contact: "Schuif voor contact",
      contactTitle: "Neem contact op",
      fullName: "Je naam",
      email: "E-mail",
      company: "Bedrijf",
      message: "Vertel over je project",
      send: "Versturen",
      sending: "Bezig met versturen...",
      sendFailed: "Sorry, je bericht is niet verstuurd. Mail ons via",
      sentTitle: "Bedankt",
      sentText: "We nemen snel contact met je op.",
      back: "Terug",
    },
    changeLanguage: "Taal wijzigen",
    cart: "Winkelwagen",
    menu: "Menu",
  },
  hero: {
    line1: "Beter Slapen,",
    line2: "Stil Gemeten.",
    description:
      "Een contactloze sensor in de topper volgt je lichaamsactiviteit tijdens verschillende slaapfasen",
    shopNow: "Koop nu",
    howItWorks: "Hoe het werkt",
  },
  bodySensing: {
    line1: "Contactloos Meten,",
    line2: "Over Je Hele Lichaam.",
    imageAlt: "Mannequin die laat zien waar de topper je lichaam meet",
    stats: {
      breathing: {
        title: "Ademhaling",
        text: "Volgt de hele nacht je ademhaling zonder wearable",
      },
      heartRate: {
        title: "Hartslag",
        text: "Registreert subtiele borsttrillingen vanuit de topper",
      },
      movement: {
        title: "Beweging",
        text: "Merkt draaien, onrust en houdingsveranderingen stil op",
      },
      sleepStages: {
        title: "Slaapfasen",
        text: "Brengt elke nacht automatisch lichte, diepe en remslaap in kaart",
      },
    },
  },
  finalCta: {
    eyebrow: "VANAVOND",
    heading: "Slaap Beter.",
    button: "Bekijk toppers",
  },
  demo: {
    line1: "Bewaak",
    line2: "Je",
    line3: "Slaap.",
    lead: "We volgen slaap die ertoe doet en meten die met precisie, rust en zorg.",
    body: "Van avond tot ochtend geloven we: slaap meten is meer dan data – het helpt je nachten begrijpen, patronen zien en elke dag bewuster opstaan. Stil meten verandert alles, en goede slaap bereikt iedereen.",
    button: "Koop een topper",
  },
  cookies: {
    title: "Cookievoorkeuren",
    text: "We gebruiken essentiële cookies om deze site te laten werken. Met je toestemming gebruiken we ook cookies voor statistieken en externe media. Je kunt je keuze altijd wijzigen in de footer.",
    accept: "Alles accepteren",
    decline: "Weigeren",
    manage: "Voorkeuren beheren",
    save: "Opslaan",
    view: "Bekijk het",
    privacyPolicy: "privacybeleid",
    close: "Sluiten",
    on: "Aan",
    off: "Uit",
    alwaysOn: "Altijd aan",
    rows: {
      essential: {
        title: "Essentieel",
        text: "Nodig voor basisfuncties van de website, zoals het onthouden van je cookiekeuze.",
      },
      statistics: {
        title: "Statistieken",
        text: "Helpen ons te begrijpen hoe bezoekers onze website gebruiken, zodat we die kunnen verbeteren.",
      },
      externalMedia: {
        title: "Externe media",
        text: "Staan inhoud van video- en socialmediaplatforms toe. Deze platforms kunnen gegevens over je bezoek ontvangen.",
      },
    },
  },
  footer: {
    titles: {
      shop: "Shop",
      learn: "Ontdek",
      company: "Bedrijf",
      legal: "Juridisch",
    },
    links: {
      "/forma": "Forma",
      "/veloria": "Veloria",
      "/models": "Modellen vergelijken",
      "/how-it-works": "Hoe het werkt",
      "/membership": "Lidmaatschap",
      "/faq": "Veelgestelde vragen",
      "/about": "Over ons",
      "/contact": "Contact",
      "/impressum": "Impressum",
      "/privacy": "Privacy",
      "/terms": "Voorwaarden",
      "/cookies": "Cookie-instellingen",
    },
  },
};

const de: Translation = {
  nav: {
    howItWorks: "So funktioniert's",
    reviews: "Bewertungen",
    shopNow: "Jetzt kaufen",
    closeMenu: "Menü schließen",
    panel: {
      shopText: "Forma entdecken",
      howText: "Die Technologie",
      film: "In Aktion sehen",
      filmTitle: "Unser neuer Film ist live.",
      contact: "Schieben für Kontakt",
      contactTitle: "Kontakt aufnehmen",
      fullName: "Dein Name",
      email: "E-Mail",
      company: "Firma",
      message: "Erzähl uns von deinem Projekt",
      send: "Senden",
      sending: "Wird gesendet...",
      sendFailed: "Deine Nachricht wurde leider nicht gesendet. Schreib uns an",
      sentTitle: "Danke",
      sentText: "Wir melden uns bald bei dir.",
      back: "Zurück",
    },
    changeLanguage: "Sprache ändern",
    cart: "Warenkorb",
    menu: "Menü",
  },
  hero: {
    line1: "Besser Schlafen,",
    line2: "Leise Erfasst.",
    description:
      "Ein kontaktloser Sensor im Topper erfasst deine Körperaktivität in verschiedenen Schlafphasen",
    shopNow: "Jetzt kaufen",
    howItWorks: "So funktioniert's",
  },
  bodySensing: {
    line1: "Kontaktlose Messung,",
    line2: "Am Ganzen Körper.",
    imageAlt: "Mannequin, das zeigt, wo der Topper deinen Körper erfasst",
    stats: {
      breathing: {
        title: "Atmung",
        text: "Erfasst die ganze Nacht deine Atemfrequenz ohne Wearable",
      },
      heartRate: {
        title: "Herzfrequenz",
        text: "Erfasst feine Brustvibrationen aus dem Inneren des Toppers",
      },
      movement: {
        title: "Bewegung",
        text: "Erkennt leise Drehungen, Unruhe und Positionswechsel",
      },
      sleepStages: {
        title: "Schlafphasen",
        text: "Zeichnet jede Nacht automatisch Leicht-, Tief- und REM-Schlaf auf",
      },
    },
  },
  finalCta: {
    eyebrow: "HEUTE NACHT",
    heading: "Schlaf Besser.",
    button: "Topper entdecken",
  },
  demo: {
    line1: "Überwache",
    line2: "Deinen",
    line3: "Schlaf.",
    lead: "Wir folgen dem Schlaf, der zählt, und erfassen ihn mit Präzision, Ruhe und Sorgfalt.",
    body: "Von abends bis morgens glauben wir: Schlaf messen ist mehr als Daten – es hilft, deine Nächte zu verstehen, Muster zu erkennen und bewusster aufzustehen. Leises Messen verändert alles, und guter Schlaf erreicht jeden.",
    button: "Hol dir einen Topper",
  },
  cookies: {
    title: "Cookie-Einstellungen",
    text: "Wir verwenden essenzielle Cookies, damit diese Website funktioniert. Mit deiner Einwilligung verwenden wir auch Cookies für Statistiken und externe Medien. Du kannst deine Auswahl jederzeit im Footer ändern.",
    accept: "Alle akzeptieren",
    decline: "Ablehnen",
    manage: "Einstellungen verwalten",
    save: "Speichern",
    view: "Zur",
    privacyPolicy: "Datenschutzerklärung",
    close: "Schließen",
    on: "An",
    off: "Aus",
    alwaysOn: "Immer an",
    rows: {
      essential: {
        title: "Essenziell",
        text: "Nötig für grundlegende Funktionen der Website, zum Beispiel um deine Cookie-Auswahl zu speichern.",
      },
      statistics: {
        title: "Statistiken",
        text: "Helfen uns zu verstehen, wie Besucher unsere Website nutzen, damit wir sie verbessern können.",
      },
      externalMedia: {
        title: "Externe Medien",
        text: "Erlauben Inhalte von Video- und Social-Media-Plattformen. Diese Plattformen können Daten über deinen Besuch erhalten.",
      },
    },
  },
  footer: {
    titles: {
      shop: "Shop",
      learn: "Entdecken",
      company: "Unternehmen",
      legal: "Rechtliches",
    },
    links: {
      "/forma": "Forma",
      "/veloria": "Veloria",
      "/models": "Modelle vergleichen",
      "/how-it-works": "So funktioniert's",
      "/membership": "Mitgliedschaft",
      "/faq": "Häufige Fragen",
      "/about": "Über uns",
      "/contact": "Kontakt",
      "/impressum": "Impressum",
      "/privacy": "Datenschutz",
      "/terms": "AGB",
      "/cookies": "Cookie-Einstellungen",
    },
  },
};

export const translations = { en, nl, de };

type LanguageContextValue = {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translation;
};

// Context lets any component read or change the language without passing props everywhere.
const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");

  return (
    <LanguageContext.Provider
      value={{ language, setLanguage, t: translations[language] }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

// Helper hook so components can grab the current language and text in one line.
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }
  return context;
}
