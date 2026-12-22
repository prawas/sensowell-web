"use client";

import { createContext, useContext, useState } from "react";

// The three languages the site supports.
export type Language = "en" | "nl" | "de";

// All visible text for each language, kept in one place.
export const translations = {
  en: {
    nav: {
      howItWorks: "How it works",
      reviews: "Reviews",
      shopNow: "Shop now",
    },
    hero: {
      line1: "Better Sleep,",
      line2: "Sensed Quietly.",
      description:
        "A Contactless sensor placed inside the topper tracks your body activity during different sleep stages",
      shopNow: "Shop now",
      howItWorks: "How it works",
    },
    finalCta: {
      eyebrow: "TONIGHT",
      heading: "Sleep Better.",
      button: "Shop toppers",
    },
  },
  nl: {
    nav: {
      howItWorks: "Hoe het werkt",
      reviews: "Beoordelingen",
      shopNow: "Koop nu",
    },
    hero: {
      line1: "Beter Slapen,",
      line2: "Stil Gemeten.",
      description:
        "Een contactloze sensor in de topper volgt je lichaamsactiviteit tijdens verschillende slaapfasen",
      shopNow: "Koop nu",
      howItWorks: "Hoe het werkt",
    },
    finalCta: {
      eyebrow: "VANAVOND",
      heading: "Slaap Beter.",
      button: "Bekijk toppers",
    },
  },
  de: {
    nav: {
      howItWorks: "So funktioniert's",
      reviews: "Bewertungen",
      shopNow: "Jetzt kaufen",
    },
    hero: {
      line1: "Besser Schlafen,",
      line2: "Leise Erfasst.",
      description:
        "Ein kontaktloser Sensor im Topper erfasst deine Körperaktivität in verschiedenen Schlafphasen",
      shopNow: "Jetzt kaufen",
      howItWorks: "So funktioniert's",
    },
    finalCta: {
      eyebrow: "HEUTE NACHT",
      heading: "Schlaf Besser.",
      button: "Topper entdecken",
    },
  },
} as const;

type LanguageContextValue = {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (typeof translations)[Language];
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
