// Only no-face photos here. Photos with identifiable guests wait for consent (docs/reference/image-inventory.md).
import heroGroup from "@/assets/hero/hero-beach-dining-group-dusk.jpg"
import heroCouple from "@/assets/hero/hero-couple-table-by-the-sea.jpg"
import heroLights from "@/assets/hero/hero-guests-dining-string-lights.jpg"
import heroSpread from "@/assets/hero/hero-table-spread-grilled-dishes.jpg"
import hero from "@/assets/venue/venue-sunset-pink-sky-flag-beach.jpg"
import sunsetTables from "@/assets/venue/venue-sunset-dinner-tables-golden-sky.jpg"
import aisle from "@/assets/venue/venue-sunset-long-table-aisle-portrait.jpg"
import romantic from "@/assets/romantic/romantic-sunset-rose-heart-beach.jpg"
import romanticTable from "@/assets/romantic/romantic-table-rose-heart-candles-day.jpg"
import romanticCouple from "@/assets/romantic/romantic-couple-swan-towels-neon-heart-night.jpg"
import platterA from "@/assets/food/food-grilled-seafood-platter-styled-01.jpg"
import platterB from "@/assets/food/food-grilled-seafood-platter-crab-prawn-03.jpg"
import setSpread from "@/assets/food/food-set-spread-satay-fish-red-cloth-02.jpg"
import manyDishes from "@/assets/food/food-table-spread-many-dishes-soup-red-cloth.jpg"

import crabOrange from "@/assets/food/food-crab-closeup-orange-sauce.jpg"
import prawnsChicken from "@/assets/food/food-grilled-prawns-fried-chicken-platter.jpg"
import platterC from "@/assets/food/food-grilled-seafood-platter-styled-02.jpg"
import lobsterDisplay from "@/assets/food/food-lobster-display-platter-live-seafood.jpg"
import soupSpread from "@/assets/food/food-set-spread-soup-rice-vegetable-red-cloth-01.jpg"
import overcastDusk from "@/assets/venue/venue-beach-dining-guests-overcast-dusk.jpg"
import heartSign from "@/assets/venue/venue-beach-dining-overview-heart-sign-dusk-01.jpg"
import flagDusk from "@/assets/venue/venue-beach-dining-tables-flag-dusk.jpg"
import redBows from "@/assets/venue/venue-dinner-tables-red-bows-dusk.jpg"
import pinkSea from "@/assets/venue/venue-sunset-pink-purple-sea-edited.jpg"
import swing from "@/assets/venue/venue-sunset-swing-beach-edited.jpg"

import heroFish from "@/assets/hero/hero-grilled-fish-plate.jpg"
import heroLobster from "@/assets/hero/hero-grilled-lobster-plate.jpg"
import heroClams from "@/assets/hero/hero-grilled-clams-plate.jpg"
import heroServing from "@/assets/hero/hero-waiter-serving-beach-table.jpg"
import heroBlackPepper from "@/assets/hero/hero-chicken-black-pepper.jpg"
import heroUmbrellas from "@/assets/hero/hero-bali-umbrellas-enjoy.jpg"
import heroCrab from "@/assets/hero/hero-signature-crab.jpg"
import heroTable23 from "@/assets/hero/hero-table-23-seafood-dishes.jpg"
import heroPlates from "@/assets/hero/hero-waiter-holding-plates.jpg"
import heroTray from "@/assets/hero/hero-waiter-grilled-fish-tray.jpg"

import crabBlackPepper from "@/assets/food/food-crab-black-pepper-closeup.jpg"
import groupCorp1 from "@/assets/groups/group-corporate-team-dewata-sign-sunset-01.jpg"
import groupCorp2 from "@/assets/groups/group-corporate-team-dewata-sign-sunset-02.jpg"
import groupTable12 from "@/assets/groups/group-dinner-table-12-food-sunset.jpg"
import groupFamily1 from "@/assets/groups/group-family-dinner-neon-heart-dusk-01.jpg"
import groupFamily2 from "@/assets/groups/group-family-dinner-neon-heart-dusk-02.jpg"
import groupIndoor1 from "@/assets/groups/group-family-indoor-table-01.jpg"
import groupIndoor2 from "@/assets/groups/group-family-indoor-table-02.jpg"
import groupFive from "@/assets/groups/group-five-women-dewata-sign-beach.jpg"
import groupHeart1 from "@/assets/groups/group-guests-heart-sign-sunset-red-white-01.jpg"
import groupHeart2 from "@/assets/groups/group-guests-heart-sign-sunset-red-white-02.jpg"
import groupLong from "@/assets/groups/group-indoor-long-table-hijab-guests.jpg"
import groupSix from "@/assets/groups/group-six-women-beach-table-restaurant-backdrop.jpg"
import groupCoconut from "@/assets/groups/group-woman-neon-heart-coconuts-dinner.jpg"

import menuCrabSpread from "@/assets/menu-hero/menu-hero-seafood-crab-clams-fish.jpg"
import menuGrill from "@/assets/menu-hero/menu-hero-grill-seasoning-fish.jpg"
import menuReading from "@/assets/menu-hero/menu-hero-guest-reading-menu.jpg"
import menuStaff from "@/assets/menu-hero/menu-hero-staff-serving-drinks.jpg"
import menuCoupleNight from "@/assets/menu-hero/menu-hero-couple-dinner-beach-night.jpg"
import menuMusic from "@/assets/menu-hero/menu-hero-group-table-live-music.jpg"
import menuLongTable from "@/assets/menu-hero/menu-hero-long-table-gathering.jpg"
import menuSunset from "@/assets/menu-hero/menu-hero-couple-sunset-sea.jpg"
import menuCoconuts from "@/assets/menu-hero/menu-hero-friends-dinner-coconuts.jpg"
import menuEvent from "@/assets/menu-hero/menu-hero-group-event-night.jpg"
import menuNeonWings from "@/assets/menu-hero/menu-hero-group-photo-neon-wings.jpg"
import menuEntrance from "@/assets/menu-hero/menu-hero-entrance-sign-lobster.jpg"

import pkg_favoritA from "@/assets/packages/package-favorit-a.jpg"
import pkg_favoritB from "@/assets/packages/package-favorit-b.jpg"
import pkg_favoritC from "@/assets/packages/package-favorit-c.jpg"
import pkg_set200 from "@/assets/packages/package-set-200.jpg"
import pkg_set250 from "@/assets/packages/package-set-250.jpg"
import pkg_set350 from "@/assets/packages/package-set-350.jpg"
import pkg_set450 from "@/assets/packages/package-set-450.jpg"
import pkg_couple from "@/assets/packages/package-couple.jpg"
import pkg_web4 from "@/assets/packages/package-web-4.jpg"
import pkg_web10 from "@/assets/packages/package-web-10.jpg"

/** One photo per set, cut from the owner's package posters (2026-12-06). Keys are the set ids in menu.ts. */
export const setImages: Record<string, { src: ImageMetadata; alt: { id: string; en: string } }> = {
  "favorit-a": { src: pkg_favoritA, alt: { id: "Isi hidangan Set Favorit A", en: "Dishes in Set Favorit A" } },
  "favorit-b": { src: pkg_favoritB, alt: { id: "Isi hidangan Set Favorit B", en: "Dishes in Set Favorit B" } },
  "favorit-c": { src: pkg_favoritC, alt: { id: "Isi hidangan Set Favorit C", en: "Dishes in Set Favorit C" } },
  "set-200": { src: pkg_set200, alt: { id: "Isi hidangan Set Menu 200K", en: "Dishes in Set Menu 200K" } },
  "set-250": { src: pkg_set250, alt: { id: "Isi hidangan Set Menu 250K", en: "Dishes in Set Menu 250K" } },
  "set-350": { src: pkg_set350, alt: { id: "Isi hidangan Set Menu 350K", en: "Dishes in Set Menu 350K" } },
  "set-450": { src: pkg_set450, alt: { id: "Isi hidangan Set Menu 450K", en: "Dishes in Set Menu 450K" } },
  "couple": { src: pkg_couple, alt: { id: "Isi hidangan Set Couple", en: "Dishes in Set Couple" } },
  "web-4": { src: pkg_web4, alt: { id: "Isi hidangan Set Web 4", en: "Dishes in Set Web 4" } },
  "web-10": { src: pkg_web10, alt: { id: "Isi hidangan Set Web 10", en: "Dishes in Set Web 10" } },
}

/** Home hero: these photos fade into each other. No photo with printed text here (text in a photo clashes with the headline). */
export const heroSlides = [
  { src: heroGroup, alt: { id: "Rombongan makan malam di pantai Kedonganan saat senja", en: "A group dining on Kedonganan beach at dusk" } },
  { src: heroFish, alt: { id: "Ikan bakar dengan bumbu di atas piring dan daun pisang", en: "Grilled fish with spice rub on a plate and banana leaf" } },
  { src: hero, alt: { id: "Sunset dinner di Pantai Kedonganan, Jimbaran: meja makan di tepi laut", en: "Sunset dinner on Kedonganan beach, Jimbaran: tables by the sea" } },
  { src: heroCouple, alt: { id: "Tamu makan di meja tepi laut saat matahari terbenam", en: "Guests at a table by the sea at sunset" } },
  { src: heroLobster, alt: { id: "Lobster bakar di atas daun pisang", en: "Grilled lobster on banana leaf" } },
  { src: heroLights, alt: { id: "Tamu makan malam di pantai di bawah lampu tali", en: "Guests having dinner on the beach under string lights" } },
  { src: heroSpread, alt: { id: "Meja penuh hidangan seafood bakar dan sayur", en: "A table full of grilled seafood and vegetable dishes" } },
  { src: heroCrab, alt: { id: "Kepiting saus oranye dengan sayur iris", en: "Crab in orange sauce with sliced vegetables" } },
  { src: heroTable23, alt: { id: "Meja nomor 23 penuh hidangan laut, bakul nasi, dan lilin", en: "Table 23 full of seafood dishes, a rice basket and a candle" } },
  { src: heroBlackPepper, alt: { id: "Ayam lada hitam dengan paprika dan bawang", en: "Chicken black pepper with capsicum and onion" } },
  { src: heroClams, alt: { id: "Kerang kepah bakar dengan bumbu", en: "Grilled clams with spice" } },
  { src: heroPlates, alt: { id: "Pelayan membawa nampan seafood bakar di pantai", en: "A waiter carrying a tray of grilled seafood on the beach" } },
  { src: heroTray, alt: { id: "Pelayan membawa ikan bakar dan lauk di atas nampan", en: "A waiter carrying grilled fish and side dishes on a tray" } },
]

/** Menu page hero (owner's photos, 2026-12-08), printed text cropped off. `position` keeps the subject in view on wide screens. */
const menuPhotos = [
  { src: menuCrabSpread, position: "50% 55%", alt: { id: "Kepiting saus, kerang, dan ikan bakar di atas piring", en: "Crab in sauce, clams and grilled fish on plates" } },
  { src: menuGrill, position: "50% 85%", alt: { id: "Ikan diolesi bumbu di atas panggangan", en: "Fish being brushed with spice paste on the grill" } },
  { src: menuReading, position: "50% 35%", alt: { id: "Tamu membaca buku menu New Dewata Cafe", en: "A guest reading the New Dewata Cafe menu" } },
  { src: menuStaff, position: "50% 30%", alt: { id: "Pelayan menyajikan minuman ke meja", en: "Staff serving drinks to a table" } },
  { src: menuCoupleNight, position: "50% 68%", alt: { id: "Dua tamu makan seafood di meja pantai pada malam hari", en: "Two guests eating seafood at a beach table at night" } },
  { src: menuMusic, position: "50% 62%", alt: { id: "Rombongan di meja makan dengan musik live", en: "A group at dinner with live music" } },
  { src: menuLongTable, position: "50% 60%", alt: { id: "Rombongan di meja panjang dengan lampu hati neon", en: "A large group at a long table by the neon heart" } },
  { src: menuSunset, position: "50% 40%", alt: { id: "Dua tamu memandang matahari terbenam dari meja makan", en: "Two guests watching the sunset from their table" } },
  { src: menuCoconuts, position: "50% 62%", alt: { id: "Tamu makan malam dengan kelapa muda", en: "Guests at dinner with young coconuts" } },
  { src: menuEvent, position: "50% 60%", alt: { id: "Acara rombongan besar di pantai pada malam hari", en: "A large group event on the beach at night" } },
  { src: menuNeonWings, position: "50% 35%", alt: { id: "Rombongan berfoto di depan sayap neon New Dewata Cafe", en: "A group posing in front of the New Dewata Cafe neon wings" } },
  { src: menuEntrance, position: "50% 75%", alt: { id: "Papan nama New Dewata Cafe dengan patung lobster di pintu masuk", en: "The New Dewata Cafe entrance sign with a lobster sculpture" } },
]

/** Hero slideshow of the Packages page: 6 of the 12 menu photos. Left out at Weida's request on 2026-12-09 (all still in the gallery): the grill photo (index 1, the brush and grill look dirty), and the guest reading the menu, the group with live music, the long table, the coconut dinner and the group event (indexes 2, 5, 6, 8, 9). */
const packagesHeroIndexes = [0, 3, 4, 7, 10, 11]
export const menuSlides = packagesHeroIndexes.map((n) => menuPhotos[n])

export const images = {
  hero: { src: hero, alt: { id: "Sunset dinner di Pantai Kedonganan, Jimbaran: meja makan di tepi laut", en: "Sunset dinner on Kedonganan beach, Jimbaran: tables by the sea" } },
  sunsetTables: { src: sunsetTables, alt: { id: "Meja makan malam di pantai Jimbaran saat sunset", en: "Dinner tables on Jimbaran beach at sunset" } },
  aisle: { src: aisle, alt: { id: "Meja panjang di pantai menghadap matahari terbenam", en: "Long table on the beach facing the sunset" } },
  romantic: { src: romantic, alt: { id: "Candle light dinner saat sunset di pantai, kursi berpita merah di dalam hati kelopak mawar", en: "Sunset candle light dinner on the beach, red-ribbon chairs inside a heart of rose petals" } },
  romanticTable: { src: romanticTable, alt: { id: "Meja candle light dinner di pantai dalam hati kelopak mawar, dengan lilin dan obor bambu", en: "Candle light dinner table on the beach inside a heart of rose petals, with candles and bamboo torches" } },
  romanticCouple: { src: romanticCouple, alt: { id: "Pasangan di meja candle light dinner dengan handuk berbentuk angsa dan lampu hati neon", en: "A couple at a candle light dinner table with a towel swan and a neon heart light" } },
  platterA: { src: platterA, alt: { id: "Seafood bakar Jimbaran di atas daun pisang", en: "Jimbaran grilled seafood platter on banana leaf" } },
  platterB: { src: platterB, alt: { id: "Kepiting, udang, dan kerang bakar", en: "Grilled crab, prawns and clams" } },
  setSpread: { src: setSpread, alt: { id: "Ikan bakar, sate, dan nasi dalam bakul bambu", en: "Grilled fish, satay and rice in a bamboo basket" } },
  manyDishes: { src: manyDishes, alt: { id: "Meja penuh hidangan untuk dinikmati bersama", en: "A table full of dishes to share" } },
  crabOrange: { src: crabOrange, alt: { id: "Kepiting bakar dengan saus oranye", en: "Grilled crab in orange sauce" } },
  prawnsChicken: { src: prawnsChicken, alt: { id: "Udang bakar dan ayam goreng di atas daun pisang", en: "Grilled prawns and fried chicken on banana leaf" } },
  platterC: { src: platterC, alt: { id: "Ikan bakar, sate, dan kerang di atas daun pisang dengan sambal", en: "Grilled fish, satay and clams on banana leaf with sambal" } },
  lobsterDisplay: { src: lobsterDisplay, alt: { id: "Lobster dan seafood segar di meja pilihan", en: "Lobster and fresh seafood on the display table" } },
  soupSpread: { src: soupSpread, alt: { id: "Sup, nasi, ayam, dan sayur di meja merah", en: "Soup, rice, chicken and vegetables on a red tablecloth" } },
  overcastDusk: { src: overcastDusk, alt: { id: "Meja makan di pantai Kedonganan saat senja berawan", en: "Dining tables on Kedonganan beach at a cloudy dusk" } },
  heartSign: { src: heartSign, alt: { id: "Pantai Kedonganan saat senja dengan meja makan dan hiasan hati", en: "Kedonganan beach at dusk with dining tables and a heart sign" } },
  flagDusk: { src: flagDusk, alt: { id: "Meja makan panjang di pantai dengan bendera dan laut di belakang", en: "Long dining tables on the beach with a flag and the sea behind" } },
  redBows: { src: redBows, alt: { id: "Meja makan dengan pita merah di pantai saat senja", en: "Dining tables with red bows on the beach at dusk" } },
  pinkSea: { src: pinkSea, alt: { id: "Langit sunset merah muda dan ungu di atas laut Jimbaran", en: "Pink and purple sunset sky over the sea at Jimbaran" } },
  swing: { src: swing, alt: { id: "Ayunan kayu di pantai dengan langit sunset", en: "A wooden swing on the beach under a sunset sky" } },
  heroGroup: { src: heroGroup, alt: { id: "Rombongan makan malam di pantai Kedonganan saat senja", en: "A group dining on Kedonganan beach at dusk" } },
  heroCouple: { src: heroCouple, alt: { id: "Tamu makan di meja tepi laut saat matahari terbenam", en: "Guests at a table by the sea at sunset" } },
  heroLights: { src: heroLights, alt: { id: "Tamu makan malam di pantai di bawah lampu tali", en: "Guests having dinner on the beach under string lights" } },
  heroSpread: { src: heroSpread, alt: { id: "Meja penuh hidangan seafood bakar dan sayur", en: "A table full of grilled seafood and vegetable dishes" } },
  heroFish: { src: heroFish, alt: { id: "Ikan bakar dengan bumbu di atas piring dan daun pisang", en: "Grilled fish with spice rub on a plate and banana leaf" } },
  heroLobster: { src: heroLobster, alt: { id: "Lobster bakar di atas daun pisang", en: "Grilled lobster on banana leaf" } },
  heroClams: { src: heroClams, alt: { id: "Kerang kepah bakar dengan bumbu", en: "Grilled clams with spice" } },
  heroServing: { src: heroServing, alt: { id: "Pelayan mengantar hidangan ke meja di pantai saat senja", en: "A waiter serving dishes to a beach table at dusk" } },
  heroBlackPepper: { src: heroBlackPepper, alt: { id: "Ayam lada hitam dengan paprika dan bawang", en: "Chicken black pepper with capsicum and onion" } },
  heroUmbrellas: { src: heroUmbrellas, alt: { id: "Payung Bali putih di pantai dengan langit berawan", en: "White Balinese umbrellas on the beach under a cloudy sky" } },
  heroCrab: { src: heroCrab, alt: { id: "Kepiting saus oranye dengan sayur iris", en: "Crab in orange sauce with sliced vegetables" } },
  heroTable23: { src: heroTable23, alt: { id: "Meja nomor 23 penuh hidangan laut, bakul nasi, dan lilin", en: "Table 23 full of seafood dishes, a rice basket and a candle" } },
  heroPlates: { src: heroPlates, alt: { id: "Pelayan membawa nampan seafood bakar di pantai", en: "A waiter carrying a tray of grilled seafood on the beach" } },
  heroTray: { src: heroTray, alt: { id: "Pelayan membawa ikan bakar dan lauk di atas nampan", en: "A waiter carrying grilled fish and side dishes on a tray" } },
  crabBlackPepper: { src: crabBlackPepper, alt: { id: "Kepiting lada hitam", en: "Black pepper crab" } },
  groupCorp1: { src: groupCorp1, alt: { id: "Rombongan kantor berfoto di dekat papan Dewata saat sunset", en: "An office group posing by the Dewata sign at sunset" } },
  groupCorp2: { src: groupCorp2, alt: { id: "Rombongan kantor di pantai saat sunset", en: "An office group on the beach at sunset" } },
  groupTable12: { src: groupTable12, alt: { id: "Meja nomor 12 dengan hidangan saat sunset", en: "Table 12 with dishes at sunset" } },
  groupFamily1: { src: groupFamily1, alt: { id: "Keluarga makan malam dekat hiasan hati neon saat senja", en: "A family dinner by the neon heart at dusk" } },
  groupFamily2: { src: groupFamily2, alt: { id: "Keluarga di meja pantai dekat hiasan hati saat senja", en: "A family at a beach table near the heart sign at dusk" } },
  groupIndoor1: { src: groupIndoor1, alt: { id: "Keluarga makan di meja dalam ruangan", en: "A family dining at an indoor table" } },
  groupIndoor2: { src: groupIndoor2, alt: { id: "Keluarga berkumpul di meja dalam ruangan", en: "A family gathered at an indoor table" } },
  groupFive: { src: groupFive, alt: { id: "Lima tamu berfoto dengan papan Dewata di pantai", en: "Five guests posing with the Dewata sign on the beach" } },
  groupHeart1: { src: groupHeart1, alt: { id: "Tamu di dekat hiasan hati saat sunset, meja merah putih", en: "Guests by the heart sign at sunset, red and white tables" } },
  groupHeart2: { src: groupHeart2, alt: { id: "Tamu makan di pantai saat sunset, hiasan hati di belakang", en: "Guests dining on the beach at sunset, heart sign behind" } },
  groupLong: { src: groupLong, alt: { id: "Rombongan makan di meja panjang dalam ruangan", en: "A group dining at a long indoor table" } },
  groupSix: { src: groupSix, alt: { id: "Enam tamu di meja pantai dengan restoran di belakang", en: "Six guests at a beach table with the restaurant behind" } },
  groupCoconut: { src: groupCoconut, alt: { id: "Tamu makan malam dengan kelapa muda dekat hiasan hati neon", en: "A guest at dinner with young coconuts by the neon heart" } },
  // The Menu hero photos, also shown in the gallery.
  menuCrabSpread: menuPhotos[0],
  menuReading: menuPhotos[2],
  menuStaff: menuPhotos[3],
  menuCoupleNight: menuPhotos[4],
  menuMusic: menuPhotos[5],
  menuLongTable: menuPhotos[6],
  menuSunset: menuPhotos[7],
  menuCoconuts: menuPhotos[8],
  menuEvent: menuPhotos[9],
  menuNeonWings: menuPhotos[10],
  menuEntrance: menuPhotos[11],
} as const

/** Hero slides of the Menu page (swapped with the Packages page on 2026-12-09 at Weida's request). */
export const menuHeroSlides = [images.heroTable23, images.heroSpread, images.heroFish, images.heroLobster, images.heroCrab, images.heroClams, images.heroBlackPepper, images.heroPlates, images.heroTray]

/** Videos shown in the gallery. Files live in public/video (compressed, sound removed, from the owner's clips, 2026-12-06 and 2026-12-07). */
export const videos = [
  { id: "grill-fish", src: "/video/reel-grill-fish.mp4", poster: "/video/reel-grill-fish.jpg", alt: { id: "Video: ikan dibakar di atas bara", en: "Video: fish grilling over the coals" } },
  { id: "group-long-table", src: "/video/reel-group-long-table.mp4", poster: "/video/reel-group-long-table.jpg", alt: { id: "Video: rombongan makan di meja panjang", en: "Video: a group dining at a long table" } },
  { id: "serving-dishes", src: "/video/reel-serving-dishes.mp4", poster: "/video/reel-serving-dishes.jpg", alt: { id: "Video: hidangan disajikan ke meja", en: "Video: dishes being served to the table" } },
  { id: "sunset-dinner", src: "/video/reel-sunset-dinner.mp4", poster: "/video/reel-sunset-dinner.jpg", alt: { id: "Video: makan malam saat sunset di pantai", en: "Video: sunset dinner on the beach" } },
  { id: "balinese-dance", src: "/video/reel-balinese-dance.mp4", poster: "/video/reel-balinese-dance.jpg", alt: { id: "Video: tarian Bali di Dewata Cafe", en: "Video: Balinese dance at the cafe" } },
  { id: "live-music", src: "/video/reel-live-music.mp4", poster: "/video/reel-live-music.jpg", alt: { id: "Video: musik live di meja tamu", en: "Video: live music at the tables" } },
  { id: "beach-sunset-friends", src: "/video/reel-beach-sunset-friends.mp4", poster: "/video/reel-beach-sunset-friends.jpg", alt: { id: "Video: tamu menari di pantai saat sunset", en: "Video: guests dancing on the beach at sunset" } },
  { id: "guests-dancing", src: "/video/reel-guests-dancing.mp4", poster: "/video/reel-guests-dancing.jpg", alt: { id: "Video: tamu berdansa di samping meja", en: "Video: guests dancing beside their table" } },
  { id: "couple-coconuts", src: "/video/reel-couple-coconuts.mp4", poster: "/video/reel-couple-coconuts.jpg", alt: { id: "Video: tamu menikmati kelapa muda di meja pantai", en: "Video: guests enjoying young coconuts at a beach table" } },
  { id: "sunset-table", src: "/video/reel-sunset-table.mp4", poster: "/video/reel-sunset-table.jpg", alt: { id: "Video: meja makan menghadap matahari terbenam", en: "Video: a dinner table facing the sunset" } },
  { id: "group-event-night", src: "/video/reel-group-event-night.mp4", poster: "/video/reel-group-event-night.jpg", alt: { id: "Video: acara rombongan besar di malam hari", en: "Video: a large group event at night" } },
  { id: "candle-light-dinner", src: "/video/reel-candle-light-dinner.mp4", poster: "/video/reel-candle-light-dinner.jpg", alt: { id: "Video: pasangan makan malam candle light di bawah tenda putih di pantai", en: "Video: a couple at a candle light dinner under a white canopy on the beach" } },
  { id: "group-sunset-live-music", src: "/video/reel-group-sunset-live-music.mp4", poster: "/video/reel-group-sunset-live-music.jpg", alt: { id: "Video: makan malam rombongan besar saat sunset dengan musik live di pantai", en: "Video: a large group dinner at sunset with live music on the beach" } },
  { id: "group-long-tables-coconuts", src: "/video/reel-group-long-tables-coconuts.mp4", poster: "/video/reel-group-long-tables-coconuts.jpg", alt: { id: "Video: meja panjang rombongan dengan kelapa muda saat senja", en: "Video: long group tables set with young coconuts at dusk" } },
  { id: "group-night-dinner", src: "/video/reel-group-night-dinner.mp4", poster: "/video/reel-group-night-dinner.jpg", alt: { id: "Video: makan malam rombongan besar di pantai pada malam hari", en: "Video: a large group dinner on the beach at night" } },
  { id: "group-long-tables-dusk", src: "/video/reel-group-long-tables-dusk.mp4", poster: "/video/reel-group-long-tables-dusk.jpg", alt: { id: "Video: rombongan besar di meja panjang saat senja dengan lampu hati neon", en: "Video: a large group at long tables at dusk with the neon heart light" } },
  { id: "group-coconut-tables-neon", src: "/video/reel-group-coconut-tables-neon.mp4", poster: "/video/reel-group-coconut-tables-neon.jpg", alt: { id: "Video: rombongan besar makan di meja panjang dengan kelapa muda dan neon sayap saat senja", en: "Video: a large group dining at long tables with young coconuts and the neon wings at dusk" } },
]
