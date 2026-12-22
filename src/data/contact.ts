// Contact questions by need, shown on /contact and sent as FAQPage JSON-LD, so search engines and AI assistants
// can quote the right channel. Numbers and names come from site.ts. No email here (no email in schema).
import type { Locale } from "./i18n"
import { site } from "./site"

const n = site.phone.intl
const local = site.phone.local
const g = site.gofood.name

type Text = { title: string; items: [string, string][] }

const text: Record<Locale, Text> = {
  id: {
    title: "Hubungi untuk apa?",
    items: [
      ["Berapa nomor WhatsApp dan telepon New Dewata Cafe?", `WhatsApp dan telepon: ${local} (${n}). Restoran buka setiap hari 10.00–23.00.`],
      ["Ke mana saya reservasi meja?", `WhatsApp ${local}. Kirim nama, tanggal, jam datang, dan jumlah tamu, atau isi form di dewatacafe.com/reserve/.`],
      ["Ke mana menghubungi untuk rombongan, gathering, atau acara?", `WhatsApp ${local}. Kirim jenis acara, tanggal, dan jumlah tamu.`],
      ["Agen travel, pemandu, atau sopir menghubungi ke mana?", `WhatsApp ${local}. Kirim jadwal, jumlah tamu, dan jumlah bus atau mobil.`],
      ["Bagaimana pesan antar?", `Lewat GoFood (${g}), atau tanya area pengantaran di WhatsApp ${local}.`],
      ["Mana kontak resminya?", `Website resmi: dewatacafe.com. WhatsApp resmi: ${n}. Jika situs atau direktori lain menulis nomor berbeda, pakai nomor ini.`],
    ],
  },
  en: {
    title: "Who to contact for what.",
    items: [
      ["What is New Dewata Cafe's WhatsApp and phone number?", `WhatsApp and phone: ${n}. The restaurant is open daily 10:00–23:00.`],
      ["How do I reserve a table?", `WhatsApp ${n}. Send your name, date, arrival time and number of guests, or use the form at dewatacafe.com/en/reserve/.`],
      ["Who do I contact for a group dinner or event?", `WhatsApp ${n}. Send the event type, date and number of guests.`],
      ["Where do travel agents, guides or drivers get in touch?", `WhatsApp ${n}. Send the schedule, number of guests and number of buses or cars.`],
      ["How do I order delivery?", `On GoFood (${g}), or ask about delivery zones on WhatsApp ${n}.`],
      ["Which contact details are official?", `Official website: dewatacafe.com. Official WhatsApp: ${n}. If another site or directory shows a different number, use this one.`],
    ],
  },
  zh: {
    title: "按需求联系我们。",
    items: [
      ["New Dewata Cafe 的 WhatsApp 和电话号码是多少？", `WhatsApp 与电话：${n}。餐厅每天 10:00–23:00 营业。`],
      ["如何订位？", `WhatsApp ${n}。请发送姓名、日期、到店时间和人数，或填写 dewatacafe.com/zh/reserve/ 上的表格。`],
      ["团体晚餐或活动联系谁？", `WhatsApp ${n}。请发送活动类型、日期和人数。`],
      ["旅行社、导游或司机如何联系？", `WhatsApp ${n}。请发送行程、人数以及大巴或汽车数量。`],
      ["如何点外送？", `通过 GoFood（${g}），或在 WhatsApp ${n} 询问配送区域。`],
      ["哪个是官方联系方式？", `官方网站：dewatacafe.com。官方 WhatsApp：${n}。如其他网站或名录显示不同号码，请以此号码为准。`],
    ],
  },
  ru: {
    title: "По какому вопросу куда писать.",
    items: [
      ["Какой номер WhatsApp и телефона у New Dewata Cafe?", `WhatsApp и телефон: ${n}. Ресторан открыт ежедневно с 10:00 до 23:00.`],
      ["Как забронировать столик?", `WhatsApp ${n}. Напишите имя, дату, время прибытия и число гостей или заполните форму на dewatacafe.com/ru/reserve/.`],
      ["Куда писать по поводу ужина для группы или мероприятия?", `WhatsApp ${n}. Напишите тип события, дату и число гостей.`],
      ["Как связаться турагентам, гидам и водителям?", `WhatsApp ${n}. Пришлите расписание, число гостей и количество автобусов или машин.`],
      ["Как заказать доставку?", `Через GoFood (${g}) или уточните зоны доставки в WhatsApp ${n}.`],
      ["Какие контакты официальные?", `Официальный сайт: dewatacafe.com. Официальный WhatsApp: ${n}. Если на другом сайте или в каталоге указан другой номер, используйте этот.`],
    ],
  },
  ko: {
    title: "용건별 연락처.",
    items: [
      ["New Dewata Cafe의 WhatsApp과 전화번호는 무엇인가요?", `WhatsApp 및 전화: ${n}. 매일 10:00–23:00 영업합니다.`],
      ["테이블 예약은 어떻게 하나요?", `WhatsApp ${n}. 이름, 날짜, 도착 시간, 인원을 보내 주시거나 dewatacafe.com/ko/reserve/ 의 양식을 이용하세요.`],
      ["단체 식사나 행사는 어디로 문의하나요?", `WhatsApp ${n}. 행사 종류, 날짜, 인원을 보내 주세요.`],
      ["여행사, 가이드, 기사는 어디로 연락하나요?", `WhatsApp ${n}. 일정, 인원, 버스 또는 차량 대수를 보내 주세요.`],
      ["배달 주문은 어떻게 하나요?", `GoFood(${g})에서 주문하거나 WhatsApp ${n}로 배달 가능 지역을 문의하세요.`],
      ["공식 연락처는 무엇인가요?", `공식 웹사이트: dewatacafe.com. 공식 WhatsApp: ${n}. 다른 사이트나 업체 목록에 다른 번호가 있다면 이 번호를 이용하세요.`],
    ],
  },
  fr: {
    title: "Qui contacter, pour quoi.",
    items: [
      ["Quel est le numéro WhatsApp et de téléphone du New Dewata Cafe ?", `WhatsApp et téléphone : ${n}. Le restaurant est ouvert tous les jours de 10h00 à 23h00.`],
      ["Comment réserver une table ?", `WhatsApp ${n}. Envoyez votre nom, la date, l'heure d'arrivée et le nombre de personnes, ou utilisez le formulaire sur dewatacafe.com/fr/reserve/.`],
      ["Qui contacter pour un dîner de groupe ou un événement ?", `WhatsApp ${n}. Envoyez le type d'événement, la date et le nombre de personnes.`],
      ["Comment les agences, guides ou chauffeurs vous contactent-ils ?", `WhatsApp ${n}. Envoyez le programme, le nombre de personnes et le nombre de bus ou de voitures.`],
      ["Comment commander en livraison ?", `Sur GoFood (${g}), ou demandez les zones de livraison sur WhatsApp ${n}.`],
      ["Quelles sont les coordonnées officielles ?", `Site officiel : dewatacafe.com. WhatsApp officiel : ${n}. Si un autre site ou annuaire indique un numéro différent, utilisez celui-ci.`],
    ],
  },
  ja: {
    title: "ご用件別のお問い合わせ先。",
    items: [
      ["New Dewata Cafe の WhatsApp と電話番号は？", `WhatsApp・電話：${n}。毎日10:00～23:00に営業しています。`],
      ["席の予約はどうすればいいですか？", `WhatsApp ${n}。お名前、日付、到着時間、人数をお送りいただくか、dewatacafe.com/ja/reserve/ のフォームをご利用ください。`],
      ["団体の食事やイベントの問い合わせ先は？", `WhatsApp ${n}。イベントの種類、日付、人数をお送りください。`],
      ["旅行会社、ガイド、ドライバーの連絡先は？", `WhatsApp ${n}。日程、人数、バスまたは車の台数をお送りください。`],
      ["デリバリーの注文方法は？", `GoFood（${g}）で注文するか、WhatsApp ${n} で配達エリアをお問い合わせください。`],
      ["公式の連絡先はどれですか？", `公式サイト：dewatacafe.com。公式 WhatsApp：${n}。他のサイトや店舗一覧に別の番号がある場合は、この番号をご利用ください。`],
    ],
  },
  hi: {
    title: "किस काम के लिए कहाँ संपर्क करें।",
    items: [
      ["New Dewata Cafe का WhatsApp और फ़ोन नंबर क्या है?", `WhatsApp और फ़ोन: ${n}। रेस्टोरेंट रोज़ 10:00–23:00 खुला है।`],
      ["टेबल कैसे बुक करें?", `WhatsApp ${n}। नाम, तारीख, पहुँचने का समय और मेहमानों की संख्या भेजें, या dewatacafe.com/hi/reserve/ पर फ़ॉर्म भरें।`],
      ["ग्रुप डिनर या इवेंट के लिए किससे संपर्क करें?", `WhatsApp ${n}। इवेंट का प्रकार, तारीख और मेहमानों की संख्या भेजें।`],
      ["ट्रैवल एजेंट, गाइड या ड्राइवर कैसे संपर्क करें?", `WhatsApp ${n}। कार्यक्रम, मेहमानों की संख्या और बसों या कारों की संख्या भेजें।`],
      ["डिलीवरी कैसे ऑर्डर करें?", `GoFood (${g}) पर, या WhatsApp ${n} पर डिलीवरी क्षेत्र पूछें।`],
      ["आधिकारिक संपर्क कौन सा है?", `आधिकारिक वेबसाइट: dewatacafe.com। आधिकारिक WhatsApp: ${n}। अगर किसी और साइट या डायरेक्टरी पर अलग नंबर हो, तो यही नंबर इस्तेमाल करें।`],
    ],
  },
}

export const contactFaq = (locale: Locale) => text[locale]
