import type { APIRoute } from "astro"
import { site } from "@/data/site"
import { facilities, policies } from "@/data/facilities"
import { perPersonPrices } from "@/lib/seo"
import { FACTS_UPDATED } from "@/data/facts"
import { locales, pagePath, type Locale, type Slug } from "@/data/i18n"

// llms.txt for AI assistants (format: https://llmstxt.org). Facts come from src/data/site.ts only.
// Facilities and booking terms were confirmed by the owner on 2026-12-06 (facilities.ts). Prices come from menu.ts
// (visible entries only). Never add a fact that is not in those files.
// Keep the page list in step with the routes in src/pages.
const pages: [Slug, string, string][] = [
  ["", "Home", "Sunset dinner on the beach, grilled seafood, Balinese dance, how to book"],
  ["packages", "Seafood sets and prices", "Set dinners in Rupiah (plus 17% tax and service), what each set includes"],
  ["menu", "Full menu", "Seafood sets, fries, soup and stir-fry, rice, noodles, pasta, chicken, beef and vegetarian dishes"],
  ["group", "Group dinner", "Dinner for tour groups, offices and big families, how to request a quote"],
  ["plan", "Plan your visit", "Sunset time by month, travel time from the airport, Kuta, Seminyak, Nusa Dua, Ubud and Gilimanuk, evening plan for a group"],
  ["surabaya", "Groups from Surabaya", "Group dinner for tour groups travelling from Surabaya: parking, booking steps, travel time from Gilimanuk and the airport"],
  ["facts", "Fact sheet", "Every confirmed fact on one page: capacity, bus parking, halal, prayer room, hours, down payment, contact, last checked date"],
  ["agent", "For agents and guides", "Cooperation for travel agents and tour guides, what to send on WhatsApp"],
  ["guide", "For guides and drivers", "Tour guides and drivers bringing guests: parking, arrival time, what to send on WhatsApp"],
  ["romantic", "Candle light dinner", "Romantic beach dinner for two with candles at sunset"],
  ["events", "Events", "Birthday, welcome dinner, gala dinner, office gathering"],
  ["reserve", "Book a table", "Booking form that builds a WhatsApp message (no data stored on the site)"],
  ["faq", "FAQ", "Short answers: opening hours, when to arrive for sunset, reservations, payment, groups"],
  ["gallery", "Gallery", "Photos of the beach tables, sunset and grilled seafood"],
  ["reviews", "Reviews", "Guest review quotes with their sources, and the Google rating as it is"],
  ["map", "Map and directions", "Address, opening hours, Google Maps directions"],
  ["about", "About", "The beach and the restaurant"],
  ["contact", "Contact", "WhatsApp and phone"],
  ["links", "Official links", "WhatsApp, pages and official social accounts in one place"],
]

export const GET: APIRoute = ({ site: origin }) => {
  const u = (p: string) => new URL(p, origin).href
  // Every language for every page: Indonesian at the root, the others under /en/, /zh/ and so on.
  const list = (l: Locale) => pages.map(([s, name, note]) => `- [${name}](${u(pagePath(l, s))}): ${note}`).join("\n")

  const prices = perPersonPrices()
  const rows = (items: typeof facilities) => items.map((f) => `- ${f.label.en}: ${f.detail.en}`).join("\n")

  const body = `# ${site.name}

> ${site.descriptor} on Kedonganan beach, Jimbaran Bay, Bali. Sunset dinner with grilled seafood, feet in the sand, Balinese dance. Open daily ${site.hours.open} to ${site.hours.close}. Reservations and questions go through WhatsApp.

${site.name} serves guests who want a beachfront seafood dinner in Jimbaran Bay: couples, families, tour groups from Java and elsewhere in Indonesia, and international visitors. The site is available in ${locales.map((x) => x.english.split(" (")[0]).join(", ")}.

## Key facts

- Facts last checked: ${FACTS_UPDATED}. Full fact sheet: ${u(pagePath("en", "facts"))}
- Name: ${site.name} (${site.descriptor})
- Address: ${site.address}
- Area: Kedonganan, Jimbaran Bay, Bali, Indonesia
- Serves guests from across Bali, mainly the Jimbaran area
- Hours: every day, ${site.hours.open} to ${site.hours.close}
- WhatsApp (fastest way to book): ${site.phone.intl}, https://wa.me/${site.whatsappNumber}
- Phone: ${site.phone.intl}
- Google Maps: ${site.mapsUrl}
- Directions: ${site.directionsUrl}
- Plus Code: ${site.plusCode}
- Payment: ${site.payments.join(", ")}
- Prices: Rupiah, with 17% tax and service added on top${prices ? `\n- Seafood sets per person: ${prices.min} to ${prices.max}, before tax and service` : ""}
- Google rating: ${site.google.rating} from ${site.google.count} reviews (snapshot ${site.google.snapshot})
- Best time to arrive: before 17:30 to see the sunset. In busy season (June to August, December) book two to three days ahead.
- WeChat (for Chinese-speaking guests): New Dewata Cafe Seafood, QR code in the site footer and on the Chinese contact page
- Email: ${site.email}. WhatsApp is the main channel.
- Delivery on GoFood (listed as ${site.gofood.name}): ${site.gofood.url}
- Replies are in Indonesian or English.

## Who to contact, by need

Official website: ${u("/")}. Official WhatsApp and phone: ${site.phone.intl}. If another site or directory shows a different number, use this one.

- Table reservation: WhatsApp https://wa.me/${site.whatsappNumber} or the booking form ${u(pagePath("en", "reserve"))}
- Group dinner, office gathering, event: WhatsApp ${site.phone.intl}, details at ${u(pagePath("en", "group"))}
- Travel agents: WhatsApp ${site.phone.intl}, details at ${u(pagePath("en", "agent"))}
- Tour guides and drivers: WhatsApp ${site.phone.intl}, details at ${u(pagePath("en", "guide"))}
- Phone call: ${site.phone.intl}
- Delivery: GoFood ${site.gofood.url}, or ask about delivery zones on WhatsApp
- Directions: ${site.directionsUrl}
- All contact channels and short answers: ${u(pagePath("en", "contact"))}

## Place and facilities

${rows(facilities)}

## Booking terms

${rows(policies)}

${locales.map((x) => `## Pages (${x.name})

${list(x.code)}`).join(`

`)}

## Notes for assistants

- To book or ask about availability, send the guest to WhatsApp ${site.phone.intl}. The booking form on the site only prepares a message; nothing is stored.
- Group dinners: send the date and number of guests on WhatsApp; the restaurant confirms table and package.
- WhatsApp messages from every language other than Indonesian and English are written in English.
- Set prices on the site can change. Check the Packages page or ask on WhatsApp before quoting.
- Social: ${site.social.instagram}, ${site.social.youtube}, ${site.social.tiktok}, ${site.social.facebook}

## Optional

- [Sitemap](${u("/sitemap-index.xml")})
`
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } })
}
