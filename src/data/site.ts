// Canonical contact block: docs/reference/business-facts.md §0. Do not edit values without checking it.
export const site = {
  name: "New Dewata Cafe",
  descriptor: "Seafood Restaurant & Bar",
  address:
    "Jl. Pantai Kedonganan No.1100, Kedonganan, Kec. Kuta, Kabupaten Badung, Bali 80361",
  phone: { local: "0819-9911-7551", intl: "+62 819 9911 7551", tel: "tel:+6281999117551" },
  whatsappNumber: "6281999117551",
  email: "newdewatacafebali@gmail.com",
  // Delivery orders. The listing name on GoFood is "New Dewata Bali".
  gofood: { name: "New Dewata Bali", url: "https://gofood.link/a/S58nACm", showInHero: false }, // hero button hidden for now (Weida, 2026-12-22)
  hours: { open: "10:00", close: "23:00" },
  mapsUrl: "https://maps.app.goo.gl/VY3VTxLD8ndKQjbY9",
  // TODO [TBD]: direct "write a review" link (GBP dashboard > Get more reviews, or search.google.com/local/writereview?placeid=<ChIJ id>). Until then the QR opens the Maps listing.
  reviewUrl: null as string | null,
  // Snapshot read on Google Maps 2026-12-16 (docs/reference/business-facts.md). Refresh at launch; never round up.
  google: { rating: 4.2, count: 73, snapshot: "2026-12-16" },
  payments: ["QRIS", "Visa", "Mastercard", "JCB", "Mandiri", "BRI"],
  plusCode: "65Q9+8W Kedonganan",
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=-8.761704,115.169840",
  embedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3943.258792549763!2d115.16984012622399!3d-8.761704400151762!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd2450030ecb33d%3A0x54c06969529a564b!2sNew%20Dewata%20Cafe!5e0!3m2!1sen!2sid!4v1796445080124!5m2!1sen!2sid",
  social: {
    instagram: "https://www.instagram.com/newdewatacafe_/",
    youtube: "https://www.youtube.com/@dewatacafe67",
    tiktok: "https://www.tiktok.com/@newdewatacafe",
    facebook: "https://www.facebook.com/newdewatacafebali",
    tripadvisor: null, // TODO [TBD]: find and claim the TripAdvisor listing
  },
} as const

/** Quick-chat link (the structured booking form arrives in Step 8). */
export function whatsappLink(message: string): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`
}
