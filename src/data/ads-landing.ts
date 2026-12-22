// Copy for the Google Ads landing page (/dinner-jimbaran/). Indonesian and English only: the languages we advertise in.
// Facts, prices and FAQ answers come from menu.ts, site.ts and i18n.ts; nothing is retyped here.
export const adsLandingSlug = "dinner-jimbaran"

/** Sets shown on the page, cheapest first. Ids from src/data/menu.ts. */
export const adsLandingSets = ["favorit-a", "favorit-b", "favorit-c", "couple"]

export const adsLanding = {
  id: {
    seo: { title: "Dinner Seafood Jimbaran di Tepi Pantai | New Dewata Cafe", description: "Dinner seafood bakar di pasir Pantai Kedonganan, Jimbaran, saat sunset. Harga paket dalam Rupiah tertera. Pesan meja lewat WhatsApp." },
    title: "Dinner seafood Jimbaran, sunset di depan meja.",
    from: (price: string) => `Paket mulai ${price} per orang, +17% pajak & service`,
    cta: "Pesan meja lewat WhatsApp",
    see: "Lihat harga paket",
    offerTitle: "Pilih paket. Anda tinggal datang.",
    offerSub: "Isi dan harga tiap paket tertulis sebelum Anda memesan.",
    pick: "Pesan paket ini",
    other: "Rombongan atau paket lain?",
    otherCta: "Tanya lewat WhatsApp",
    call: "Telepon",
    rating: (count: number) => `${count} ulasan di Google`,
    wa: "Halo New Dewata Cafe, saya ingin pesan meja dinner.\nTanggal: \nJumlah tamu: \n\n(Kode: iklan-dinner)",
    waSet: (name: string) => `Halo New Dewata Cafe, saya ingin pesan ${name}.\nTanggal: \nJumlah tamu: \n\n(Kode: iklan-dinner)`,
  },
  en: {
    seo: { title: "Jimbaran Seafood Dinner on the Beach | New Dewata Cafe", description: "Grilled seafood dinner on the sand at Kedonganan beach, Jimbaran, at sunset. Set prices shown in Rupiah. Book a table on WhatsApp." },
    title: "Jimbaran seafood dinner, sunset at your table.",
    from: (price: string) => `Sets from ${price} per person, +17% tax & service`,
    cta: "Book a table on WhatsApp",
    see: "See set prices",
    offerTitle: "Pick a set. Then just arrive.",
    offerSub: "What is in each set and what it costs, before you book.",
    pick: "Book this set",
    other: "A group or another set?",
    otherCta: "Ask on WhatsApp",
    call: "Call",
    rating: (count: number) => `${count} Google reviews`,
    wa: "Hello New Dewata Cafe, I would like to book a dinner table.\nDate: \nGuests: \n\n(Code: ads-dinner)",
    waSet: (name: string) => `Hello New Dewata Cafe, I would like to book ${name}.\nDate: \nGuests: \n\n(Code: ads-dinner)`,
  },
} as const
