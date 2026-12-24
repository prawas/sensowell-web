// The reviews in the "People who trust Sensowell" section.
//
// THESE ARE MADE-UP EXAMPLES, with stock photos of people who never reviewed Sensowell.
// Replace them with real customer reviews (and photos they agreed to), then change true to false.
export const reviewsAreExamples = true;

// Made-up reviews must never reach visitors. So while they are examples, the section only
// shows on your own computer (npm run dev), not on the live website.
export const showReviews = !reviewsAreExamples || process.env.NODE_ENV === "development";

export type Review = {
  name: string;
  stars: number; // 1 to 5
  // The photo is public/images/reviews/<name in small letters>.jpg (a square).
};

// The four big reviews around the headline.
export const cornerReviews: Review[] = [
  { name: "Emma", stars: 5 },
  { name: "Daan", stars: 5 },
  { name: "Sofie", stars: 5 },
  { name: "Lukas", stars: 4 },
];

// The two moving columns. Four in each, so nobody is on the screen twice.
export const leftReviews: Review[] = [
  { name: "Noor", stars: 5 },
  { name: "Thomas", stars: 5 },
  { name: "Julia", stars: 4 },
  { name: "Milan", stars: 5 },
];

export const rightReviews: Review[] = [
  { name: "Lotte", stars: 5 },
  { name: "Felix", stars: 5 },
  { name: "Anna", stars: 5 },
  { name: "Bram", stars: 4 },
];

// Where the example photos come from. Listed as CC0 (free to use) by Openverse on 24 Dec 2026.
// CC0 covers the photo, not the person in it: it is no permission to show them as a customer.
// Emma: https://stocksnap.io/photo/woman-portrait-E0WBOPWDCM
// Daan: https://stocksnap.io/photo/business-man-IVZBYWKEFM
// Sofie: https://stocksnap.io/photo/woman-portrait-KSXH58AKBR
// Lukas: https://stocksnap.io/photo/smiling-man-RK2MKDNDJQ
// Noor: https://stocksnap.io/photo/woman-portrait-ZEXCRGH1GV
// Thomas: https://stocksnap.io/photo/senior-business-UTEZRDTKPP
// Julia: https://stocksnap.io/photo/woman-portrait-FL7B8THF3Q
// Milan: https://stocksnap.io/photo/businessman-thinking-TGG4JHNHB8
// Lotte: https://stocksnap.io/photo/woman-skin-J8ZJI2D5UQ
// Felix: https://stocksnap.io/photo/black-family-FOMJTSRHS3
// Anna: https://stocksnap.io/photo/woman-portrait-CLTJPNEBUL
// Bram: https://stocksnap.io/photo/business-man-7BQNRHB6EX
