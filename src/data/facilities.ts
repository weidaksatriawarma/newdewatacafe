// Place & facilities, confirmed by the owner on 2026-12-06 (docs/reference/business-facts.md §F).
// Not published: accessibility (owner said "tangga only", i.e. stairs only; no wheelchair claim).
type L = { id: string; en: string }
export type Facility = { icon: string; label: L; detail: L }

export const facilities: Facility[] = [
  { icon: "capacity", label: { id: "Kapasitas", en: "Capacity" }, detail: { id: "Sampai 800 tamu", en: "Up to 800 guests" } },
  { icon: "bus", label: { id: "Parkir bus", en: "Bus parking" }, detail: { id: "20 bus besar", en: "20 large buses" } },
  { icon: "car", label: { id: "Parkir mobil", en: "Car parking" }, detail: { id: "Lebih dari 100 mobil", en: "100+ cars" } },
  { icon: "toilet", label: { id: "Toilet", en: "Toilets" }, detail: { id: "11 toilet", en: "11 toilets" } },
  { icon: "prayer", label: { id: "Musala", en: "Prayer room" }, detail: { id: "Tersedia", en: "Available" } },
  { icon: "halal", label: { id: "Halal", en: "Halal" }, detail: { id: "Menu halal", en: "Halal menu" } },
  { icon: "bar", label: { id: "Bar", en: "Bar" }, detail: { id: "Bir, wine, dan cocktail", en: "Beer, wine and cocktails" } },
  { icon: "wifi", label: { id: "Wi-Fi", en: "Wi-Fi" }, detail: { id: "Tersedia", en: "Available" } },
  { icon: "beach", label: { id: "Meja di pantai", en: "Beach tables" }, detail: { id: "Makan di atas pasir", en: "Dine on the sand" } },
  { icon: "indoor", label: { id: "Ruang dekat pantai", en: "Room by the beach" }, detail: { id: "Ruangan, dekat laut", en: "Indoor, close to the sea" } },
  { icon: "group", label: { id: "Area rombongan", en: "Group areas" }, detail: { id: "Di pantai dan di dalam ruangan", en: "On the beach and indoors" } },
  { icon: "dance", label: { id: "Tarian Bali", en: "Balinese dance" }, detail: { id: "Setiap hari, pukul 19.00 WITA", en: "Every day at 7:00 PM (WITA)" } },
  { icon: "kitchen", label: { id: "Dapur tutup", en: "Kitchen closes" }, detail: { id: "Pukul 23.00", en: "11:00 PM" } },
  { icon: "baby", label: { id: "Kursi bayi", en: "Baby chairs" }, detail: { id: "Tersedia", en: "Available" } },
  { icon: "stairs", label: { id: "Akses", en: "Access" }, detail: { id: "Hanya lewat tangga", en: "Stairs only" } },
  { icon: "pet", label: { id: "Hewan peliharaan", en: "Pets" }, detail: { id: "Boleh", en: "Welcome" } },
]

// Booking terms and delivery, confirmed by the owner on 2026-12-06 (business-facts.md §F).
export const policies: Facility[] = [
  { icon: "deposit", label: { id: "Uang muka", en: "Down payment" }, detail: { id: "50% saat reservasi", en: "50% when you book" } },
  { icon: "cancel", label: { id: "Batal atau ganti jadwal", en: "Cancel or reschedule" }, detail: { id: "Paling lambat 1 hari sebelumnya, lewat WhatsApp", en: "At least 1 day before, on WhatsApp" } },
  { icon: "outside", label: { id: "Kue dan camilan dari luar", en: "Outside cake and snacks" }, detail: { id: "Boleh. Minuman dari luar dikenakan biaya", en: "Welcome. Outside drinks carry a charge" } },
  { icon: "decor", label: { id: "Dekorasi ulang tahun", en: "Birthday decoration" }, detail: { id: "Diatur lewat WhatsApp", en: "Arranged on WhatsApp" } },
  { icon: "delivery", label: { id: "Pesan antar", en: "Delivery" }, detail: { id: "Bisa ke area tertentu, ongkos kirim sesuai area", en: "Available in selected zones, fee depends on the area" } },
  { icon: "driver", label: { id: "Lewat Gojek atau driver online", en: "Via Gojek or an online driver" }, detail: { id: "Pesan lewat WhatsApp, kirim pakai driver Anda", en: "Order on WhatsApp, send with your driver" } },
]
