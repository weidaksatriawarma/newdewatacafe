// Answer pages in the words guests ask: /plan (sunset time, getting here, group evening) and /surabaya (group from Surabaya).
// Indonesian and English only; other languages show the English text (see docs/I18N_COVERAGE.md).
// Sources: sunset times calculated for Jimbaran (NOAA formula, 15th of each month, WITA, +/- 2 minutes);
// drive times read on Google Maps on 2026-12-16 ("usual traffic", car). Times at sunset hour are slower. Dance 19:00 and
// kitchen 23:00 are owner-confirmed (business-facts.md section F). Never add a fact that is not in those sources.
import type { Locale } from "./i18n"

export type VisitKey = "plan" | "surabaya"
type Pair<T> = { id: T; en: T }
const pick = <T>(p: Pair<T>, l: Locale): T => (l === "id" ? p.id : p.en)

export type Section = { title: string; note?: string; kind: "table" | "steps" | "price"; rows?: [string, string][]; steps?: string[] }
export type VisitPage = {
  seo: { title: string; description: string }
  label: string
  title: string
  sub: string
  cta: string
  wa: string
  sections: Section[]
  price: (min: string, max: string) => string
  priceCta: string
  faq: [string, string][]
}

export const SUNSET_CHECKED = "2026-12-16"
const months = {
  id: ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"],
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
}
const sunset = ["18:45", "18:45", "18:34", "18:17", "18:07", "18:08", "18:15", "18:19", "18:16", "18:13", "18:19", "18:33"]
const sunsetRows = (l: "id" | "en"): [string, string][] => months[l].map((m, i) => [m, sunset[i]])

const drive = {
  id: [
    ["Bandara Ngurah Rai", "12–14 menit, 6 km"],
    ["Pantai Kuta", "13–16 menit, 7,5 km"],
    ["Seminyak", "17–18 menit, 10,5 km"],
    ["Nusa Dua", "14–15 menit, 9 km"],
    ["Ubud", "54–57 menit, 38 km"],
    ["Pelabuhan Gilimanuk", "3 jam 23 menit sampai 4 jam 11 menit, 130 km"],
  ] as [string, string][],
  en: [
    ["Ngurah Rai Airport", "12–14 minutes, 6 km"],
    ["Kuta Beach", "13–16 minutes, 7.5 km"],
    ["Seminyak", "17–18 minutes, 10.5 km"],
    ["Nusa Dua", "14–15 minutes, 9 km"],
    ["Ubud", "54–57 minutes, 38 km"],
    ["Gilimanuk Harbour", "3 hours 23 minutes to 4 hours 11 minutes, 130 km"],
  ] as [string, string][],
}
const note = {
  id: "Waktu mobil menurut Google Maps, 16 Desember 2026, lalu lintas biasa. Menjelang sunset jalan lebih padat dan bus biasanya lebih lambat: berangkat lebih awal.",
  en: "Car times from Google Maps, 16 December 2026, usual traffic. Roads are busier near sunset and buses are usually slower: leave early.",
}
const sunsetNote = {
  id: "Dihitung untuk Jimbaran, tanggal 15 tiap bulan, waktu WITA, selisih sekitar 2 menit. Tiba sebelum 17.30 agar tidak ketinggalan.",
  en: "Calculated for Jimbaran, the 15th of each month, WITA time, within about 2 minutes. Arrive before 17:30 so you do not miss it.",
}

const pages: Record<VisitKey, Pair<VisitPage>> = {
  plan: {
    id: {
      seo: {
        title: "Jam Sunset Jimbaran per Bulan & Waktu Tempuh ke New Dewata Cafe",
        description: "Jam matahari terbenam di Jimbaran tiap bulan, waktu tempuh dari bandara, Kuta, Seminyak, Nusa Dua dan Ubud, serta susunan malam untuk rombongan di New Dewata Cafe.",
      },
      label: "Rencana kunjungan",
      title: "Rencana kunjungan.",
      sub: "Jam sunset, waktu tempuh, dan susunan malam rombongan.",
      cta: "Tanya lewat WhatsApp",
      wa: "Halo New Dewata Cafe, saya ingin tanya rencana kunjungan makan malam.\n\n(Dikirim dari website New Dewata Cafe, halaman Rencana)",
      sections: [
        { title: "Jam sunset di Jimbaran", note: sunsetNote.id, kind: "table", rows: sunsetRows("id") },
        { title: "Waktu tempuh ke sini", note: note.id, kind: "table", rows: drive.id },
        { title: "Susunan malam rombongan", kind: "steps", steps: ["Tiba sebelum 17.30 dan duduk di meja yang sudah disiapkan.", "Sunset di depan meja (jam di tabel di atas).", "Makan malam, seafood bakar.", "Tarian Bali setiap hari pukul 19.00 WITA.", "Dapur tutup pukul 23.00."] },
        { title: "Harga per orang", kind: "price" },
      ],
      price: (min, max) => `Paket seafood ${min} sampai ${max} per orang, belum termasuk 17% pajak & service.`,
      priceCta: "Lihat paket & harga",
      faq: [
        ["Jam berapa sunset di Jimbaran?", "Sekitar 18.07 sampai 18.45 WITA, tergantung bulan. Desember sekitar 18.33. Tiba sebelum 17.30 agar sempat duduk dan menikmatinya."],
        ["Berapa lama dari bandara ke New Dewata Cafe?", "Sekitar 12 sampai 14 menit dengan mobil (6 km) menurut Google Maps, lalu lintas biasa."],
        ["Berapa lama dari Kuta, Seminyak, Nusa Dua, dan Ubud?", "Kuta 13–16 menit, Seminyak 17–18 menit, Nusa Dua 14–15 menit, Ubud 54–57 menit, dengan mobil dan lalu lintas biasa."],
        ["Jam berapa tarian Bali?", "Setiap hari pukul 19.00 WITA."],
      ],
    },
    en: {
      seo: {
        title: "Jimbaran Sunset Time by Month & Travel Time to New Dewata Cafe",
        description: "Sunset time in Jimbaran for every month, travel time from the airport, Kuta, Seminyak, Nusa Dua and Ubud, and an evening plan for groups at New Dewata Cafe.",
      },
      label: "Plan your visit",
      title: "Plan your visit.",
      sub: "Sunset time, travel time and the evening plan for groups.",
      cta: "Ask on WhatsApp",
      wa: "Hello New Dewata Cafe, I would like to ask about planning a dinner visit.\n\n(Sent from the New Dewata Cafe website, Plan page)",
      sections: [
        { title: "Sunset time in Jimbaran", note: sunsetNote.en, kind: "table", rows: sunsetRows("en") },
        { title: "Travel time to us", note: note.en, kind: "table", rows: drive.en },
        { title: "Evening plan for a group", kind: "steps", steps: ["Arrive before 17:30 and sit at the prepared table.", "Sunset in front of your table (times in the table above).", "Dinner, grilled seafood.", "Balinese dance every day at 7:00 PM (WITA).", "The kitchen closes at 11:00 PM."] },
        { title: "Price per person", kind: "price" },
      ],
      price: (min, max) => `Seafood sets ${min} to ${max} per person, before 17% tax & service.`,
      priceCta: "See packages & prices",
      faq: [
        ["What time is sunset in Jimbaran?", "Between about 18:07 and 18:45 (WITA), depending on the month. In December it is about 18:33. Arrive before 17:30 to sit down and enjoy it."],
        ["How long from the airport to New Dewata Cafe?", "About 12 to 14 minutes by car (6 km) on Google Maps, usual traffic."],
        ["How long from Kuta, Seminyak, Nusa Dua and Ubud?", "Kuta 13–16 minutes, Seminyak 17–18 minutes, Nusa Dua 14–15 minutes, Ubud 54–57 minutes, by car in usual traffic."],
        ["What time is the Balinese dance?", "Every day at 7:00 PM (WITA)."],
      ],
    },
  },
  surabaya: {
    id: {
      seo: {
        title: "Makan Malam Rombongan dari Surabaya di Jimbaran, Bali | New Dewata Cafe",
        description: "Rombongan dari Surabaya ke Bali: makan malam seafood di pantai Jimbaran, sampai 800 tamu, parkir 20 bus besar, halal, musala. Kirim jadwal dan jumlah tamu lewat WhatsApp.",
      },
      label: "Rombongan dari Surabaya",
      title: "Rombongan dari Surabaya.",
      sub: "Makan malam seafood di pantai Jimbaran, satu pesan WhatsApp.",
      cta: "Kirim detail rombongan",
      wa: "Halo New Dewata Cafe, kami rombongan dari Surabaya dan ingin tanya makan malam di Jimbaran.\n\nTanggal:\nJam tiba:\nJumlah tamu:\nJumlah bus:\nPaket/budget:\n\n(Dikirim dari website New Dewata Cafe, halaman Surabaya)",
      sections: [
        { title: "Untuk rombongan Anda", kind: "table", rows: [["Kapasitas", "Sampai 800 tamu"], ["Parkir bus", "20 bus besar"], ["Halal dan musala", "Menu halal, musala tersedia"], ["Acara", "Tarian Bali setiap hari pukul 19.00 WITA"], ["Uang muka", "50%, dibayar online lewat WhatsApp"], ["Ubah atau batal", "Paling lambat 1 hari sebelumnya"]] },
        { title: "Dari mana ke sini", note: note.id, kind: "table", rows: [drive.id[5], drive.id[0]] },
        { title: "Caranya", kind: "steps", steps: ["Kirim tanggal, jam tiba, jumlah tamu, dan jumlah bus.", "Kami konfirmasi meja, paket, dan total harga.", "Bayar uang muka 50% secara online, kirim bukti bayar.", "Rombongan tiba sebelum 17.30, meja sudah siap."] },
        { title: "Harga per orang", kind: "price" },
      ],
      price: (min, max) => `Paket seafood ${min} sampai ${max} per orang, belum termasuk 17% pajak & service.`,
      priceCta: "Lihat paket & harga",
      faq: [
        ["Apakah bus rombongan dari Surabaya bisa parkir?", "Bisa. Parkir tersedia untuk 20 bus besar dan lebih dari 100 mobil."],
        ["Berapa lama dari Pelabuhan Gilimanuk ke restoran?", "Sekitar 3 jam 23 menit sampai 4 jam 11 menit dengan mobil menurut Google Maps. Bus biasanya lebih lambat, jadi atur jam tiba dengan kami lewat WhatsApp."],
        ["Berapa lama dari bandara?", "Sekitar 12 sampai 14 menit dengan mobil (6 km)."],
        ["Bagaimana cara memesan untuk rombongan?", "Kirim tanggal, jam tiba, jumlah tamu, dan jumlah bus lewat WhatsApp. Uang muka 50% dibayar online lewat WhatsApp."],
      ],
    },
    en: {
      seo: {
        title: "Group Dinner from Surabaya in Jimbaran, Bali | New Dewata Cafe",
        description: "Groups from Surabaya visiting Bali: seafood dinner on Jimbaran beach, up to 800 guests, parking for 20 large buses, halal, prayer room. Send your schedule and group size on WhatsApp.",
      },
      label: "Groups from Surabaya",
      title: "Groups from Surabaya.",
      sub: "Seafood dinner on Jimbaran beach, one WhatsApp message.",
      cta: "Send group details",
      wa: "Hello New Dewata Cafe, we are a group from Surabaya and would like to ask about dinner in Jimbaran.\n\nDate:\nArrival time:\nNumber of guests:\nNumber of buses:\nPackage/budget:\n\n(Sent from the New Dewata Cafe website, Surabaya page)",
      sections: [
        { title: "For your group", kind: "table", rows: [["Capacity", "Up to 800 guests"], ["Bus parking", "20 large buses"], ["Halal and prayer room", "Halal menu, prayer room available"], ["Show", "Balinese dance every day at 7:00 PM (WITA)"], ["Down payment", "50%, paid online via WhatsApp"], ["Change or cancel", "At least 1 day before"]] },
        { title: "Getting here", note: note.en, kind: "table", rows: [drive.en[5], drive.en[0]] },
        { title: "How it works", kind: "steps", steps: ["Send the date, arrival time, number of guests and number of buses.", "We confirm the table, package and total price.", "Pay the 50% down payment online and send the proof of payment.", "The group arrives before 17:30, tables ready."] },
        { title: "Price per person", kind: "price" },
      ],
      price: (min, max) => `Seafood sets ${min} to ${max} per person, before 17% tax & service.`,
      priceCta: "See packages & prices",
      faq: [
        ["Can a bus group from Surabaya park?", "Yes. Parking for 20 large buses and more than 100 cars."],
        ["How long from Gilimanuk Harbour to the restaurant?", "About 3 hours 23 minutes to 4 hours 11 minutes by car on Google Maps. Buses are usually slower, so agree the arrival time with us on WhatsApp."],
        ["How long from the airport?", "About 12 to 14 minutes by car (6 km)."],
        ["How do we book for a group?", "Send the date, arrival time, number of guests and number of buses on WhatsApp. The 50% down payment is paid online via WhatsApp."],
      ],
    },
  },
}

export const visitPage = (key: VisitKey, locale: Locale) => pick(pages[key], locale)
