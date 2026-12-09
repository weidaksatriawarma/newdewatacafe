// All visible UI text. Short on purpose: the design is photo-led.
import { ui as zh } from "./locales/zh"
import { ui as ru } from "./locales/ru"
import { ui as ko } from "./locales/ko"
import { ui as fr } from "./locales/fr"
import { ui as ja } from "./locales/ja"
import { ui as hi } from "./locales/hi"

export type Locale = "id" | "en" | "zh" | "ru" | "ko" | "fr" | "ja" | "hi"

// One row per language: URL prefix is the key, except Indonesian at the root.
// `intl` formats dates; `og` is the Open Graph locale; `message` is the language of the WhatsApp text.
export const locales = [
  { code: "id", name: "Bahasa Indonesia", short: "ID", hreflang: "id", og: "id_ID", intl: "id-ID", message: "id", english: "Indonesian", hint: "Baca dalam Bahasa Indonesia", close: "Tutup" },
  { code: "en", name: "English", short: "EN", hreflang: "en", og: "en_US", intl: "en-GB", message: "en", english: "English", hint: "View this page in English", close: "Close" },
  { code: "zh", name: "简体中文", short: "中文", hreflang: "zh-Hans", og: "zh_CN", intl: "zh-CN", message: "en", english: "Chinese (简体中文)", hint: "查看中文页面", close: "关闭" },
  { code: "ru", name: "Русский", short: "RU", hreflang: "ru", og: "ru_RU", intl: "ru-RU", message: "en", english: "Russian (Русский)", hint: "Открыть на русском", close: "Закрыть" },
  { code: "ko", name: "한국어", short: "KO", hreflang: "ko", og: "ko_KR", intl: "ko-KR", message: "en", english: "Korean (한국어)", hint: "한국어로 보기", close: "닫기" },
  { code: "fr", name: "Français", short: "FR", hreflang: "fr", og: "fr_FR", intl: "fr-FR", message: "en", english: "French (Français)", hint: "Voir la page en français", close: "Fermer" },
  { code: "ja", name: "日本語", short: "JA", hreflang: "ja", og: "ja_JP", intl: "ja-JP", message: "en", english: "Japanese (日本語)", hint: "日本語で見る", close: "閉じる" },
  { code: "hi", name: "हिन्दी", short: "HI", hreflang: "hi", og: "hi_IN", intl: "hi-IN", message: "en", english: "Hindi (हिन्दी)", hint: "हिन्दी में देखें", close: "बंद करें" },
] as const satisfies readonly { code: Locale; [k: string]: string }[]
export const localeInfo = (l: Locale) => locales.find((x) => x.code === l) ?? locales[0]
/** Language of the WhatsApp message the restaurant receives: Indonesian or English only, so the team can read it. */
export const messageLocale = (l: Locale): "id" | "en" => localeInfo(l).message
export type Slug = "" | "packages" | "group" | "reserve" | "about" | "map" | "gallery" | "reviews" | "privacy" | "contact" | "faq" | "agent" | "romantic" | "events" | "menu" | "links"

export const pagePath = (l: Locale, slug: Slug = "") => (l === "id" ? "/" : `/${l}/`) + (slug ? slug + "/" : "")
export const homePath = (l: Locale) => pagePath(l)

// Group types, in the same order as `gr.who` in every language. The WhatsApp message names the type in Indonesian or English,
// so the team can read it whatever language the page is in.
const groupTypes = {
  id: ["tour dan wisata", "study tour", "kantor atau gathering", "keluarga besar", "komunitas", "ulang tahun"],
  en: ["a tour group", "a study tour", "a company gathering", "a big family", "a community group", "a birthday"],
}

const base = {
  id: {
    htmlLang: "id",
    title: "New Dewata Cafe | Makan malam seafood di pantai Jimbaran",
    description: "Restoran seafood di pinggir pantai Kedonganan, Jimbaran Bay. Makan malam sunset, buka setiap hari 10.00–23.00. Pesan lewat WhatsApp.",
    nav: { home: "Beranda", packages: "Paket", group: "Rombongan", gallery: "Galeri", reviews: "Ulasan", about: "Tentang", map: "Peta", book: "Pesan", menu: "Menu", close: "Tutup", switchTo: "EN", switchLabel: "Switch to English", info: "Info", faqLabel: "Pertanyaan umum", romantic: "Candle light", events: "Acara", menuAll: "Semua menu", infoDesc: { faq: "Jawaban singkat dan jelas", about: "Tentang pantai dan restoran kami", map: "Alamat, jam buka, petunjuk arah", call: "Hubungi kami langsung", privacy: "Data Anda tidak kami simpan" }, call: "Telepon", privacy: "Privasi", mapFull: "Peta & arah", theme: { label: "Tema", light: "Terang", dark: "Gelap", system: "Sistem" } },
    hero: { prev: "Foto sebelumnya", next: "Foto berikutnya", photo: "Foto", title: "Sunset di depan meja Anda.", sub: "Seafood bakar Jimbaran, kaki di pasir, tarian Bali.", cta: "Pesan meja sunset saya", more: "Lihat paket & harga" },
    arrive: { title: "Tiba sebelum 17.30. Sunset dulu.", note: "Musim ramai (Jun–Agu, Des): pesan 2–3 hari sebelumnya.", cta: "Pesan meja" },
    story: ["Sunset di depan Anda", "Seafood bakar", "Satu meja, semua kenyang"],
    status: { open: "Buka sekarang · sampai 23.00", closed: "Tutup · buka 10.00" },
    packages: { title: "Pilih malam Anda.", tax: "+17% pajak & service", draft: "Draf", order: "Pesan paket ini", all: "Lihat semua paket" },
    group: { title: "Rombongan? Satu pesan.", cta: "Tanya lewat WhatsApp" },
    final: { title: "Sunset tidak menunggu.", cta: "Pesan meja saya" },
    wa: {
      general: "Halo New Dewata Cafe, saya ingin reservasi makan malam.\n\n(Dikirim dari website New Dewata Cafe)",
      group: "Halo New Dewata Cafe, saya ingin tanya paket untuk rombongan.\n\n(Dikirim dari website New Dewata Cafe)",
      romantic: "Halo New Dewata Cafe, saya ingin pesan meja romantis (candle light dinner).\n\n(Dikirim dari website New Dewata Cafe)",
      agent: "Halo New Dewata Cafe, saya ingin bekerja sama sebagai agen atau pemandu rombongan.\n\n(Dikirim dari website New Dewata Cafe)",
      set: (name: string) => `Halo New Dewata Cafe, saya tertarik dengan ${name}.\n\n(Dikirim dari website New Dewata Cafe)`,
      event: (name: string) => `Halo New Dewata Cafe, saya ingin tanya acara ${name}.\n\n(Dikirim dari website New Dewata Cafe)`,
      groupType: (i: number) => `Halo New Dewata Cafe, saya ingin tanya dinner untuk rombongan: ${groupTypes.id[i]}.\n\n(Dikirim dari website New Dewata Cafe)`,
      sets: (names: string[]) => `Halo New Dewata Cafe, saya tertarik dengan paket ini:\n${names.map((n) => `- ${n}`).join("\n")}\n\n(Dikirim dari website New Dewata Cafe, halaman Paket)`,
      live: "Halo New Dewata Cafe, berapa harga seafood hidup hari ini?\n\n(Dikirim dari website New Dewata Cafe)",
    },
    footer: {
      tagline: "Seafood di pinggir pantai.",
      explore: "Jelajahi", visit: "Kunjungi", follow: "Ikuti", privacy: "Privasi", hours: "Buka setiap hari 10.00–23.00",
      directions: "Petunjuk arah", call: "Telepon", top: "Ke atas", rights: "© 2026 The New Dewata Cafe", language: "Bahasa",
    },
    bar: { wa: "WhatsApp", call: "Telepon", map: "Peta" },
    phoneDisplay: "0819-9911-7551",
    pk: {
      view: { label: "Tampilan", cards: "Kartu", list: "Daftar" },
      tools: { search: "Cari paket", clear: "Hapus", price: "Harga", any: "Semua", under: "Di bawah", over: "Mulai", sort: "Urutkan", sortDefault: "Rekomendasi", sortLow: "Termurah", sortHigh: "Termahal", saved: "Tersimpan", save: "Simpan", unsave: "Hapus dari simpanan", none: "Tidak ada paket yang cocok.", reset: "Reset filter", count: "paket", picked: "dipilih", send: "Kirim ke WhatsApp", clearAll: "Kosongkan" },
      title: "Pilih malam Anda.", sub: "Semua harga dalam Rupiah.", includes: "Termasuk", includesText: "Sup, nasi, sayur, saus, buah, air atau teh.",
      liveTitle: "Seafood hidup.", liveSub: "Pilih sendiri, ditimbang. Harga hari ini lewat WhatsApp.", liveCta: "Tanya harga hari ini",
      live: { lobster: "Lobster", prawn: "Udang", crab: "Kepiting", squid: "Cumi", oyster: "Tiram", mussel: "Kerang", fish: "Ikan" },
    },
    gr: {
      title: "Rombongan Anda, satu pesan.", sub: "Sunset, meja panjang, tarian Bali.", cta: "Kirim detail rombongan",
      forTitle: "Cocok untuk", who: ["Tour & wisata", "Study tour", "Kantor & gathering", "Keluarga besar", "Komunitas", "Ulang tahun"],
      stepsTitle: "Caranya", steps: ["Kirim tanggal dan jumlah tamu.", "Kami konfirmasi meja dan paket.", "Tiba sebelum 17.30."],
      videoTitle: "Lihat suasananya", play: "Putar video", draftNote: "Draf: video menunggu peninjauan",
    },
    ab: {
      placeTitle: "Tempat & fasilitas",
      termsTitle: "Reservasi & pesan antar",
      title: "Kaki di pasir. Laut di depan meja.", body: "Restoran seafood di Jimbaran Bay, dengan sunset dan tarian Bali.",
      facts: [["Lokasi", "Jl. Pantai Kedonganan No.1100, Kedonganan, Kec. Kuta, Kabupaten Badung, Bali 80361"], ["Sejak", "2010"], ["Buka", "Setiap hari 10.00–23.00"], ["Saat terbaik", "Tiba sebelum 17.30"]],
    },
    mn: { statSets: "paket seafood", statVeg: "pilihan vegetarian", view: "Lihat menu", title: "Menu kami.", sub: "Semua harga dalam Rupiah.", sets: "Paket seafood", setsNote: "Isi tiap paket ada di halaman Paket.", setsLink: "Lihat paket", jump: "Kategori", all: "Semua", search: "Cari hidangan", clear: "Hapus pencarian", sort: "Urutkan", sortDefault: "Urutan menu", sortLow: "Harga rendah ke tinggi", sortHigh: "Harga tinggi ke rendah", sortName: "Nama A–Z", price: "Harga", anyPrice: "Semua harga", under: "Di bawah", over: "Di atas", vegOnly: "Vegetarian saja", count: "hidangan", empty: "Tidak ada hidangan yang cocok.", reset: "Reset filter", veg: "Vegetarian", live: "Ada pertanyaan soal menu? Tanya kami lewat WhatsApp.", draft: "Draf, harga belum dikonfirmasi pemilik.", cta: "Tanya menu lewat WhatsApp" },
    mp: { title: "Datang ke pantai.", sub: "Kedonganan, Jimbaran Bay.", load: "Tampilkan peta", open: "Buka di Google Maps", plus: "Plus Code", address: "Alamat", hours: "Jam buka", arrive: "Tiba sebelum 17.30 untuk sunset." },
    rs: {
      title: "Pesan meja sunset Anda.", sub: "Beberapa ketukan, langsung terkirim ke WhatsApp kami.",
      type: "Acara", types: ["Berdua", "Keluarga", "Teman", "Ulang tahun", "Rombongan"],
      date: "Tanggal", pickDate: "Pilih tanggal", time: "Jam datang", times: ["16.30", "17.30", "18.30", "19.30", "Lebih malam"], guests: "Jumlah tamu",
      pack: "Paket", packOptions: { help: "Bantu saya memilih", live: "Seafood hidup (tanya harga)" },
      name: "Nama", notes: "Catatan (opsional)", preview: "Pesan Anda", send: "Kirim lewat WhatsApp", required: "Isi nama dan tanggal dulu.",
      note: "WhatsApp terbuka di aplikasi Anda. Kami tidak menyimpan data.",
    },
    msg: {
      head: "PERMINTAAN RESERVASI (dari website)", source: "Sumber", sourceValue: "Website New Dewata Cafe, halaman Reservasi", ref: "Ref", name: "Nama", type: "Acara", date: "Tanggal", time: "Jam datang", guests: "Tamu", pack: "Paket", notes: "Catatan",
      close: "Mohon konfirmasi ketersediaan dan totalnya. Saya paham: uang muka 50%, batal atau ganti jadwal paling lambat 1 hari sebelumnya. Terima kasih!", tax: "+17% pajak & service",
    },
    h: {
      proof: { rating: "di Google", reviews: "ulasan", hours: "Setiap hari 10.00–23.00", dance: "Tarian Bali saat makan malam", price: "Harga jelas, +17% tertera" },
      revTitle: "Kata tamu kami.", revDraft: "Draf: menunggu izin tamu", revAll: "Lihat semua ulasan di Google",
      whyTitle: "Anda tinggal datang.", why: ["Harga transparan, tanpa biaya tersembunyi", "Permintaan menu dan dekorasi diterima", "Balasan cepat, pesan mudah", "Bisa digabung dengan tur Bali", "Bantuan transportasi pribadi"],
      howTitle: "Pesan semudah ini.", how: ["Pilih paket.", "Atur tanggal dan jumlah tamu.", "Konfirmasi lewat WhatsApp.", "Nikmati makan malam di pantai."],
      season: "Musim ramai (Jun–Agu, Des): pesan 2–3 hari sebelumnya.",
      menuTitle: "Menu pilihan.", menuAll: "Lihat semua menu", menuDetail: "Lihat detail lengkap",
      showTitle: "Tarian Bali saat makan malam.", showSub: "Tarian Bali menemani makan malam, setiap hari pukul 19.00 WITA.",
      faqTitle: "Pertanyaan umum.",
      faq: [
        ["Jam berapa sebaiknya datang?", "Tiba sebelum 17.30 untuk sunset."],
        ["Perlu reservasi?", "Disarankan. Musim ramai: pesan 2–3 hari sebelumnya."],
        ["Berapa uang muka dan bisakah batal?", "Uang muka 50%. Batal atau ganti jadwal paling lambat 1 hari sebelumnya, lewat WhatsApp."],
        ["Apakah harganya final?", "Belum termasuk pajak & service 17%, tertera di setiap harga."],
        ["Bayar pakai apa?", "QRIS, Visa, Mastercard, JCB, Mandiri, BRI."],
        ["Ada pertunjukan?", "Ada tarian Bali setiap hari pukul 19.00 WITA."],
      ],
      payTitle: "Pembayaran",
    },
    gl: { title: "Suasana malam kami.", sub: "Foto dan video asli dari pantai dan meja kami.", cats: ["Semua", "Sunset & pantai", "Hidangan", "Berdua", "Rombongan", "Video"], close: "Tutup", prev: "Sebelumnya", next: "Berikutnya", open: "Perbesar foto", play: "Putar video" },
    rv: { title: "Kata tamu kami.", sub: "Kutipan asli dari ulasan tamu, dengan sumbernya.", rating: "di Google", count: "ulasan", note: "Rating Google per 5 Des 2026.", cta: "Baca semua di Google", orig: "Ulasan asli", langs: { id: "Indonesia", en: "Inggris" } },
    seo: {
      "": { title: "Sunset Dinner Seafood di Pantai Jimbaran | New Dewata Cafe", description: "Resto seafood di Jimbaran Bay: makan malam seafood bakar saat sunset di pinggir Pantai Kedonganan. Buka 10.00–23.00. Pesan lewat WhatsApp." },
      packages: { title: "Paket Dinner Jimbaran & Harga | New Dewata Cafe", description: "Paket seafood Jimbaran untuk makan malam, harga dalam Rupiah (+17% pajak & service). Lihat isi tiap paket. Pesan lewat WhatsApp." },
      group: { title: "Makan Malam Rombongan & Gala Dinner Jimbaran | New Dewata Cafe", description: "Makan malam rombongan dan gala dinner di pinggir pantai Jimbaran untuk tour, kantor, dan keluarga besar. Kirim tanggal dan jumlah tamu lewat WhatsApp." },
      agent: { title: "Untuk Agen & Pemandu Wisata Bali | New Dewata Cafe", description: "Kerja sama makan malam rombongan di Jimbaran untuk agen dan pemandu. Kirim jadwal dan jumlah tamu, kami balas lewat WhatsApp." },
      romantic: { title: "Dinner Romantis & Candle Light Dinner Jimbaran | New Dewata Cafe", description: "Dinner romantis di Bali: candle light dinner di pantai Kedonganan, Jimbaran, saat sunset. Harga Rupiah (+17% pajak & service). Pesan lewat WhatsApp." },
      events: { title: "Gala, Welcome & Birthday Dinner Jimbaran | New Dewata Cafe", description: "Ulang tahun, welcome dinner, gala dinner, dan gathering kantor di pantai Jimbaran. Kirim jenis acara, tanggal, dan jumlah tamu lewat WhatsApp." },
      reserve: { title: "Reservasi Makan Malam Jimbaran | New Dewata Cafe", description: "Pesan meja makan malam di pantai Jimbaran. Isi tanggal, jumlah tamu, dan paket. Pesan terkirim ke WhatsApp kami." },
      faq: { title: "Pertanyaan Umum Makan Malam Jimbaran | New Dewata Cafe", description: "Jam buka, jam datang untuk sunset, reservasi, harga, pembayaran, dan rombongan. Jawaban singkat untuk New Dewata Cafe, Kedonganan." },
      about: { title: "Tentang New Dewata Cafe, Seafood di Kedonganan", description: "Restoran seafood & bar di Pantai Kedonganan, Jimbaran Bay. Makan malam dengan sunset, kaki di pasir, dan tarian Bali." },
      map: { title: "Alamat & Peta Seafood Kedonganan | New Dewata Cafe", description: "Jl. Pantai Kedonganan No.1100, Kedonganan, Bali. Buka setiap hari 10.00–23.00. Peta dan petunjuk arah. Tiba sebelum 17.30 untuk sunset." },
      gallery: { title: "Foto Makan Malam Pantai Jimbaran | New Dewata Cafe", description: "Foto sunset, meja di pantai, dan seafood bakar di New Dewata Cafe, Kedonganan, Jimbaran." },
      reviews: { title: "Ulasan New Dewata Cafe Jimbaran", description: "Kutipan ulasan tamu dengan sumber aslinya, dan rating Google kami apa adanya." },
      contact: { title: "Kontak & Telepon New Dewata Cafe Jimbaran", description: "Hubungi lewat WhatsApp 0819-9911-7551 atau telepon. Buka setiap hari 10.00–23.00 di Kedonganan, Jimbaran." },
      menu: { title: "Harga Seafood Jimbaran & Menu | New Dewata Cafe", description: "Menu lengkap New Dewata Cafe di Kedonganan, Jimbaran: paket seafood, nasi, mi, ayam, dan menu vegetarian. Harga Rupiah, +17% pajak & service." },
      privacy: { title: "Privasi | New Dewata Cafe", description: "Kami tidak menyimpan data Anda. Pesan dikirim langsung lewat WhatsApp Anda." },
    },
    faqAll: [
        ["Jam berapa sebaiknya datang?", "Tiba sebelum 17.30 untuk sunset.", true],
        ["Jam buka?", "Setiap hari 10.00–23.00.", false],
        ["Di mana lokasinya?", "New Dewata Cafe adalah restoran seafood di pinggir Pantai Kedonganan, Jimbaran Bay, Bali. Alamat: Jl. Pantai Kedonganan No.1100.", false],
        ["Perlu reservasi?", "Disarankan. Musim ramai (Jun–Agu, Des): pesan 2–3 hari sebelumnya.", true],
        ["Bagaimana memesan untuk rombongan?", "Kirim tanggal dan jumlah tamu via WhatsApp. Kami konfirmasi.", true],
        ["Apakah harganya final?", "Belum termasuk pajak & service 17%. Semua harga Rupiah.", true],
        ["Bayar pakai apa?", "QRIS, Visa, Mastercard, JCB, Mandiri, BRI.", false],
        ["Ada pertunjukan?", "Ada tarian Bali setiap hari pukul 19.00 WITA.", true],
        ["Bisa pilih seafood hidup?", "Bisa, ditimbang. Harga hari ini via WhatsApp.", false],
        ["Bisa minta menu atau dekorasi khusus?", "Permintaan menu dan dekorasi diterima. Tanyakan via WhatsApp.", true],
        ["Bisa digabung dengan tur Bali?", "Bisa. Kirim jadwal tur Anda via WhatsApp.", true],
        ["Bagaimana soal parkir bus, kapasitas, dan halal?", "Parkir untuk 20 bus besar dan lebih dari 100 mobil. Kapasitas sampai 800 tamu. Menu halal. Ada 11 toilet dan musala.", true],
        ["Berapa uang muka reservasi?", "Uang muka 50% saat reservasi, diurus lewat WhatsApp.", true],
        ["Bisa batal atau ganti jadwal?", "Bisa, paling lambat 1 hari sebelumnya, lewat WhatsApp.", true],
        ["Bisa dipesan antar?", "Bisa ke area tertentu lewat Gojek atau driver online. Ongkos kirim sesuai area. Tanyakan via WhatsApp.", true],
        ["Jam berapa dapur tutup?", "Dapur tutup pukul 23.00.", true],
        ["Boleh bawa kue atau makanan dari luar?", "Kue dan makanan ringan boleh. Minuman dari luar dikenakan biaya (charge). Tanyakan nominalnya via WhatsApp.", true],
        ["Bisa dekorasi ulang tahun?", "Bisa. Atur dekorasi ulang tahun lewat WhatsApp.", true],
      ],
    rm: { title: "Candle light dinner di pantai.", sub: "Lilin, laut, dan sunset di depan meja.", cta: "Pesan meja romantis", factsTitle: "Fakta singkat", facts: [["Tiba", "Sebelum 17.30 untuk sunset"], ["Pesan", "WhatsApp. Musim ramai: 2–3 hari lebih awal"], ["Dekorasi", "Permintaan dekorasi diterima"]], noteTitle: "Ingin sesuatu khusus?", noteText: "Kirim permintaan menu atau dekorasi lewat WhatsApp.", stepsTitle: "Caranya", steps: ["Pilih tanggal dan jam tiba.", "Kirim lewat WhatsApp.", "Kami konfirmasi meja."], faqTitle: "Pertanyaan", faqIx: [0, 3, 5, 6, 9, 7] },
    ev: { title: "Acara di pantai.", sub: "Ulang tahun, welcome dinner, gala dinner, gathering.", cta: "Ceritakan acara Anda", listTitle: "Acara yang kami layani", items: [["Ulang tahun", "Makan malam di pantai untuk keluarga atau teman."], ["Anniversary", "Rayakan berdua atau bersama keluarga di tepi pantai."], ["Welcome dinner", "Sambut tamu dengan sunset dan tarian Bali."], ["Gala dinner", "Makan malam bersama untuk perusahaan atau komunitas."], ["Gathering kantor", "Satu meja panjang untuk tim Anda."], ["Keluarga besar", "Kumpul bersama, cukup satu pesan WhatsApp."]], noteTitle: "Atur sesuai acara", noteText: "Menu dan dekorasi bisa diminta. Tarian via WhatsApp.", stepsTitle: "Caranya", steps: ["Kirim jenis acara, tanggal, dan jumlah tamu.", "Kami konfirmasi meja dan paket.", "Tamu tiba sebelum 17.30."], faqTitle: "Pertanyaan", faqIx: [3, 4, 5, 9, 7, 11], more: "Rombongan tur?", moreCta: "Halaman rombongan" },
    fp: { q: "Berapa harga makan malam seafood di Jimbaran?", a: "Di New Dewata Cafe, paket seafood per orang mulai {min} sampai {max}, belum termasuk pajak & service 17%." },
    fq: { title: "Pertanyaan umum.", sub: "Jawaban singkat. Sisanya lewat WhatsApp.", cta: "Tanya lewat WhatsApp" },
    ag: { title: "Untuk agen & pemandu.", sub: "Kirim jadwal dan jumlah tamu. Kami balas lewat WhatsApp.", cta: "Kirim detail rombongan", needTitle: "Kirim lewat WhatsApp", need: ["Tanggal dan jam tiba", "Jumlah tamu", "Paket atau budget", "Permintaan khusus"], stepsTitle: "Caranya", steps: ["Kirim jadwal dan jumlah tamu.", "Kami konfirmasi meja dan paket.", "Tamu tiba sebelum 17.30."], priceTitle: "Harga jelas.", priceText: "Semua harga dalam Rupiah, +17% pajak & service.", priceCta: "Lihat paket & harga", termsTitle: "Kerja sama", termsText: "Skema kerja sama agen dibahas langsung lewat WhatsApp." },
    gx: { factsTitle: "Fakta singkat", facts: [["Cocok untuk", "Tour, study tour, kantor, keluarga besar, komunitas"], ["Tiba", "Sebelum 17.30"], ["Buka", "Setiap hari 10.00–23.00"], ["Pesan", "WhatsApp. Musim ramai: 2–3 hari lebih awal"], ["Bayar", "QRIS, Visa, Mastercard, JCB, Mandiri, BRI"], ["Acara", "Tarian Bali saat makan malam"], ["Lokasi", "Jl. Pantai Kedonganan No.1100, Kedonganan, Kec. Kuta, Kabupaten Badung, Bali 80361"]], faqTitle: "Pertanyaan rombongan", agent: "Agen atau pemandu?", agentCta: "Lihat halaman agen" },
    ct: { title: "Hubungi kami.", sub: "WhatsApp paling cepat. Telepon juga boleh.", callTitle: "Telepon", callCta: "Telepon sekarang", waTitle: "WhatsApp", waCta: "Chat WhatsApp", fastest: "Paling cepat", hours: "Jam buka", visit: "Datang langsung" },
    pv: {"title": "Kebijakan privasi.", "updated": "Diperbarui 8 Desember 2026", "updLabel": "Terakhir diperbarui", "toc": "Isi halaman", "summaryT": "Ringkasnya", "summary": ["Kami tidak menyimpan isi form Anda. Pesan dikirim lewat WhatsApp Anda sendiri.", "Kami hanya memakai statistik kunjungan, tanpa nama, nomor, atau isi pesan.", "Tidak ada iklan dan tidak ada pelacakan iklan di situs ini."], "sections": [{"h": "Siapa kami", "p": ["Situs ini dikelola oleh The New Dewata Cafe (Seafood Restaurant & Bar), Jl. Pantai Kedonganan No.1100, Kedonganan, Kuta, Badung, Bali.", "Kontak untuk urusan privasi: WhatsApp +62 819 9911 7551."]}, {"h": "Data yang kami terima", "p": ["Pesan yang Anda kirim sendiri. Form pemesanan menyusun pesan di browser Anda (misalnya nama, tanggal, jumlah tamu, paket, catatan), lalu membuka WhatsApp di aplikasi Anda. Situs ini tidak punya server atau database yang menyimpan isi form. Pesan baru sampai ke kami setelah Anda menekan kirim di WhatsApp.", "Statistik kunjungan. Bila fitur statistik aktif, kami menerima data teknis seperti halaman yang dibuka, asal kunjungan (misalnya Google atau pencarian AI), jenis perangkat, perkiraan lokasi tingkat kota, dan klik tombol WhatsApp, telepon, atau petunjuk arah. Nama, nomor telepon, dan isi form tidak pernah dikirim ke statistik.", "Log server. Layanan hosting kami (Cloudflare) memproses alamat IP dan data teknis permintaan untuk mengirim halaman dan menjaga keamanan."]}, {"h": "Untuk apa data dipakai", "p": ["Membalas pertanyaan dan mengatur reservasi Anda. Dasarnya adalah permintaan Anda sendiri.", "Memahami halaman mana yang membantu tamu, agar situs dan layanan kami lebih baik. Dasarnya adalah kepentingan sah kami, dan persetujuan di wilayah yang mewajibkannya.", "Menjaga situs tetap aman dan berfungsi.", "Kami tidak menjual data Anda dan tidak memakainya untuk iklan yang menargetkan Anda."]}, {"h": "Cookie dan penyimpanan di perangkat", "p": ["Situs ini sendiri tidak memasang cookie. Browser Anda menyimpan beberapa preferensi: tema terang atau gelap, paket yang Anda simpan, tampilan daftar paket, dan asal kunjungan selama sesi (untuk statistik).", "Bila statistik aktif, Google Analytics dapat memasang cookie untuk mengenali kunjungan berulang. Di Uni Eropa, Inggris, dan Swiss, penyimpanan statistik mati secara bawaan. Penyimpanan untuk iklan selalu mati.", "Anda bisa menghapus data situs atau memblokir cookie lewat pengaturan browser."]}, {"h": "Pihak ketiga", "p": ["WhatsApp (Meta): pesan Anda diproses menurut kebijakan privasi WhatsApp.", "Google Analytics dan Google Tag Manager: statistik kunjungan, bila aktif.", "Google Maps: halaman Peta memuat peta dari Google, yang dapat menerima alamat IP dan data browser Anda.", "YouTube: gambar sampul video dimuat dari YouTube. Video baru dimuat setelah Anda menekannya, lewat youtube-nocookie.com.", "Cloudflare: hosting dan keamanan situs.", "Pihak-pihak ini punya kebijakan privasi sendiri."]}, {"h": "Berapa lama data disimpan", "p": ["Kami tidak menyimpan isi form di situs ini. Percakapan WhatsApp tersimpan di akun WhatsApp restoran selama diperlukan untuk melayani Anda. Masa simpan data statistik mengikuti pengaturan akun statistik kami."]}, {"h": "Hak Anda", "p": ["Sesuai UU Pelindungan Data Pribadi No. 27 Tahun 2022, dan hukum setempat bagi pengunjung dari luar Indonesia, Anda berhak meminta akses, perbaikan, atau penghapusan data Anda, menarik persetujuan, dan mengajukan keberatan atas pemrosesan.", "Kirim permintaan lewat WhatsApp +62 819 9911 7551. Kami akan membalas secepatnya."]}, {"h": "Anak-anak", "p": ["Situs ini ditujukan untuk orang dewasa yang memesan meja, bukan untuk anak di bawah 16 tahun. Kami tidak dengan sengaja mengumpulkan data anak."]}, {"h": "Keamanan", "p": ["Situs dilayani lewat HTTPS. Karena kami tidak menyimpan isi form, tidak ada basis data tamu di situs ini yang bisa bocor. Tidak ada sistem yang sepenuhnya bebas risiko."]}, {"h": "Perubahan kebijakan", "p": ["Bila kebijakan ini berubah, halaman ini diperbarui dan tanggalnya diganti."]}]},
    nf: { title: "Halaman tidak ditemukan.", cta: "Ke beranda" },
  },
  en: {
    htmlLang: "en",
    title: "New Dewata Cafe | Beachfront seafood dinner in Jimbaran Bay",
    description: "Seafood restaurant on Kedonganan beach, Jimbaran Bay. Sunset dinner, open daily 10:00–23:00. Book on WhatsApp.",
    nav: { home: "Home", packages: "Packages", group: "Groups", gallery: "Gallery", reviews: "Reviews", about: "About", map: "Map", book: "Book", menu: "Menu", close: "Close", switchTo: "ID", switchLabel: "Ganti ke Bahasa Indonesia", info: "Info", faqLabel: "FAQ", romantic: "Candle light", events: "Events", menuAll: "Full menu", infoDesc: { faq: "Short, clear answers", about: "The beach and the restaurant", map: "Address, hours, directions", call: "Talk to us directly", privacy: "We store none of your data" }, call: "Call", privacy: "Privacy", mapFull: "Map & directions", theme: { label: "Theme", light: "Light", dark: "Dark", system: "System" } },
    hero: { prev: "Previous photo", next: "Next photo", photo: "Photo", title: "Sunset at your table.", sub: "Jimbaran grilled seafood, feet in the sand, Balinese dance.", cta: "Book my sunset table", more: "See packages & prices" },
    arrive: { title: "Arrive before 17:30. Sunset first.", note: "Busy season (Jun–Aug, Dec): book 2–3 days ahead.", cta: "Book a table" },
    story: ["Sunset in front of you", "Grilled seafood", "One table, everyone fed"],
    status: { open: "Open now · until 23:00", closed: "Closed · opens 10:00" },
    packages: { title: "Choose your evening.", tax: "+17% tax & service", draft: "Draft", order: "Book this package", all: "See all packages" },
    group: { title: "A group? One message.", cta: "Ask on WhatsApp" },
    final: { title: "The sunset won't wait.", cta: "Book my table" },
    wa: {
      general: "Hello New Dewata Cafe, I would like to book a dinner table.\n\n(Sent from the New Dewata Cafe website)",
      group: "Hello New Dewata Cafe, I would like to ask about packages for a group.\n\n(Sent from the New Dewata Cafe website)",
      romantic: "Hello New Dewata Cafe, I would like to book a romantic candle light dinner table.\n\n(Sent from the New Dewata Cafe website)",
      agent: "Hello New Dewata Cafe, I am an agent or guide and would like to work with you for a group.\n\n(Sent from the New Dewata Cafe website)",
      set: (name: string) => `Hello New Dewata Cafe, I am interested in ${name}.\n\n(Sent from the New Dewata Cafe website)`,
      event: (name: string) => `Hello New Dewata Cafe, I would like to ask about a ${name} event.\n\n(Sent from the New Dewata Cafe website)`,
      groupType: (i: number) => `Hello New Dewata Cafe, I would like to ask about a group dinner for ${groupTypes.en[i]}.\n\n(Sent from the New Dewata Cafe website)`,
      sets: (names: string[]) => `Hello New Dewata Cafe, I am interested in these packages:\n${names.map((n) => `- ${n}`).join("\n")}\n\n(Sent from the New Dewata Cafe website, Packages page)`,
      live: "Hello New Dewata Cafe, what is today's price for live seafood?\n\n(Sent from the New Dewata Cafe website)",
    },
    footer: {
      tagline: "Seafood on the beach.",
      explore: "Explore", visit: "Visit", follow: "Follow", privacy: "Privacy", hours: "Open daily 10:00–23:00",
      directions: "Directions", call: "Call", top: "Back to top", rights: "© 2026 The New Dewata Cafe", language: "Language",
    },
    bar: { wa: "WhatsApp", call: "Call", map: "Map" },
    phoneDisplay: "+62 819 9911 7551",
    pk: {
      view: { label: "View", cards: "Cards", list: "List" },
      tools: { search: "Search packages", clear: "Clear", price: "Price", any: "All", under: "Under", over: "From", sort: "Sort", sortDefault: "Recommended", sortLow: "Lowest price", sortHigh: "Highest price", saved: "Saved", save: "Save", unsave: "Remove from saved", none: "No package matches.", reset: "Reset filters", count: "packages", picked: "selected", send: "Send to WhatsApp", clearAll: "Clear" },
      title: "Choose your evening.", sub: "All prices in Rupiah.", includes: "Included", includesText: "Soup, rice, vegetables, sauce, fruit, water or tea.",
      liveTitle: "Live seafood.", liveSub: "Pick your own, sold by weight. Today's price on WhatsApp.", liveCta: "Ask today's price",
      live: { lobster: "Lobster", prawn: "Prawn", crab: "Crab", squid: "Squid", oyster: "Oyster", mussel: "Mussel", fish: "Fish" },
    },
    gr: {
      title: "Your group, one message.", sub: "Sunset, long tables, Balinese dance.", cta: "Send group details",
      forTitle: "Great for", who: ["Tours & travel", "Study tours", "Company gatherings", "Big families", "Communities", "Birthdays"],
      stepsTitle: "How it works", steps: ["Send the date and number of guests.", "We confirm the table and package.", "Arrive before 17:30."],
      videoTitle: "See the evening", play: "Play video", draftNote: "Draft: video awaiting review",
    },
    ab: {
      placeTitle: "Place & facilities",
      termsTitle: "Booking & delivery",
      title: "Feet in the sand. Sea at your table.", body: "Seafood restaurant in Jimbaran Bay, with sunset and Balinese dance.",
      facts: [["Where", "Kedonganan beach, Jimbaran Bay"], ["Since", "2010"], ["Open", "Daily 10:00–23:00"], ["Best time", "Arrive before 17:30"]],
    },
    mn: { statSets: "seafood sets", statVeg: "vegetarian dishes", view: "See the menu", title: "Our menu.", sub: "All prices in Rupiah.", sets: "Seafood sets", setsNote: "What each set includes is on the Packages page.", setsLink: "See packages", jump: "Categories", all: "All", search: "Search dishes", clear: "Clear search", sort: "Sort", sortDefault: "Menu order", sortLow: "Price, low to high", sortHigh: "Price, high to low", sortName: "Name A–Z", price: "Price", anyPrice: "Any price", under: "Under", over: "Over", vegOnly: "Vegetarian only", count: "dishes", empty: "No dishes match.", reset: "Reset filters", veg: "Vegetarian", live: "Questions about the menu? Ask us on WhatsApp.", draft: "Draft, prices not yet confirmed by the owner.", cta: "Ask about the menu on WhatsApp" },
    mp: { title: "Come to the beach.", sub: "Kedonganan, Jimbaran Bay.", load: "Show map", open: "Open in Google Maps", plus: "Plus Code", address: "Address", hours: "Opening hours", arrive: "Arrive before 17:30 for the sunset." },
    rs: {
      title: "Book your sunset table.", sub: "A few taps, sent straight to our WhatsApp.",
      type: "Occasion", types: ["Couple", "Family", "Friends", "Birthday", "Group"],
      date: "Date", pickDate: "Pick a date", time: "Arrival time", times: ["4:30 pm", "5:30 pm", "6:30 pm", "7:30 pm", "Later"], guests: "Guests",
      pack: "Package", packOptions: { help: "Help me choose", live: "Live seafood (ask price)" },
      name: "Name", notes: "Notes (optional)", preview: "Your message", send: "Send on WhatsApp", required: "Please add your name and date.",
      note: "WhatsApp opens in your own app. We do not store any data.",
    },
    msg: {
      head: "RESERVATION REQUEST (from website)", source: "Source", sourceValue: "New Dewata Cafe website, Booking page", ref: "Ref", name: "Name", type: "Occasion", date: "Date", time: "Arrival", guests: "Guests", pack: "Package", notes: "Notes",
      close: "Please confirm availability and the total. I understand: 50% down payment, cancel or reschedule at least 1 day before. Thank you!", tax: "+17% tax & service",
    },
    h: {
      proof: { rating: "on Google", reviews: "reviews", hours: "Daily 10:00–23:00", dance: "Balinese dance at dinner", price: "Clear prices, +17% shown" },
      revTitle: "What our guests say.", revDraft: "Draft: awaiting guest permission", revAll: "Read all reviews on Google",
      whyTitle: "You just show up.", why: ["Transparent pricing, no hidden costs", "Menu and decoration requests welcome", "Fast replies, easy booking", "Can be combined with a Bali tour", "Private transport support"],
      howTitle: "Booking is this easy.", how: ["Choose a package.", "Set the date and number of guests.", "Confirm on WhatsApp.", "Enjoy dinner on the beach."],
      season: "High season (Jun–Aug, Dec): book 2–3 days ahead.",
      menuTitle: "Menu highlights.", menuAll: "See the full menu", menuDetail: "See full details",
      showTitle: "Balinese dance at dinner.", showSub: "Balinese dance with dinner, every day at 7:00 PM (WITA).",
      faqTitle: "Good to know.",
      faq: [
        ["What time should we arrive?", "Arrive before 17:30 for the sunset."],
        ["Do we need to reserve?", "We recommend it. High season: book 2–3 days ahead."],
        ["What is the deposit, and can we cancel?", "A 50% down payment. Cancel or reschedule at least 1 day before, on WhatsApp."],
        ["Is the price final?", "Excludes 17% tax & service, shown with every price."],
        ["How can we pay?", "QRIS, Visa, Mastercard, JCB, Mandiri, BRI."],
        ["Is there a show?", "Balinese dance every day at 7:00 PM (WITA)."],
      ],
      payTitle: "Payment",
    },
    gl: { title: "Our evenings.", sub: "Real photos and videos from our beach and our tables.", cats: ["All", "Sunset & beach", "Food", "For two", "Groups", "Video"], close: "Close", prev: "Previous", next: "Next", open: "Enlarge photo", play: "Play video" },
    rv: { title: "What our guests say.", sub: "Real quotes from guest reviews, with their source.", rating: "on Google", count: "reviews", note: "Google rating as of 5 Dec 2026.", cta: "Read all on Google", orig: "Original review", langs: { id: "Indonesian", en: "English" } },
    seo: {
      "": { title: "Jimbaran Bay Seafood & Sunset Dinner | New Dewata Cafe", description: "Seafood restaurant in Jimbaran Bay: grilled seafood dinner at sunset on Kedonganan beach. Open 10:00–23:00. Book on WhatsApp." },
      packages: { title: "Jimbaran Seafood Dinner Packages & Prices | New Dewata Cafe", description: "Seafood dinner packages in Jimbaran, priced in Rupiah. See what each package includes and the price (+17% tax & service). Book on WhatsApp." },
      group: { title: "Group Dinner & Gala Dinner in Jimbaran | New Dewata Cafe", description: "Group and gala dinner on the beach in Jimbaran for tours, companies and big families. Send the date and number of guests on WhatsApp." },
      agent: { title: "For Bali Tour Agents & Guides | New Dewata Cafe", description: "Group dinner partnership in Jimbaran for agents and guides. Send your schedule and group size, we reply on WhatsApp." },
      romantic: { title: "Bali Candle Light Dinner on Jimbaran Beach | New Dewata Cafe", description: "Romantic candle light dinner in Bali, on Kedonganan beach, Jimbaran. A candlelit table at sunset, prices in Rupiah (+17% tax & service). Book on WhatsApp." },
      events: { title: "Gala, Welcome & Birthday Dinner in Jimbaran | New Dewata Cafe", description: "Birthday, welcome dinner, gala dinner and office gathering on Jimbaran beach. Send the event type, date and number of guests on WhatsApp." },
      reserve: { title: "Reserve a Jimbaran Beach Dinner | New Dewata Cafe", description: "Book a dinner table on Jimbaran beach. Add the date, guests and package. The message goes to our WhatsApp." },
      faq: { title: "Jimbaran Seafood Dinner FAQ | New Dewata Cafe", description: "Opening hours, arrival time for sunset, reservations, prices, payment and groups. Short answers for New Dewata Cafe, Kedonganan." },
      about: { title: "About New Dewata Cafe, a Jimbaran Seafood Restaurant", description: "Seafood restaurant & bar on Kedonganan beach, Jimbaran Bay. Dinner with the sunset, feet in the sand and Balinese dance." },
      map: { title: "Address & Map: Kedonganan Seafood | New Dewata Cafe", description: "Jl. Pantai Kedonganan No.1100, Kedonganan, Bali. Open daily 10:00–23:00. Map and directions. Arrive before 17:30 for the sunset." },
      gallery: { title: "Jimbaran Beach Dinner Photos | New Dewata Cafe", description: "Photos of the sunset, beach tables and grilled seafood at New Dewata Cafe, Kedonganan, Jimbaran." },
      reviews: { title: "New Dewata Cafe Jimbaran Reviews", description: "Guest review quotes with their original sources, and our Google rating as it is." },
      contact: { title: "Contact & Call New Dewata Cafe Jimbaran", description: "Reach us on WhatsApp +62 819 9911 7551 or call. Open daily 10:00–23:00 in Kedonganan, Jimbaran." },
      menu: { title: "Menu & Prices at New Dewata Cafe Jimbaran", description: "Full New Dewata Cafe menu in Kedonganan, Jimbaran: seafood sets, rice, noodles, chicken and vegetarian dishes. Prices in Rupiah, +17% tax & service." },
      privacy: { title: "Privacy | New Dewata Cafe", description: "We store none of your data. Your message goes straight through your own WhatsApp." },
    },
    faqAll: [
        ["What time should we arrive?", "Arrive before 17:30 for the sunset.", true],
        ["Opening hours?", "Daily 10:00–23:00.", false],
        ["Where are you?", "New Dewata Cafe is a seafood restaurant on Kedonganan beach, Jimbaran Bay, Bali, at Jl. Pantai Kedonganan No.1100.", false],
        ["Do I need a reservation?", "Recommended. Busy season (Jun–Aug, Dec): book 2–3 days ahead.", true],
        ["How do we book for a group?", "Send date and guest count on WhatsApp. We confirm.", true],
        ["Is the price final?", "17% tax & service is added. All prices in Rupiah.", true],
        ["How can I pay?", "QRIS, Visa, Mastercard, JCB, Mandiri, BRI.", false],
        ["Is there a show?", "Yes, Balinese dance every day at 7:00 PM (WITA).", true],
        ["Can I pick live seafood?", "Yes, sold by weight. Today's price on WhatsApp.", false],
        ["Can I request a menu or decoration?", "Menu and decoration requests are welcome. Ask on WhatsApp.", true],
        ["Can it join a Bali tour?", "Yes. Send your tour schedule on WhatsApp.", true],
        ["What about bus parking, capacity and halal?", "Parking for 20 large buses and over 100 cars. Capacity up to 800 guests. Halal menu. 11 toilets and a prayer room.", true],
        ["How much is the booking deposit?", "A 50% down payment when you book, arranged on WhatsApp.", true],
        ["Can I cancel or change the date?", "Yes, at least 1 day before, on WhatsApp.", true],
        ["Can I order delivery?", "Yes, to selected zones via Gojek or an online driver. The fee depends on the area. Ask on WhatsApp.", true],
        ["When does the kitchen close?", "The kitchen closes at 11:00 PM.", true],
        ["Can I bring a cake or snacks?", "Cakes and light snacks are welcome. Drinks from outside carry a charge. Ask the amount on WhatsApp.", true],
        ["Can you decorate for a birthday?", "Yes. Arrange birthday decoration on WhatsApp.", true],
      ],
    rm: { title: "Candle light dinner on the beach.", sub: "Candles, sea and sunset at your table.", cta: "Book a romantic table", factsTitle: "Quick facts", facts: [["Arrive", "Before 17:30 for the sunset"], ["Price", "Rupiah, +17% tax & service"], ["Book", "WhatsApp. Busy season: 2–3 days ahead"], ["Decoration", "Decoration requests welcome"]], noteTitle: "Want something special?", noteText: "Send menu or decoration requests on WhatsApp.", stepsTitle: "How it works", steps: ["Pick the date and arrival time.", "Send it on WhatsApp.", "We confirm the table."], faqTitle: "Questions", faqIx: [0, 3, 5, 6, 9, 7] },
    ev: { title: "Events on the beach.", sub: "Birthdays, welcome dinners, gala dinners, gatherings.", cta: "Tell us about your event", listTitle: "Events we host", items: [["Birthday", "Dinner on the beach for family or friends."], ["Anniversary", "Celebrate as a couple or with family by the sea."], ["Welcome dinner", "Greet guests with the sunset and Balinese dance."], ["Gala dinner", "A shared dinner for a company or community."], ["Office gathering", "One long table for your team."], ["Big family", "Get together with one WhatsApp message."]], noteTitle: "Shaped to your event", noteText: "Menu and decoration requests welcome. Dance via WhatsApp.", stepsTitle: "How it works", steps: ["Send the event type, date and number of guests.", "We confirm the table and package.", "Guests arrive before 17:30."], faqTitle: "Questions", faqIx: [3, 4, 5, 9, 7, 11], more: "Touring group?", moreCta: "Group page" },
    fp: { q: "How much is a seafood dinner in Jimbaran?", a: "At New Dewata Cafe, seafood sets per person run from {min} to {max}, plus 17% tax & service." },
    fq: { title: "Good to know.", sub: "Short answers. The rest on WhatsApp.", cta: "Ask on WhatsApp" },
    ag: { title: "For agents & guides.", sub: "Send your schedule and group size. We reply on WhatsApp.", cta: "Send group details", needTitle: "Send on WhatsApp", need: ["Date and arrival time", "Number of guests", "Package or budget", "Special requests"], stepsTitle: "How it works", steps: ["Send your schedule and group size.", "We confirm the table and package.", "Guests arrive before 17:30."], priceTitle: "Clear prices.", priceText: "All prices in Rupiah, +17% tax & service.", priceCta: "See packages & prices", termsTitle: "Partnership", termsText: "Agent terms are discussed directly on WhatsApp." },
    gx: { factsTitle: "Quick facts", facts: [["Great for", "Tours, study tours, companies, families"], ["Arrive", "Before 17:30"], ["Open", "Daily 10:00–23:00"], ["Book", "On WhatsApp. Busy season: 2–3 days ahead"], ["Pay", "QRIS, Visa, Mastercard, JCB, Mandiri, BRI"], ["Show", "Balinese dance during dinner"], ["Location", "Jl. Pantai Kedonganan No.1100, Kedonganan, Kec. Kuta, Kabupaten Badung, Bali 80361"]], faqTitle: "Group questions", agent: "Agent or guide?", agentCta: "See the agent page" },
    ct: { title: "Contact us.", sub: "WhatsApp is fastest. Calls are welcome too.", callTitle: "Call", callCta: "Call now", waTitle: "WhatsApp", waCta: "Chat on WhatsApp", fastest: "Fastest", hours: "Opening hours", visit: "Visit us" },
    pv: {"title": "Privacy policy.", "updated": "Updated 8 December 2026", "updLabel": "Last updated", "toc": "On this page", "summaryT": "In short", "summary": ["We do not store what you type in the form. The message goes through your own WhatsApp.", "We only use visit statistics, never your name, number or message.", "No advertising and no ad tracking on this site."], "sections": [{"h": "Who we are", "p": ["This site is run by The New Dewata Cafe (Seafood Restaurant & Bar), Jl. Pantai Kedonganan No.1100, Kedonganan, Kuta, Badung, Bali.", "Privacy contact: WhatsApp +62 819 9911 7551."]}, {"h": "Data we receive", "p": ["Messages you send yourself. The booking form builds a message in your browser (for example name, date, guests, package, notes), then opens WhatsApp in your own app. This site has no server or database that stores form content. We only receive the message once you press send in WhatsApp.", "Visit statistics. When statistics are on, we receive technical data such as pages opened, where the visit came from (for example Google or an AI assistant), device type, approximate city-level location, and taps on the WhatsApp, call or directions buttons. Your name, phone number and form content are never sent to statistics.", "Server logs. Our hosting provider (Cloudflare) processes IP addresses and technical request data to deliver pages and keep the site secure."]}, {"h": "What we use it for", "p": ["Replying to your questions and arranging your booking. The basis is your own request.", "Understanding which pages help guests, so we can improve the site and our service. The basis is our legitimate interest, and consent where the law requires it.", "Keeping the site secure and working.", "We do not sell your data and do not use it for ads that target you."]}, {"h": "Cookies and on-device storage", "p": ["This site itself sets no cookies. Your browser keeps a few preferences: light or dark theme, packages you saved, the package list view, and the visit source for the session (for statistics).", "When statistics are on, Google Analytics may set cookies to recognise repeat visits. In the EU, UK and Switzerland, statistics storage is off by default. Advertising storage is always off.", "You can clear site data or block cookies in your browser settings."]}, {"h": "Third parties", "p": ["WhatsApp (Meta): your message is handled under WhatsApp's privacy policy.", "Google Analytics and Google Tag Manager: visit statistics, when on.", "Google Maps: the Map page loads a map from Google, which may receive your IP address and browser data.", "YouTube: video cover images load from YouTube. The video itself loads only after you tap it, through youtube-nocookie.com.", "Cloudflare: hosting and security.", "These parties have their own privacy policies."]}, {"h": "How long we keep data", "p": ["We keep no form content on this site. WhatsApp conversations stay in the restaurant's WhatsApp account for as long as needed to serve you. Statistics retention follows the setting in our analytics account."]}, {"h": "Your rights", "p": ["Under Indonesia's Personal Data Protection Law No. 27 of 2022, and local law for visitors from elsewhere, you may ask for access, correction or deletion of your data, withdraw consent, and object to processing.", "Send a request on WhatsApp +62 819 9911 7551. We will reply as soon as we can."]}, {"h": "Children", "p": ["This site is for adults booking a table, not for children under 16. We do not knowingly collect children's data."]}, {"h": "Security", "p": ["The site is served over HTTPS. Because we do not store form content, there is no guest database on this site that could leak. No system is entirely free of risk."]}, {"h": "Changes to this policy", "p": ["If this policy changes, this page is updated and the date is changed."]}]},
    nf: { title: "Page not found.", cta: "Back home" },
  },
} as const

// Shape of one language, with literal strings widened, so a missing key in a new language fails the type check.
type Widen<T> = T extends string ? string
  : T extends number ? number
  : T extends boolean ? boolean
  : T extends (...args: infer A) => string ? (...args: A) => string
  : T extends readonly (readonly unknown[])[] ? readonly Widen<T[number]>[] // lists of rows may differ in length per language
  : { [K in keyof T]: Widen<T[K]> }
export type UI = Widen<typeof base.en>
/** The added languages do not write their own WhatsApp text: it is sent in English (see messageLocale). */
export type LocaleUI = Omit<UI, "wa" | "msg">

// English WhatsApp text plus the guest's language, so staff know how to reply.
const forGuest = (l: Locale, ui: LocaleUI): UI => {
  const note = `\nGuest language: ${localeInfo(l).english}`
  const w = base.en.wa
  return {
    ...ui,
    wa: {
      general: w.general + note,
      group: w.group + note,
      romantic: w.romantic + note,
      agent: w.agent + note,
      live: w.live + note,
      set: (name: string) => w.set(name) + note,
      event: (name: string) => w.event(name) + note,
      groupType: (i: number) => w.groupType(i) + note,
      sets: (names: string[]) => w.sets(names) + note,
    },
    msg: { ...base.en.msg, source: base.en.msg.source, sourceValue: `${base.en.msg.sourceValue}. Guest language: ${localeInfo(l).english}` },
  }
}

export const t: Record<Locale, UI> = { id: base.id, en: base.en, zh: forGuest("zh", zh), ru: forGuest("ru", ru), ko: forGuest("ko", ko), fr: forGuest("fr", fr), ja: forGuest("ja", ja), hi: forGuest("hi", hi) }
