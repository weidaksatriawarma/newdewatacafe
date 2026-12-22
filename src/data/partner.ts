// Text for the two partner pages: /agent (travel agents and organisers) and /guide (tour guides and drivers).
// Indonesian and English are written here; zh, ru, ko, fr, ja and hi are in src/data/b2b/<code>.ts.
// Facts come from src/data/facilities.ts (confirmed by the owner 2026-12-06). Commission, free meals for drivers and guides,
// group minimums and rate sheets are NOT decided by the owner yet: never state them here. See docs/CONTENT_MANIFEST.md §5.
import { whatsappLink } from "./site"
import { localeInfo, type Locale } from "./i18n"
import { b2b } from "./b2b"
import type { PartnerPage } from "./b2b/shared"

export type { PartnerPage }

type Pair<T> = { id: T; en: T }
const pick = <T>(p: Pair<T>, l: Locale): T => (l === "id" ? p.id : p.en)

const agent: Pair<PartnerPage> = {
  id: {
    seo: {
      title: "Makan Malam Rombongan Jimbaran untuk Travel Agent | New Dewata Cafe",
      description: "Tempat makan malam rombongan di Jimbaran untuk travel agent dan organizer: sampai 800 tamu, parkir 20 bus besar, halal, musala. Kirim jadwal dan jumlah tamu lewat WhatsApp.",
    },
    title: "Untuk travel agent & organizer.",
    sub: "Makan malam rombongan di pantai Jimbaran. Kirim jadwal, kami balas lewat WhatsApp.",
    cta: "Kirim detail rombongan",
    factsTitle: "Yang agen butuh tahu",
    facts: [
      ["Kapasitas", "Sampai 800 tamu"],
      ["Parkir bus", "20 bus besar"],
      ["Toilet dan musala", "11 toilet, musala tersedia"],
      ["Halal", "Menu halal"],
      ["Area rombongan", "Di pantai dan di dalam ruangan"],
      ["Acara", "Tarian Bali setiap hari, pukul 19.00 WITA"],
      ["Uang muka", "50%, bayar online lewat WhatsApp"],
      ["Ubah atau batal", "Paling lambat H-1, lewat WhatsApp"],
    ],
    stepsTitle: "Caranya",
    steps: [
      "Kirim tanggal, jam tiba, jumlah tamu, dan jumlah bus.",
      "Kami konfirmasi meja, paket, dan total harga.",
      "Staf kirim detail pembayaran di WhatsApp. Bayar uang muka 50% secara online, lalu kirim bukti bayarnya.",
      "Jadwal terkunci. Rombongan tiba sebelum 17.30, meja sudah siap.",
    ],
    sendTitle: "Kirim ini lewat WhatsApp",
    send: ["Nama agen dan kota asal", "Tanggal dan jam tiba", "Jumlah tamu dan jumlah bus", "Paket atau budget per orang", "Kebutuhan khusus (vegetarian, anak, alergi)"],
    sendNote: "Musim ramai (Jun–Agu, Des): kirim 2–3 hari lebih awal.",
    promiseTitle: "Supaya tamu Anda tidak kecewa",
    promise: [
      "Harga dalam Rupiah, +17% pajak & service. Tidak ada biaya yang disembunyikan.",
      "Posisi meja baru kami janjikan kalau sudah kami konfirmasi lewat WhatsApp.",
      "Tamu memilih sendiri. Kami tidak mau tamu merasa dibawa tanpa ditanya.",
    ],
    termsTitle: "Kerja sama",
    termsText: "Skema kerja sama agen dibahas langsung lewat WhatsApp.",
    priceCta: "Lihat paket & harga",
    faqTitle: "Pertanyaan agen",
    faq: [
      ["Berapa tamu yang bisa ditampung?", "Sampai 800 tamu, dengan area rombongan di pantai dan di dalam ruangan."],
      ["Apakah bus bisa parkir?", "Bisa. Parkir tersedia untuk 20 bus besar dan lebih dari 100 mobil."],
      ["Apakah ada menu halal dan musala?", "Ada menu halal dan musala. Untuk kebutuhan khusus, tulis di pesan WhatsApp."],
      ["Bagaimana bayar uang muka?", "Uang muka 50% dibayar online. Staf mengirim detail pembayaran lewat WhatsApp, Anda kirim bukti bayar di chat yang sama. Di restoran kami menerima QRIS, Visa, Mastercard, JCB, Mandiri, dan BRI."],
      ["Bagaimana kalau jadwal berubah?", "Ubah jadwal atau batalkan paling lambat 1 hari sebelumnya, lewat WhatsApp."],
      ["Apakah ada rate sheet agen?", "Kirim pesan WhatsApp, kami kirim harga dan paket untuk jumlah rombongan Anda."],
    ],
    otherTitle: "Pemandu atau sopir?",
    otherCta: "Lihat halaman pemandu",
  },
  en: {
    seo: {
      title: "Jimbaran Group Dinner for Travel Agents | New Dewata Cafe",
      description: "Group dinner venue in Jimbaran for travel agents and organisers: up to 800 guests, parking for 20 large buses, halal, prayer room. Send your schedule and group size on WhatsApp.",
    },
    title: "For travel agents & organisers.",
    sub: "Group dinner on Jimbaran beach. Send your schedule, we reply on WhatsApp.",
    cta: "Send group details",
    factsTitle: "What agents need to know",
    facts: [
      ["Capacity", "Up to 800 guests"],
      ["Bus parking", "20 large buses"],
      ["Toilets and prayer room", "11 toilets, prayer room available"],
      ["Halal", "Halal menu"],
      ["Group areas", "On the beach and indoors"],
      ["Show", "Balinese dance every day at 7:00 PM (WITA)"],
      ["Down payment", "50%, paid online via WhatsApp"],
      ["Change or cancel", "At least 1 day before, on WhatsApp"],
    ],
    stepsTitle: "How it works",
    steps: [
      "Send the date, arrival time, number of guests and number of buses.",
      "We confirm the table, package and total price.",
      "Staff send payment details on WhatsApp. Pay the 50% down payment online, then send the proof of payment.",
      "The date is held. The group arrives before 17:30, tables ready.",
    ],
    sendTitle: "Send this on WhatsApp",
    send: ["Agency name and home city", "Date and arrival time", "Number of guests and buses", "Package or budget per person", "Special needs (vegetarian, children, allergies)"],
    sendNote: "Busy season (June–August, December): send 2–3 days ahead.",
    promiseTitle: "So your guests are not disappointed",
    promise: [
      "Prices in Rupiah, +17% tax & service. No hidden costs.",
      "We only promise a table position once we have confirmed it on WhatsApp.",
      "Guests choose for themselves. We never want anyone to feel they were brought here without being asked.",
    ],
    termsTitle: "Partnership",
    termsText: "Agent terms are discussed directly on WhatsApp.",
    priceCta: "See packages & prices",
    faqTitle: "Agent questions",
    faq: [
      ["How many guests can you seat?", "Up to 800 guests, with group areas on the beach and indoors."],
      ["Can buses park?", "Yes. Parking for 20 large buses and more than 100 cars."],
      ["Is there a halal menu and a prayer room?", "Yes, a halal menu and a prayer room. Write any special need in your WhatsApp message."],
      ["How do we pay the down payment?", "The 50% down payment is paid online. Staff send the payment details on WhatsApp and you send the proof of payment in the same chat. At the restaurant we accept QRIS, Visa, Mastercard, JCB, Mandiri and BRI."],
      ["What if the schedule changes?", "Change or cancel at least 1 day before, on WhatsApp."],
      ["Is there an agent rate sheet?", "Message us on WhatsApp and we send prices and packages for your group size."],
    ],
    otherTitle: "Guide or driver?",
    otherCta: "See the guide page",
  },
}

const guide: Pair<PartnerPage> = {
  id: {
    seo: {
      title: "Untuk Pemandu Wisata & Sopir Bali | New Dewata Cafe Jimbaran",
      description: "Pemandu wisata dan sopir yang membawa tamu ke Jimbaran: parkir 20 bus besar, toilet, musala, halal. Kirim jumlah tamu dan jam tiba lewat WhatsApp, meja siap sebelum tamu tiba.",
    },
    title: "Untuk pemandu & sopir.",
    sub: "Bawa tamu ke Jimbaran dengan tenang. Satu pesan WhatsApp, meja siap sebelum tiba.",
    cta: "Kabari kami lewat WhatsApp",
    factsTitle: "Di lokasi",
    facts: [
      ["Parkir bus", "20 bus besar, 100+ mobil"],
      ["Toilet", "11 toilet"],
      ["Musala", "Tersedia"],
      ["Halal", "Menu halal"],
      ["Tiba", "Sebelum 17.30 untuk sunset"],
      ["Acara", "Tarian Bali pukul 19.00 WITA"],
      ["Buka", "Setiap hari 10.00–23.00"],
      ["Peta", "Jl. Pantai Kedonganan No.1100, Kedonganan"],
    ],
    stepsTitle: "Sebelum berangkat",
    steps: [
      "Kirim jumlah tamu dan jam tiba lewat WhatsApp.",
      "Kami konfirmasi meja dan pilihan paket. Uang muka 50% dibayar online lewat WhatsApp.",
      "Teruskan konfirmasi ke tamu atau agen Anda.",
      "Tiba, parkir, meja sudah siap.",
    ],
    sendTitle: "Kirim ini lewat WhatsApp",
    send: ["Nama Anda dan nama agen (kalau ada)", "Tanggal dan jam tiba", "Jumlah tamu dan jumlah kendaraan", "Paket atau budget tamu", "Permintaan tamu (posisi meja, vegetarian, anak)"],
    sendNote: "Posisi meja kami janjikan hanya kalau sudah kami konfirmasi lewat WhatsApp.",
    promiseTitle: "Supaya tamu Anda puas",
    promise: [
      "Beri tahu tamu harga dalam Rupiah, +17% pajak & service, sebelum tiba.",
      "Tamu berhak memilih tempat makan. Jangan membawa tamu tanpa bertanya.",
      "Kalau ada masalah di meja, kabari kami lewat WhatsApp saat itu juga.",
    ],
    termsTitle: "Kerja sama",
    termsText: "Pemandu dan sopir yang rutin membawa tamu bisa bicara langsung dengan kami lewat WhatsApp.",
    priceCta: "Lihat paket & harga",
    faqTitle: "Pertanyaan pemandu",
    faq: [
      ["Apakah bus bisa parkir?", "Bisa. Parkir tersedia untuk 20 bus besar dan lebih dari 100 mobil."],
      ["Jam berapa sebaiknya tiba?", "Sebelum 17.30 untuk melihat sunset. Tarian Bali mulai pukul 19.00 WITA."],
      ["Apakah ada musala dan menu halal?", "Ada musala dan menu halal."],
      ["Apakah meja di depan bisa dijamin?", "Hanya kalau sudah kami konfirmasi lewat WhatsApp. Kirim jumlah tamu dan jam tiba dulu."],
      ["Bagaimana kalau tamu bertambah?", "Kabari kami lewat WhatsApp secepatnya agar meja disiapkan."],
    ],
    otherTitle: "Travel agent atau organizer?",
    otherCta: "Lihat halaman agen",
  },
  en: {
    seo: {
      title: "For Bali Tour Guides & Drivers | New Dewata Cafe Jimbaran",
      description: "For tour guides and drivers bringing guests to Jimbaran: parking for 20 large buses, toilets, prayer room, halal. Send the group size and arrival time on WhatsApp, tables ready before guests arrive.",
    },
    title: "For guides & drivers.",
    sub: "Bring your guests to Jimbaran with ease. One WhatsApp message, table ready before you arrive.",
    cta: "Message us on WhatsApp",
    factsTitle: "On site",
    facts: [
      ["Bus parking", "20 large buses, 100+ cars"],
      ["Toilets", "11 toilets"],
      ["Prayer room", "Available"],
      ["Halal", "Halal menu"],
      ["Arrive", "Before 17:30 for the sunset"],
      ["Show", "Balinese dance at 7:00 PM (WITA)"],
      ["Open", "Daily 10:00–23:00"],
      ["Map", "Jl. Pantai Kedonganan No.1100, Kedonganan"],
    ],
    stepsTitle: "Before you drive",
    steps: [
      "Send the group size and arrival time on WhatsApp.",
      "We confirm the table and package. The 50% down payment is paid online via WhatsApp.",
      "Pass the confirmation to your guests or agent.",
      "Arrive, park, table ready.",
    ],
    sendTitle: "Send this on WhatsApp",
    send: ["Your name and agency (if any)", "Date and arrival time", "Number of guests and vehicles", "Package or guest budget", "Guest requests (table position, vegetarian, children)"],
    sendNote: "We only promise a table position once we have confirmed it on WhatsApp.",
    promiseTitle: "So your guests are happy",
    promise: [
      "Tell guests the price in Rupiah, +17% tax & service, before you arrive.",
      "Guests have the right to choose where to eat. Please do not bring them without asking.",
      "If something is wrong at the table, tell us on WhatsApp right away.",
    ],
    termsTitle: "Partnership",
    termsText: "Guides and drivers who bring guests often can talk to us directly on WhatsApp.",
    priceCta: "See packages & prices",
    faqTitle: "Guide questions",
    faq: [
      ["Can buses park?", "Yes. Parking for 20 large buses and more than 100 cars."],
      ["What time should we arrive?", "Before 17:30 to see the sunset. The Balinese dance starts at 7:00 PM (WITA)."],
      ["Is there a prayer room and a halal menu?", "Yes, both."],
      ["Can you guarantee a front table?", "Only once we have confirmed it on WhatsApp. Send the group size and arrival time first."],
      ["What if more guests join?", "Tell us on WhatsApp as early as you can so the table is set."],
    ],
    otherTitle: "Travel agent or organiser?",
    otherCta: "See the agent page",
  },
}

export const partner = { agent, guide }
export type PartnerKey = keyof typeof partner
export const partnerPage = (key: PartnerKey, locale: Locale): PartnerPage => (locale === "id" || locale === "en" ? pick(partner[key], locale) : b2b[locale][key])

/** WhatsApp message with a fill-in checklist, in Indonesian or English so the team can read it. */
export function partnerMessage(key: PartnerKey, locale: Locale) {
  const l = localeInfo(locale).message
  const note = locale === "id" || locale === "en" ? "" : `\nGuest language: ${localeInfo(locale).english}`
  const who = {
    agent: { id: "Halo New Dewata Cafe, saya travel agent dan ingin booking makan malam rombongan.", en: "Hello New Dewata Cafe, I am a travel agent and would like to book a group dinner." },
    guide: { id: "Halo New Dewata Cafe, saya pemandu atau sopir dan ingin bawa tamu makan malam.", en: "Hello New Dewata Cafe, I am a guide or driver and would like to bring guests for dinner." },
  }[key][l]
  const fields =
    l === "id"
      ? ["Nama/agen:", "Kota asal:", "Tanggal:", "Jam tiba:", "Jumlah tamu:", "Jumlah bus/kendaraan:", "Paket/budget:", "Catatan:"]
      : ["Name/agency:", "Home city:", "Date:", "Arrival time:", "Number of guests:", "Buses/vehicles:", "Package/budget:", "Notes:"]
  const src = l === "id" ? `(Dikirim dari website New Dewata Cafe, halaman ${key === "agent" ? "Agen" : "Pemandu"})` : `(Sent from the New Dewata Cafe website, ${key === "agent" ? "Agent" : "Guide"} page)`
  return `${who}\n\n${fields.join("\n")}\n\n${src}${note}`
}

export const partnerWhatsapp = (key: PartnerKey, locale: Locale) => whatsappLink(partnerMessage(key, locale))

// /mitra: Indonesian only, for travel agents and bus operators in Java. A shareable page; the other languages use /agent.
export const mitra: PartnerPage = {
  seo: {
    title: "Kerja Sama Travel Agent & PO Bus Jawa | New Dewata Cafe Jimbaran",
    description: "Untuk travel agent dan PO bus dari Jawa yang membawa rombongan ke Bali: makan malam di pantai Jimbaran, sampai 800 tamu, parkir 20 bus besar, halal, musala. Hubungi lewat WhatsApp.",
  },
  title: "Mitra dari Jawa.",
  sub: "Travel agent dan PO bus: titipkan makan malam rombongan Anda di pantai Jimbaran.",
  cta: "Hubungi via WhatsApp",
  factsTitle: "Siap untuk rombongan",
  facts: agent.id.facts,
  stepsTitle: "Caranya",
  steps: agent.id.steps,
  sendTitle: "Kirim ini lewat WhatsApp",
  send: ["Nama travel atau PO bus dan kota asal", "Tanggal dan jam tiba di Bali", "Jumlah tamu dan jumlah bus", "Budget per orang", "Rencana rombongan per bulan atau musim"],
  sendNote: agent.id.sendNote,
  promiseTitle: agent.id.promiseTitle,
  promise: agent.id.promise,
  termsTitle: "Kerja sama",
  termsText: "Harga rombongan dan skema kerja sama dibahas langsung lewat WhatsApp.",
  priceCta: agent.id.priceCta,
  faqTitle: "Pertanyaan mitra",
  faq: agent.id.faq,
  otherTitle: "Agen dari luar Jawa?",
  otherCta: "Lihat halaman agen",
}
export const mitraWhatsapp = whatsappLink(
  "Halo New Dewata Cafe, kami ingin bekerja sama untuk rombongan dari Jawa.\nNama travel / PO bus:\nKota asal:\nTanggal dan jam tiba:\nJumlah tamu:\nJumlah bus:\nBudget per orang:",
)
