import type { APIRoute } from "astro"

const aiBots = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "PerplexityBot", "Google-Extended", "Meta-WebIndexer", "Applebot", "bingbot"]

// Indexable only when PUBLIC_INDEXABLE=true (launch). AI crawlers are welcome: we want to be cited by AI answers.
export const GET: APIRoute = ({ site }) => {
  const indexable = import.meta.env.PUBLIC_INDEXABLE === "true"
  const lines = indexable
    ? ["User-agent: *", "Allow: /", "", ...aiBots.flatMap((b) => [`User-agent: ${b}`, "Allow: /", ""]), `Sitemap: ${new URL("/sitemap-index.xml", site).href}`, ""]
    : ["User-agent: *", "Disallow: /", ""]
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } })
}
