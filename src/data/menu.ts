// Source: docs/reference/menu-and-pricing.md §A, §B, §C (printed menu, read from photos).
// ALL entries are verified:false until the owner confirms (open question 18).
// Production must not show unverified entries: set PUBLIC_SHOW_DRAFT=false at release.
export type Counts = { lobster: number; fish: number; prawn: number; mussel: number; calamari: number; crab: number }
export type MenuSet = {
  id: string
  name: string
  priceIdr: number // before 17% tax & service
  items: Counts
  verified: boolean
}

export const sets: MenuSet[] = [
  { id: "standar", name: "Dewata Standar Dinner", priceIdr: 1_100_000, items: { lobster: 1, fish: 1, prawn: 6, mussel: 6, calamari: 1, crab: 1 }, verified: false },
  { id: "sunset", name: "Dewata Sunset Dinner", priceIdr: 1_300_000, items: { lobster: 1, fish: 1, prawn: 8, mussel: 8, calamari: 1, crab: 1 }, verified: false },
  { id: "deluxe", name: "Dewata Deluxe Dinner", priceIdr: 1_500_000, items: { lobster: 1, fish: 1, prawn: 10, mussel: 10, calamari: 1, crab: 1 }, verified: false },
  { id: "romantic", name: "Dewata Romantic Dinner", priceIdr: 1_700_000, items: { lobster: 1, fish: 1, prawn: 12, mussel: 12, calamari: 1, crab: 1 }, verified: false },
  { id: "family-b", name: "Family Set B", priceIdr: 2_000_000, items: { lobster: 1, fish: 2, prawn: 15, mussel: 15, calamari: 1, crab: 1 }, verified: false },
  { id: "family-a", name: "Family Set A", priceIdr: 2_500_000, items: { lobster: 2, fish: 2, prawn: 20, mussel: 20, calamari: 2, crab: 2 }, verified: false },
]

/** Live seafood is priced by weight; NO prices are shown (owner has not supplied them). */
export const liveSeafood = ["lobster", "prawn", "crab", "squid", "oyster", "mussel", "fish"] as const

export const featuredIds = ["sunset", "deluxe", "romantic", "family-b"]

export const showDraft = import.meta.env.PUBLIC_SHOW_DRAFT !== "false"
export const visibleSets = sets.filter((s) => s.verified || showDraft)

/** 1300000 -> "Rp 1.300.000" (all prices on the site are Rupiah) */
export const formatIdr = (n: number) => "Rp " + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")
