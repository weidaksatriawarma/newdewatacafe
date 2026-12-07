// Paid-ads tags. All empty today, so nothing loads and no consent bar is shown. Setup: docs/ANALYTICS.md §7.
// The values are public IDs (they appear in the page source of any site that uses them), set as build variables.
export const ads = {
  meta: (import.meta.env.PUBLIC_META_PIXEL_ID as string | undefined) || "",
  tiktok: (import.meta.env.PUBLIC_TIKTOK_PIXEL_ID as string | undefined) || "",
  google: (import.meta.env.PUBLIC_GOOGLE_ADS_ID as string | undefined) || "",
  googleLabel: (import.meta.env.PUBLIC_GOOGLE_ADS_LEAD_LABEL as string | undefined) || "",
}
export const adsOn = Boolean(ads.meta || ads.tiktok || ads.google)

/** localStorage keys for the visitor's choices: "yes" or "no". */
export const ADS_KEY = "consent-ads"
export const STATS_KEY = "consent-stats"
