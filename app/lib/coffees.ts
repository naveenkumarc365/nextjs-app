export type Coffee = {
  slug: string
  name: string
  roast: "Light" | "Medium" | "Dark"
  origin: string
  notes: string
  price: number
}

// Roastery's coffee list. In a real app this might come from a database or a
// CMS, but a plain module is all we need here. Provided and read-only so you
// can focus on the server/client component model, not the data.
export const coffees: Coffee[] = [
  {
    slug: "ethiopia-yirgacheffe",
    name: "Ethiopia Yirgacheffe",
    roast: "Light",
    origin: "Ethiopia",
    notes: "Jasmine, lemon, and a tea-like body.",
    price: 19,
  },
  {
    slug: "kenya-nyeri",
    name: "Kenya Nyeri AA",
    roast: "Light",
    origin: "Kenya",
    notes: "Blackcurrant and grapefruit, bright and juicy.",
    price: 21,
  },
  {
    slug: "colombia-huila",
    name: "Colombia Huila",
    roast: "Medium",
    origin: "Colombia",
    notes: "Caramel, red apple, and a clean finish.",
    price: 17,
  },
  {
    slug: "guatemala-antigua",
    name: "Guatemala Antigua",
    roast: "Medium",
    origin: "Guatemala",
    notes: "Cocoa, toffee, and toasted almond.",
    price: 18,
  },
  {
    slug: "sumatra-mandheling",
    name: "Sumatra Mandheling",
    roast: "Dark",
    origin: "Indonesia",
    notes: "Cedar, dark chocolate, and a syrupy body.",
    price: 18,
  },
  {
    slug: "italian-roast",
    name: "Italian Roast",
    roast: "Dark",
    origin: "Blend",
    notes: "Bittersweet and smoky, built for espresso.",
    price: 16,
  },
]
