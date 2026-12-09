// Source: the printed menu, 13 photos from the owner (2026-12-06), read by Claude. docs/reference/menu-change-2026-12-06.md
// lists what changed. The previous data is archived in docs/reference/archive/menu-old-2026-12-05.ts.txt.
// The owner called these photos final, so entries are verified:true. Obvious spelling slips on the printed menu
// ("Life" for Live, "Black Paper", "Contreau") are corrected; ingredient lists are otherwise kept as printed.
// Sets: the 10 sets on the owner's 8 package posters (2026-12-06). The owner said the previous 4 sets were placeholders.
// Prices are before the 17% tax & service charge.
import type { Locale } from "./i18n"
import { tr, portionWord } from "./tr"

type L = { id: string; en: string }
export type SetLine = { name: L; qty: number; unit: "pcs" | "portion" | "gr" }
export type MenuSet = {
  id: string
  group: "favorit" | "menu" | "special" | "hawaii"
  name: string
  priceIdr: number // before 17% tax & service
  basis?: L // as printed on the poster, e.g. "/couple"; left out when the poster says nothing
  includes: L
  lines: SetLine[]
  verified: boolean
  menuOnly?: true // shown on the Menu page only, not on Packages, Home or the booking form (owner decision 2026-12-09)
}

const fish: L = { id: "Ikan bakar", en: "Grilled fish" }
const prawn: L = { id: "Udang bakar", en: "Grilled prawn" }
const mussel: L = { id: "Kerang bakar", en: "Grilled mussel" }
const calamari: L = { id: "Cumi", en: "Calamari" }
const crab: L = { id: "Kepiting", en: "Crab" }
const lobster: L = { id: "Lobster bakar", en: "Grilled lobster" }
const crabSS: L = { id: "Kepiting asam manis", en: "Crab sweet sour sauce" }
const scallop: L = { id: "Scallop bakar", en: "Grilled scallop" }
const chickenCor: L = { id: "Ayam goreng ketumbar", en: "Coriander fried chicken" }
const incFav: L = { id: "Sup, nasi, sayur, sambal Bali, buah, air mineral", en: "Soup, rice, vegetable, Balinese sauce, fruit, mineral water" }
const incSet: L = { id: "Sup ikan, nasi, plecing kangkung, sambal Bali, buah, air mineral, kelapa muda", en: "Fish soup, rice, plecing kangkung, Balinese sauce, fruit, mineral water, young coconut" }
const incHawaii: L = { id: "Sup, nasi, sayur, sambal Bali, buah, air mineral / teh", en: "Soup, rice, vegetable, Balinese sauce, fruit, mineral water / tea" }
const incSpecial: L = { id: "Welcome drink, sup ikan, nasi, sayur, sambal Bali, buah, air mineral 330 ml, kelapa", en: "Welcome drink, fish soup, rice, vegetable, Balinese sauce, fruit, mineral water 330 ml, coconut" }

export const sets: MenuSet[] = [
  { id: "favorit-a", group: "favorit", name: "Set Favorit A", priceIdr: 85_000, basis: { id: "/pax", en: "/pax" }, verified: true, includes: incFav, lines: [
    { name: fish, qty: 1, unit: "pcs" }, { name: prawn, qty: 3, unit: "pcs" }, { name: calamari, qty: 1, unit: "portion" },
  ] },
  { id: "favorit-b", group: "favorit", name: "Set Favorit B", priceIdr: 100_000, basis: { id: "/pax", en: "/pax" }, verified: true, includes: incFav, lines: [
    { name: fish, qty: 1, unit: "pcs" }, { name: prawn, qty: 3, unit: "pcs" }, { name: mussel, qty: 3, unit: "pcs" }, { name: calamari, qty: 1, unit: "portion" },
  ] },
  { id: "favorit-c", group: "favorit", name: "Set Favorit C", priceIdr: 125_000, basis: { id: "/pax", en: "/pax" }, verified: true, includes: incFav, lines: [
    { name: fish, qty: 1, unit: "pcs" }, { name: prawn, qty: 3, unit: "pcs" }, { name: mussel, qty: 3, unit: "pcs" }, { name: crabSS, qty: 1, unit: "pcs" }, { name: calamari, qty: 1, unit: "portion" },
  ] },
  { id: "set-200", group: "menu", name: "Set Menu 200K", priceIdr: 200_000, basis: { id: "/pax", en: "/pax" }, verified: true, includes: incSet, lines: [
    { name: fish, qty: 400, unit: "gr" }, { name: crab, qty: 300, unit: "gr" }, { name: prawn, qty: 4, unit: "pcs" }, { name: mussel, qty: 3, unit: "pcs" }, { name: calamari, qty: 300, unit: "gr" },
  ] },
  { id: "set-250", group: "menu", name: "Set Menu 250K", priceIdr: 250_000, basis: { id: "/pax", en: "/pax" }, verified: true, includes: incSet, lines: [
    { name: fish, qty: 500, unit: "gr" }, { name: crab, qty: 300, unit: "gr" }, { name: prawn, qty: 6, unit: "pcs" }, { name: mussel, qty: 6, unit: "pcs" }, { name: calamari, qty: 300, unit: "gr" },
  ] },
  { id: "set-350", group: "menu", name: "Set Menu 350K", priceIdr: 350_000, basis: { id: "/pax", en: "/pax" }, verified: true, includes: incSet, lines: [
    { name: fish, qty: 250, unit: "gr" }, { name: crab, qty: 200, unit: "gr" }, { name: { id: "Sate cumi", en: "Squid satay" }, qty: 4, unit: "pcs" }, { name: prawn, qty: 4, unit: "pcs" }, { name: mussel, qty: 4, unit: "pcs" }, { name: lobster, qty: 250, unit: "gr" },
  ] },
  { id: "set-450", group: "menu", name: "Set Menu 450K", priceIdr: 450_000, basis: { id: "/pax", en: "/pax" }, verified: true, includes: incSet, lines: [
    { name: fish, qty: 500, unit: "gr" }, { name: lobster, qty: 250, unit: "gr" }, { name: crab, qty: 250, unit: "gr" }, { name: prawn, qty: 4, unit: "pcs" }, { name: mussel, qty: 4, unit: "pcs" }, { name: scallop, qty: 4, unit: "pcs" }, { name: calamari, qty: 300, unit: "gr" },
  ] },
  { id: "couple", group: "special", name: "Set Couple", priceIdr: 350_000, basis: { id: "/2 orang", en: "/2 pax" }, verified: true, includes: incSpecial, lines: [
    { name: fish, qty: 600, unit: "gr" }, { name: prawn, qty: 4, unit: "pcs" }, { name: mussel, qty: 6, unit: "pcs" }, { name: crabSS, qty: 1, unit: "portion" }, { name: calamari, qty: 1, unit: "portion" },
  ] },
  { id: "web-4", group: "special", name: "Set Web 4 orang", priceIdr: 650_000, basis: { id: "/4 orang", en: "/4 pax" }, verified: true, includes: incSpecial, lines: [
    { name: fish, qty: 1200, unit: "gr" }, { name: { id: "Udang asam manis", en: "Sweet sour prawn" }, qty: 10, unit: "pcs" }, { name: mussel, qty: 20, unit: "pcs" }, { name: chickenCor, qty: 1, unit: "portion" }, { name: calamari, qty: 1, unit: "portion" },
  ] },
  { id: "web-10", group: "special", name: "Set Web 10 orang", priceIdr: 1_750_000, basis: { id: "/10 orang", en: "/10 pax" }, verified: true, includes: incSpecial, lines: [
    { name: fish, qty: 1800, unit: "gr" }, { name: prawn, qty: 30, unit: "pcs" }, { name: mussel, qty: 30, unit: "pcs" }, { name: chickenCor, qty: 2, unit: "portion" }, { name: { id: "Cumi garam lada", en: "Salt & pepper squid" }, qty: 1, unit: "portion" }, { name: crabSS, qty: 2, unit: "portion" }, { name: { id: "Angsio tahu", en: "Angsio tofu" }, qty: 2, unit: "portion" },
  ] },
  // Set Family A and B: printed Family Set Menu's page (owner photo, 2026-12-09). Same includes as the Hawaii sets; the poster gives no per-person basis.
  { id: "family-b", group: "special", name: "Set Family B", priceIdr: 2_000_000, verified: true, menuOnly: true, includes: incHawaii, lines: [
    { name: lobster, qty: 1, unit: "pcs" }, { name: fish, qty: 2, unit: "pcs" }, { name: { id: "Udang bakar", en: "Grilled prawn" }, qty: 15, unit: "pcs" }, { name: mussel, qty: 15, unit: "pcs" }, { name: calamari, qty: 1, unit: "portion" }, { name: crab, qty: 1, unit: "pcs" },
  ] },
  { id: "family-a", group: "special", name: "Set Family A", priceIdr: 2_500_000, verified: true, menuOnly: true, includes: incHawaii, lines: [
    { name: lobster, qty: 2, unit: "pcs" }, { name: fish, qty: 2, unit: "pcs" }, { name: { id: "Udang bakar", en: "Grilled prawn" }, qty: 20, unit: "pcs" }, { name: mussel, qty: 20, unit: "pcs" }, { name: calamari, qty: 2, unit: "portion" }, { name: crab, qty: 2, unit: "pcs" },
  ] },
  // Set Hawaii A and B: printed Set Menu's page (owner photo, 2026-12-09). The poster gives no per-person basis. Checked against the owner's Downloads folder photos on 2026-12-09 (Set B calamari: 1 portion).
  { id: "hawaii-b", group: "hawaii", name: "Set Hawaii B", priceIdr: 900_000, verified: true, menuOnly: true, includes: incHawaii, lines: [
    { name: fish, qty: 1, unit: "pcs" }, { name: { id: "Udang king bakar", en: "Grilled king prawn" }, qty: 4, unit: "pcs" }, { name: mussel, qty: 10, unit: "pcs" }, { name: calamari, qty: 1, unit: "portion" }, { name: crab, qty: 1, unit: "pcs" },
  ] },
  { id: "hawaii-a", group: "hawaii", name: "Set Hawaii A", priceIdr: 1_000_000, verified: true, menuOnly: true, includes: { id: "Sup, nasi, sayur (buncis Szechuan), sambal Bali, buah, air mineral / teh", en: "Soup, rice, vegetable (Szechuan green beans), Balinese sauce, fruit, mineral water / tea" }, lines: [
    { name: fish, qty: 2, unit: "pcs" }, { name: { id: "Udang asam manis", en: "Sweet sour prawn" }, qty: 10, unit: "pcs" }, { name: mussel, qty: 20, unit: "pcs" }, { name: calamari, qty: 1, unit: "portion" }, { name: chickenCor, qty: 8, unit: "pcs" },
  ] },
]

/** Package categories, in display order (same idea as the menu categories). */
export const setGroups = [
  { id: "favorit", title: { id: "Set Favorit", en: "Favorite sets" }, icon: "fish" },
  { id: "menu", title: { id: "Set Menu", en: "Set menus" }, icon: "dish" },
  { id: "special", title: { id: "Set Family", en: "Family sets" }, icon: "group" },
  { id: "hawaii", title: { id: "Set Hawaii", en: "Hawaii sets" }, icon: "group" },
] as const
/** Sets of a group for Packages, Home and the booking form (leaves out the menu-only sets). */
export const setsInGroup = (g: string) => visibleSets.filter((s) => s.group === g && !s.menuOnly)
/** Sets of a group for the Menu page: all of them. */
export const menuSetsInGroup = (g: string) => visibleSets.filter((s) => s.group === g)

/** "2 Ikan bakar" / "1 portion Calamari": one line of a set, in the visitor's language. */
export const setLine = (l: SetLine, locale: Locale) =>
  l.unit === "gr" ? `${tr(l.name, locale)} ${l.qty} gr` : `${l.qty} ${l.unit === "portion" ? portionWord(locale) : ""}${tr(l.name, locale)}`

/** "Rp 350.000/pasangan": the price as the poster prints it. */
export const setPrice = (s: MenuSet, locale: Locale) => formatIdr(s.priceIdr) + (s.basis ? tr(s.basis, locale) : "")

/** Live seafood pills on the Packages page (prices are in the seafood-by-weight category). */
export const liveSeafood = ["lobster", "prawn", "crab", "squid", "oyster", "mussel", "fish"] as const

export const showDraft = import.meta.env.PUBLIC_SHOW_DRAFT !== "false"
export const visibleSets = sets.filter((s) => s.verified || showDraft)
export const packageSets = visibleSets.filter((s) => !s.menuOnly)

/** 1300000 -> "Rp 1.300.000" (all prices on the site are Rupiah) */
export const formatIdr = (n: number) => "Rp " + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")

/** Printed on the Seafood Menu page next to the per-kg prices ("Include" and "Cooking request"), shown on the menu page under that category. */
export const seafoodKgInfo = {
  includes: { id: "Sup, nasi, sayur, saus Bali, irisan buah", en: "Soup, rice, vegetable, Balinese sauce, fruit slice" } as L,
  cookingTitle: { id: "Cooking request", en: "Cooking request" } as L,
  cooking: [{ id: "Grill (bakar)", en: "Grill" }, { id: "Steam (kukus)", en: "Steam" }, { id: "Fried (goreng)", en: "Fried" }] as L[],
  saucesTitle: { id: "Pilihan saus", en: "Sauces" } as L,
  sauces: [
    { id: "Saus asam manis", en: "Sweet sour sauce" }, { id: "Saus tiram", en: "Oyster sauce" }, { id: "Saus padang", en: "Padang sauce" },
    { id: "Saus lada hitam", en: "Black pepper sauce" }, { id: "Saus mentega", en: "Butter sauce" }, { id: "Saus telur asin", en: "Salted egg sauce" },
  ] as L[],
}

export type MenuItem = { name: string; desc?: L; priceIdr: number; unit?: "kg" | "pcs" | "btl" | "oz" | "gls" | "portion" }
export type MenuCategory = { id: string; title: L; note?: L; vegetarian?: boolean; verified: boolean; items: MenuItem[] }

const same = (s: string): L => ({ id: s, en: s })

export const menuCategories: MenuCategory[] = [
  { id: "seafood-kg", title: { id: "Seafood per kg", en: "Seafood by weight" },
    note: { id: "Pilih sendiri, ditimbang.", en: "Choose yours, weighed." },
    verified: true, items: [
      { name: "Live Lobster", priceIdr: 1_600_000, unit: "kg" },
      { name: "Fresh Lobster", priceIdr: 1_200_000, unit: "kg" },
      { name: "King Prawn", priceIdr: 600_000, unit: "kg" },
      { name: "Live Prawn", priceIdr: 550_000, unit: "kg" },
      { name: "Tiger Prawn", priceIdr: 500_000, unit: "kg" },
      { name: "Mantis Shrimp", priceIdr: 500_000, unit: "pcs" },
      { name: "Live Fish", priceIdr: 550_000, unit: "kg" },
      { name: "Red Snapper", priceIdr: 320_000, unit: "kg" },
      { name: "White Snapper", priceIdr: 300_000, unit: "kg" },
      { name: "Tuna", priceIdr: 300_000, unit: "kg" },
      { name: "Garupa", priceIdr: 300_000, unit: "kg" },
      { name: "Baronang", priceIdr: 300_000, unit: "kg" },
      { name: "Barracuda", priceIdr: 300_000, unit: "kg" },
      { name: "King Fish", priceIdr: 300_000, unit: "kg" },
      { name: "Live Crab", priceIdr: 500_000, unit: "kg" },
      { name: "Squid", priceIdr: 320_000, unit: "kg" },
      { name: "Live Oyster", priceIdr: 250_000, unit: "kg" },
      { name: "Live Mussel", priceIdr: 150_000, unit: "kg" },
    ] },
  { id: "extra", title: { id: "Nasi tambahan", en: "Extra rice" }, verified: true, items: [
    { name: "Rice Plate", priceIdr: 15_000 },
    { name: "Bucket Rice (S)", priceIdr: 25_000 },
    { name: "Bucket Rice (L)", priceIdr: 50_000 },
  ] },
  { id: "fries", title: { id: "Kentang & camilan", en: "Fries & snacks" }, verified: true, items: [
    { name: "French Fries", priceIdr: 60_000 },
    { name: "Fish and Chips", priceIdr: 170_000 },
    { name: "Calamari and Chips", priceIdr: 200_000 },
    { name: "Chicken Nugget and Chips", priceIdr: 180_000 },
    { name: "Tiger Prawn (10 pcs) and Chips", priceIdr: 225_000 },
    { name: "Peanuts", priceIdr: 10_000 },
  ] },
  { id: "soup-veg", title: { id: "Sup & tumisan", en: "Soup & stir-fry" }, verified: true, items: [
    { name: "Tom Yum Seafood", priceIdr: 150_000 },
    { name: "Tom Yum Chicken", priceIdr: 140_000 },
    { name: "Angsio Tofu", priceIdr: 70_000 },
    { name: "Capcay (Chicken or Seafood)", priceIdr: 70_000 },
    { name: "Cah Kangkung", priceIdr: 30_000 },
    { name: "Cah Sayur Hijau", priceIdr: 30_000 },
  ] },
  { id: "rice-noodle", title: { id: "Piring kenyang", en: "Hearty plates" }, verified: true, items: [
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
  { id: "meat", title: { id: "Ayam & daging", en: "Chicken & meat" }, verified: true, items: [
    { name: "Fried Chicken", priceIdr: 85_000 },
    { name: "Chicken BBQ", priceIdr: 85_000 },
    { name: "Ayam Ketumbar", priceIdr: 85_000 },
    { name: "Chicken Satay (15 pcs)", priceIdr: 100_000 },
    { name: "Chicken Nugget", priceIdr: 100_000 },
    { name: "Beef Satay (10 pcs)", priceIdr: 175_000 },
    { name: "Beef Black Pepper", priceIdr: 180_000 },
  ] },
  { id: "vegetarian", title: { id: "Vegetarian", en: "Vegetarian" }, vegetarian: true, verified: true, items: [
    { name: "Buncis Szechuan", desc: { id: "Buncis tumis gaya Szechuan", en: "Sauteed beans, Szechuan style" }, priceIdr: 60_000 },
    { name: "Mix Green Salad", desc: { id: "Selada, wortel, timun, paprika putih", en: "Lettuce, carrot, cucumber, white capsicum" }, priceIdr: 70_000 },
    { name: "Bola Tahu Crispy", desc: { id: "Tahu goreng, saus cabai dan mayones", en: "Fried tofu, chilli and mayonnaise sauce" }, priceIdr: 70_000 },
    { name: "Tempe Nugget", desc: { id: "Tempe goreng, saus cabai dan mayones", en: "Fried tempe, chilli and mayonnaise sauce" }, priceIdr: 70_000 },
    { name: "Steak Tempe", desc: { id: "Tempe, saus BBQ, sayur, kentang goreng", en: "Tempe, BBQ sauce, vegetables, French fries" }, priceIdr: 85_000 },
    { name: "Jamur Crispy", desc: { id: "Jamur goreng, saus cabai dan mayones", en: "Fried mushroom, chilli and mayonnaise sauce" }, priceIdr: 70_000 },
    { name: "Tumis Jamur", desc: { id: "Jamur tumis bawang putih", en: "Mushroom sauteed with garlic" }, priceIdr: 70_000 },
  ] },
  { id: "soft-drink", title: { id: "Minuman ringan & air", en: "Soft drinks & water" }, verified: true, items: [
    { name: "Coke, Sprite, Soda, Fanta", priceIdr: 20_000 },
    { name: "Diet Coke, Cola Zero, Tonic Water", priceIdr: 25_000 },
    { name: "Mineral Water Large", priceIdr: 25_000 },
    { name: "Mineral Water Medium", priceIdr: 15_000 },
  ] },
  { id: "juice", title: { id: "Jus", en: "Juice" }, verified: true, items: ["Orange", "Lemon", "Watermelon", "Melon", "Avocado", "Mango", "Papaya", "Banana", "Apple", "Pineapple"].map((name) => ({ name, priceIdr: 35_000 })) },
  { id: "tea-coffee", title: { id: "Teh, kopi & lainnya", en: "Tea, coffee & more" }, verified: true, items: [
    { name: "Tea Cup / Coffee Cup", priceIdr: 15_000 },
    { name: "Ice Tea / Hot Tea", priceIdr: 15_000 },
    { name: "Ice Coffee", priceIdr: 20_000 },
    { name: "Happy Soda", priceIdr: 25_000 },
    { name: "Hot Orange / Ice Orange / Lemon Tea", priceIdr: 20_000 },
    { name: "Coconut", priceIdr: 30_000 },
  ] },
  { id: "milkshake", title: { id: "Milkshake", en: "Milkshake" }, verified: true, items: ["Chocolate", "Vanilla", "Strawberry", "Pineapple", "Banana"].map((name) => ({ name, priceIdr: 80_000 })) },
  { id: "mocktail", title: { id: "Mocktail", en: "Mocktail" }, verified: true, items: [
    { name: "Bali Breeze", desc: same("Coconut Milk, Passion Fruit Juice, Lime Juice, Banana Raja, Honey"), priceIdr: 85_000 },
    { name: "Paradise Island", desc: same("Avocado, Pineapple, Honey, Fresh Milk"), priceIdr: 85_000 },
    { name: "Strawberry Blush", desc: same("Strawberry, Orange Juice, Fresh Milk, Pineapple Juice, Grenadine Syrup"), priceIdr: 85_000 },
    { name: "Jimbaran Cooler", desc: same("Pineapple Juice, Pineapple Peel, Lime Juice, Coconut Milk"), priceIdr: 85_000 },
    { name: "Dewata Summer Sunset", desc: same("Marjan Coco Pandan, Mango Juice, Apple Juice, Sprite"), priceIdr: 85_000 },
    { name: "Dewata Punch Strong", desc: same("Mango Juice, Pineapple Juice, Orange Juice, Grenadine"), priceIdr: 85_000 },
    { name: "Dewata Ramborin", desc: same("Nata de Coco, Marjan Strawberry Syrup, Soda Biru, Selasih"), priceIdr: 95_000 },
    { name: "Dewata Lemon Mocktail", desc: same("Sprite, Melon Syrup, Lemon Juice"), priceIdr: 80_000 },
  ] },
  { id: "cocktail", title: { id: "Cocktail", en: "Cocktail" }, verified: true, items: [
    { name: "Dewata Blue Current", desc: same("Vodka, Orange Juice, Blue Curacao, Grenadine"), priceIdr: 100_000 },
    { name: "The New Dewata Poison", desc: same("Vodka, Blue Curacao, Lime Juice, Grenadine, Soda"), priceIdr: 100_000 },
    { name: "Dewata Kamikaze", desc: same("Vodka, Cointreau, Lime Cordial, Lime Juice"), priceIdr: 100_000 },
    { name: "Dewata Wind Bress", desc: same("Vodka, Cranberry Juice, Grape Juice, Lemon Juice"), priceIdr: 100_000 },
    { name: "Bloody Marry", desc: same("Vodka, Tomato Juice, Salt, Pepper, Lime Juice, Tabasco, Worcestershire"), priceIdr: 115_000 },
    { name: "New Dewata Stronger", desc: same("Vodka, Dry Gin, Tonic Water"), priceIdr: 115_000 },
    { name: "The New Dewata Zombie", desc: same("Dark Rum, White Rum, Triple Sec, Apricot, Lime Juice, Pineapple Juice, Orange Juice, Grenadine"), priceIdr: 115_000 },
    { name: "Jimbaran By Slim", desc: same("Dry Gin, Cointreau, Lime Juice, Cherry Brandy, Soda"), priceIdr: 115_000 },
    { name: "Dewata On The Pillow", desc: same("Brandy, Light Rum, Cointreau, Lemon Juice"), priceIdr: 115_000 },
    { name: "Dewata Blue Bird", desc: same("Vodka, Blue Curacao, Lemonade / Sprite"), priceIdr: 115_000 },
    { name: "Chi-Chi", desc: same("Vodka, Pineapple Peel, Pineapple Juice, Coconut Milk"), priceIdr: 115_000 },
    { name: "Long Island Ice Tea", desc: same("Gin, Bacardi, Triple Sec, Vodka, Lime Juice, Coke"), priceIdr: 115_000 },
    { name: "Mai Tai", desc: same("Myers Rum, Bacardi, Apricot, Brandy, Lime Juice, Pineapple Juice, Sugar Syrup"), priceIdr: 115_000 },
    { name: "Sunset Cocktail", desc: same("Vodka, Apricot Brandy, Pineapple Juice, Coconut Milk, Grenadine"), priceIdr: 115_000 },
    { name: "Kedonganan Sunset", desc: same("Campari, Apricot Brandy, Gin, Triple Sec, Lime Juice, Pineapple Juice, Orange Juice"), priceIdr: 115_000 },
    { name: "Pinacolada", desc: same("Bacardi, Coconut Milk, Pineapple Juice, Coconut Liqueur"), priceIdr: 115_000 },
    { name: "Margarita", desc: same("Tequila, Triple Sec, Lime Juice, Margarita Mix"), priceIdr: 115_000 },
    { name: "Mojito", desc: same("Bacardi, Triple Sec, Sprite, Lemon Juice, Mint"), priceIdr: 115_000 },
    { name: "Penida Island", desc: same("Bacardi, Lychee Bottle, Lime Juice, Banana Raja"), priceIdr: 115_000 },
    { name: "Tequila Sunrise", desc: same("Tequila, Triple Sec, Orange Juice, Grenadine"), priceIdr: 115_000 },
    { name: "Banana Daiquiri", desc: same("Bacardi Light, Triple Sec, Sugar Syrup, Lime Juice"), priceIdr: 115_000 },
    { name: "Arak Attack", desc: same("Arak, Grenadine, Sprite, Orange Juice"), priceIdr: 110_000 },
  ] },
  { id: "beer-wine", title: { id: "Bir & wine", en: "Beer & wine" }, verified: true, items: [
    { name: "Heineken Large", priceIdr: 80_000, unit: "btl" },
    { name: "Heineken Small", priceIdr: 60_000, unit: "btl" },
    { name: "Guinness Stout", priceIdr: 60_000, unit: "btl" },
    { name: "Bintang Large", priceIdr: 65_000, unit: "btl" },
    { name: "Bintang Small", priceIdr: 45_000, unit: "btl" },
    { name: "Radler", priceIdr: 45_000, unit: "btl" },
    { name: "Wine Import", priceIdr: 800_000, unit: "btl" },
    { name: "Wine Import", priceIdr: 200_000, unit: "gls" },
    { name: "Wine Local", priceIdr: 600_000, unit: "btl" },
    { name: "Wine Local", priceIdr: 150_000, unit: "gls" },
  ] },
  { id: "spirits", title: { id: "Arak & minuman keras", en: "Arak & spirits" }, verified: true, items: [
    { name: "Arak", priceIdr: 125_000, unit: "btl" },
    { name: "Arak", priceIdr: 70_000, unit: "oz" },
    { name: "Arak Coke", priceIdr: 90_000, unit: "gls" },
    { name: "Arak Orange", priceIdr: 90_000, unit: "gls" },
    { name: "Dry Gin", priceIdr: 95_000, unit: "oz" },
    { name: "Brandy", priceIdr: 95_000, unit: "oz" },
    { name: "Tequila", priceIdr: 100_000, unit: "oz" },
    { name: "Jim Beam", priceIdr: 900_000, unit: "btl" },
    { name: "Jim Beam", priceIdr: 90_000, unit: "oz" },
    { name: "Jack Daniel", priceIdr: 1_000_000, unit: "btl" },
    { name: "Jack Daniel", priceIdr: 100_000, unit: "oz" },
    { name: "Chivas Regal", priceIdr: 1_100_000, unit: "btl" },
    { name: "Chivas Regal", priceIdr: 115_000, unit: "oz" },
    { name: "Black Label", priceIdr: 1_100_000, unit: "btl" },
    { name: "Black Label", priceIdr: 115_000, unit: "oz" },
    { name: "Red Label", priceIdr: 1_000_000, unit: "btl" },
    { name: "Red Label", priceIdr: 100_000, unit: "oz" },
    { name: "Bacardi Light", priceIdr: 800_000, unit: "btl" },
    { name: "Bacardi Light", priceIdr: 95_000, unit: "oz" },
    { name: "Myers Rum", priceIdr: 95_000, unit: "oz" },
    { name: "Vibe Vodka", priceIdr: 700_000, unit: "btl" },
    { name: "Smirnoff Vodka", priceIdr: 800_000, unit: "btl" },
    { name: "Smirnoff Vodka", priceIdr: 95_000, unit: "oz" },
    { name: "Absolut Vodka", priceIdr: 900_000, unit: "btl" },
    { name: "Absolut Vodka", priceIdr: 100_000, unit: "oz" },
  ] },
  { id: "dessert", title: { id: "Dessert", en: "Dessert" }, verified: true, items: [
    { name: "Ice Cream Vanila", priceIdr: 40_000, unit: "portion" },
    { name: "Ice Cream Cokelat", priceIdr: 40_000, unit: "portion" },
    { name: "Ice Cream Strawberry", priceIdr: 40_000, unit: "portion" },
    { name: "Ice Cream Dewata", priceIdr: 50_000, unit: "portion" },
  ] },
  { id: "shisha-firework", title: { id: "Shisha & kembang api", en: "Shisha & fireworks" }, verified: true, items: [
    { name: "Shisha", desc: { id: "Rasa: grape, double apple, mint, watermelon, bubble gum, strawberry, mango, blueberry", en: "Flavours: grape, double apple, mint, watermelon, bubble gum, strawberry, mango, blueberry" }, priceIdr: 250_000 },
    { name: "Firework Display, 8 Shoot", priceIdr: 250_000 },
    { name: "Firework Display, 25 Shoot", priceIdr: 350_000 },
  ] },
]
/** Menu sections: one list drives the header dropdown and the filter chips on the Menu page. */
export const menuSections: { id: string; title: L; categories: string[] }[] = [
  { id: "seafood", title: { id: "Seafood per kg", en: "Seafood by weight" }, categories: ["seafood-kg", "extra"] },
  { id: "food", title: { id: "Makanan", en: "Food" }, categories: ["fries", "soup-veg", "rice-noodle", "meat", "vegetarian"] },
  { id: "drinks", title: { id: "Minuman", en: "Beverages" }, categories: ["soft-drink", "juice", "tea-coffee", "milkshake", "mocktail"] },
  { id: "cocktails", title: { id: "Cocktail & bar", en: "Cocktails & bar" }, categories: ["cocktail", "beer-wine", "spirits"] },
  { id: "dessert", title: { id: "Dessert & lainnya", en: "Dessert & more" }, categories: ["dessert", "shisha-firework"] },
]
export const sectionOf = (categoryId: string) => menuSections.find((s) => s.categories.includes(categoryId))?.id ?? ""
export const visibleMenuCategories = menuCategories.filter((m) => m.verified || showDraft)

/** True while any entry still waits for the owner (drives the draft banner on the Menu page). */
export const hasDraft = showDraft && [...sets, ...menuCategories].some((x) => !x.verified)
