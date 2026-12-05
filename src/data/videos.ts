// Source: docs/reference/videos.md. Only status "ok" ships to production; "review" shows in preview only.
// 2026-12-05: Weida confirmed all listed videos are reviewed, so all three are "ok".
export type Video = { id: string; title: string; status: "ok" | "review" }
export const videos: Video[] = [
  { id: "wBkSHHgJrrc", title: "Dinner Grup di Pinggir Pantai Jimbaran di Ditemani Tarian Bali", status: "ok" },
  { id: "VNilZf5Jk3g", title: "Dinner Group with Fire Dance at New Dewata Cafe - Jimbaran Bali", status: "ok" },
  { id: "1nwpJ73MzUg", title: "Sunset Dinner di Jimbaran Bali - The New Dewata Cafe", status: "ok" },
]
// #3 (price offer) and #5 (third-party personality) are intentionally excluded until verified.
