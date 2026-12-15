// Text of the fact sheet page /facts: one plain page with every confirmed fact, so people and AI assistants can quote it.
// Indonesian and English are written here; zh, ru, ko, fr, ja and hi are in src/data/b2b/<code>.ts (the facts themselves come from
// facilities.ts and site.ts, which are translated). Update FACTS_UPDATED whenever a fact changes. See docs/I18N_COVERAGE.md.
import type { Locale } from "./i18n"
import { b2b } from "./b2b"
import type { FactsText } from "./b2b/shared"

/** Date the facts were last checked against docs/reference/business-facts.md. */
export const FACTS_UPDATED = "2026-12-16"

type Pair<T> = { id: T; en: T }
const pick = <T>(p: Pair<T>, l: Locale): T => (l === "id" ? p.id : p.en)

const text: Pair<{
  seo: { title: string; description: string }
  title: string
  sub: string
  updated: string
  idTitle: string
  labels: { name: string; type: string; address: string; hours: string; whatsapp: string; phone: string; map: string; plus: string; area: string; languages: string; payment: string; price: string; rating: string }
  values: { type: string; area: string; languages: string; price: (min: string, max: string) => string; rating: (r: number, n: number, d: string) => string }
  placeTitle: string
  termsTitle: string
  termsExtra: [string, string][]
  askTitle: string
  askCta: string
}> = {
  id: {
    seo: {
      title: "Fakta Singkat New Dewata Cafe Jimbaran: Kapasitas, Parkir Bus, Jam Buka",
      description: "Lembar fakta New Dewata Cafe, restoran seafood di pantai Kedonganan, Jimbaran: sampai 800 tamu, parkir 20 bus besar, halal, musala, jam buka 10.00–23.00, DP 50%, kontak WhatsApp.",
    },
    title: "Fakta singkat.",
    sub: "Semua yang sudah dikonfirmasi pemilik, di satu halaman.",
    updated: "Terakhir diperiksa",
    idTitle: "Tentang",
    labels: { name: "Nama", type: "Jenis", address: "Alamat", hours: "Jam buka", whatsapp: "WhatsApp", phone: "Telepon", map: "Peta", plus: "Plus Code", area: "Area", languages: "Bahasa balasan", payment: "Pembayaran di restoran", price: "Harga paket per orang", rating: "Rating Google" },
    values: {
      type: "Restoran seafood & bar di pinggir pantai",
      area: "Kedonganan, Teluk Jimbaran, Bali",
      languages: "Indonesia dan Inggris",
      price: (min, max) => `${min} sampai ${max}, belum termasuk 17% pajak & service`,
      rating: (r, n, d) => `${r.toString().replace(".", ",")} dari ${n} ulasan (per ${d})`,
    },
    placeTitle: "Tempat dan fasilitas",
    termsTitle: "Reservasi dan pembayaran",
    termsExtra: [["Uang muka online", "Dibayar online. Staf mengirim detail pembayaran lewat WhatsApp, lalu Anda kirim bukti bayar."]],
    askTitle: "Perlu yang lain?",
    askCta: "Tanya lewat WhatsApp",
  },
  en: {
    seo: {
      title: "New Dewata Cafe Jimbaran Fact Sheet: Capacity, Bus Parking, Opening Hours",
      description: "Fact sheet for New Dewata Cafe, a beachfront seafood restaurant in Kedonganan, Jimbaran: up to 800 guests, parking for 20 large buses, halal, prayer room, open 10:00–23:00, 50% down payment, WhatsApp contact.",
    },
    title: "Fact sheet.",
    sub: "Everything the owner has confirmed, on one page.",
    updated: "Last checked",
    idTitle: "About",
    labels: { name: "Name", type: "Type", address: "Address", hours: "Opening hours", whatsapp: "WhatsApp", phone: "Phone", map: "Map", plus: "Plus Code", area: "Area", languages: "Reply languages", payment: "Payment at the restaurant", price: "Set price per person", rating: "Google rating" },
    values: {
      type: "Beachfront seafood restaurant & bar",
      area: "Kedonganan, Jimbaran Bay, Bali",
      languages: "Indonesian and English",
      price: (min, max) => `${min} to ${max}, before 17% tax & service`,
      rating: (r, n, d) => `${r} from ${n} reviews (as of ${d})`,
    },
    placeTitle: "Place and facilities",
    termsTitle: "Booking and payment",
    termsExtra: [["Online down payment", "Paid online. Staff send the payment details on WhatsApp, then you send the proof of payment."]],
    askTitle: "Need something else?",
    askCta: "Ask on WhatsApp",
  },
}

/** Footer link label, translated for every language. */
export const factsLabel: Record<Locale, string> = { id: "Fakta singkat", en: "Fact sheet", zh: "基本信息", ru: "Основные факты", ko: "기본 정보", fr: "Infos pratiques", ja: "基本情報", hi: "मुख्य जानकारी" }

export const factsText = (locale: Locale): FactsText => (locale === "id" || locale === "en" ? pick(text, locale) : b2b[locale].facts)
