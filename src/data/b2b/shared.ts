// Shared types and numbers for the trade and answer pages (/agent, /guide, /plan, /surabaya, /facts) in the six added languages.
// Text per language lives in src/data/b2b/<code>.ts. Facts come only from docs/reference/ (see partner.ts, visit.ts, facts.ts headers).

export type PartnerPage = {
  seo: { title: string; description: string }
  title: string
  sub: string
  cta: string
  factsTitle: string
  facts: [string, string][]
  stepsTitle: string
  steps: string[]
  sendTitle: string
  send: string[]
  sendNote: string
  promiseTitle: string
  promise: string[]
  termsTitle: string
  termsText: string
  priceCta: string
  faqTitle: string
  faq: [string, string][]
  otherTitle: string
  otherCta: string
}

export type Section = { title: string; note?: string; kind: "table" | "steps" | "price"; rows?: [string, string][]; steps?: string[] }
export type VisitPage = {
  seo: { title: string; description: string }
  label: string
  title: string
  sub: string
  cta: string
  wa: string
  sections: Section[]
  price: (min: string, max: string) => string
  priceCta: string
  faq: [string, string][]
}

export type FactsText = {
  seo: { title: string; description: string }
  title: string
  sub: string
  updated: string
  idTitle: string
  labels: { name: string; type: string; address: string; hours: string; whatsapp: string; phone: string; map: string; plus: string; area: string; languages: string; payment: string; price: string; rating: string }
  values: { type: string; area: string; languages: string; price: (min: string, max: string) => string; rating: (r: number, n: number, d: string) => string }
  placeTitle: string
  termsTitle: string
  termsExtra: [string, string][]
  askTitle: string
  askCta: string
}

/** One language's text for the trade and answer pages. The WhatsApp prefill (`wa`) is added from English: the team reads Indonesian and English. */
export type B2B = { agent: PartnerPage; guide: PartnerPage; plan: Omit<VisitPage, "wa">; surabaya: Omit<VisitPage, "wa">; facts: FactsText }

/** Sunset in Jimbaran on the 15th of each month, WITA (NOAA formula, +/- 2 minutes). Calculated 2026-12-16. */
export const SUNSET = ["18:45", "18:45", "18:34", "18:17", "18:07", "18:08", "18:15", "18:19", "18:16", "18:13", "18:19", "18:33"]
export const sunsetRows = (months: string[]): [string, string][] => months.map((m, i) => [m, SUNSET[i]])
