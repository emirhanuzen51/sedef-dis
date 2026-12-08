"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { disclaimer, nav, site, whatsappUrl } from "@/lib/site";
import { LANGS as UI_LANGS, useLang } from "@/lib/i18n";
import { treatments } from "@/lib/treatments";
import { ease, Magnetic } from "./motion";

/** Logo: sedef kabuğu çizgisi + yazı */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <span className={`grid h-10 w-10 place-items-center rounded-2xl ${light ? "bg-white" : "bg-gradient-to-br from-violet to-[#8f84ff]"}`}>
        <svg viewBox="0 0 32 32" className={`h-6 w-6 ${light ? "text-violet" : "text-white"}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
          <path d="M16 26c-6 0-10-4-10-9 0-4 3-8 10-11 7 3 10 7 10 11 0 5-4 9-10 9Z" />
          <path d="M16 26V8M16 26l-5-14M16 26l5-14" opacity=".7" />
        </svg>
      </span>
      <span className="leading-none">
        <span className={`block font-display text-[21px] font-bold tracking-[-0.03em] ${light ? "text-white" : "text-ink"}`}>sedef</span>
        <span className={`mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.18em] ${light ? "text-white/65" : "text-mute"}`}>Ağız ve Diş Sağlığı</span>
      </span>
    </span>
  );
}

export function WaIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3Z" />
    </svg>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { lang, setLang, t } = useLang();
  const path = usePathname();
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
        <div className={`mx-auto flex h-[66px] max-w-[1320px] items-center justify-between rounded-full pl-4 pr-2 transition-all duration-500 sm:pl-5 ${scrolled || open ? "glass shadow-[0_10px_40px_-18px_rgba(20,19,43,0.25)] ring-1 ring-ink/5" : ""}`}>
          <Link href="/"><Logo /></Link>
          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Ana menü">
            {nav.map((n, idx) => (
              <Link key={n.href} href={n.href} className="rounded-full px-3.5 py-2 text-[14px] font-semibold text-ink/70 transition-colors hover:bg-lavender hover:text-violet-deep">{t.nav[idx] ?? n.label}</Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-0.5 rounded-full bg-white/90 p-1 text-[11.5px] font-bold text-mute ring-1 ring-ink/10" role="group" aria-label="Dil seçimi">
              {UI_LANGS.map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLang(l)}
                  aria-pressed={lang === l}
                  className={`rounded-full px-2 py-1 transition-colors ${lang === l ? "bg-violet text-white shadow-sm" : "hover:text-violet-deep"}`}
                >
                  {l}
                </button>
              ))}
            </div>
            <Magnetic>
              <Link href="/iletisim#form" className="hidden h-[50px] items-center rounded-full bg-violet px-6 text-[14px] font-bold text-white transition-colors hover:bg-violet-deep sm:inline-flex">{t.book}</Link>
            </Magnetic>
            <button onClick={() => setOpen((v) => !v)} className="grid h-[50px] w-[50px] place-items-center rounded-full bg-white ring-1 ring-ink/10 lg:hidden" aria-label={open ? "Menüyü kapat" : "Menüyü aç"} aria-expanded={open}>
              <span className="relative block h-3 w-4">
                <span className={`absolute left-0 h-[2px] w-4 rounded bg-ink transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-[2px] w-4 rounded bg-ink transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
              </span>
            </button>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div key="m" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} className="aurora fixed inset-0 z-40 flex flex-col bg-pearl px-5 pb-8 pt-28 lg:hidden">
            <nav className="flex flex-col gap-1" aria-label="Mobil menü">
              {nav.map((n, i) => (
                <motion.div key={n.href} initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.06 + i * 0.05, duration: 0.5, ease }}>
                  <Link href={n.href} onClick={() => setOpen(false)} className="flex items-center justify-between rounded-2xl bg-white/70 px-5 py-4 font-display text-[1.6rem] font-semibold tracking-tight">
                    {n.label}<span className="text-violet">→</span>
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="mt-auto grid gap-3">
              <Link href="/iletisim#form" onClick={() => setOpen(false)} className="flex h-14 items-center justify-center rounded-full bg-violet font-bold text-white">Randevu al</Link>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="flex h-14 items-center justify-center gap-2 rounded-full bg-white font-bold ring-1 ring-ink/10"><WaIcon /> WhatsApp</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/** Yüzen hızlı randevu paneli: tedavi + dil + gün seç, WhatsApp'a hazır mesaj */
const LANGS = ["Türkçe", "English", "Deutsch", "Русский"];
const DAYS = ["Bu hafta", "Gelecek hafta", "Esnek"];

export function QuickBook() {
  const [open, setOpen] = useState(false);
  const [show, setShow] = useState(false);
  const [t, setT] = useState(treatments[0].title);
  const [l, setL] = useState(LANGS[0]);
  const [d, setD] = useState(DAYS[0]);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 500);
    on();
    window.addEventListener("scroll", on, { passive: true });
    const ext = (e: Event) => {
      const v = (e as CustomEvent<string>).detail;
      if (v) setT(v);
      setOpen(true);
    };
    window.addEventListener("sd:book", ext);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("sd:book", ext);
    };
  }, []);
  const msg = `Merhaba ${site.short}, hızlı randevu talebi:\n\nTedavi: ${t}\nGörüşme dili: ${l}\nTarih tercihi: ${d}\n\nAd Soyad: `;
  const chip = (on: boolean) => `rounded-full px-3 py-2 text-[13px] font-bold transition-colors ${on ? "bg-violet text-white" : "bg-lavender-2 text-ink/75 hover:text-violet-deep"}`;

  return (
    <div className={`fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 transition-all duration-500 ${show || open ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-20 opacity-0"}`}>
      <AnimatePresence>
        {open && (
          <motion.div key="p" initial={{ opacity: 0, y: 20, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16, scale: 0.96 }} transition={{ duration: 0.35, ease }} className="w-[min(92vw,360px)] origin-bottom-right rounded-[1.75rem] bg-white p-5 lift ring-1 ring-ink/5" role="dialog" aria-label="Hızlı randevu">
            <div className="flex items-center justify-between">
              <p className="font-display text-[1.3rem] font-bold tracking-tight">Hızlı randevu</p>
              <button onClick={() => setOpen(false)} className="grid h-8 w-8 place-items-center rounded-full bg-lavender-2 text-mute" aria-label="Kapat">✕</button>
            </div>
            <p className="label mt-4 text-[10.5px] text-mute">Tedavi</p>
            <div className="mt-2 flex flex-wrap gap-1.5">{treatments.map((x) => <button key={x.slug} onClick={() => setT(x.title)} className={chip(t === x.title)}>{x.title}</button>)}</div>
            <p className="label mt-4 text-[10.5px] text-mute">Dil</p>
            <div className="mt-2 flex flex-wrap gap-1.5">{LANGS.map((x) => <button key={x} onClick={() => setL(x)} className={chip(l === x)}>{x}</button>)}</div>
            <p className="label mt-4 text-[10.5px] text-mute">Ne zaman?</p>
            <div className="mt-2 flex flex-wrap gap-1.5">{DAYS.map((x) => <button key={x} onClick={() => setD(x)} className={chip(d === x)}>{x}</button>)}</div>
            <a href={whatsappUrl(msg)} target="_blank" rel="noopener noreferrer" className="mt-5 flex h-12 items-center justify-center gap-2 rounded-full bg-[#1f9d55] text-[14.5px] font-bold text-white"><WaIcon className="h-4 w-4" /> WhatsApp ile gönder</a>
          </motion.div>
        )}
      </AnimatePresence>
      <button onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label="Hızlı randevu" className="shine flex h-14 items-center gap-2.5 rounded-full bg-ink p-2 text-[14.5px] font-bold text-white shadow-[0_18px_40px_-14px_rgba(20,19,43,0.6)] sm:pr-5">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-[#1f9d55]"><WaIcon className="h-5 w-5" /></span>
        <span className="hidden sm:inline">Hızlı randevu</span>
      </button>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-violet-deep via-violet to-[#7d6ff7] text-white">
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-white/10 blur-2xl" aria-hidden />
      <div className="relative mx-auto max-w-[1320px] px-5 pb-10 pt-20 sm:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo light />
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-white/80">Konyaaltı&apos;nda estetik diş hekimliği, implant ve ortodonti. Yurt dışından gelen hastalar için çok dilli koordinasyon.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/iletisim#form" className="inline-flex h-12 items-center rounded-full bg-white px-6 text-[14px] font-bold text-violet-deep">Randevu al</Link>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-full bg-white/15 px-6 text-[14px] font-bold"><WaIcon className="h-4 w-4" /> WhatsApp</a>
            </div>
          </div>
          <div className="md:col-span-3">
            <p className="label mb-5 text-white/60">Tedaviler</p>
            <ul className="space-y-2.5 text-[14.5px] text-white/85">
              {treatments.map((t) => <li key={t.slug}><Link href={`/tedaviler/${t.slug}`} className="hover:text-white hover:underline">{t.title}</Link></li>)}
            </ul>
          </div>
          <div className="md:col-span-4">
            <p className="label mb-5 text-white/60">Klinik</p>
            <address className="space-y-2.5 text-[14.5px] not-italic leading-relaxed text-white/85">
              <p>{site.address}</p>
              <p><a href={site.phoneHref} className="hover:underline">{site.phoneDisplay}</a></p>
              <p><a href={`mailto:${site.email}`} className="hover:underline">{site.email}</a></p>
              <p className="text-white/65">{site.hours}</p>
              <p className="text-white/65">{site.airport}</p>
            </address>
          </div>
        </div>
        <p className="mt-16 select-none text-center font-display text-[24vw] font-bold leading-[0.78] tracking-[-0.06em] text-white/10" aria-hidden>sedef</p>
        <div className="mt-6 flex flex-col gap-4 border-t border-white/20 pt-6 text-[12.5px] text-white/70 md:flex-row md:items-center md:justify-between">
          <p className="max-w-3xl leading-relaxed">{disclaimer}</p>
          <div className="flex shrink-0 gap-5">
            <Link href="/kvkk" className="hover:text-white">KVKK</Link>
            <span>© {new Date().getFullYear()} {site.short}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
