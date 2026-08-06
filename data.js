// Dear Self — product catalog
// Each product mimics a physical affirmation object: card decks, journals, stickers.

const PRODUCTS = [
  {
    id: "deck-morning",
    name: "The Morning Deck",
    category: "cards",
    price: 24,
    tagline: "44 cards for the first five minutes of your day",
    blurb: "Pull one before your feet hit the floor. Each card holds a single line — short enough to remember, true enough to carry with you until lunch.",
    details: [
      "44 cards, 3.5 × 5 in, uncoated cotton stock",
      "Letterpress-style debossed edges",
      "Comes in a hinged keepsake box",
      "Designed and printed in small batches"
    ],
    sample: "You are allowed to begin again, quietly, without announcing it.",
    color: "berry",
    stock: 12
  },
  {
    id: "deck-hard-days",
    name: "For the Hard Days",
    category: "cards",
    price: 26,
    tagline: "40 cards for when you need someone in your corner",
    blurb: "Not toxic positivity — company. These are the lines a steady friend would say to you on the days that don't go well.",
    details: [
      "40 cards, 3.5 × 5 in, uncoated cotton stock",
      "Muted plum edge stain",
      "Comes in a hinged keepsake box",
      "Includes one blank card to write your own"
    ],
    sample: "This feeling is a visitor. It is not the whole house.",
    color: "plum",
    stock: 9
  },
  {
    id: "deck-self-worth",
    name: "Evidence of Worth",
    category: "cards",
    price: 26,
    tagline: "36 cards that argue your case, gently",
    blurb: "Written like a closing statement for the parts of you that still need convincing. Read one, then another, until you believe it a little more.",
    details: [
      "36 cards, 3.5 × 5 in, uncoated cotton stock",
      "Gold foil edge",
      "Comes in a hinged keepsake box"
    ],
    sample: "You don't have to earn the right to take up space here.",
    color: "gold",
    stock: 15
  },
  {
    id: "journal-dear-self",
    name: "Dear Self Journal",
    category: "journals",
    price: 32,
    tagline: "A daily page, half prompt and half open",
    blurb: "One line to answer, then room to spill over. 90 days of pages that ask you the same gentle question and let the answer change.",
    details: [
      "192 pages, 100gsm cream paper, fountain-pen friendly",
      "Cloth-bound cover with foil-stamped title",
      "Ribbon marker + elastic closure",
      "Undated — start any day"
    ],
    sample: "Today, the kindest thing I did for myself was —",
    color: "sage",
    stock: 20
  },
  {
    id: "journal-letters",
    name: "Letters to Later Me",
    category: "journals",
    price: 30,
    tagline: "A journal built for writing to your own future",
    blurb: "Each spread is a sealed-flap letter to a version of you that hasn't arrived yet. Write it now, forget it, and be surprised later.",
    details: [
      "24 sealable letter spreads",
      "Cloth-bound cover, foil-stamped",
      "Includes a wax seal and stamp"
    ],
    sample: "Dear me, six months from now — I hope you remember this part.",
    color: "berry",
    stock: 11
  },
  {
    id: "journal-gratitude",
    name: "Small Good Things",
    category: "journals",
    price: 28,
    tagline: "A one-line-a-day gratitude log, three years wide",
    blurb: "Three lines per date, three years per page. Watch the same day in January change, one small good thing at a time.",
    details: [
      "3-year dated format, 200 pages",
      "Cloth-bound cover with foil-stamped title",
      "Ribbon marker"
    ],
    sample: "The bus was late, but the driver waited for me anyway.",
    color: "sage",
    stock: 17
  },
  {
    id: "sticker-affirmation-sheet",
    name: "Everyday Affirmations Sheet",
    category: "stickers",
    price: 8,
    tagline: "18 small reminders for your laptop, water bottle, wall",
    blurb: "The lines you'd want to see mid-scroll, mid-meeting, mid-doubt. Vinyl, weatherproof, unreasonably satisfying to peel.",
    details: [
      "18 die-cut vinyl stickers per sheet",
      "Waterproof and fade-resistant",
      "5 × 7 in sheet"
    ],
    sample: "\u201cstill here, still trying\u201d",
    color: "gold",
    stock: 40
  },
  {
    id: "sticker-botanical",
    name: "Quiet Botanicals Pack",
    category: "stickers",
    price: 9,
    tagline: "12 pressed-flower affirmations",
    blurb: "Soft botanical illustrations paired with short lines, for the corners of pages that need a little air.",
    details: [
      "12 die-cut vinyl stickers",
      "Matte finish",
      "Mixed sizes, 1–3 in"
    ],
    sample: "\u201cbloom on your own schedule\u201d",
    color: "sage",
    stock: 33
  },
  {
    id: "sticker-mirror",
    name: "Mirror Note Pack",
    category: "stickers",
    price: 7,
    tagline: "6 static-cling notes for the bathroom mirror",
    blurb: "No adhesive residue — just static cling. Stick one to the mirror and read it while the coffee brews.",
    details: [
      "6 static-cling decals",
      "Reusable and repositionable",
      "Removes clean from glass"
    ],
    sample: "\u201cyou get to be a beginner at this\u201d",
    color: "plum",
    stock: 25
  }
];

const CATEGORY_LABELS = {
  cards: "Affirmation Cards",
  journals: "Journals",
  stickers: "Stickers"
};

function getProductById(id) {
  return PRODUCTS.find((p) => p.id === id);
}
