export type Treatment = {
  slug: string;
  title: string;
  short: string;
  image: string;
  tone: "violet" | "mint" | "blush";
  facts: { k: string; v: string }[];
  lead: string;
  forWho: string[];
  steps: { t: string; d: string }[];
  care: string[];
  faq: { q: string; a: string }[];
};

/** Süreler genel aralıklardır; kişiye ve klinik değerlendirmeye göre değişir. */
export const treatments: Treatment[] = [
  {
    slug: "gulus-tasarimi",
    title: "Gülüş Tasarımı",
    short: "Yüz oranlarınıza göre dijital olarak planlanan, önceden denenebilen gülüş.",
    image: "/img/gulus.jpg",
    tone: "violet",
    facts: [{ k: "Seans", v: "2–4" }, { k: "Süre", v: "1–2 hafta" }, { k: "Planlama", v: "Dijital" }],
    lead: "Gülüş tasarımı tek bir tedavi değil, bir planlama yöntemidir. Yüz hatlarınız, dudak çizginiz ve diş oranlarınız fotoğraf ve video ile analiz edilir; ortaya çıkan tasarım tedaviden önce ağzınızda geçici olarak denenir.",
    forWho: ["Diş renginden, formundan veya oranlarından memnun olmayanlar", "Birden fazla estetik tedaviyi tek planda birleştirmek isteyenler", "Sonucu tedaviden önce görmek isteyenler"],
    steps: [
      { t: "Analiz", d: "Yüz ve gülüş fotoğrafları, video ve ağız içi dijital tarama alınır." },
      { t: "Dijital tasarım", d: "Diş formu, boyu ve rengi yüz oranlarınıza göre planlanır." },
      { t: "Prova", d: "Tasarım geçici bir maketle (mock-up) ağzınızda denenir, birlikte düzenlenir." },
      { t: "Uygulama", d: "Onaylanan tasarım lamina, zirkonyum, beyazlatma veya bonding ile uygulanır." },
    ],
    care: ["Altı ayda bir kontrol", "Diş ipi ve arayüz fırçası kullanımı", "Gece diş sıkma varsa koruyucu plak"],
    faq: [
      { q: "Gülüş tasarımı her zaman lamina mı demek?", a: "Hayır. Plan; beyazlatma, bonding, ortodonti veya lamina gibi farklı tedavilerin bir veya birkaçını içerebilir. Amaç, en az müdahale ile hedeflenen görünüme ulaşmaktır." },
      { q: "Sonucu önceden görebilir miyim?", a: "Evet. Dijital tasarımın yanı sıra geçici maket provası ile sonuç tedaviye başlamadan ağız içinde denenebilir." },
    ],
  },
  {
    slug: "porselen-lamina",
    title: "Porselen Lamina",
    short: "Diş yüzeyine yapıştırılan ince porselen yapraklarla form ve renk düzenleme.",
    image: "/img/ayna.jpg",
    tone: "blush",
    facts: [{ k: "Seans", v: "2–3" }, { k: "Süre", v: "5–7 iş günü" }, { k: "Kalınlık", v: "0,3–0,7 mm" }],
    lead: "Lamina, dişin ön yüzeyine yapıştırılan ince porselen yapraklardır. Renk, form, küçük aralıklar ve kırıklar tek bir uygulama ile düzenlenebilir.",
    forWho: ["Renklenmesi beyazlatma ile geçmeyen dişler", "Küçük aralık veya form bozuklukları", "Kırık veya aşınmış ön dişler"],
    steps: [
      { t: "Planlama", d: "Gülüş tasarımı ve maket provası ile form ve renk belirlenir." },
      { t: "Hazırlık", d: "Diş yüzeyi gerektiği kadar, minimal düzeyde hazırlanır ve dijital ölçü alınır." },
      { t: "Geçici", d: "Laminalar hazırlanırken geçici yapılar kullanılır." },
      { t: "Yapıştırma", d: "Laminalar prova edilir ve özel yapıştırıcılarla sabitlenir." },
    ],
    care: ["Sert cisimleri ön dişlerle ısırmamak", "Düzenli kontrol ve profesyonel temizlik", "Diş sıkma varsa gece plağı"],
    faq: [
      { q: "Lamina için dişler küçültülür mü?", a: "Çoğu durumda yalnızca mine yüzeyinde minimal bir hazırlık yapılır. Bazı durumlarda hazırlıksız (no-prep) lamina da mümkündür; bu muayene ile belirlenir." },
      { q: "Laminalar renk değiştirir mi?", a: "Porselen, doğal dişe göre renklenmeye karşı oldukça dirençlidir. Uzun ömür için düzenli bakım ve kontrol önemlidir." },
    ],
  },
  {
    slug: "implant",
    title: "İmplant Tedavisi",
    short: "Eksik dişlerin yerine çene kemiğine yerleştirilen titanyum kökler.",
    image: "/img/aletler.jpg",
    tone: "mint",
    facts: [{ k: "Cerrahi", v: "1 seans" }, { k: "Kaynaşma", v: "2–6 ay" }, { k: "Planlama", v: "3B tomografi" }],
    lead: "İmplant, eksik dişin kökünün yerini alan titanyum bir vidadır. Kemikle kaynaştıktan sonra üzerine kron yapılır ve doğal bir diş gibi işlev görür.",
    forWho: ["Bir veya birden fazla dişi eksik olanlar", "Hareketli protezden sabit çözüme geçmek isteyenler", "Yeterli kemik desteği olan veya kemik ogmentasyonu uygun hastalar"],
    steps: [
      { t: "Değerlendirme", d: "3B tomografi ile kemik hacmi ve sinir konumları incelenir." },
      { t: "Cerrahi", d: "Lokal anestezi altında implant yerleştirilir." },
      { t: "Kaynaşma", d: "İmplantın kemikle kaynaşması için genellikle birkaç ay beklenir." },
      { t: "Kron", d: "Dijital ölçü ile hazırlanan kron implant üzerine sabitlenir." },
    ],
    care: ["İlk günlerde soğuk uygulama ve yumuşak beslenme", "Sigaradan uzak durmak", "Düzenli kontrol ve implant çevresi temizliği"],
    faq: [
      { q: "İmplant ağrılı bir işlem mi?", a: "İşlem lokal anestezi altında yapılır. Sonrasında birkaç gün hafif şişlik ve hassasiyet olabilir; hekiminizin önerdiği ilaçlarla kontrol edilir." },
      { q: "Herkese implant yapılabilir mi?", a: "Kemik yapısı, genel sağlık durumu ve bazı sistemik hastalıklar değerlendirilir. Uygunluk ancak muayene ve görüntüleme ile belirlenir." },
    ],
  },
  {
    slug: "zirkonyum-kaplama",
    title: "Zirkonyum Kaplama",
    short: "Metal desteksiz, ışık geçirgen ve dayanıklı kaplamalar.",
    image: "/img/tedavi-odasi.jpg",
    tone: "violet",
    facts: [{ k: "Seans", v: "2–3" }, { k: "Süre", v: "5–7 iş günü" }, { k: "Altyapı", v: "Metal içermez" }],
    lead: "Zirkonyum kaplamalar, metal altyapı içermediği için doğal dişe yakın ışık geçirgenliği sunar. Hem ön hem arka dişlerde dayanıklı bir çözümdür.",
    forWho: ["Büyük dolgulu veya kanal tedavili dişler", "Eski metal destekli kaplamaların yenilenmesi", "Renk ve form değişikliği gereken dişler"],
    steps: [
      { t: "Hazırlık", d: "Dişler kaplama için hazırlanır ve dijital ölçü alınır." },
      { t: "Geçici", d: "Kalıcı kaplamalar hazırlanırken geçici kaplamalar takılır." },
      { t: "Prova", d: "Renk, uyum ve kapanış kontrol edilir." },
      { t: "Simantasyon", d: "Kaplamalar kalıcı olarak yapıştırılır." },
    ],
    care: ["Diş ipi ile kaplama kenarlarının temizliği", "Altı ayda bir kontrol", "Diş sıkma varsa gece plağı"],
    faq: [
      { q: "Zirkonyum ile lamina arasındaki fark nedir?", a: "Lamina yalnızca ön yüzeyi kaplar ve daha az hazırlık gerektirir; zirkonyum ise dişi tamamen sarar ve daha fazla madde kaybı olan dişlerde tercih edilir." },
      { q: "Zirkonyum kaplamalar ne kadar dayanır?", a: "Ağız hijyeni, beslenme ve düzenli kontrole bağlı olarak uzun yıllar kullanılabilir." },
    ],
  },
  {
    slug: "seffaf-plak",
    title: "Şeffaf Plak",
    short: "Telsiz, çıkarılabilir ve neredeyse görünmez ortodontik tedavi.",
    image: "/img/fircalar.jpg",
    tone: "mint",
    facts: [{ k: "Süre", v: "6–18 ay" }, { k: "Kullanım", v: "Günde 20–22 saat" }, { k: "Kontrol", v: "6–8 haftada bir" }],
    lead: "Şeffaf plaklar, dişleri planlanmış adımlarla hareket ettiren kişiye özel, şeffaf apareylerdir. Yemek ve fırçalama sırasında çıkarılabilir.",
    forWho: ["Hafif ve orta düzey çapraşıklık", "Diş aralıkları", "Telli tedavi istemeyen yetişkinler"],
    steps: [
      { t: "Dijital tarama", d: "Ağız içi tarayıcı ile ölçü alınır, tedavi 3B olarak planlanır." },
      { t: "Plan sunumu", d: "Dişlerin adım adım hareketi ve tahmini süre size gösterilir." },
      { t: "Plak kullanımı", d: "Plaklar belirlenen aralıklarla yenilenir." },
      { t: "Pekiştirme", d: "Tedavi sonunda sonucu korumak için pekiştirme apareyi kullanılır." },
    ],
    care: ["Plakları günde 20–22 saat takmak", "Plak takmadan önce dişleri fırçalamak", "Plakları sıcak sudan korumak"],
    faq: [
      { q: "Şeffaf plak herkese uygun mu?", a: "Hafif ve orta düzey sorunlarda etkilidir. İleri iskeletsel sorunlarda farklı tedaviler gerekebilir; uygunluk ortodontik muayene ile belirlenir." },
      { q: "Konuşmamı etkiler mi?", a: "İlk birkaç gün hafif bir uyum süreci olabilir; çoğu kişi kısa sürede alışır." },
    ],
  },
  {
    slug: "dis-beyazlatma",
    title: "Diş Beyazlatma",
    short: "Hekim kontrolünde, klinikte veya evde uygulanan renk açma.",
    image: "/img/bambu.jpg",
    tone: "blush",
    facts: [{ k: "Klinikte", v: "1 seans" }, { k: "Süre", v: "45–60 dk" }, { k: "Ev tipi", v: "1–2 hafta" }],
    lead: "Beyazlatma, diş yüzeyine zarar vermeden doğal dişin rengini açan bir uygulamadır. Klinikte tek seansta veya kişiye özel plaklarla evde yapılabilir.",
    forWho: ["Kahve, çay veya sigara kaynaklı renklenmeler", "Yaşa bağlı sararma", "Lamina öncesi renk uyumu"],
    steps: [
      { t: "Muayene", d: "Çürük, diş eti ve hassasiyet durumu kontrol edilir; diş taşı temizlenir." },
      { t: "Renk kaydı", d: "Başlangıç rengi skala ile kaydedilir." },
      { t: "Uygulama", d: "Diş eti korunarak beyazlatma jeli uygulanır." },
      { t: "Takip", d: "Sonuç ve hassasiyet kontrol edilir, bakım önerileri verilir." },
    ],
    care: ["İlk 48 saat renkli içecek ve sigaradan kaçınmak", "Hassasiyet için önerilen macunu kullanmak", "Gerekirse yıllık destek uygulaması"],
    faq: [
      { q: "Beyazlatma dişlere zarar verir mi?", a: "Hekim kontrolünde ve uygun yoğunlukta yapılan beyazlatma mineye zarar vermez. Geçici hassasiyet görülebilir." },
      { q: "Dolgu ve kaplamalar da beyazlar mı?", a: "Hayır. Beyazlatma yalnızca doğal diş dokusunu etkiler; ön dişlerdeki dolgular gerekirse renk uyumu için yenilenir." },
    ],
  },
];

export const getTreatment = (slug: string) => treatments.find((t) => t.slug === slug);
