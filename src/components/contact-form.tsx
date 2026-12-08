"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { treatments } from "@/lib/treatments";
import { site, whatsappUrl } from "@/lib/site";
import { ease } from "./motion";
import { WaIcon } from "./chrome";

const TIMES = ["Sabah", "Öğle", "Akşamüstü"];
const MODES = ["Türkçe", "English", "Deutsch", "Русский"];

/** Hızlı ön görüşme formu: talep WhatsApp veya e-posta ile gönderilmek üzere hazırlanır. */
export function ContactForm() {
  const [topic, setTopic] = useState("");
  const [mode, setMode] = useState(MODES[0]);
  const [time, setTime] = useState(TIMES[0]);
  const [f, setF] = useState({ name: "", phone: "", note: "" });
  const [ok, setOk] = useState(false);
  const [err, setErr] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  useEffect(() => {
    const k = new URLSearchParams(location.search).get("konu");
    if (k) setTopic(k);
  }, []);

  const text = [
    `Merhaba ${site.short}, randevu talep ediyorum.`,
    "",
    `Ad Soyad: ${f.name}`,
    `Telefon: ${f.phone}`,
    `Konu: ${topic || "Belirtilmedi"}`,
    `Dil: ${mode} · Zaman: ${time}`,
    ...(f.note ? [`Not: ${f.note}`] : []),
  ].join("\n");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (f.name.trim().length < 3) er.name = "Adınızı ve soyadınızı yazın.";
    if (f.phone.replace(/\D/g, "").length < 10) er.phone = "Geçerli bir telefon numarası yazın.";
    if (!ok) er.ok = "Aydınlatma metnini onaylayın.";
    setErr(er);
    if (!Object.keys(er).length) setDone(true);
  };

  const input = "h-14 w-full rounded-2xl bg-lavender-2 px-5 text-[16px] font-medium outline-none ring-1 ring-transparent transition placeholder:text-ink/40 focus:bg-white focus:ring-violet";
  const chip = (on: boolean) => `rounded-full px-4 py-2.5 text-[14px] font-bold transition-colors ${on ? "bg-violet text-white" : "bg-lavender-2 text-ink/75 hover:text-violet-deep"}`;

  return (
    <div id="form" className="scroll-mt-28 rounded-[2rem] bg-white p-6 lift sm:p-10">
      <AnimatePresence mode="wait">
        {!done ? (
          <motion.form key="f" onSubmit={submit} noValidate exit={{ opacity: 0 }} className="space-y-8">
            <div>
              <p className="label mb-3 text-mute">Konu</p>
              <div className="flex flex-wrap gap-2">
                {[...treatments.map((a) => a.title), "Kontrol / muayene"].map((t) => (
                  <button key={t} type="button" onClick={() => setTopic(topic === t ? "" : t)} aria-pressed={topic === t} className={chip(topic === t)}>{t}</button>
                ))}
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label>
                <span className="sr-only">Ad soyad</span>
                <input className={input} placeholder="Ad soyad" autoComplete="name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} aria-invalid={!!err.name} />
                {err.name && <span className="mt-1.5 block text-[13px] font-semibold text-blush-deep">{err.name}</span>}
              </label>
              <label>
                <span className="sr-only">Telefon</span>
                <input className={input} placeholder="Telefon" type="tel" inputMode="tel" autoComplete="tel" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} aria-invalid={!!err.phone} />
                {err.phone && <span className="mt-1.5 block text-[13px] font-semibold text-blush-deep">{err.phone}</span>}
              </label>
              <label className="sm:col-span-2">
                <span className="sr-only">Kısa not</span>
                <textarea className={`${input} h-28 resize-none py-4`} maxLength={400} placeholder="Şikayetinizi veya beklentinizi kısaca yazın (isteğe bağlı)" value={f.note} onChange={(e) => setF({ ...f, note: e.target.value })} />
                <span className="mt-1.5 block text-[12.5px] text-mute">Ayrıntılı sağlık bilgilerinizi bu alana yazmayın; muayenede konuşuruz.</span>
              </label>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <p className="label mb-3 text-mute">Görüşme dili</p>
                <div className="flex flex-wrap gap-2">{MODES.map((m) => <button key={m} type="button" onClick={() => setMode(m)} aria-pressed={mode === m} className={chip(mode === m)}>{m}</button>)}</div>
              </div>
              <div>
                <p className="label mb-3 text-mute">Uygun zaman</p>
                <div className="flex flex-wrap gap-2">{TIMES.map((t) => <button key={t} type="button" onClick={() => setTime(t)} aria-pressed={time === t} className={chip(time === t)}>{t}</button>)}</div>
              </div>
            </div>
            <label className="flex cursor-pointer items-start gap-3 text-[14px] leading-relaxed text-mute">
              <input type="checkbox" checked={ok} onChange={(e) => setOk(e.target.checked)} className="mt-1 h-4 w-4 accent-[#5b4cf0]" />
              <span>Kişisel verilerimin randevu talebim için işlenmesine ilişkin <Link href="/kvkk" className="font-semibold text-violet-deep underline underline-offset-4">aydınlatma metnini</Link> okudum.</span>
            </label>
            {err.ok && <p className="-mt-5 text-[13px] font-semibold text-blush-deep">{err.ok}</p>}
            <button type="submit" className="group inline-flex h-14 items-center gap-3 rounded-full bg-violet pl-7 pr-2 text-[15px] font-bold text-white transition-colors hover:bg-violet-deep">
              Talebi hazırla
              <span className="grid h-10 w-10 place-items-center rounded-full bg-mint text-mint-deep transition-transform duration-500 group-hover:rotate-45">↗</span>
            </button>
          </motion.form>
        ) : (
          <motion.div key="d" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}>
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }} className="grid h-16 w-16 place-items-center rounded-full bg-mint text-2xl text-mint-deep">✓</motion.div>
            <h3 className="mt-5 font-display text-[2.2rem] font-bold tracking-[-0.04em]">Talebiniz hazır.</h3>
            <p className="mt-2 text-[15.5px] text-mute">Göndermek için bir yol seçin; aynı gün içinde dönüş yapıyoruz.</p>
            <pre className="mt-6 whitespace-pre-wrap rounded-2xl bg-lavender-2 p-5 font-sans text-[14px] leading-relaxed text-ink/80">{text}</pre>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={whatsappUrl(text)} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-full bg-violet px-6 text-[14px] font-bold text-white"><WaIcon className="h-4 w-4" /> WhatsApp ile gönder</a>
              <a href={`mailto:${site.email}?subject=${encodeURIComponent("Randevu talebi")}&body=${encodeURIComponent(text)}`} className="inline-flex h-12 items-center rounded-full bg-lavender-2 px-6 text-[14px] font-bold text-violet-deep">E-posta ile gönder</a>
              <button onClick={() => setDone(false)} className="px-3 text-[14px] font-semibold text-mute underline underline-offset-4">Düzenle</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
