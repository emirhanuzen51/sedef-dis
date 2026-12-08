"use client";

import { useState } from "react";
import { useLang, type Lang } from "@/lib/i18n";

const CASES: {
  id: string;
  image: string;
  title: Record<Lang, string>;
  duration: Record<Lang, string>;
  note: Record<Lang, string>;
}[] = [
  {
    id: "lamina",
    image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=85",
    title: { TR: "Porselen Lamina", EN: "Porcelain Veneers", DE: "Porzellan-Veneers", RU: "Фарфоровые виниры" },
    duration: { TR: "5 gün · 8 diş", EN: "5 days · 8 teeth", DE: "5 Tage · 8 Zähne", RU: "5 дней · 8 зубов" },
    note: {
      TR: "Minimal aşındırma ile doğal mine parlaklığı ve simetrik gülüş hattı.",
      EN: "Natural enamel translucency and balanced smile symmetry with minimal prep.",
      DE: "Natürliche Schmelztransparenz und symmetrische Lachlinie bei minimaler Präparation.",
      RU: "Естественный блеск эмали и симметричная линия улыбки при минимальной обточке.",
    },
  },
  {
    id: "zirkonyum",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=85",
    title: { TR: "Zirkonyum Gülüş Tasarımı", EN: "Zirconia Smile Design", DE: "Zirkon Smile-Design", RU: "Дизайн улыбки цирконием" },
    duration: { TR: "6 gün · 16 diş", EN: "6 days · 16 teeth", DE: "6 Tage · 16 Zähne", RU: "6 дней · 16 зубов" },
    note: {
      TR: "Renklenmiş eski restorasyonların monolitik zirkonyum ile yenilenmesi.",
      EN: "Replacing discolored restorations with high-translucency zirconia crowns.",
      DE: "Erneuerung verfärbter Restaurationen mit hochtransluzentem Zirkon.",
      RU: "Замена старых реставраций высокоэстетичными циркониевыми коронками.",
    },
  },
  {
    id: "beyazlatma",
    image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1200&q=85",
    title: { TR: "Lazer Beyazlatma + Bonding", EN: "Laser Whitening + Bonding", DE: "Laser-Bleaching + Bonding", RU: "Отбеливание + Бондинг" },
    duration: { TR: "1 seans · 90 dk", EN: "1 visit · 90 min", DE: "1 Sitzung · 90 Min", RU: "1 визит · 90 мин" },
    note: {
      TR: "Aynı gün içinde 4 tona kadar açılma ve kesici kenar estetik düzenlemesi.",
      EN: "Up to 4 shades brighter in a single visit with subtle edge contouring.",
      DE: "Bis zu 4 Nuancen heller in einer Sitzung mit feiner Kantenkorrektur.",
      RU: "Осветление до 4 тонов за один визит и деликатная коррекция формы.",
    },
  },
];

const LABELS: Record<Lang, { eyebrow: string; h2a: string; h2b: string; desc: string; before: string; after: string; drag: string }> = {
  TR: { eyebrow: "Öncesi / Sonrası", h2a: "Farkı", h2b: "kendiniz görün.", desc: "Ortadaki kaydırıcıyı sağa ve sola çekerek temsili tedavi dönüşümünü inceleyin.", before: "ÖNCESİ", after: "SONRASI", drag: "Kaydırın" },
  EN: { eyebrow: "Before / After", h2a: "See the", h2b: "transformation.", desc: "Drag the center slider left and right to preview the sample aesthetic result.", before: "BEFORE", after: "AFTER", drag: "Drag" },
  DE: { eyebrow: "Vorher / Nachher", h2a: "Sehen Sie den", h2b: "Unterschied.", desc: "Ziehen Sie den Regler nach links und rechts, um die beispielhafte Veränderung zu sehen.", before: "VORHER", after: "NACHHER", drag: "Ziehen" },
  RU: { eyebrow: "До / После", h2a: "Увидьте", h2b: "результат.", desc: "Перемещайте ползунок влево и вправо, чтобы сравнить пример эстетического результата.", before: "ДО", after: "ПОСЛЕ", drag: "Тяните" },
};

export function BeforeAfter() {
  const { lang } = useLang();
  const [active, setActive] = useState(0);
  const [pos, setPos] = useState(50);
  const c = CASES[active];
  const L = LABELS[lang];

  return (
    <section className="px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="label text-violet">{L.eyebrow}</p>
            <h2 className="mt-3 font-display text-[clamp(2.2rem,4.6vw,4rem)] font-bold leading-[1] tracking-[-0.03em]">
              {L.h2a} <span className="text-violet">{L.h2b}</span>
            </h2>
          </div>
          <p className="max-w-md text-[15.5px] leading-relaxed text-mute">{L.desc}</p>
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="relative aspect-[16/10] w-full select-none overflow-hidden rounded-[2rem] bg-ink shadow-2xl ring-1 ring-ink/10">
              {/* After (Full crisp bright smile) */}
              <img src={c.image} alt={c.title[lang]} className="h-full w-full object-cover brightness-105 contrast-105" />

              {/* Before (Clipped overlay with warm/muted tone simulating pre-treatment) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
              >
                <img
                  src={c.image}
                  alt={`${c.title[lang]} ${L.before}`}
                  className="h-full w-full object-cover brightness-90 contrast-90 sepia-[0.38] saturate-75"
                />
              </div>

              {/* Labels */}
              <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-black/65 px-3.5 py-1 text-[11px] font-bold tracking-[0.2em] text-white backdrop-blur">
                {L.before}
              </span>
              <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-violet px-3.5 py-1 text-[11px] font-bold tracking-[0.2em] text-white shadow">
                {L.after}
              </span>

              {/* Divider line + handle */}
              <div
                className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.6)]"
                style={{ left: `${pos}%` }}
              >
                <div className="absolute left-1/2 top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-violet shadow-xl ring-2 ring-violet/30">
                  <span className="text-xs font-extrabold">⇄</span>
                </div>
              </div>

              {/* Accessible range input covering the whole image */}
              <input
                type="range"
                min={5}
                max={95}
                value={pos}
                onChange={(e) => setPos(Number(e.target.value))}
                aria-label={L.drag}
                className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
              />
            </div>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-4">
            {CASES.map((item, idx) => {
              const on = idx === active;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActive(idx)}
                  className={`rounded-3xl border p-5 text-left transition-all ${
                    on
                      ? "border-violet bg-violet text-white shadow-xl shadow-violet/25"
                      : "border-ink/10 bg-white text-ink hover:border-violet/40"
                  }`}
                >
                  <p className={`text-[11px] font-bold uppercase tracking-[0.18em] ${on ? "text-white/75" : "text-violet"}`}>
                    {item.duration[lang]}
                  </p>
                  <p className="mt-1 font-display text-xl font-bold">{item.title[lang]}</p>
                  <p className={`mt-2 text-sm leading-relaxed ${on ? "text-white/85" : "text-mute"}`}>
                    {item.note[lang]}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
