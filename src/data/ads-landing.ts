// Copy for the Google Ads landing page (/dinner-jimbaran/). Indonesian and English only: the languages we advertise in.
// Facts, prices and FAQ answers come from menu.ts, site.ts and i18n.ts; nothing is retyped here.
export const adsLandingSlug = "dinner-jimbaran"

/** Per-person sets offered in the booking block, cheapest first. Ids from src/data/menu.ts. */
export const adsLandingSets = ["favorit-a", "favorit-b", "favorit-c"]
/** Offered as one line under the block: priced per two people, so it has no per-guest estimate. */
export const adsCoupleSet = "couple"
/** "+17% tax & service" (docs/reference/menu-and-pricing.md). */
export const taxFactor = 1.17

// Message placeholders {set} {guests} {date} {total} are filled in the browser; nothing is stored or sent to us by the page.
export const adsLanding = {
  id: {
    seo: { title: "Dinner Seafood Jimbaran di Tepi Pantai | New Dewata Cafe", description: "Dinner seafood bakar di pasir Pantai Kedonganan, Jimbaran, saat sunset. Harga paket dalam Rupiah tertera. Pesan meja lewat WhatsApp." },
    title: "Dinner seafood Jimbaran, sunset di depan meja.",
    from: (price: string) => `Mulai ${price} per orang, +17% pajak & service`,
    cta: "Pesan meja lewat WhatsApp",
    calc: "Hitung harga dulu",
    bookTitle: "Berapa orang? Langsung lihat totalnya.",
    pickSet: "Paket",
    guests: "Jumlah tamu",
    less: "Kurangi tamu",
    more: "Tambah tamu",
    date: "Tanggal",
    total: "Perkiraan total",
    totalNote: "Sudah termasuk 17% pajak & service",
    send: "Kirim ke WhatsApp",
    terms: "DP 50%. Batal atau ganti jadwal paling lambat H-1.",
    couple: "Berdua saja? Set Couple",
    momentsTitle: "Kaki di pasir. Laut di depan meja.",
    call: "Telepon",
    rating: (count: number) => `${count} ulasan di Google`,
    wa: "Halo New Dewata Cafe, saya ingin pesan meja dinner.\nTanggal: \nJumlah tamu: \n\n(Kode: iklan-dinner)",
    waBook: "Halo New Dewata Cafe, saya ingin pesan {set}.\nTanggal: {date}\nJumlah tamu: {guests}\nPerkiraan total: {total}\n\n(Kode: iklan-dinner)",
    waSet: (name: string) => `Halo New Dewata Cafe, saya ingin pesan ${name}.\nTanggal: \nJumlah tamu: \n\n(Kode: iklan-dinner)`,
  },
  en: {
    seo: { title: "Jimbaran Seafood Dinner on the Beach | New Dewata Cafe", description: "Grilled seafood dinner on the sand at Kedonganan beach, Jimbaran, at sunset. Set prices shown in Rupiah. Book a table on WhatsApp." },
    title: "Jimbaran seafood dinner, sunset at your table.",
    from: (price: string) => `From ${price} per person, +17% tax & service`,
    cta: "Book a table on WhatsApp",
    calc: "See your total first",
    bookTitle: "How many of you? See the total now.",
    pickSet: "Set",
    guests: "Guests",
    less: "One guest fewer",
    more: "One guest more",
    date: "Date",
    total: "Estimated total",
    totalNote: "17% tax & service included",
    send: "Send on WhatsApp",
    terms: "50% deposit. Cancel or reschedule by the day before.",
    couple: "Just the two of you? Set Couple",
    momentsTitle: "Feet in the sand. Sea at your table.",
    call: "Call",
    rating: (count: number) => `${count} Google reviews`,
    wa: "Hello New Dewata Cafe, I would like to book a dinner table.\nDate: \nGuests: \n\n(Code: ads-dinner)",
    waBook: "Hello New Dewata Cafe, I would like to book {set}.\nDate: {date}\nGuests: {guests}\nEstimated total: {total}\n\n(Code: ads-dinner)",
    waSet: (name: string) => `Hello New Dewata Cafe, I would like to book ${name}.\nDate: \nGuests: \n\n(Code: ads-dinner)`,
  },
} as const
