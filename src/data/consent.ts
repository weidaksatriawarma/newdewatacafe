// Consent wording per language. The `ads*` texts are used only when a paid-ads ID is set (src/lib/ads.ts):
// they replace the "no advertising" sentences of the privacy page. Legal basis: docs/PRIVACY_PDP.md.
// Not yet proofread by native speakers and not reviewed by a lawyer.
import type { Locale } from "./i18n"

export type ConsentText = {
  bar: string
  accept: string
  decline: string
  more: string
  statsOn: string
  statsOff: string
  turnOff: string
  turnOn: string
  abroad: string
  adsSummary: string
  adsUse: string
  adsCookies: string
  adsThird: string
}

export const consent: Record<Locale, ConsentText> = {
  id: {
    bar: "Boleh kami pakai cookie iklan (Meta, TikTok, Google) untuk mengukur hasil iklan?",
    accept: "Setuju",
    decline: "Tolak",
    more: "Privasi",
    statsOn: "Statistik kunjungan aktif di peramban ini.",
    statsOff: "Statistik kunjungan mati di peramban ini.",
    turnOff: "Matikan statistik",
    turnOn: "Aktifkan statistik",
    abroad: "Layanan tersebut dapat memproses data di server di luar Indonesia.",
    adsSummary: "Cookie iklan hanya dipakai kalau Anda setuju.",
    adsUse: "Kami tidak menjual data Anda. Dengan persetujuan Anda, kami mengukur hasil iklan dan dapat menayangkan iklan kepada pengunjung situs.",
    adsCookies: "Google Analytics dapat memasang cookie saat statistik aktif; di Uni Eropa, Inggris dan Swiss penyimpanan statistik mati secara bawaan. Cookie iklan baru dipasang setelah Anda menekan Setuju. Untuk menarik persetujuan, hapus data situs di peramban Anda.",
    adsThird: "Meta, TikTok dan Google Ads: pengukuran iklan, hanya setelah Anda setuju. Yang dikirim hanya halaman yang dibuka dan bahwa tombol kontak dipakai, bukan nama, nomor atau isi pesan. Kalau Anda datang dari iklan Google dan menekan Setuju, kode klik iklan ikut tertulis di pesan WhatsApp Anda. Kalau Anda membayar uang muka, restoran dapat melaporkan kode itu, waktu, dan nilainya ke Google Ads. Anda boleh menghapus kode itu sebelum mengirim.",
  },
  en: {
    bar: "May we use ad cookies (Meta, TikTok, Google) to measure our adverts?",
    accept: "Allow",
    decline: "Decline",
    more: "Privacy",
    statsOn: "Visit statistics are on in this browser.",
    statsOff: "Visit statistics are off in this browser.",
    turnOff: "Turn statistics off",
    turnOn: "Turn statistics on",
    abroad: "These services may process data on servers outside Indonesia.",
    adsSummary: "Ad cookies are used only if you allow them.",
    adsUse: "We do not sell your data. With your consent we measure our adverts and may show adverts to visitors of this site.",
    adsCookies: "Google Analytics may set cookies when statistics are on; in the EU, UK and Switzerland statistics storage is off by default. Ad cookies are set only after you press Allow. To withdraw, clear this site's data in your browser.",
    adsThird: "Meta, TikTok and Google Ads: ad measurement, only after you allow it. We send only the pages opened and that a contact button was used, never your name, number or message. If you came from a Google ad and pressed Allow, an ad click code is written into your WhatsApp message. If you pay a down payment, the restaurant may report that code, the time and the amount to Google Ads. You may delete the code before sending.",
  },
  zh: {
    bar: "是否允许我们使用广告 Cookie（Meta、TikTok、Google）来衡量广告效果？",
    accept: "允许",
    decline: "拒绝",
    more: "隐私",
    statsOn: "此浏览器已开启访问统计。",
    statsOff: "此浏览器已关闭访问统计。",
    turnOff: "关闭统计",
    turnOn: "开启统计",
    abroad: "这些服务可能在印度尼西亚境外的服务器上处理数据。",
    adsSummary: "只有在您允许时才使用广告 Cookie。",
    adsUse: "我们不出售您的数据。经您同意，我们会衡量广告效果，并可能向本网站访客展示广告。",
    adsCookies: "开启统计时，Google Analytics 可能设置 Cookie；在欧盟、英国和瑞士，统计存储默认关闭。只有在您点击“允许”后才会设置广告 Cookie。如需撤回，请在浏览器中清除本网站数据。",
    adsThird: "Meta、TikTok 和 Google Ads：广告效果衡量，仅在您允许后启用。只发送打开的页面以及使用了联系按钮这一事实，绝不发送姓名、号码或消息内容。如果您通过 Google 广告访问并点击了“允许”，您的 WhatsApp 消息中会附带广告点击代码。如果您支付订金，餐厅可能会将该代码、时间和金额回传给 Google Ads。发送前您可以删除该代码。",
  },
  ru: {
    bar: "Разрешить рекламные cookie (Meta, TikTok, Google), чтобы мы измеряли эффект рекламы?",
    accept: "Разрешить",
    decline: "Отклонить",
    more: "Конфиденциальность",
    statsOn: "Статистика посещений в этом браузере включена.",
    statsOff: "Статистика посещений в этом браузере выключена.",
    turnOff: "Выключить статистику",
    turnOn: "Включить статистику",
    abroad: "Эти сервисы могут обрабатывать данные на серверах за пределами Индонезии.",
    adsSummary: "Рекламные cookie используются только с вашего разрешения.",
    adsUse: "Мы не продаём ваши данные. С вашего согласия мы измеряем эффект рекламы и можем показывать рекламу посетителям сайта.",
    adsCookies: "Google Analytics может устанавливать cookie, когда статистика включена; в ЕС, Великобритании и Швейцарии хранение статистики по умолчанию выключено. Рекламные cookie ставятся только после нажатия «Разрешить». Чтобы отозвать согласие, очистите данные сайта в браузере.",
    adsThird: "Meta, TikTok и Google Ads: измерение рекламы только с вашего разрешения. Передаются лишь открытые страницы и факт нажатия кнопки связи, но не имя, номер или текст сообщения. Если вы пришли по рекламе Google и нажали «Разрешить», в ваше сообщение WhatsApp добавляется код рекламного клика. Если вы внесёте предоплату, ресторан может передать этот код, время и сумму в Google Ads. Код можно удалить перед отправкой.",
  },
  ko: {
    bar: "광고 효과 측정을 위해 광고 쿠키(Meta, TikTok, Google) 사용을 허용하시겠습니까?",
    accept: "허용",
    decline: "거부",
    more: "개인정보",
    statsOn: "이 브라우저에서 방문 통계가 켜져 있습니다.",
    statsOff: "이 브라우저에서 방문 통계가 꺼져 있습니다.",
    turnOff: "통계 끄기",
    turnOn: "통계 켜기",
    abroad: "이러한 서비스는 인도네시아 밖의 서버에서 데이터를 처리할 수 있습니다.",
    adsSummary: "광고 쿠키는 허용하신 경우에만 사용합니다.",
    adsUse: "데이터를 판매하지 않습니다. 동의하시면 광고 효과를 측정하고 사이트 방문자에게 광고를 보여 드릴 수 있습니다.",
    adsCookies: "통계가 켜져 있으면 Google Analytics가 쿠키를 설정할 수 있으며, EU·영국·스위스에서는 통계 저장이 기본적으로 꺼져 있습니다. 광고 쿠키는 ‘허용’을 누른 뒤에만 설정됩니다. 동의를 철회하려면 브라우저에서 이 사이트의 데이터를 삭제해 주세요.",
    adsThird: "Meta, TikTok, Google Ads: 허용하신 경우에만 광고를 측정합니다. 열어 본 페이지와 연락 버튼 사용 사실만 전송하며, 이름·번호·메시지는 보내지 않습니다. Google 광고를 통해 방문하여 허용을 누르면 WhatsApp 메시지에 광고 클릭 코드가 포함됩니다. 예약금을 결제하시면 식당이 해당 코드, 시간, 금액을 Google Ads에 전달할 수 있습니다. 보내기 전에 코드를 지우셔도 됩니다.",
  },
  fr: {
    bar: "Autorisez-vous les cookies publicitaires (Meta, TikTok, Google) pour mesurer nos annonces ?",
    accept: "Autoriser",
    decline: "Refuser",
    more: "Confidentialité",
    statsOn: "Les statistiques de visite sont activées dans ce navigateur.",
    statsOff: "Les statistiques de visite sont désactivées dans ce navigateur.",
    turnOff: "Désactiver les statistiques",
    turnOn: "Activer les statistiques",
    abroad: "Ces services peuvent traiter des données sur des serveurs hors d’Indonésie.",
    adsSummary: "Les cookies publicitaires ne sont utilisés qu’avec votre accord.",
    adsUse: "Nous ne vendons pas vos données. Avec votre accord, nous mesurons nos annonces et pouvons en montrer aux visiteurs du site.",
    adsCookies: "Google Analytics peut déposer des cookies quand les statistiques sont activées ; dans l’UE, au Royaume-Uni et en Suisse, ce stockage est désactivé par défaut. Les cookies publicitaires ne sont déposés qu’après « Autoriser ». Pour retirer votre accord, effacez les données de ce site dans votre navigateur.",
    adsThird: "Meta, TikTok et Google Ads : mesure publicitaire, uniquement après votre accord. Seules les pages ouvertes et l’usage d’un bouton de contact sont transmis, jamais votre nom, numéro ou message. Si vous venez d'une annonce Google et avez accepté, un code de clic publicitaire est ajouté à votre message WhatsApp. Si vous versez un acompte, le restaurant peut transmettre ce code, l'heure et le montant à Google Ads. Vous pouvez supprimer le code avant l'envoi.",
  },
  ja: {
    bar: "広告の効果測定のため、広告Cookie（Meta・TikTok・Google）の使用を許可しますか？",
    accept: "許可する",
    decline: "拒否する",
    more: "プライバシー",
    statsOn: "このブラウザではアクセス統計がオンです。",
    statsOff: "このブラウザではアクセス統計がオフです。",
    turnOff: "統計をオフにする",
    turnOn: "統計をオンにする",
    abroad: "これらのサービスは、インドネシア国外のサーバーでデータを処理する場合があります。",
    adsSummary: "広告Cookieは許可された場合のみ使用します。",
    adsUse: "お客様の情報を販売することはありません。同意をいただいた場合、広告の効果を測定し、当サイトの訪問者に広告を表示することがあります。",
    adsCookies: "統計がオンの場合、Google AnalyticsがCookieを設定することがあります。EU・英国・スイスでは統計の保存は初期状態でオフです。広告Cookieは「許可する」を押した後にのみ設定されます。同意を撤回するには、ブラウザで当サイトのデータを削除してください。",
    adsThird: "Meta・TikTok・Google広告：許可された場合のみ広告を測定します。送信するのは閲覧ページと連絡ボタンを使った事実だけで、お名前・番号・メッセージは送りません。Google広告からアクセスして「許可」を押した場合、WhatsAppメッセージに広告クリックコードが追加されます。前金をお支払いいただいた場合、当店はそのコード、日時、金額をGoogle広告に報告することがあります。送信前にコードを削除できます。",
  },
  hi: {
    bar: "क्या हम विज्ञापनों का असर मापने के लिए विज्ञापन कुकी (Meta, TikTok, Google) इस्तेमाल कर सकते हैं?",
    accept: "अनुमति दें",
    decline: "मना करें",
    more: "गोपनीयता",
    statsOn: "इस ब्राउज़र में विज़िट आँकड़े चालू हैं।",
    statsOff: "इस ब्राउज़र में विज़िट आँकड़े बंद हैं।",
    turnOff: "आँकड़े बंद करें",
    turnOn: "आँकड़े चालू करें",
    abroad: "ये सेवाएँ इंडोनेशिया के बाहर के सर्वरों पर डेटा संसाधित कर सकती हैं।",
    adsSummary: "विज्ञापन कुकी केवल आपकी अनुमति से इस्तेमाल होती हैं।",
    adsUse: "हम आपका डेटा नहीं बेचते। आपकी सहमति से हम विज्ञापनों का असर मापते हैं और साइट पर आए लोगों को विज्ञापन दिखा सकते हैं।",
    adsCookies: "आँकड़े चालू होने पर Google Analytics कुकी लगा सकता है; EU, UK और स्विट्ज़रलैंड में यह पहले से बंद रहता है। विज्ञापन कुकी ‘अनुमति दें’ दबाने के बाद ही लगती हैं। सहमति वापस लेने के लिए ब्राउज़र में इस साइट का डेटा मिटाएँ।",
    adsThird: "Meta, TikTok और Google Ads: केवल आपकी अनुमति के बाद विज्ञापन मापन। सिर्फ़ खोले गए पेज और संपर्क बटन का इस्तेमाल भेजा जाता है, आपका नाम, नंबर या संदेश कभी नहीं। अगर आप Google विज्ञापन से आए हैं और आपने अनुमति दी है, तो आपके WhatsApp संदेश में विज्ञापन क्लिक कोड जुड़ जाता है। अगर आप अग्रिम राशि देते हैं, तो रेस्टोरेंट वह कोड, समय और रकम Google Ads को भेज सकता है। भेजने से पहले आप कोड हटा सकते हैं।",
  },
}
