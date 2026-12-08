"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type Lang = "TR" | "EN" | "DE" | "RU";

export const LANGS: Lang[] = ["TR", "EN", "DE", "RU"];

const DICT = {
  TR: {
    htmlLang: "tr",
    brandSub: "Ağız ve Diş Sağlığı",
    nav: ["Tedaviler", "Gülüş Stüdyosu", "Uluslararası", "Hekimler", "SSS", "İletişim"],
    book: "Randevu al",
    hello: "Hoş geldiniz",
    heroTitle1: "Size ait bir gülüş,",
    heroTitleAccent: "milimetrik",
    heroTitle2: "planla.",
    heroDesc:
      "Gülüş tasarımı, lamina ve implant tedavilerini dijital olarak planlıyor, sonucu tedaviden önce birlikte deniyoruz. Konyaaltı'nda, denize birkaç dakika mesafede.",
    designSmile: "Gülüşünü tasarla",
    stats: [
      { k: "Dijital", v: "planlama ve prova" },
      { k: "4 dil", v: "hasta koordinasyonu" },
      { k: "25 dk", v: "havalimanına" },
    ],
    contactBtn: "İletişim",
    closeBtn: "Kapat",
    waSub: "Hemen mesaj gönderin",
    callTitle: "Direkt Ara",
    mapTitle: "Konum & Yol Tarifi",
  },
  EN: {
    htmlLang: "en",
    brandSub: "Dental & Oral Health",
    nav: ["Treatments", "Smile Studio", "International", "Doctors", "FAQ", "Contact"],
    book: "Book now",
    hello: "Welcome",
    heroTitle1: "A smile made for you,",
    heroTitleAccent: "millimeter",
    heroTitle2: "planned.",
    heroDesc:
      "We digitally plan smile design, porcelain veneers, and dental implants—and preview your result together before treatment. In Konyaaltı, minutes from the sea.",
    designSmile: "Design your smile",
    stats: [
      { k: "Digital", v: "planning & mock-up" },
      { k: "4 langs", v: "patient coordination" },
      { k: "25 min", v: "to Antalya Airport" },
    ],
    contactBtn: "Contact",
    closeBtn: "Close",
    waSub: "Message us instantly",
    callTitle: "Call Directly",
    mapTitle: "Location & Directions",
  },
  DE: {
    htmlLang: "de",
    brandSub: "Zahnmedizin & Ästhetik",
    nav: ["Behandlungen", "Lächeln-Studio", "International", "Ärzte", "FAQ", "Kontakt"],
    book: "Termin buchen",
    hello: "Willkommen",
    heroTitle1: "Ihr eigenes Lächeln,",
    heroTitleAccent: "millimetergenau",
    heroTitle2: "geplant.",
    heroDesc:
      "Wir planen Smile-Design, Veneers und Implantate digital und testen das Ergebnis gemeinsam vor der Behandlung. In Konyaaltı, nur Minuten vom Meer entfernt.",
    designSmile: "Lächeln gestalten",
    stats: [
      { k: "Digital", v: "Planung & Mock-up" },
      { k: "4 Spr.", v: "Patientenbetreuung" },
      { k: "25 Min", v: "zum Flughafen" },
    ],
    contactBtn: "Kontakt",
    closeBtn: "Schließen",
    waSub: "Direkt schreiben",
    callTitle: "Direkt anrufen",
    mapTitle: "Standort & Route",
  },
  RU: {
    htmlLang: "ru",
    brandSub: "Стоматологический центр",
    nav: ["Лечение", "Студия улыбки", "Иностранным", "Врачи", "Вопросы", "Контакты"],
    book: "Записаться",
    hello: "Добро пожаловать",
    heroTitle1: "Улыбка для вас,",
    heroTitleAccent: "миллиметрово",
    heroTitle2: "спланирована.",
    heroDesc:
      "Мы планируем дизайн улыбки, виниры и имплантацию в цифровом формате и примеряем результат до начала лечения. В Коньяалты, в нескольких минутах от моря.",
    designSmile: "Создать улыбку",
    stats: [
      { k: "Цифровой", v: "план и примерка" },
      { k: "4 языка", v: "координация" },
      { k: "25 мин", v: "до аэропорта" },
    ],
    contactBtn: "Связаться",
    closeBtn: "Закрыть",
    waSub: "Напишите нам сейчас",
    callTitle: "Позвонить",
    mapTitle: "Локация и маршрут",
  },
} as const;

type LangCtx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (typeof DICT)[Lang];
};

const Ctx = createContext<LangCtx>({
  lang: "TR",
  setLang: () => {},
  t: DICT.TR,
});

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("TR");

  useEffect(() => {
    const saved = localStorage.getItem("sedef-lang") as Lang | null;
    if (saved && LANGS.includes(saved)) {
      setLangState(saved);
      document.documentElement.lang = DICT[saved].htmlLang;
    }
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("sedef-lang", l);
    document.documentElement.lang = DICT[l].htmlLang;
  };

  return <Ctx.Provider value={{ lang, setLang, t: DICT[lang] }}>{children}</Ctx.Provider>;
}

export function useLang() {
  return useContext(Ctx);
}
