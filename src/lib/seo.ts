// FAQPage structured data. Answers must be the same text shown on the page (src/data/i18n.ts faqAll).
export function faqSchema(items: readonly (readonly [string, string, boolean])[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  }
}
