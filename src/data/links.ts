// Text only used on the /links/ page (the "link in bio" page). Other labels come from i18n.ts.
import type { Locale } from "./i18n"

type LinksText = { title: string; description: string; nav: string; group: string; romantic: string; more: string }

export const links: Record<Locale, LinksText> = {
  id: { title: "Link resmi | New Dewata Cafe Jimbaran", description: "WhatsApp, paket, menu, peta, dan media sosial resmi New Dewata Cafe di Pantai Kedonganan, Jimbaran.", nav: "Link", group: "Tanya dinner rombongan", romantic: "Tanya candle light dinner", more: "Lihat di situs" },
  en: { title: "Official links | New Dewata Cafe Jimbaran", description: "WhatsApp, sets, menu, map and official social accounts of New Dewata Cafe on Kedonganan beach, Jimbaran.", nav: "Links", group: "Ask about a group dinner", romantic: "Ask about candle light dinner", more: "On our website" },
  zh: { title: "官方链接 | New Dewata Cafe 金巴兰", description: "金巴兰Kedonganan海滩 New Dewata Cafe 的WhatsApp、套餐、菜单、地图和官方社交账号。", nav: "链接", group: "咨询团体晚餐", romantic: "咨询烛光晚餐", more: "网站内容" },
  ru: { title: "Официальные ссылки | New Dewata Cafe Джимбаран", description: "WhatsApp, сеты, меню, карта и официальные соцсети New Dewata Cafe на пляже Кедонганан, Джимбаран.", nav: "Ссылки", group: "Узнать об ужине для группы", romantic: "Узнать об ужине при свечах", more: "На сайте" },
  ko: { title: "공식 링크 | New Dewata Cafe 짐바란", description: "짐바란 케동아난 해변 New Dewata Cafe의 WhatsApp, 세트, 메뉴, 지도, 공식 SNS.", nav: "링크", group: "단체 디너 문의", romantic: "캔들라이트 디너 문의", more: "웹사이트에서 보기" },
  fr: { title: "Liens officiels | New Dewata Cafe Jimbaran", description: "WhatsApp, formules, carte, plan et réseaux officiels de New Dewata Cafe, plage de Kedonganan, Jimbaran.", nav: "Liens", group: "Demander un dîner de groupe", romantic: "Demander un dîner aux chandelles", more: "Sur notre site" },
  ja: { title: "公式リンク | New Dewata Cafe ジンバラン", description: "ジンバラン・クドンガナンビーチのNew Dewata CafeのWhatsApp、セット、メニュー、地図、公式SNS。", nav: "リンク", group: "団体ディナーを相談する", romantic: "キャンドルディナーを相談する", more: "公式サイトで見る" },
  hi: { title: "आधिकारिक लिंक | New Dewata Cafe जिम्बारन", description: "केदोंगानन बीच, जिम्बारन के New Dewata Cafe का WhatsApp, सेट, मेन्यू, नक्शा और आधिकारिक सोशल अकाउंट।", nav: "लिंक", group: "ग्रुप डिनर के बारे में पूछें", romantic: "कैंडल लाइट डिनर के बारे में पूछें", more: "हमारी वेबसाइट पर" },
}
