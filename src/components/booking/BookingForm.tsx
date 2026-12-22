import { useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { HugeiconsIcon } from "@hugeicons/react"
import { Calendar03Icon } from "@hugeicons/core-free-icons"
import { id as idLocale, enUS, zhCN, ru as ruLocale, ko as koLocale, fr as frLocale, ja as jaLocale, hi as hiLocale } from "react-day-picker/locale"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import type { Locale, UI } from "@/data/i18n"
import { buildMessage, makeRef, bookingLink } from "@/lib/whatsapp-message"

type Props = {
  locale: Locale
  sets: { id: string; label: string; message: string }[]
  text: UI["rs"] // what the guest reads
  message: { form: UI["rs"]; msg: UI["msg"]; intl: string } // what the restaurant receives
  intl: string
}

const calendars = { id: idLocale, en: enUS, zh: zhCN, ru: ruLocale, ko: koLocale, fr: frLocale, ja: jaLocale, hi: hiLocale }

const chip =
  "h-11 rounded-full border px-5 text-sm transition-[background-color,color,transform] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.97] focus-visible:ring-[3px] focus-visible:ring-ring/50 outline-none"

function Chips({ options, value, onChange, label }: { options: readonly string[]; value: string; onChange: (v: string) => void; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button key={o} type="button" role="radio" aria-checked={value === o} onClick={() => onChange(value === o ? "" : o)}
          className={cn(chip, value === o ? "border-foreground bg-foreground text-background" : "hover:bg-muted")}>
          {o}
        </button>
      ))}
    </div>
  )
}

export default function BookingForm({ locale, sets, text: c, message: out, intl }: Props) {
  // Client-only island (client:only), so reading the URL and making the ref code during init is safe.
  const query = useMemo(() => new URLSearchParams(window.location.search), [])
  const [ref] = useState(() => makeRef())
  const [type, setType] = useState(() => (query.get("type") === "group" ? c.types[c.types.length - 1] : ""))
  const [date, setDate] = useState("")
  const [time, setTime] = useState("")
  const [guests, setGuests] = useState(2)
  const [pack, setPack] = useState(() => sets.find((s) => s.id === query.get("set"))?.label ?? "")
  const [name, setName] = useState("")
  const [notes, setNotes] = useState("")
  const [touched, setTouched] = useState(false)

  // Local dates (not UTC) so "today" is correct in Bali.
  const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`
  const today = useMemo(() => { const d = new Date(); d.setHours(0, 0, 0, 0); return d }, [])
  const selected = date ? new Date(`${date}T00:00:00`) : undefined
  const [dateOpen, setDateOpen] = useState(false)
  const dateLabel = selected ? new Intl.DateTimeFormat(intl, { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(selected) : ""
  const preview = useMemo(() => {
    // The guest picks in their own language; the message uses the same choice in the restaurant's language.
    const m = out.form
    const same = (from: readonly string[], to: readonly string[], v: string) => to[from.indexOf(v)] ?? v
    const chosen = sets.find((s) => s.label === pack)?.message ?? same(Object.values(c.packOptions), Object.values(m.packOptions), pack)
    return buildMessage(out.msg, out.intl, ref || "NDC-…", { type: same(c.types, m.types, type), date, time: same(c.times, m.times, time), guests, pack: chosen, name, notes })
  }, [c, out, sets, ref, type, date, time, guests, pack, name, notes])
  const valid = name.trim().length > 0 && date.length > 0

  return (
    <form
      className="grid gap-12 lg:grid-cols-12 lg:gap-16"
      onSubmit={(e) => {
        e.preventDefault()
        setTouched(true)
        if (!valid) return
        // Only the booking type and guest count are reported, never the name, notes or message.
        const go = () => {
          const url = bookingLink(preview)
          window.location.href = (window as unknown as { ndcTag?: (u: string) => string }).ndcTag?.(url) ?? url
        }
        const w = window as unknown as { ndcTrack?: (e: string, p?: Record<string, string | number | boolean>) => void }
        if (w.ndcTrack) {
          w.ndcTrack("generate_lead", { method: "whatsapp_form", cta: "booking-form", booking_type: type || "none", guests, has_package: pack !== "" })
          setTimeout(go, 250)
        } else go()
      }}
    >
      <div className="grid content-start gap-9 lg:col-span-7">
      <fieldset className="grid"><Label asChild><legend className="mb-3">{c.type}</legend></Label><Chips label={c.type} options={c.types} value={type} onChange={setType} /></fieldset>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="grid gap-3"><Label htmlFor="date">{c.date}</Label><Popover open={dateOpen} onOpenChange={setDateOpen}>
          <PopoverTrigger asChild>
            <Button id="date" type="button" variant="outline" data-empty={!date} aria-invalid={touched && !date} className="h-12 w-full justify-start gap-3 rounded-full px-5 text-left text-base font-normal data-[empty=true]:text-muted-foreground">
              <HugeiconsIcon icon={Calendar03Icon} size={18} strokeWidth={1.7} />
              {date ? dateLabel : c.pickDate}
            </Button>
          </PopoverTrigger>
          <PopoverContent align="start" className="w-auto p-0">
            <Calendar mode="single" locale={calendars[locale]} selected={selected} defaultMonth={selected ?? today} disabled={{ before: today }} onSelect={(d) => { if (d) { setDate(iso(d)); setDateOpen(false) } }} />
          </PopoverContent>
        </Popover></div>
        <div className="grid gap-3">
          <Label htmlFor="guests">{c.guests}</Label>
          <div className="flex h-12 items-center justify-between rounded-full border px-2">
            <button type="button" aria-label="−" onClick={() => setGuests((g) => Math.max(1, g - 1))} className="grid size-11 place-items-center rounded-full text-xl hover:bg-muted">−</button>
            <input id="guests" inputMode="numeric" aria-live="polite" value={guests} onChange={(e) => setGuests(Math.max(1, Math.min(500, Number(e.target.value.replace(/\D/g, "")) || 1)))} className="h-11 w-16 bg-transparent text-center text-lg font-medium outline-none" />
            <button type="button" aria-label="+" onClick={() => setGuests((g) => Math.min(500, g + 1))} className="grid size-11 place-items-center rounded-full text-xl hover:bg-muted">+</button>
          </div>
        </div>
      </div>

      <fieldset className="grid"><Label asChild><legend className="mb-3">{c.time}</legend></Label><Chips label={c.time} options={c.times} value={time} onChange={setTime} /></fieldset>

      <div className="grid gap-3">
        <Label htmlFor="pack">{c.pack}</Label>
        <Select value={pack || "none"} onValueChange={(v) => setPack(v === "none" ? "" : v)}>
          <SelectTrigger id="pack" className="h-12 w-full rounded-full border-input bg-background px-5 text-sm data-[size=default]:h-12"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="none">—</SelectItem>
            {sets.map((s) => <SelectItem key={s.id} value={s.label}>{s.label}</SelectItem>)}
            <SelectItem value={c.packOptions.help}>{c.packOptions.help}</SelectItem>
            <SelectItem value={c.packOptions.live}>{c.packOptions.live}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="grid gap-3"><Label htmlFor="name">{c.name}</Label><Input id="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className="h-12" aria-invalid={touched && !name.trim()} required /></div>
      </div>
      <div className="grid gap-3"><Label htmlFor="notes">{c.notes}</Label><Textarea id="notes" rows={3} maxLength={200} value={notes} onChange={(e) => setNotes(e.target.value)} /></div>

      </div>

      <aside className="grid content-start gap-6 lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
      <div className="rounded-[2rem] bg-foreground/[.04] p-1.5 ring-1 ring-foreground/10">
        <div className="rounded-[calc(2rem-0.375rem)] bg-background p-6 lg:p-8">
          <p className="text-sm font-medium">{c.preview}</p>
          <pre className="mt-3 whitespace-pre-wrap font-sans text-sm leading-relaxed text-muted-foreground">{preview}</pre>
        </div>
      </div>

      {touched && !valid && <p role="alert" className="text-sm text-destructive">{c.required}</p>}

      <div className="grid gap-4">
        <button type="submit" data-cta="booking-send" className="group inline-flex h-14 items-center justify-center gap-4 rounded-full bg-foreground pl-7 pr-2 text-base font-medium text-background transition-[transform,background-color] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-foreground/90 active:scale-[0.98] focus-visible:ring-[3px] focus-visible:ring-ring/50 outline-none sm:w-fit">
          {c.send}
          <span className="grid size-10 place-items-center rounded-full bg-background/15 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-px group-hover:translate-x-1">↗</span>
        </button>
        <p className="text-sm text-muted-foreground">{c.note}</p>
      </div>
      </aside>
    </form>
  )
}
