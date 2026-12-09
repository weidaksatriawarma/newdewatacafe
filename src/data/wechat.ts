// WeChat account of the restaurant, for Chinese-speaking guests. QR cropped from the owner's WeChat screenshot (2026-12-09).
// Shown in the footer (all languages) and on the Chinese contact page. WhatsApp stays the main channel (docs/WHATSAPP_FUNNEL.md).
import type { Locale } from "./i18n"
import qr from "@/assets/brand/wechat-qr.png"

export const wechat = {
  name: "New Dewata Cafe Seafood",
  qr,
  caption: {
    id: "Pindai untuk menambahkan kami di WeChat",
    en: "Scan to add us on WeChat",
    zh: "微信扫一扫，添加我们",
    ru: "Сканируйте, чтобы добавить нас в WeChat",
    ko: "QR 코드를 스캔해 WeChat으로 추가하세요",
    fr: "Scannez pour nous ajouter sur WeChat",
    ja: "QRコードを読み取ってWeChatで追加",
    hi: "WeChat पर हमें जोड़ने के लिए स्कैन करें",
  } satisfies Record<Locale, string>,
  // We serve guests on WeChat too, but WhatsApp is the recommended way to book (the booking form builds a WhatsApp message).
  recommend: {
    id: "Kami juga melayani lewat WeChat. Untuk reservasi, kami sarankan WhatsApp.",
    en: "We also serve guests on WeChat. For bookings we recommend WhatsApp.",
    zh: "我们也通过微信为您服务。订位建议使用 WhatsApp。",
    ru: "Мы также отвечаем в WeChat. Для бронирования рекомендуем WhatsApp.",
    ko: "WeChat으로도 응대합니다. 예약은 WhatsApp을 권장합니다.",
    fr: "Nous répondons aussi sur WeChat. Pour réserver, nous recommandons WhatsApp.",
    ja: "WeChatでも対応しています。ご予約はWhatsAppをおすすめします。",
    hi: "हम WeChat पर भी सेवा देते हैं। बुकिंग के लिए हम WhatsApp की सलाह देते हैं।",
  } satisfies Record<Locale, string>,
  // Chinese pages only: the main chat buttons open a dialog with the QR (WeChat has no link that opens a chat, unlike wa.me).
  zh: {
    button: "微信咨询订位",
    short: "微信咨询",
    title: "通过微信咨询订位",
    steps: ["截图或保存下方二维码", "打开微信，点击“扫一扫”", "点右上角相册，选择这张截图"],
    inWechat: "如果您正在微信里打开本页，长按二维码即可识别。",
    or: "也可以直接使用 WhatsApp",
    close: "关闭",
  },
} as const
