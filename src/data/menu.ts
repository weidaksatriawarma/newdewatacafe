// Source: docs/reference/menu-and-pricing.md §A, §B, §C (printed menu, read from photos).
// ALL entries are verified:false until the owner confirms (open question 18).
// Production must not show unverified entries: set PUBLIC_SHOW_DRAFT=false at release.
export type Counts = { lobster: number; fish: number; prawn: number; mussel: number; calamari: number; crab: number }
export type MenuSet = {
  id: string
  name: string
  priceIdr: number // before 17% tax & service
  items: Counts
  verified: boolean
}

export const sets: MenuSet[] = [
  { id: "standar", name: "Dewata Standar Dinner", priceIdr: 1_100_000, items: { lobster: 1, fish: 1, prawn: 6, mussel: 6, calamari: 1, crab: 1 }, verified: false },
  { id: "sunset", name: "Dewata Sunset Dinner", priceIdr: 1_300_000, items: { lobster: 1, fish: 1, prawn: 8, mussel: 8, calamari: 1, crab: 1 }, verified: false },
  { id: "deluxe", name: "Dewata Deluxe Dinner", priceIdr: 1_500_000, items: { lobster: 1, fish: 1, prawn: 10, mussel: 10, calamari: 1, crab: 1 }, verified: false },
  { id: "romantic", name: "Dewata Romantic Dinner", priceIdr: 1_700_000, items: { lobster: 1, fish: 1, prawn: 12, mussel: 12, calamari: 1, crab: 1 }, verified: false },
  { id: "family-b", name: "Family Set B", priceIdr: 2_000_000, items: { lobster: 1, fish: 2, prawn: 15, mussel: 15, calamari: 1, crab: 1 }, verified: false },
  { id: "family-a", name: "Family Set A", priceIdr: 2_500_000, items: { lobster: 2, fish: 2, prawn: 20, mussel: 20, calamari: 2, crab: 2 }, verified: false },
]

/** Live seafood is priced by weight; NO prices are shown (owner has not supplied them). */
export const liveSeafood = ["lobster", "prawn", "crab", "squid", "oyster", "mussel", "fish"] as const

export const featuredIds = ["sunset", "deluxe", "romantic", "family-b"]

export const showDraft = import.meta.env.PUBLIC_SHOW_DRAFT !== "false"
export const visibleSets = sets.filter((s) => s.verified || showDraft)

/** 1300000 -> "Rp 1.300.000" (all prices on the site are Rupiah) */
export const formatIdr = (n: number) => "Rp " + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")

// Full a la carte menu. Source: docs/reference/menu-and-pricing.md §20.2 and §20.3 (printed menu, read from photos).
// Every category is verified:false until the owner confirms; production hides them with PUBLIC_SHOW_DRAFT=false.
// Dish names stay as printed. Missing and [TBD]: seafood a la carte (by weight), drinks, desserts, kids menu.
type L = { id: string; en: string }
export type MenuItem = { name: string; desc?: L; priceIdr: number }
export type MenuCategory = { id: string; title: L; vegetarian?: boolean; verified: boolean; items: MenuItem[] }

export const menuCategories: MenuCategory[] = [
  { id: "fries", title: { id: "Kentang & camilan", en: "Fries & snacks" }, verified: false, items: [
    { name: "French Fries", priceIdr: 60_000 },
    { name: "Fish and Chips", priceIdr: 170_000 },
    { name: "Calamari and Chips", priceIdr: 200_000 },
    { name: "Chicken Nugget and Chips", priceIdr: 180_000 },
    { name: "Tiger Prawn (10 pcs) and Chips", priceIdr: 225_000 },
    { name: "Peanuts", priceIdr: 10_000 },
  ] },
  { id: "soup-veg", title: { id: "Sup & tumisan", en: "Soup & stir-fry" }, verified: false, items: [
    { name: "Tom Yum Seafood", priceIdr: 150_000 },
    { name: "Tom Yum Chicken", priceIdr: 140_000 },
    { name: "Angsio Tofu", priceIdr: 70_000 },
    { name: "Capcay (Chicken or Seafood)", priceIdr: 70_000 },
    { name: "Cah Kangkung", priceIdr: 30_000 },
    { name: "Cah Sayur Hijau", priceIdr: 30_000 },
  ] },
  { id: "rice-noodle", title: { id: "Nasi, mi & pasta", en: "Rice, noodles & pasta" }, verified: false, items: [
    { name: "Fried Rice Vegetable", priceIdr: 75_000 },
    { name: "Fried Rice Chicken", priceIdr: 85_000 },
    { name: "Fried Rice Seafood", priceIdr: 100_000 },
    { name: "Fried Rice Dewata", desc: { id: "Ayam, 2 sate, acar", en: "Chicken, 2 satay, pickles" }, priceIdr: 110_000 },
    { name: "Fried Noodle Chicken", priceIdr: 95_000 },
    { name: "Fried Noodle Seafood", priceIdr: 100_000 },
    { name: "Kwetiau (Chicken or Seafood)", priceIdr: 100_000 },
    { name: "Spaghetti Aglio Alio", desc: { id: "Cabai dan bawang putih tumis", en: "Chilli and garlic sauteed" }, priceIdr: 100_000 },
    { name: "Spaghetti Bolognese", desc: { id: "Saus daging sapi", en: "Beef sauce" }, priceIdr: 115_000 },
    { name: "Spaghetti Marinara", desc: { id: "Saus seafood", en: "Seafood sauce" }, priceIdr: 125_000 },
  ] },
  { id: "meat", title: { id: "Ayam & daging", en: "Chicken & meat" }, verified: false, items: [
    { name: "Fried Chicken", priceIdr: 85_000 },
    { name: "Chicken BBQ", priceIdr: 85_000 },
    { name: "Ayam Ketumbar", priceIdr: 85_000 },
    { name: "Chicken Satay (15 pcs)", priceIdr: 100_000 },
    { name: "Chicken Nugget", priceIdr: 100_000 },
    { name: "Beef Satay (10 pcs)", priceIdr: 175_000 },
    { name: "Beef Black Pepper", priceIdr: 180_000 },
  ] },
  { id: "vegetarian", title: { id: "Vegetarian", en: "Vegetarian" }, vegetarian: true, verified: false, items: [
    { name: "Buncis Szechuan", desc: { id: "Buncis tumis gaya Szechuan", en: "Sauteed beans, Szechuan style" }, priceIdr: 60_000 },
    { name: "Mix Green Salad", desc: { id: "Selada, wortel, timun, paprika putih", en: "Lettuce, carrot, cucumber, white capsicum" }, priceIdr: 70_000 },
    { name: "Bola Tahu Crispy", desc: { id: "Tahu goreng, saus cabai dan mayones", en: "Fried tofu, chilli and mayonnaise sauce" }, priceIdr: 70_000 },
    { name: "Tempe Nugget", desc: { id: "Tempe goreng, saus cabai dan mayones", en: "Fried tempe, chilli and mayonnaise sauce" }, priceIdr: 70_000 },
    { name: "Steak Tempe", desc: { id: "Tempe, saus BBQ, sayur, kentang goreng", en: "Tempe, BBQ sauce, vegetables, French fries" }, priceIdr: 85_000 },
    { name: "Jamur Crispy", desc: { id: "Jamur goreng, saus cabai dan mayones", en: "Fried mushroom, chilli and mayonnaise sauce" }, priceIdr: 70_000 },
    { name: "Tumis Jamur", desc: { id: "Jamur tumis bawang putih", en: "Mushroom sauteed with garlic" }, priceIdr: 70_000 },
  ] },
]
export const visibleMenuCategories = menuCategories.filter((m) => m.verified || showDraft)
