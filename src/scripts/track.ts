// First-party click and source tracking. Pushes plain events to dataLayer; Google Tag Manager (if configured) forwards them to GA4.
// Privacy: no names, phone numbers, notes or message text are ever sent. Only the place on the site, the page, and the traffic source.
export {}

type Row = Record<string, string | number | boolean | undefined>
declare global {
  interface Window { dataLayer: Row[]; ndcTrack: (event: string, params?: Row) => void; ndcTag: (url: string) => string }
}

const AI_HOSTS: Record<string, string> = {
  "chatgpt.com": "chatgpt", "chat.openai.com": "chatgpt", "openai.com": "chatgpt",
  "gemini.google.com": "gemini", "bard.google.com": "gemini",
  "claude.ai": "claude", "perplexity.ai": "perplexity", "www.perplexity.ai": "perplexity",
  "copilot.microsoft.com": "copilot", "edgeservices.bing.com": "copilot",
  "grok.com": "grok", "meta.ai": "meta-ai", "chat.deepseek.com": "deepseek", "you.com": "you", "phind.com": "phind", "poe.com": "poe", "duck.ai": "duckduckgo-ai",
}
const AI_UTM = ["chatgpt", "openai", "gemini", "claude", "perplexity", "copilot", "grok", "deepseek"]
const SEARCH = ["google", "bing", "duckduckgo", "yahoo", "ecosia", "baidu", "yandex", "brave"]
const SOCIAL = ["instagram", "facebook", "tiktok", "youtube", "whatsapp", "t.co", "x.com", "twitter", "l.facebook", "lm.facebook", "linktr.ee"]

const host = (u: string) => { try { return new URL(u).hostname.toLowerCase() } catch { return "" } }

/** One short label such as ai:chatgpt, organic:google, maps, social:instagram, referral:example.com, campaign:name, direct. */
function classify(): { entry: string; ai: string; refHost: string } {
  const q = new URLSearchParams(location.search)
  const utm = (q.get("utm_source") ?? "").toLowerCase()
  const ref = document.referrer
  const refHost = host(ref)
  // Google Ads auto-tagging adds gclid (or gbraid/wbraid): without this a paid click counts as organic Google.
  if (["gclid", "gbraid", "wbraid"].some((k) => q.has(k))) return { entry: "ads:google", ai: "", refHost }
  // Other paid links (Meta, TikTok) say so in utm_medium.
  if (/cpc|ppc|paid|ads/i.test(q.get("utm_medium") ?? "")) return { entry: `ads:${utm || "lain"}`, ai: "", refHost }
  if (refHost === location.hostname) return { entry: "", ai: "", refHost: "" }
  const aiFromHost = AI_HOSTS[refHost] ?? ""
  const aiFromUtm = AI_UTM.find((a) => utm.includes(a)) ?? ""
  const ai = aiFromHost || aiFromUtm
  if (ai) return { entry: `ai:${ai}`, ai, refHost }
  if (utm) return { entry: `campaign:${utm}`, ai: "", refHost }
  if (refHost.includes("google") && ref.includes("/maps")) return { entry: "maps", ai: "", refHost }
  const s = SEARCH.find((x) => refHost.includes(x))
  if (s) return { entry: `organic:${s}`, ai: "", refHost }
  const so = SOCIAL.find((x) => refHost.includes(x))
  if (so) return { entry: `social:${so}`, ai: "", refHost }
  if (refHost) return { entry: `referral:${refHost}`, ai: "", refHost }
  return { entry: "direct", ai: "", refHost: "" }
}

const KEY = "ndc-entry"
const stored = sessionStorage.getItem(KEY)
const first = classify()
// A landing with a real external signal (utm or outside referrer) sets the source; plain internal navigation keeps the earlier one.
const fresh = first.entry !== "" && first.entry !== "direct"
const entry = fresh ? first.entry : (stored ?? "direct")
const announce = fresh || !stored
sessionStorage.setItem(KEY, entry)

const base = (): Row => ({
  page_slug: document.body.dataset.slug || "home",
  page_locale: document.documentElement.lang || "id",
  entry_source: entry,
})

window.dataLayer = window.dataLayer || []
window.ndcTrack = (event, params = {}) => {
  window.dataLayer.push({ event, ...base(), ...params })
  window.dispatchEvent(new CustomEvent("ndc:track", { detail: { event, ...params } })) // for the ad pixels (scripts/ads.ts)
}

// Once per visit: tell GA which AI assistant (or other source) sent the visitor, as an event-scoped dimension.
if (announce) window.ndcTrack("traffic_entry", { ai_assistant: first.ai || undefined, referrer_host: first.refHost || undefined })

// Every WhatsApp message ends with where the visitor came from, so staff can tell paid ("Iklan") from unpaid ("Website").
function sourceLines() {
  let click = ""
  try { // stored by ads.ts only after consent, valid 90 days
    const [id, at] = JSON.parse(localStorage.getItem("ndc-gclid") ?? "[]") as [string?, number?]
    if (id && Date.now() - (at ?? 0) < 90 * 864e5) click = id
  } catch { /* storage blocked */ }
  const [kind, name = ""] = (click ? "ads:google" : entry).split(":")
  const label =
    kind === "ads" ? `Iklan ${name === "google" ? "Google" : name}`
    : kind === "direct" ? "Website (langsung)"
    : kind === "maps" ? "Website (Google Maps)"
    : `Website (${kind === "organic" ? "pencarian " : kind === "ai" ? "AI " : kind === "campaign" ? "link " : ""}${name})`
  return `Sumber: ${label}` + (click ? `\nKode iklan: ${click}` : "")
}

window.ndcTag = (url) => {
  const u = new URL(url, location.href)
  const text = u.searchParams.get("text") ?? ""
  if (u.hostname !== "wa.me" || text.includes("Sumber: ")) return url
  u.searchParams.set("text", `${text}\n\n${sourceLines()}`.trim())
  return u.href
}
// Capture phase: runs before the browser follows the link, after any page script has rewritten it.
document.addEventListener("click", (e) => {
  const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href*="wa.me/"]')
  if (a) a.href = window.ndcTag(a.href)
}, true)

const social = (h: string) => ["instagram", "youtube", "tiktok", "facebook", "tripadvisor"].find((n) => h.includes(n))

document.addEventListener("click", (e) => {
  const el = e.target as HTMLElement
  const yt = el.closest<HTMLElement>("[data-yt]")
  if (yt) return window.ndcTrack("video_play", { video_title: yt.dataset.title })
  const wc = el.closest<HTMLElement>("[data-wechat-open]") // Chinese pages: the WeChat button opens the QR dialog
  if (wc) return window.ndcTrack("generate_lead", { method: "wechat_qr", cta: wc.dataset.cta ?? "wechat" })
  const a = el.closest<HTMLAnchorElement>("a[href]")
  if (!a) return
  const href = a.getAttribute("href") ?? ""
  const cta = a.dataset.cta ?? "link"
  const h = host(a.href)
  if (h === "wa.me" || h === "api.whatsapp.com") return window.ndcTrack("generate_lead", { method: "whatsapp_chat", cta })
  if (href.startsWith("tel:")) return window.ndcTrack("call_click", { cta })
  if (href.startsWith("mailto:")) return window.ndcTrack("email_click", { cta })
  if (h === "gofood.link") return window.ndcTrack("gofood_click", { cta })
  if (h.includes("maps.app.goo.gl") || (h.includes("google") && a.href.includes("/maps"))) return window.ndcTrack("directions_click", { cta })
  if (a.hasAttribute("hreflang") && h === location.hostname) return window.ndcTrack("language_switch", { to: a.getAttribute("hreflang") ?? "" })
  const s = social(h)
  if (s) return window.ndcTrack("social_click", { network: s })
})
