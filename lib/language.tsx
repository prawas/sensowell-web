"use client";

import { createContext, useContext, useEffect, useSyncExternalStore } from "react";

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
      shopText: "Check our toppers",
      howText: "The technology",
      film: "See it in action",
      filmTitle: "Our new reel is live.",
      contact: "Slide to contact us",
      contactTitle: "Get in touch",
      fullName: "Your name",
      email: "Email",
      message: "Tell us about your issue",
      send: "Send",
      sending: "Sending...",
      sendFailed: "Sorry, your message wasn't sent. Please email us at",
      sentTitle: "Thank you",
      sentText: "We'll get back to you soon.",
      back: "Back",
    },
    changeLanguage: "Change language",
    cart: "Your cart",
    cartEmpty: "Your cart is empty.",
    closeCart: "Close cart",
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
  how: {
    title: "How It Works",
    cards: {
      place: {
        label: "Setup",
        title: "Place it on your mattress",
        text: "Sensowell sits on top of an existing mattress or boxspring and starts measuring as soon as you settle into bed.",
      },
      sleep: {
        label: "Night",
        title: "Sleep normally",
        text: "The system quietly tracks heart rhythm, breathing, body activity and sleep cycle signals without attaching anything to your body.",
      },
      insights: {
        label: "Morning",
        title: "Wake up to insights",
        text: "Review sleep quality, long-term statistics and useful nightly patterns in the app, all presented in a calm and simple way.",
      },
    },
  },
  // The 3D topper. Only describe materials here, no health claims.
  inside: {
    title: "What's Inside Forma",
    text: "Take a look inside what makes the Forma topper our bestseller.",
    hint: "Scroll to open · drag to turn",
    canvas: "3D model of the Forma topper. Scroll to open it, drag to turn it.",
    failed: "Your browser can't show the 3D topper, but these are its layers.",
    layers: {
      cover: { title: "Knitted cover", text: "Soft, quilted fabric with neat white piping." },
      wool: { title: "Fluffy wool", text: "A thick, soft layer right under the cover." },
      sensor: { title: "The sensor", text: "Hidden inside, at chest height. Nothing to wear." },
      core: { title: "Talalay latex core", text: "7 cm of springy latex, with air holes and grooves." },
    },
  },
  reviews: {
    // The headline. The big word stays when the rest fades away. The reviews are in lib/reviews.ts.
    line1: "People Who",
    big: "Trust",
    line3: "Sensowell.",
  },
  users: {
    // The headline and text for each group of cards.
    groups: {
      athletes: {
        line1: "Built for",
        line2: "Athletes",
        text: "After hard training days, the topper follows your sleep, so you can see how well you rest.",
      },
      women: {
        line1: "Built for",
        line2: "Women",
        text: "From gradual shifts through pregnancy, the topper notices your body and health every step of the way.",
      },
      couples: {
        line1: "Built for",
        line2: "Couples",
        text: "Nothing to wear and nothing in the way, so you can both simply fall asleep.",
      },
      families: {
        line1: "Built for",
        line2: "Families",
        text: "Full days and early mornings. See how well you rest in between.",
      },
      seniors: {
        line1: "Built for",
        line2: "Seniors",
        text: "Nothing to put on at bedtime. The topper quietly follows breathing, heart rate and movement all night.",
      },
    },
    // Describes each picture for people who can't see it.
    alts: {
      gym: "Man flexing his muscles in a gym",
      racer: "Speed skater in a blue helmet and racing suit",
      couple: "Man and woman asleep in white bedding",
      place: "Woman in a white robe shaking out a sheet on a bright bed",
      coach: "Skating coach helping a child on the ice",
      grandmother: "Smiling older woman in a floral blouse",
      runner: "Sprinter starting on a red running track",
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
  // Shown on pages that aren't ready yet.
  comingSoon: {
    text: "We're still working on this page. Any questions? Send us a message.",
  },
  footer: {
    titles: {
      shop: "Shop",
      explore: "Explore",
      support: "Support",
      legal: "Legal",
    },
    // Each link in lib/site.ts finds its text here by its address.
    links: {
      "/toppers": "Smart toppers",
      "/forma-natural-4": "Forma Natural 4",
      "/forma-natural-7": "Forma Natural 7",
      "/veloria-comfort": "Veloria Comfort",
      "/sleep-app": "Sleep app",
      "/#film": "Watch the demo",
      "/#how-it-works": "How it works",
      "/#reviews": "Reviews",
      "/privacy": "Privacy",
      "/contact": "Contact us",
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
      shopText: "Bekijk onze toppers",
      howText: "De technologie",
      film: "Bekijk het in actie",
      filmTitle: "Onze nieuwe film is live.",
      contact: "Schuif voor contact",
      contactTitle: "Neem contact op",
      fullName: "Je naam",
      email: "E-mail",
      message: "Vertel ons over je probleem",
      send: "Versturen",
      sending: "Bezig met versturen...",
      sendFailed: "Sorry, je bericht is niet verstuurd. Mail ons via",
      sentTitle: "Bedankt",
      sentText: "We nemen snel contact met je op.",
      back: "Terug",
    },
    changeLanguage: "Taal wijzigen",
    cart: "Je winkelwagen",
    cartEmpty: "Je winkelwagen is leeg.",
    closeCart: "Winkelwagen sluiten",
    menu: "Menu",
  },
  hero: {
    line1: "Beter slapen,",
    line2: "stil gemeten.",
    description:
      "Een contactloze sensor in de topper volgt je lichaamsactiviteit tijdens verschillende slaapfasen",
    shopNow: "Koop nu",
    howItWorks: "Hoe het werkt",
  },
  bodySensing: {
    line1: "Contactloos meten,",
    line2: "over je hele lichaam.",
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
  how: {
    title: "Hoe het werkt",
    cards: {
      place: {
        label: "Installatie",
        title: "Leg hem op je matras",
        text: "Sensowell ligt boven op je bestaande matras of boxspring en begint te meten zodra je in bed ligt.",
      },
      sleep: {
        label: "Nacht",
        title: "Slaap gewoon",
        text: "Het systeem volgt stil je hartritme, ademhaling, lichaamsbeweging en slaapcycli, zonder iets aan je lichaam te bevestigen.",
      },
      insights: {
        label: "Ochtend",
        title: "Word wakker met inzichten",
        text: "Bekijk je slaapkwaliteit, statistieken over langere tijd en nuttige nachtpatronen in de app, rustig en eenvoudig weergegeven.",
      },
    },
  },
  // The 3D topper. Only describe materials here, no health claims.
  inside: {
    title: "Dit zit er in Forma",
    text: "Ontdek vanbinnen wat de Forma-topper onze bestseller maakt.",
    hint: "Scroll om te openen · sleep om te draaien",
    canvas: "3D-model van de Forma-topper. Scroll om hem te openen, sleep om hem te draaien.",
    failed: "Je browser kan de 3D-topper niet tonen, maar dit zijn de lagen.",
    layers: {
      cover: { title: "Gebreide hoes", text: "Zachte, doorgestikte stof met een nette witte bies." },
      wool: { title: "Pluizige wol", text: "Een dikke, zachte laag direct onder de hoes." },
      sensor: { title: "De sensor", text: "Verborgen binnenin, op borsthoogte. Niets om te dragen." },
      core: { title: "Talalay-latex", text: "7 cm veerkrachtig latex, met luchtgaatjes en groeven." },
    },
  },
  reviews: {
    line1: "Mensen die",
    big: "vertrouwen",
    line3: "op Sensowell.",
  },
  users: {
    // The headline and text for each group of cards.
    groups: {
      athletes: {
        line1: "Gemaakt voor",
        line2: "Sporters",
        text: "Na zware trainingsdagen volgt de topper je slaap, zodat je ziet hoe goed je uitrust.",
      },
      women: {
        line1: "Gemaakt voor",
        line2: "Vrouwen",
        text: "Van geleidelijke veranderingen tot zwangerschap: de topper merkt je lichaam en gezondheid op, bij elke stap.",
      },
      couples: {
        line1: "Gemaakt voor",
        line2: "Stellen",
        text: "Niets om te dragen en niets in de weg, zodat jullie allebei gewoon in slaap vallen.",
      },
      families: {
        line1: "Gemaakt voor",
        line2: "Gezinnen",
        text: "Volle dagen en vroege ochtenden. Zie hoe goed je tussendoor uitrust.",
      },
      seniors: {
        line1: "Gemaakt voor",
        line2: "Senioren",
        text: "Niets om aan te doen voor het slapen. De topper volgt stil je ademhaling, hartslag en beweging, de hele nacht.",
      },
    },
    // Describes each picture for people who can't see it.
    alts: {
      gym: "Man die zijn spieren aanspant in een sportschool",
      racer: "Schaatser met een blauwe helm en wedstrijdpak",
      couple: "Man en vrouw slapen in wit beddengoed",
      place: "Vrouw in een witte badjas die een laken uitslaat op een licht bed",
      coach: "Schaatscoach helpt een kind op het ijs",
      grandmother: "Glimlachende oudere vrouw in een bloemenblouse",
      runner: "Sprinter die start op een rode atletiekbaan",
    },
  },
  finalCta: {
    eyebrow: "VANAVOND",
    heading: "Slaap Beter.",
    button: "Bekijk toppers",
  },
  demo: {
    line1: "Bewaak",
    line2: "je",
    line3: "slaap.",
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
  // Shown on pages that aren't ready yet.
  comingSoon: {
    text: "We werken nog aan deze pagina. Heb je een vraag? Stuur ons een bericht.",
  },
  footer: {
    titles: {
      shop: "Shop",
      explore: "Ontdek",
      support: "Hulp",
      legal: "Juridisch",
    },
    links: {
      "/toppers": "Slimme toppers",
      "/forma-natural-4": "Forma Natural 4",
      "/forma-natural-7": "Forma Natural 7",
      "/veloria-comfort": "Veloria Comfort",
      "/sleep-app": "Slaapapp",
      "/#film": "Bekijk de demo",
      "/#how-it-works": "Hoe het werkt",
      "/#reviews": "Beoordelingen",
      "/privacy": "Privacy",
      "/contact": "Contact",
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
      shopText: "Unsere Topper ansehen",
      howText: "Die Technologie",
      film: "In Aktion sehen",
      filmTitle: "Unser neuer Film ist live.",
      contact: "Schieben für Kontakt",
      contactTitle: "Kontakt aufnehmen",
      fullName: "Dein Name",
      email: "E-Mail",
      message: "Erzähl uns von deinem Anliegen",
      send: "Senden",
      sending: "Wird gesendet...",
      sendFailed: "Deine Nachricht wurde leider nicht gesendet. Schreib uns an",
      sentTitle: "Danke",
      sentText: "Wir melden uns bald bei dir.",
      back: "Zurück",
    },
    changeLanguage: "Sprache ändern",
    cart: "Dein Warenkorb",
    cartEmpty: "Dein Warenkorb ist leer.",
    closeCart: "Warenkorb schließen",
    menu: "Menü",
  },
  hero: {
    line1: "Besser schlafen,",
    line2: "leise erfasst.",
    description:
      "Ein kontaktloser Sensor im Topper erfasst deine Körperaktivität in verschiedenen Schlafphasen",
    shopNow: "Jetzt kaufen",
    howItWorks: "So funktioniert's",
  },
  bodySensing: {
    line1: "Kontaktlose Messung,",
    line2: "am ganzen Körper.",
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
  how: {
    title: "So funktioniert's",
    cards: {
      place: {
        label: "Aufbau",
        title: "Leg ihn auf deine Matratze",
        text: "Sensowell liegt auf deiner Matratze oder deinem Boxspringbett und misst, sobald du im Bett liegst.",
      },
      sleep: {
        label: "Nacht",
        title: "Schlaf ganz normal",
        text: "Das System erfasst leise Herzrhythmus, Atmung, Bewegung und Schlafzyklen, ohne etwas an deinem Körper zu befestigen.",
      },
      insights: {
        label: "Morgen",
        title: "Wach mit Einblicken auf",
        text: "Sieh dir Schlafqualität, Langzeitwerte und hilfreiche Nachtmuster in der App an, ruhig und einfach dargestellt.",
      },
    },
  },
  // The 3D topper. Only describe materials here, no health claims.
  inside: {
    title: "Das steckt in Forma",
    text: "Entdecke, was den Forma-Topper von innen zu unserem Bestseller macht.",
    hint: "Scrollen zum Öffnen · ziehen zum Drehen",
    canvas: "3D-Modell des Forma-Toppers. Scrollen zum Öffnen, ziehen zum Drehen.",
    failed: "Dein Browser kann den 3D-Topper nicht zeigen, aber das sind seine Schichten.",
    layers: {
      cover: { title: "Strickbezug", text: "Weicher, gesteppter Stoff mit feiner weißer Paspel." },
      wool: { title: "Flauschige Wolle", text: "Dicke, weiche Schicht unter dem Bezug." },
      sensor: { title: "Der Sensor", text: "Versteckt auf Brusthöhe. Nichts zum Tragen." },
      core: { title: "Talalay-Latex", text: "7 cm federndes Latex, mit Luftlöchern und Rillen." },
    },
  },
  reviews: {
    line1: "Menschen",
    big: "vertrauen",
    line3: "auf Sensowell.",
  },
  users: {
    // The headline and text for each group of cards.
    groups: {
      athletes: {
        line1: "Gemacht für",
        line2: "Sportler",
        text: "Nach harten Trainingstagen begleitet der Topper deinen Schlaf, damit du siehst, wie gut du dich erholst.",
      },
      women: {
        line1: "Gemacht für",
        line2: "Frauen",
        text: "Von kleinen Veränderungen bis zur Schwangerschaft: Der Topper achtet auf Körper und Gesundheit, bei jedem Schritt.",
      },
      couples: {
        line1: "Gemacht für",
        line2: "Paare",
        text: "Nichts zu tragen und nichts im Weg, damit ihr beide einfach einschlafen könnt.",
      },
      families: {
        line1: "Gemacht für",
        line2: "Familien",
        text: "Volle Tage und frühe Morgen. Sieh, wie gut du dich dazwischen erholst.",
      },
      seniors: {
        line1: "Gemacht für",
        line2: "Senioren",
        text: "Nichts, was man abends anlegen muss. Der Topper erfasst leise Atmung, Herzfrequenz und Bewegung, die ganze Nacht.",
      },
    },
    // Describes each picture for people who can't see it.
    alts: {
      gym: "Mann, der im Fitnessstudio seine Muskeln anspannt",
      racer: "Eisschnellläuferin mit blauem Helm und Rennanzug",
      couple: "Mann und Frau schlafen in weißer Bettwäsche",
      place: "Frau im weißen Bademantel schüttelt ein Laken über einem hellen Bett aus",
      coach: "Eislauftrainerin hilft einem Kind auf dem Eis",
      grandmother: "Lächelnde ältere Frau in einer Blumenbluse",
      runner: "Sprinter beim Start auf einer roten Laufbahn",
    },
  },
  finalCta: {
    eyebrow: "HEUTE NACHT",
    heading: "Schlaf Besser.",
    button: "Topper entdecken",
  },
  demo: {
    line1: "Überwache",
    line2: "deinen",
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
  // Shown on pages that aren't ready yet.
  comingSoon: {
    text: "Wir arbeiten noch an dieser Seite. Hast du Fragen? Schreib uns eine Nachricht.",
  },
  footer: {
    titles: {
      shop: "Shop",
      explore: "Entdecken",
      support: "Hilfe",
      legal: "Rechtliches",
    },
    links: {
      "/toppers": "Smarte Topper",
      "/forma-natural-4": "Forma Natural 4",
      "/forma-natural-7": "Forma Natural 7",
      "/veloria-comfort": "Veloria Comfort",
      "/sleep-app": "Schlaf-App",
      "/#film": "Demo ansehen",
      "/#how-it-works": "So funktioniert's",
      "/#reviews": "Bewertungen",
      "/privacy": "Datenschutz",
      "/contact": "Kontakt",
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

// Reads the language saved in the browser. "sw-lang" is set by proxy.ts from the country.
function savedLanguage(): Language | null {
  const match = document.cookie.match(/(?:^|; )sw-lang=(en|nl|de)(?:;|$)/);
  return (match?.[1] as Language) ?? null;
}

function saveLanguage(language: Language) {
  // One year, so the choice is remembered on the next visit.
  document.cookie = `sw-lang=${language}; path=/; max-age=31536000; samesite=lax`;
}

// Components that show the language need to hear when it changes.
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

// On the server there is no cookie yet, so the page is built in English.
// In the browser we read the language that proxy.ts saved.
function browserLanguage(): Language {
  return savedLanguage() ?? "en";
}
function serverLanguage(): Language {
  return "en";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // useSyncExternalStore reads a value that lives outside React (here: the cookie)
  // without a flash of the wrong language and without a hydration error.
  const language = useSyncExternalStore(subscribe, browserLanguage, serverLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (next: Language) => {
    saveLanguage(next);
    listeners.forEach((listener) => listener());
  };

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
