// Only no-face photos here. Photos with identifiable guests wait for consent (docs/reference/image-inventory.md).
import hero from "@/assets/venue/venue-sunset-pink-sky-flag-beach.jpg"
import sunsetTables from "@/assets/venue/venue-sunset-dinner-tables-golden-sky.jpg"
import aisle from "@/assets/venue/venue-sunset-long-table-aisle-portrait.jpg"
import romantic from "@/assets/romantic/romantic-table-neon-heart-candle-night.jpg"
import platterA from "@/assets/food/food-grilled-seafood-platter-styled-01.jpg"
import platterB from "@/assets/food/food-grilled-seafood-platter-crab-prawn-03.jpg"
import setSpread from "@/assets/food/food-set-spread-satay-fish-red-cloth-02.jpg"
import manyDishes from "@/assets/food/food-table-spread-many-dishes-soup-red-cloth.jpg"

export const images = {
  hero: { src: hero, alt: { id: "Sunset dinner di Pantai Kedonganan, Jimbaran: meja makan di tepi laut", en: "Sunset dinner on Kedonganan beach, Jimbaran: tables by the sea" } },
  sunsetTables: { src: sunsetTables, alt: { id: "Meja makan malam di pantai Jimbaran saat sunset", en: "Dinner tables on Jimbaran beach at sunset" } },
  aisle: { src: aisle, alt: { id: "Meja panjang di pantai menghadap matahari terbenam", en: "Long table on the beach facing the sunset" } },
  romantic: { src: romantic, alt: { id: "Candle light dinner berdua di pantai, dengan lilin dan lampu hati", en: "Candle light dinner for two on the beach, with candle and heart light" } },
  platterA: { src: platterA, alt: { id: "Seafood bakar Jimbaran di atas daun pisang", en: "Jimbaran grilled seafood platter on banana leaf" } },
  platterB: { src: platterB, alt: { id: "Kepiting, udang, dan kerang bakar", en: "Grilled crab, prawns and clams" } },
  setSpread: { src: setSpread, alt: { id: "Ikan bakar, sate, dan nasi dalam bakul bambu", en: "Grilled fish, satay and rice in a bamboo basket" } },
  manyDishes: { src: manyDishes, alt: { id: "Meja penuh hidangan untuk dinikmati bersama", en: "A table full of dishes to share" } },
} as const
