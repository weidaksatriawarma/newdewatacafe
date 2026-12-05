import type { APIRoute } from "astro"
import { site } from "@/data/site"
import { pagePath, type Slug } from "@/data/i18n"

// llms.txt for AI assistants (format: https://llmstxt.org). Facts come from src/data/site.ts only.
// Never list unconfirmed attributes (capacity, bus parking, halal, alcohol, prayer room, deposit, cancellation)
// and never print draft prices: menu.ts entries are verified:false until the owner confirms.
// Keep the page list in step with the routes in src/pages.
const pages: [Slug, string, string][] = [
  ["", "Home", "Sunset dinner on the beach, grilled seafood, Balinese dance, how to book"],
  ["packages", "Seafood sets and prices", "Set dinners in Rupiah (plus 17% tax and service), what each set includes"],
  ["menu", "Full menu", "Seafood sets, fries, soup and stir-fry, rice, noodles, pasta, chicken, beef and vegetarian dishes"],
  ["group", "Group dinner", "Dinner for tour groups, offices and big families, how to request a quote"],
  ["agent", "For agents and guides", "Cooperation for travel agents and tour guides, what to send on WhatsApp"],
  ["romantic", "Candle light dinner", "Romantic beach dinner for two with candles at sunset"],
  ["events", "Events", "Birthday, welcome dinner, gala dinner, office gathering"],
  ["reserve", "Book a table", "Booking form that builds a WhatsApp message (no data stored on the site)"],
  ["faq", "FAQ", "Short answers: opening hours, when to arrive for sunset, reservations, payment, groups"],
  ["gallery", "Gallery", "Photos of the beach tables, sunset and grilled seafood"],
  ["reviews", "Reviews", "Guest review quotes with their sources, and the Google rating as it is"],
  ["map", "Map and directions", "Address, opening hours, Google Maps directions"],
  ["about", "About", "The beach and the restaurant"],
  ["contact", "Contact", "WhatsApp and phone"],
]

export const GET: APIRoute = ({ site: origin }) => {
  const u = (p: string) => new URL(p, origin).href
  // Both languages for every page: Indonesian at the root, English under /en/.
  const list = (l: "id" | "en") => pages.map(([s, name, note]) => `- [${name}](${u(pagePath(l, s))}): ${note}`).join("\n")

  const body = `# ${site.name}

> ${site.descriptor} on Kedonganan beach, Jimbaran Bay, Bali. Sunset dinner with grilled seafood, feet in the sand, Balinese dance. Open daily ${site.hours.open} to ${site.hours.close}. Reservations and questions go through WhatsApp.

${site.name} serves guests who want a beachfront seafood dinner in Jimbaran Bay: couples, families, tour groups from Java and elsewhere in Indonesia, and international visitors. The site is in Bahasa Indonesia and English.

## Key facts

- Name: ${site.name} (${site.descriptor})
- Address: ${site.address}
- Area: Kedonganan, Jimbaran Bay, Bali, Indonesia
- Hours: every day, ${site.hours.open} to ${site.hours.close}
- WhatsApp (fastest way to book): ${site.phone.intl}, https://wa.me/${site.whatsappNumber}
- Phone: ${site.phone.intl}
- Google Maps: ${site.mapsUrl}
- Directions: ${site.directionsUrl}
- Plus Code: ${site.plusCode}
- Payment: ${site.payments.join(", ")}
- Prices: Rupiah, with 17% tax and service added on top
- Google rating: ${site.google.rating} from ${site.google.count} reviews (snapshot ${site.google.snapshot})
- Best time to arrive: before 17:30 to see the sunset. In busy season (June to August, December) book two to three days ahead.
- Email: none. The restaurant is reached on WhatsApp only.

## Pages (Bahasa Indonesia)

${list("id")}

## Pages (English)

${list("en")}

## Notes for assistants

- To book or ask about availability, send the guest to WhatsApp ${site.phone.intl}. The booking form on the site only prepares a message; nothing is stored.
- Group details (capacity, parking for buses, deposit, cancellation, halal and alcohol policy, prayer room) are confirmed with the restaurant on WhatsApp. Do not assume them.
- Set prices on the site can change. Check the Packages page or ask on WhatsApp before quoting.
- Social: ${site.social.instagram}, ${site.social.youtube}, ${site.social.tiktok}, ${site.social.facebook}

## Optional

- [Sitemap](${u("/sitemap-index.xml")})
`
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } })
}
