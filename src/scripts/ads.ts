// Loads Meta Pixel, TikTok Pixel and the Google Ads tag, only after the visitor allows ad cookies.
// Sends only the fact that a contact button was used: never a name, number, date or message text.
import { ads } from "@/lib/ads"

type Fn = ((...args: unknown[]) => void) & { [k: string]: unknown }
type Queue = unknown[] & { [k: string]: unknown }
const w = window as unknown as { dataLayer: unknown[]; fbq?: Fn; _fbq?: Fn; ttq?: Queue }

const load = (src: string) => {
  const s = document.createElement("script")
  s.async = true
  s.src = src
  document.head.appendChild(s)
}

// gtag.js needs the real `arguments` object in dataLayer, not an array.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function gtag(..._args: unknown[]) {
  w.dataLayer = w.dataLayer || []
  // eslint-disable-next-line prefer-rest-params
  w.dataLayer.push(arguments)
}

function meta(id: string) {
  const fbq = function (...args: unknown[]) {
    const call = fbq.callMethod as ((...a: unknown[]) => void) | undefined
    if (call) call.apply(fbq, args)
    else (fbq.queue as unknown[]).push(args)
  } as Fn
  Object.assign(fbq, { push: fbq, loaded: true, version: "2.0", queue: [] })
  w.fbq = w._fbq = fbq
  load("https://connect.facebook.net/en_US/fbevents.js")
  fbq("init", id)
  fbq("track", "PageView")
}

function tiktok(id: string) {
  const ttq = [] as unknown as Queue
  for (const m of ["page", "track", "identify", "instances", "debug", "on", "off", "once", "ready", "alias", "group", "enableCookie", "disableCookie"])
    ttq[m] = (...args: unknown[]) => ttq.push([m, ...args])
  const url = "https://analytics.tiktok.com/i18n/pixel/events.js"
  ttq._i = { [id]: Object.assign([], { _u: url }) }
  ttq._t = { [id]: Date.now() }
  ttq._o = { [id]: {} }
  ;(window as unknown as { TiktokAnalyticsObject: string }).TiktokAnalyticsObject = "ttq"
  w.ttq = ttq
  load(`${url}?sdkid=${encodeURIComponent(id)}&lib=ttq`)
  ;(ttq.page as () => void)()
}

function googleAds(id: string) {
  gtag("consent", "update", { ad_storage: "granted", ad_user_data: "granted", ad_personalization: "granted" })
  load(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`)
  gtag("js", new Date())
  gtag("config", id)
}

// Offline conversions (docs/ANALYTICS.md §7): the Google click ID travels in the WhatsApp message, so the restaurant can
// report a paid deposit to Google Ads later. No backend. Runs only after the visitor allowed ad cookies.
const CLICK_KEY = "ndc-gclid"
const KEEP = 90 * 864e5 // Google accepts a click ID for 90 days
function clickId() {
  const fresh = new URLSearchParams(location.search).get("gclid")
  try {
    if (fresh) localStorage.setItem(CLICK_KEY, JSON.stringify([fresh, Date.now()]))
    const [id, at] = JSON.parse(localStorage.getItem(CLICK_KEY) ?? "[]") as [string?, number?]
    return id && Date.now() - (at ?? 0) < KEEP ? id : ""
  } catch {
    return fresh ?? ""
  }
}

function tagWhatsapp() {
  const id = clickId()
  if (!id) return
  const tag = (url: string) => {
    const u = new URL(url)
    const text = u.searchParams.get("text")
    if (u.hostname !== "wa.me" || !text || text.includes(id)) return url
    u.searchParams.set("text", `${text}\n\nKode iklan: ${id}`)
    return u.href
  }
  ;(window as unknown as { ndcTag: (url: string) => string }).ndcTag = tag // the booking form opens WhatsApp from script
  // Capture phase: runs before the browser follows the link, after any page script has rewritten it.
  document.addEventListener("click", (e) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href*="wa.me/"]')
    if (a) a.href = tag(a.href)
  }, true)
}

let started = false
export function startAds() {
  if (started) return
  started = true
  if (ads.meta) meta(ads.meta)
  if (ads.tiktok) tiktok(ads.tiktok)
  if (ads.google) {
    googleAds(ads.google)
    tagWhatsapp()
  }

  // track.ts announces every event. A WhatsApp tap is "Contact"; a sent booking form is a lead.
  window.addEventListener("ndc:track", (e) => {
    const { event, method } = (e as CustomEvent<{ event: string; method?: string }>).detail
    if (event !== "generate_lead" && event !== "call_click") return
    const form = method === "whatsapp_form"
    w.fbq?.("track", form ? "Lead" : "Contact")
    ;(w.ttq?.track as ((n: string) => void) | undefined)?.(form ? "SubmitForm" : "Contact")
    if (ads.google && ads.googleLabel && event === "generate_lead") gtag("event", "conversion", { send_to: `${ads.google}/${ads.googleLabel}` })
  })
}
