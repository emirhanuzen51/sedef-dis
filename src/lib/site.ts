/**
 * KLİNİK BİLGİLERİ — tek kaynak.
 * Tasarım taslağıdır: klinik adı, hekimler, adres ve iletişim bilgileri kurgusaldır.
 */
export const site = {
  name: "Sedef",
  full: "Sedef Ağız ve Diş Sağlığı Merkezi",
  short: "Sedef Diş",
  city: "Antalya",
  district: "Konyaaltı",
  address: "Liman Mahallesi, Atatürk Bulvarı No: 000, Konyaaltı / Antalya",
  phoneDisplay: "0 (242) 000 00 00",
  phoneHref: "tel:+902420000000",
  whatsapp: "905000000000",
  email: "randevu@sedefdis.com.tr",
  hours: "Pazartesi – Cumartesi · 09.00 – 19.00",
  airport: "Antalya Havalimanı'na yaklaşık 25 dakika",
  site: process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || "https://sedef-dis.vercel.app",
};

export const nav = [
  { href: "/#tedaviler", label: "Tedaviler" },
  { href: "/#gulus-studyosu", label: "Gülüş Stüdyosu" },
  { href: "/#uluslararasi", label: "Uluslararası" },
  { href: "/#hekimler", label: "Hekimler" },
  { href: "/#sss", label: "SSS" },
  { href: "/iletisim", label: "İletişim" },
];

export function whatsappUrl(text?: string) {
  const t = text || `Merhaba, ${site.full} web sitesi üzerinden yazıyorum. Randevu almak istiyorum.`;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(t)}`;
}

export const disclaimer =
  "Bu sitedeki bilgiler genel bilgilendirme amaçlıdır; muayene ve hekim değerlendirmesinin yerini tutmaz. Tedavi süreleri ve sonuçları kişiden kişiye değişir. Görseller temsilidir.";
