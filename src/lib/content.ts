/** Hekimler — kurgusal isimler */
export const doctors = [
  { name: "Dt. Selin Aras", role: "Estetik diş hekimliği", focus: ["Gülüş tasarımı", "Lamina"], langs: "TR · EN", hue: "from-[#5b4cf0] to-[#a79cff]" },
  { name: "Dr. Dt. Kaan Erel", role: "Ağız, diş ve çene cerrahisi", focus: ["İmplant", "Kemik ogmentasyonu"], langs: "TR · DE", hue: "from-[#10795a] to-[#7fd8b8]" },
  { name: "Uzm. Dt. Mira Yalın", role: "Ortodonti", focus: ["Şeffaf plak", "Ortodonti"], langs: "TR · EN · RU", hue: "from-[#e0567a] to-[#ffb3c4]" },
];

/** Uluslararası hasta bölümü — dört dil */
export const intl: Record<string, { label: string; title: string; text: string; steps: string[]; extras: string[]; cta: string }> = {
  tr: {
    label: "Türkçe",
    title: "Antalya'da tedavi, tek bir planla.",
    text: "Yurt dışından gelen hastalarımız için tedavi planını gelmeden önce hazırlıyor, konaklama ve ulaşımı tek bir koordinatörle planlıyoruz.",
    steps: ["Fotoğraf ve röntgeninizi gönderin", "Hekim ön planı ve takvimi hazırlansın", "Antalya'da tedaviniz yapılsın", "Dönüş sonrası çevrim içi kontrol"],
    extras: ["Havalimanı transferi", "Otel koordinasyonu", "Kişisel hasta koordinatörü"],
    cta: "Ön değerlendirme iste",
  },
  en: {
    label: "English",
    title: "Treatment in Antalya, with one clear plan.",
    text: "For our international patients we prepare the treatment plan before you travel and coordinate your stay and transfers through a single coordinator.",
    steps: ["Send your photos and X-ray", "Receive the dentist's preliminary plan and schedule", "Have your treatment in Antalya", "Online follow-up after you return"],
    extras: ["Airport transfer", "Hotel coordination", "Personal patient coordinator"],
    cta: "Request an assessment",
  },
  de: {
    label: "Deutsch",
    title: "Behandlung in Antalya – mit einem klaren Plan.",
    text: "Für internationale Patienten erstellen wir den Behandlungsplan vor Ihrer Anreise und koordinieren Unterkunft und Transfers über eine feste Ansprechperson.",
    steps: ["Fotos und Röntgenbild senden", "Vorläufigen Plan und Terminplan erhalten", "Behandlung in Antalya", "Online-Nachkontrolle nach der Rückreise"],
    extras: ["Flughafentransfer", "Hotelkoordination", "Persönliche Patientenbetreuung"],
    cta: "Einschätzung anfragen",
  },
  ru: {
    label: "Русский",
    title: "Лечение в Анталье по единому плану.",
    text: "Для иностранных пациентов мы готовим план лечения до поездки и организуем проживание и трансфер через одного координатора.",
    steps: ["Отправьте фото и рентгеновский снимок", "Получите предварительный план и график", "Пройдите лечение в Анталье", "Онлайн-контроль после возвращения"],
    extras: ["Трансфер из аэропорта", "Помощь с отелем", "Личный координатор"],
    cta: "Запросить оценку",
  },
};

/** Online ön değerlendirme için fotoğraf rehberi */
export const photoGuide = [
  { id: "front", t: "Önden gülüş", d: "Doğal ışıkta, kameraya bakarak geniş gülümseyin; dişleriniz görünsün." },
  { id: "right", t: "Sağ yan", d: "Başınızı sola çevirin; sağ yandan dişleriniz ve dudak çizginiz görünsün." },
  { id: "left", t: "Sol yan", d: "Başınızı sağa çevirin; sol yandan dişleriniz görünsün." },
  { id: "upper", t: "Üst çene", d: "Başınızı geriye yaslayın, ağzınızı açın; üst dişlerin çiğneme yüzeyleri görünsün." },
  { id: "lower", t: "Alt çene", d: "Başınızı öne eğin, ağzınızı açın; alt dişlerin çiğneme yüzeyleri görünsün." },
];

export const tech = [
  { t: "Ağız içi tarayıcı", d: "Ölçü maddesi yerine dijital tarama; daha konforlu ve hassas ölçü." },
  { t: "3B tomografi", d: "İmplant ve cerrahi planlamada kemiğin üç boyutlu görüntüsü." },
  { t: "Dijital gülüş tasarımı", d: "Fotoğraf ve video analiziyle yüz oranlarınıza göre planlama." },
  { t: "Sterilizasyon zinciri", d: "Her hasta için paketli ve kayıt altına alınan steril aletler." },
];

export const faqs = [
  { q: "İlk muayenede neler yapılıyor?", a: "Ağız içi muayene, gerekli röntgenler ve beklentilerinizin konuşulmasıyla başlar. Sonunda size seçenekleri, tahmini süreyi ve seans planını içeren yazılı bir tedavi planı sunulur." },
  { q: "Tedavi ücretleri neden sitede yok?", a: "Ücret; tedavinin kapsamına, diş sayısına ve kullanılacak malzemeye göre değişir. Muayene veya fotoğraflı ön değerlendirme sonrasında size kişisel ve yazılı bir plan iletilir." },
  { q: "Yurt dışından geliyorum, kaç gün kalmam gerekir?", a: "Tedaviye göre değişir. Lamina ve zirkonyum gibi tedaviler genellikle 5–7 iş günü sürer; implantta cerrahi ve kron aşamaları için iki ayrı ziyaret gerekebilir." },
  { q: "Tedavi sırasında ağrı hisseder miyim?", a: "İşlemler lokal anestezi altında yapılır. Kaygılı hastalarımız için işlem öncesinde sürecin her adımını anlatıyor, ihtiyaç halinde mola veriyoruz." },
  { q: "Tedavi sonrası kontrol nasıl yapılıyor?", a: "Antalya'daki hastalarımız klinikte; yurt dışındaki hastalarımız ise fotoğraf ve görüntülü görüşme ile takip edilir." },
  { q: "Görsellerdeki gülüşler gerçek hasta sonuçları mı?", a: "Hayır. Sitedeki fotoğraflar ve gülüş simülatörü temsilidir. Gerçek sonuç, muayene ve kişisel planlamaya göre belirlenir." },
];
