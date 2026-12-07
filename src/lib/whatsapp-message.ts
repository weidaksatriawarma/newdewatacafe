import type { UI } from "@/data/i18n"
import { whatsappLink } from "@/data/site"

export type BookingInput = {
  type: string
  date: string // yyyy-mm-dd
  time: string
  guests: number
  pack: string // already-formatted package line, or ""
  name: string
  notes: string
}

/** Ref code NDC-YYMMDD-XXXX, made in the browser. */
export function makeRef(now = new Date()): string {
  const yy = String(now.getFullYear()).slice(2)
  const mm = String(now.getMonth() + 1).padStart(2, "0")
  const dd = String(now.getDate()).padStart(2, "0")
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
  let s = ""
  for (let i = 0; i < 4; i++) s += chars[Math.floor(Math.random() * chars.length)]
  return `NDC-${yy}${mm}${dd}-${s}`
}

/** Lines with empty values are dropped (no "N/A" noise). Stays well under 800 characters. */
// Text is passed in: importing the language file here would put every language into the browser bundle.
export function buildMessage(m: UI["msg"], intl: string, ref: string, i: BookingInput): string {
  const dateText = i.date
    ? new Intl.DateTimeFormat(intl, { weekday: "short", day: "numeric", month: "short", year: "numeric" }).format(new Date(i.date + "T12:00:00"))
    : ""
  // An empty field must drop its whole line; "" is reserved for the intentional blank separators.
  const opt = (value: unknown, line: string) => (value ? line : false)
  const lines = [
    `${m.head}`,
    `${m.ref}: ${ref}`,
    "",
    opt(i.name, `${m.name}: ${i.name}`),
    opt(i.type, `${m.type}: ${i.type}`),
    opt(dateText, `${m.date}: ${dateText}`),
    opt(i.time, `${m.time}: ${i.time}`),
    opt(i.guests > 0, `${m.guests}: ${i.guests}`),
    opt(i.pack, `${m.pack}: ${i.pack}`),
    opt(i.notes, `${m.notes}: ${i.notes.slice(0, 200)}`),
    `${m.source}: ${m.sourceValue}`,
    "",
    m.close,
  ]
  return lines.filter((l) => l !== false && l !== undefined && l !== null).join("\n")
}

export const bookingLink = (message: string) => whatsappLink(message)
