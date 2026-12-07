import { useEffect, useRef, useState } from "react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

type Option = { value: string; label: string }

/**
 * shadcn Select for the vanilla-JS filter bars (menu, packages).
 * A hidden input with the same id keeps the old contract: scripts read `#id.value`, listen for `change`,
 * and may set `.value` then dispatch `change` to reset it.
 */
export default function FilterSelect({ id, label, options, initial }: { id: string; label: string; options: Option[]; initial: string }) {
  const [value, setValue] = useState(initial)
  const input = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const el = input.current
    if (!el) return
    const sync = () => setValue(el.value)
    el.addEventListener("change", sync)
    return () => el.removeEventListener("change", sync)
  }, [])

  const pick = (v: string) => {
    setValue(v)
    const el = input.current
    if (!el) return
    el.value = v
    el.dispatchEvent(new Event("change", { bubbles: true }))
  }

  return (
    <>
      <input ref={input} type="hidden" id={id} value={value} readOnly />
      <Select value={value} onValueChange={pick}>
        <SelectTrigger aria-label={label} className="h-12 w-full rounded-full border-input bg-background px-3.5 text-sm data-[size=default]:h-12 sm:px-5">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((o) => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
        </SelectContent>
      </Select>
    </>
  )
}
