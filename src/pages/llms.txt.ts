import type { APIRoute } from "astro"
import { site } from "@/data/site"

// Short, factual summary for AI assistants. Facts come from src/data/site.ts only.
export const GET: APIRoute = ({ site: origin }) => {
  const u = (p: string) => new URL(p, origin).href
  const body = `# ${site.name}

> ${site.descriptor} on the beach at Kedonganan, Jimbaran Bay, Bali. Sunset dinner, grilled seafood, Balinese dance. Bookings via WhatsApp.

- Address: ${site.address}
- Hours: daily ${site.hours.open}-${site.hours.close}
- WhatsApp: ${site.phone.intl} (https://wa.me/${site.whatsappNumber})
- Map: ${site.mapsUrl}
- Languages: Bahasa Indonesia, English

## Pages
- [Packages and prices (Rupiah, +17% tax and service)](${u("/en/packages/")})
- [Group dinner](${u("/en/group/")})
- [Book on WhatsApp](${u("/en/reserve/")})
- [Reviews](${u("/en/reviews/")})
- [Map and directions](${u("/en/map/")})
- [Indonesian home](${u("/")})
`
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } })
}
