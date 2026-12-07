// Verbatim guest words with source. Source: docs/reference/google-reviews-analysis.md §8 and client-content.md.
// Owner/Weida confirmed on 2026-12-05 that reviews may be published (permission:true).
// permission:false => shown only while PUBLIC_SHOW_DRAFT is not "false" (release gate, same as menu.ts).
// Never edit words inside a quote. Never invent reviews, ratings or counts.
import type { Locale } from "./i18n"
import { reviewText } from "./tr"

export type Review = {
  id: string
  quote: string
  lang: "id" | "en"
  translation?: { id?: string; en?: string }
  source: { id: string; en: string }
  permission: boolean
  home?: boolean // shown in the homepage selection; every review is on the Reviews page
}

export const reviews: Review[] = [
  {
    id: "giovanny", lang: "en", home: true,
    quote: "The best restaurant if you want to see Sunset while have a dinner. All of the staff are really kind and polite. Really recommend. The food also so tasty!!! …",
    translation: { id: "Restoran terbaik kalau ingin melihat sunset sambil makan malam. Semua stafnya sangat ramah dan sopan. Sangat direkomendasikan. Makanannya juga sangat enak!!! …" },
    source: { id: "Ulasan Google Maps", en: "Google Maps review" }, permission: true,
  },
  {
    id: "group", lang: "id", home: true,
    quote: "Tempat makan malam yang cocok untuk gathering team dan acara kluarga ♥️♥️",
    translation: { en: "A dinner spot that suits team gatherings and family events ♥️♥️" },
    source: { id: "Ulasan Google Maps", en: "Google Maps review" }, permission: true,
  },
  {
    id: "sand", lang: "en", home: true,
    quote: "A wonderful experience, dining with our feet in the sand.",
    translation: { id: "Pengalaman yang luar biasa, makan malam dengan kaki di atas pasir." },
    source: { id: "Ulasan Google Maps, diterjemahkan dari bahasa Prancis", en: "Google Maps review, translated from French" }, permission: true,
  },
  {
    id: "perth", lang: "en", home: true,
    quote: "Beautiful 10 out of 10. Very good here, Nice Seafood Nice People, Beautiful atmosphere and a good price, beautiful, thank you.",
    translation: { id: "Indah, 10 dari 10. Seafood enak, orang-orangnya baik, suasana indah, dan harga bagus." },
    source: { id: "Tamu dari Perth, Australia", en: "Guest from Perth, Australia" }, permission: true,
  },
  {
    id: "fatkur", lang: "id", home: true,
    quote: "Suasana enak sunset bagus makanan jg enak staf ramah",
    translation: { en: "Nice atmosphere, good sunset, the food is good too, friendly staff." },
    source: { id: "Ulasan Google Maps", en: "Google Maps review" }, permission: true,
  },
  {
    id: "diana", lang: "id", home: false,
    quote: "New dewata cafe best lah pokoknya\nDr tamu datang hingga pulang semua ramah Dan untuk makannya best rasanya …",
    translation: { en: "New Dewata Cafe is simply the best. From the moment guests arrive until they leave, everyone is friendly, and the food tastes the best …" },
    source: { id: "Ulasan Google Maps", en: "Google Maps review" }, permission: true,
  },
  {
    id: "arun", lang: "en", home: false,
    quote: "Most happening place in Bali i suppose. We six friends reached this place at Jimbaran beach around 5.00 PM on 24.8.26. The fun started immediately before sunset. The whole beach was over crowded. Beautiful sunset. Music blaring on one …",
    translation: { id: "Tempat paling ramai di Bali, kira-kira. Kami berenam datang ke Pantai Jimbaran sekitar pukul 17.00 pada 24.8.26. Serunya dimulai tepat sebelum sunset. Seluruh pantai sangat ramai. Sunset yang indah. Musik keras di satu …" },
    source: { id: "Ulasan Google Maps", en: "Google Maps review" }, permission: true,
  },
  {
    id: "zakiyya", lang: "id", home: false,
    quote: "pertama kali liburan kebali...dan mendapatkan tempat makan nyaman dan pelayanan yg baik...makananbjuga enak …",
    translation: { en: "First holiday in Bali... and found a comfortable place to eat with good service... the food is good too …" },
    source: { id: "Ulasan Google Maps", en: "Google Maps review" }, permission: true,
  },
  {
    id: "suparti", lang: "id", home: false,
    quote: "Tempat dinner sefood yg terbaik dengan cita rasa makanan khas Bali dengan suasana sunset yg indah",
    translation: { en: "The best seafood dinner place, with the taste of Balinese food and a beautiful sunset atmosphere." },
    source: { id: "Ulasan Google Maps", en: "Google Maps review" }, permission: true,
  },
  {
    id: "farras", lang: "id", home: false,
    quote: "Makanan ny super enak enak",
    translation: { en: "The food is super delicious." },
    source: { id: "Ulasan Google Maps", en: "Google Maps review" }, permission: true,
  },
  {
    id: "intan", lang: "id", home: false,
    quote: "tempat yang sngat asyik n seru dan makanannya top markltop",
    translation: { en: "A very fun and lively place, and the food is top." },
    source: { id: "Ulasan Google Maps", en: "Google Maps review" }, permission: true,
  },
  {
    id: "yudi", lang: "id", home: false,
    quote: "Makanan enak dan tempatnyan juga nyaman... Pas ketemu sunset",
    translation: { en: "Good food and a comfortable place too... Just in time for the sunset." },
    source: { id: "Ulasan Google Maps", en: "Google Maps review" }, permission: true,
  },
  {
    id: "aditya", lang: "id", home: false,
    quote: "makannya enak pelayanan bagus mantap",
    translation: { en: "The food is good, the service is good, great." },
    source: { id: "Ulasan Google Maps", en: "Google Maps review" }, permission: true,
  },
  {
    id: "gede", lang: "id", home: false,
    quote: "Pokoknya ini resto yang pas buat nikmati suasana sunset",
    translation: { en: "This is simply the right restaurant to enjoy the sunset atmosphere." },
    source: { id: "Ulasan Google Maps", en: "Google Maps review" }, permission: true,
  },
  {
    id: "dulkacep", lang: "id", home: false,
    quote: "tempatnya bagus dan makananya enak",
    translation: { en: "The place is nice and the food is good." },
    source: { id: "Ulasan Google Maps", en: "Google Maps review" }, permission: true,
  },
  {
    id: "ningsih", lang: "id", home: false,
    quote: "Seafoodnya enak, bumbunya meresap",
    translation: { en: "The seafood is good, the seasoning soaks in well." },
    source: { id: "Ulasan Google Maps", en: "Google Maps review" }, permission: true,
  },
  {
    id: "kadek", lang: "id", home: false,
    quote: "Mantaf...\nSesuai harapan....🥰🥰\nNexs balik lagi kalo kebali... …",
    translation: { en: "Great... As expected.... 🥰🥰 Will come back next time in Bali... …" },
    source: { id: "Ulasan Google Maps", en: "Google Maps review" }, permission: true,
  },
  {
    id: "ghada", lang: "en", home: false,
    quote: "The food was so good",
    translation: { id: "Makanannya enak sekali." },
    source: { id: "Ulasan Google Maps", en: "Google Maps review" }, permission: true,
  },
  {
    id: "falen", lang: "id", home: false,
    quote: "Sangat Rekomendasi",
    translation: { en: "Highly recommended." },
    source: { id: "Ulasan Google Maps", en: "Google Maps review" }, permission: true,
  },
  {
    id: "inessa", lang: "en", home: false,
    quote: "We arrived at this restaurant after sunset, and the staff greeted us very warmly, helping us choose the best table and navigate the menu. The grilled fish was delicious! …",
    translation: { id: "Kami tiba di restoran ini setelah sunset, dan staf menyambut kami dengan sangat hangat, membantu kami memilih meja dan memahami menu. Ikan bakarnya enak! …" },
    source: { id: "Ulasan Google Maps, diterjemahkan dari bahasa Rusia", en: "Google Maps review, translated from Russian" }, permission: true,
  },
  {
    id: "theo", lang: "en", home: false,
    quote: "We were drawn to this restaurant because we noticed that, unlike elsewhere, it was frequented by many locals, and we weren't disappointed. We thoroughly enjoyed our meal; the fish and seafood were excellent. The portion of rice was very …",
    translation: { id: "Kami tertarik ke restoran ini karena melihat, tidak seperti tempat lain, restoran ini banyak dikunjungi warga lokal, dan kami tidak kecewa. Kami sangat menikmati makanan kami; ikan dan seafoodnya luar biasa. Porsi nasinya sangat …" },
    source: { id: "Ulasan Google Maps, diterjemahkan dari bahasa Prancis", en: "Google Maps review, translated from French" }, permission: true,
  },
  {
    id: "teresia", lang: "id", home: false,
    quote: "Salah satu cafe seafood di area pantai kedonganan dgn view sunset yg indah.\nStaff yg ramah dan menu makanan yg variatif selain seafood.",
    translation: { en: "One of the seafood cafes on Kedonganan beach with a beautiful sunset view. Friendly staff and a varied food menu besides seafood." },
    source: { id: "Ulasan Google Maps", en: "Google Maps review" }, permission: true,
  },
  {
    id: "chen", lang: "id", home: false,
    quote: "Tempat makan seafood di pinggir pantai sambil menikmati sunset dijimbaran. Tempatnya lumayan besar, ada yg di dalam & luar di pinggir pantai. Ada tarian Bali juga saat makan & live music. Ada paketan seafoodnya dan alacarte. Sepi …",
    translation: { en: "A seafood place by the beach to enjoy the sunset in Jimbaran. The place is quite big, with an indoor and an outdoor area by the beach. There is also Balinese dance during the meal and live music. There are seafood packages and à la carte. Quiet …" },
    source: { id: "Ulasan Google Maps", en: "Google Maps review" }, permission: true,
  },
  {
    id: "arianto", lang: "en", home: false,
    quote: "Good enough",
    translation: { id: "Cukup baik." },
    source: { id: "Ulasan Google Maps", en: "Google Maps review" }, permission: true,
  },
]

export const showDraftReviews = import.meta.env.PUBLIC_SHOW_DRAFT !== "false"
export const visibleReviews = reviews.filter((r) => r.permission || showDraftReviews)
export const homeReviews = visibleReviews.filter((r) => r.home)

/**
 * What to show for a visitor's language. The main text is in the visitor's language (the guest's own words when the
 * review was written in it, otherwise our translation). The guest's original words are kept as a second line, so the
 * quote stays verifiable.
 */
export function localizeReview(r: Review, locale: Locale) {
  const translated = r.lang !== locale ? reviewText(r.id, locale, r.translation) : undefined
  return translated
    ? { text: translated, lang: locale, original: { text: r.quote, lang: r.lang } }
    : { text: r.quote, lang: r.lang, original: undefined }
}
