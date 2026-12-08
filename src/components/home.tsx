"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { treatments } from "@/lib/treatments";
import { doctors, faqs, intl, photoGuide, tech } from "@/lib/content";
import { site, whatsappUrl } from "@/lib/site";
import { ease, Eyebrow, Lines, Magnetic, Reveal } from "./motion";
import { WaIcon } from "./chrome";

const H2 = "font-display text-[clamp(2.4rem,5vw,4.6rem)] font-bold leading-[0.98] tracking-[-0.04em]";
const TONE = { violet: "bg-lavender text-violet-deep", mint: "bg-mint text-mint-deep", blush: "bg-blush text-blush-deep" } as const;

/* ───────── Tedaviler ───────── */
export function Treatments() {
  return (
    <section id="tedaviler" className="scroll-mt-24 px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <Eyebrow>Tedaviler</Eyebrow>
            <Lines className={H2} lines={["Estetikten implanta,", <span key="a" className="text-violet">tek planda.</span>]} />
          </div>
          <p className="max-w-md text-[16.5px] leading-relaxed text-mute">Her tedavinin sayfasında süreç, tipik süreler, sonrası bakım ve sık sorulan sorular yer alıyor.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {treatments.map((t, i) => (
            <Reveal key={t.slug} delay={(i % 3) * 0.08}>
              <Link href={`/tedaviler/${t.slug}`} className="group flex h-full flex-col overflow-hidden rounded-[2rem] bg-white p-3 lift">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]">
                  <Image src={t.image} alt="" fill sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-soft)] group-hover:scale-105" />
                  <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[12px] font-bold ${TONE[t.tone]}`}>0{i + 1}</span>
                </div>
                <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
                  <h3 className="font-display text-[1.65rem] font-bold tracking-[-0.03em]">{t.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-mute">{t.short}</p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {t.facts.slice(0, 2).map((f) => (
                      <span key={f.k} className="rounded-full bg-lavender-2 px-3 py-1.5 text-[12.5px] font-semibold text-ink/75">{f.k}: <b className="text-ink">{f.v}</b></span>
                    ))}
                  </div>
                  <span className="mt-auto flex items-center justify-between pt-6 text-[14px] font-bold text-violet-deep">
                    Detayları gör
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-lavender transition-all duration-300 group-hover:rotate-[-45deg] group-hover:bg-violet group-hover:text-white">→</span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Süreç ───────── */
const JOURNEY = [
  { t: "Muayene ve tarama", d: "Ağız içi muayene, röntgen ve dijital tarama ile başlarız.", c: "from-violet to-[#8f84ff]" },
  { t: "Dijital plan", d: "Yüz oranlarınıza göre tasarım ve yazılı tedavi planı hazırlanır.", c: "from-[#8f84ff] to-[#e0567a]" },
  { t: "Prova ve tedavi", d: "Tasarım ağzınızda denenir, onayınızla tedaviye geçilir.", c: "from-[#e0567a] to-[#ff9bb0]" },
  { t: "Kontrol", d: "Klinikte veya çevrim içi düzenli kontrollerle takip edilir.", c: "from-mint-deep to-[#7fd8b8]" },
];

export function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  const w = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <section className="px-5 py-24 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-[1320px] rounded-[2.5rem] bg-ink px-6 py-16 text-white sm:px-12 lg:py-20">
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <Eyebrow light>Süreç</Eyebrow>
            <Lines className="font-display text-[clamp(2.3rem,4.6vw,4.2rem)] font-bold leading-[0.98] tracking-[-0.04em]" lines={["Muayeneden gülüşe", <span key="a" className="text-[#b9b0ff]">dört adım.</span>]} />
          </div>
          <p className="max-w-sm text-[16px] leading-relaxed text-white/70">Her adımda ne olacağını önceden bilirsiniz. Sürpriz seans ve habersiz değişiklik olmaz.</p>
        </div>
        <div ref={ref} className="relative">
          <div className="absolute left-0 right-0 top-7 hidden h-[3px] rounded bg-white/10 lg:block">
            <motion.div style={{ width: w }} className="h-full rounded bg-gradient-to-r from-violet via-[#e0567a] to-[#7fd8b8]" />
          </div>
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {JOURNEY.map((s, i) => (
              <li key={s.t}>
                <Reveal delay={i * 0.1}>
                  <span className={`relative z-10 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${s.c} font-display text-xl font-bold`}>{i + 1}</span>
                  <h3 className="mt-6 font-display text-[1.5rem] font-bold tracking-tight">{s.t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-white/65">{s.d}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ───────── Teknoloji ───────── */
export function Tech() {
  return (
    <section className="px-5 py-24 sm:px-8 lg:py-28">
      <div className="mx-auto grid max-w-[1320px] items-center gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] lift">
            <Image src="/img/mor-koltuk.jpg" alt="Mor tedavi koltuğu ve aydınlık klinik odası" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
            <div className="glass absolute inset-x-4 bottom-4 rounded-3xl p-5">
              <p className="label text-[10px] text-mute">Sterilizasyon</p>
              <p className="mt-1 font-display text-[1.25rem] font-bold leading-tight">Her hasta için paketli, kayıt altına alınan steril set.</p>
            </div>
          </div>
        </Reveal>
        <div className="lg:col-span-7">
          <Eyebrow>Teknoloji</Eyebrow>
          <Lines className={H2} lines={["Ölçü maddesi yok,", <span key="a" className="text-violet">tahmin yok.</span>]} />
          <p className="mt-6 max-w-lg text-[16.5px] leading-relaxed text-mute">Planlamanın her aşamasında dijital araçlar kullanıyoruz. Böylece hem siz hem hekiminiz sonucu önceden görürsünüz.</p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {tech.map((x, i) => (
              <Reveal key={x.t} delay={i * 0.07}>
                <div className="group h-full rounded-[1.5rem] bg-white p-6 ring-1 ring-ink/5 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-violet/10">
                  <span className={`grid h-11 w-11 place-items-center rounded-2xl font-display text-lg font-bold ${["bg-lavender text-violet-deep", "bg-mint text-mint-deep", "bg-blush text-blush-deep", "bg-lavender text-violet-deep"][i]}`}>{i + 1}</span>
                  <h3 className="mt-5 font-display text-[1.3rem] font-bold tracking-tight">{x.t}</h3>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-mute">{x.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Uluslararası hastalar ───────── */
function AngleIcon({ id, on }: { id: string; on: boolean }) {
  const c = on ? "#fff" : "#5b4cf0";
  return (
    <svg viewBox="0 0 40 40" className="h-9 w-9" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" aria-hidden>
      {id === "front" && (<><circle cx="20" cy="18" r="11" /><path d="M14 22c3 3 9 3 12 0" /></>)}
      {id === "right" && (<><path d="M14 8c8 0 13 5 13 11s-3 9-6 11l-1 4" /><path d="M25 22c1 2 0 3-2 3" /></>)}
      {id === "left" && (<><path d="M26 8c-8 0-13 5-13 11s3 9 6 11l1 4" /><path d="M15 22c-1 2 0 3 2 3" /></>)}
      {id === "upper" && (<><path d="M8 26c0-9 5-16 12-16s12 7 12 16" /><path d="M12 25h16" strokeDasharray="2 3" /></>)}
      {id === "lower" && (<><path d="M8 14c0 9 5 16 12 16s12-7 12-16" /><path d="M12 15h16" strokeDasharray="2 3" /></>)}
    </svg>
  );
}

export function International() {
  const [lang, setLang] = useState<keyof typeof intl>("en");
  const [angle, setAngle] = useState(0);
  const c = intl[lang];
  return (
    <section id="uluslararasi" className="scroll-mt-24 px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <Eyebrow>Uluslararası hastalar</Eyebrow>
            <Lines className={H2} lines={["Dünyanın her yerinden,", <span key="a" className="text-violet">kendi dilinizde.</span>]} />
          </div>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Dil seçimi">
            {(Object.keys(intl) as (keyof typeof intl)[]).map((k) => (
              <button key={k} role="tab" aria-selected={lang === k} onClick={() => setLang(k)} className={`rounded-full px-5 py-3 text-[14px] font-bold transition-all ${lang === k ? "bg-violet text-white shadow-lg shadow-violet/30" : "bg-white text-ink/70 ring-1 ring-ink/10 hover:text-violet-deep"}`}>{intl[k].label}</button>
            ))}
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          <div className="relative flex min-h-[520px] flex-col justify-end overflow-hidden rounded-[2.5rem] lg:col-span-7">
            <Image src="/img/konyaalti.jpg" alt="Antalya Konyaaltı sahili ve Toros Dağları" fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-transparent" />
            <AnimatePresence mode="wait">
              <motion.div key={lang} lang={lang} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.45, ease }} className="relative p-6 pt-48 text-white sm:p-10 sm:pt-56">
                <h3 className="max-w-lg font-display text-[clamp(1.9rem,3.4vw,2.9rem)] font-bold leading-[1.02] tracking-[-0.03em]">{c.title}</h3>
                <p className="mt-3 max-w-lg text-[15.5px] leading-relaxed text-white/80">{c.text}</p>
                <ol className="mt-6 grid gap-2 sm:grid-cols-2">
                  {c.steps.map((s, k) => (
                    <li key={s} className="glass flex items-center gap-3 rounded-2xl px-4 py-3 text-[14px] font-semibold text-ink">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-violet text-[12px] text-white">{k + 1}</span>
                      {s}
                    </li>
                  ))}
                </ol>
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  {c.extras.map((e) => <span key={e} className="rounded-full bg-white/15 px-3 py-1.5 text-[12.5px] font-semibold">✓ {e}</span>)}
                </div>
                <a href={whatsappUrl(`Hello ${site.short}, ${c.cta}. Language: ${c.label}`)} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[14px] font-bold text-violet-deep"><WaIcon className="h-4 w-4" /> {c.cta}</a>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Fotoğraf rehberi */}
          <div className="rounded-[2.5rem] bg-white p-6 lift sm:p-8 lg:col-span-5">
            <p className="label text-mute">Online ön değerlendirme</p>
            <h3 className="mt-2 font-display text-[1.9rem] font-bold leading-tight tracking-[-0.03em]">Hangi fotoğrafları göndermeliyim?</h3>
            <p className="mt-2 text-[14.5px] leading-relaxed text-mute">Beş açıdan çekilen telefon fotoğrafları ve varsa panoramik röntgen, hekimin ön plan hazırlaması için yeterlidir.</p>
            <div className="mt-6 grid grid-cols-5 gap-2">
              {photoGuide.map((p, k) => (
                <button key={p.id} onClick={() => setAngle(k)} aria-pressed={angle === k} className={`grid aspect-square place-items-center rounded-2xl transition ${angle === k ? "bg-violet shadow-lg shadow-violet/30" : "bg-lavender-2 hover:bg-lavender"}`} aria-label={p.t}>
                  <AngleIcon id={p.id} on={angle === k} />
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={angle} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.3 }} className="mt-5 rounded-2xl bg-lavender-2 p-5">
                <p className="text-[12px] font-bold text-violet-deep">{angle + 1} / {photoGuide.length}</p>
                <p className="mt-1 font-display text-[1.35rem] font-bold">{photoGuide[angle].t}</p>
                <p className="mt-1 text-[14.5px] leading-relaxed text-mute">{photoGuide[angle].d}</p>
              </motion.div>
            </AnimatePresence>
            <ul className="mt-5 space-y-2 text-[14px] text-ink/75">
              {["Gün ışığında, flaşsız çekin", "Telefonu yüz hizasında tutun", "Fotoğrafları WhatsApp ile gönderebilirsiniz"].map((x) => (
                <li key={x} className="flex gap-2"><span className="text-mint-deep">✓</span>{x}</li>
              ))}
            </ul>
            <a href={whatsappUrl("Merhaba, online ön değerlendirme için fotoğraflarımı göndermek istiyorum.")} target="_blank" rel="noopener noreferrer" className="mt-6 flex h-12 items-center justify-center gap-2 rounded-full bg-violet text-[14px] font-bold text-white"><WaIcon className="h-4 w-4" /> Fotoğraf gönder</a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Hekimler ───────── */
export function Doctors() {
  return (
    <section id="hekimler" className="scroll-mt-24 px-5 py-24 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <Eyebrow>Hekimler</Eyebrow>
            <Lines className={H2} lines={["Her tedavi,", <span key="a" className="text-violet">alanının hekiminde.</span>]} />
          </div>
          <p className="max-w-md text-[16.5px] leading-relaxed text-mute">Estetik, cerrahi ve ortodonti planlaması aynı masada, birlikte yapılır.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {doctors.map((d, i) => (
            <Reveal key={d.name} delay={i * 0.08}>
              <article className="group overflow-hidden rounded-[2rem] bg-white p-3 lift">
                <div className={`relative grid aspect-[4/3] place-items-center overflow-hidden rounded-[1.5rem] bg-gradient-to-br ${d.hue}`}>
                  <span className="font-display text-[5.5rem] font-bold tracking-[-0.06em] text-white/90 transition-transform duration-700 group-hover:scale-110">
                    {d.name.split(" ").slice(-2).map((p) => p[0]).join("")}
                  </span>
                  <span className="glass absolute bottom-3 left-3 rounded-full px-3 py-1 text-[11.5px] font-bold text-ink">{d.langs}</span>
                </div>
                <div className="px-3 pb-3 pt-5">
                  <h3 className="font-display text-[1.5rem] font-bold tracking-tight">{d.name}</h3>
                  <p className="text-[14.5px] font-semibold text-violet-deep">{d.role}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">{d.focus.map((f) => <span key={f} className="rounded-full bg-lavender-2 px-3 py-1 text-[12.5px] font-semibold text-ink/75">{f}</span>)}</div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── SSS ───────── */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="sss" className="scroll-mt-24 px-5 py-24 sm:px-8 lg:py-28">
      <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <Eyebrow>Sık sorulanlar</Eyebrow>
            <Lines className={H2} lines={["Merak", <span key="a" className="text-violet">ettikleriniz.</span>]} />
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-[14px] font-bold text-white"><WaIcon className="h-4 w-4" /> Sorunuzu yazın</a>
          </div>
        </div>
        <div className="space-y-3 lg:col-span-8">
          {faqs.map((f, i) => {
            const on = open === i;
            return (
              <div key={f.q} className={`overflow-hidden rounded-[1.5rem] transition-all ${on ? "bg-white lift" : "bg-white/60 ring-1 ring-ink/5"}`}>
                <button onClick={() => setOpen(on ? null : i)} aria-expanded={on} className="flex w-full items-center gap-4 px-6 py-5 text-left">
                  <span className="flex-1 font-display text-[1.2rem] font-bold tracking-tight sm:text-[1.3rem]">{f.q}</span>
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-all ${on ? "rotate-45 bg-violet text-white" : "bg-lavender text-violet-deep"}`}>+</span>
                </button>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.35, ease }}>
                      <p className="px-6 pb-6 text-[15.5px] leading-relaxed text-mute">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ───────── İletişim şeridi ───────── */
export function ContactBand() {
  return (
    <section className="px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="relative overflow-hidden rounded-[2.5rem]">
        <Image src="/img/kaleici.jpg" alt="Antalya Kaleiçi ve yat limanı" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-violet-deep/95 via-violet/80 to-transparent" />
        <div className="relative mx-auto grid max-w-[1260px] gap-10 px-6 py-20 text-white sm:px-12 lg:grid-cols-2 lg:py-28">
          <div>
            <p className="label text-white/75">{site.district}, {site.city}</p>
            <Lines className="mt-4 font-display text-[clamp(2.5rem,5.4vw,4.8rem)] font-bold leading-[0.96] tracking-[-0.045em]" lines={["Gülüşünüz için", "ilk adımı atalım."]} />
            <p className="mt-5 max-w-md text-[16px] leading-relaxed text-white/85">Muayene randevusu veya fotoğraflı online ön değerlendirme için yazın.</p>
          </div>
          <div className="flex flex-col justify-end gap-3 lg:items-end">
            <Magnetic>
              <Link href="/iletisim#form" className="inline-flex h-14 items-center rounded-full bg-white px-8 text-[15px] font-bold text-violet-deep">Randevu al</Link>
            </Magnetic>
            <a href={site.phoneHref} className="font-display text-[1.7rem] font-bold tracking-tight">{site.phoneDisplay}</a>
            <p className="text-[14px] text-white/75">{site.hours}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
