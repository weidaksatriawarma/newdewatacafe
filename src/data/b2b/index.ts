import type { Locale } from "../i18n"
import type { B2B } from "./shared"
import zh from "./zh"
import ru from "./ru"
import ko from "./ko"
import fr from "./fr"
import ja from "./ja"
import hi from "./hi"

export type Added = Exclude<Locale, "id" | "en">
/** Text for the six added languages. Indonesian and English stay in partner.ts, visit.ts and facts.ts. */
export const b2b: Record<Added, B2B> = { zh, ru, ko, fr, ja, hi }
