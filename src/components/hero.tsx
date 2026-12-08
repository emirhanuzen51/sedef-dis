"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { site } from "@/lib/site";
import { treatments } from "@/lib/treatments";
import { ease, Magnetic } from "./motion";

const HELLO = ["Hoş geldiniz", "Welcome", "Willkommen", "Добро пожаловать"];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const c1 = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const c2 = useTransform(scrollYProgress, [0, 1], [0, -30]);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % HELLO.length), 2200);
    return () => clearInterval(t);
  }, []);

  return (
    <section ref={ref} className="relative overflow-hidden pb-14 pt-28 lg:pt-32" aria-labelledby="hero-title">
      <div className="aurora absolute inset-0" aria-hidden />
      <div className="relative mx-auto grid max-w-[1320px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-4 text-[13px] font-bold text-ink/75 lift">
            <span className="rounded-full bg-violet px-3 py-1 text-white">{site.district} · {site.city}</span>
            <span className="relative inline-block h-5 min-w-[150px] overflow-hidden">
              <AnimatePresence mode="popLayout">
                <motion.span key={i} initial={{ y: "100%", opacity: 0 }} animate={{ y: "0%", opacity: 1 }} exit={{ y: "-100%", opacity: 0 }} transition={{ duration: 0.45, ease }} className="absolute left-0 whitespace-nowrap">
                  {HELLO[i]}
                </motion.span>
              </AnimatePresence>
            </span>
          </div>
          <h1 id="hero-title" className="mt-7 font-display text-[clamp(3rem,6.4vw,6.4rem)] font-bold leading-[0.95] tracking-[-0.045em]">
            Size ait bir gülüş,{" "}
            <span className="relative inline-block bg-gradient-to-r from-violet via-[#8a6cff] to-[#e0567a] bg-clip-text text-transparent">milimetrik</span> planla.
          </h1>
          <p className="mt-7 max-w-lg text-[18px] leading-relaxed text-mute">
            Gülüş tasarımı, lamina ve implant tedavilerini dijital olarak planlıyor, sonucu tedaviden önce birlikte deniyoruz. Konyaaltı&apos;nda, denize birkaç dakika mesafede.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Magnetic>
              <Link href="/iletisim#form" className="group inline-flex h-14 items-center gap-3 rounded-full bg-violet pl-7 pr-2 text-[15px] font-bold text-white transition-colors hover:bg-violet-deep">
                Randevu al
                <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-violet transition-transform duration-500 group-hover:rotate-45">↗</span>
              </Link>
            </Magnetic>
            <Link href="/#gulus-studyosu" className="inline-flex h-14 items-center gap-2 rounded-full bg-white px-7 text-[15px] font-bold text-ink ring-1 ring-ink/10 transition hover:ring-violet/40">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-lavender text-[11px] text-violet">✦</span>
              Gülüşünü tasarla
            </Link>
          </div>
          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-3">
            {[
              { k: "Dijital", v: "planlama ve prova" },
              { k: "4 dil", v: "hasta koordinasyonu" },
              { k: "25 dk", v: "havalimanına" },
            ].map((f) => (
              <div key={f.k} className="rounded-2xl bg-white/80 p-4 ring-1 ring-ink/5">
                <dt className="font-display text-[1.45rem] font-bold tracking-tight text-violet-deep">{f.k}</dt>
                <dd className="mt-0.5 text-[12.5px] font-semibold text-mute">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative lg:col-span-6">
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1, ease }} className="relative aspect-[5/4] overflow-hidden rounded-[2.5rem] lift">
            <motion.div style={{ y: imgY }} className="absolute inset-[-5%_0]">
              <Image src="/img/klinik.jpg" alt="Aydınlık ve modern diş tedavi odası" fill priority sizes="(min-width:1024px) 48vw, 100vw" className="object-cover" />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-tr from-violet/25 via-transparent to-transparent" />
          </motion.div>

          {/* Renk skalası kartı */}
          <motion.div style={{ y: c1 }} className="absolute -left-3 bottom-10 sm:-left-10">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, delay: 0.5, ease }} className="glass rounded-3xl p-4 lift ring-1 ring-white">
              <p className="label text-[10px] text-mute">Renk planı</p>
              <div className="mt-2 flex items-end gap-1.5">
                {["#e2cda2", "#ecdcba", "#f4ecd9", "#fcfaf4"].map((c, k) => (
                  <motion.span key={c} initial={{ height: 0 }} animate={{ height: 34 + k * 6 }} transition={{ delay: 0.8 + k * 0.12, duration: 0.6, ease }} className="w-7 rounded-b-[12px] rounded-t-md ring-1 ring-black/5" style={{ background: c }} />
                ))}
                <span className="ml-2 pb-1 text-[12px] font-bold text-violet-deep">A3 → BL</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Dil kartı */}
          <motion.div style={{ y: c2 }} className="absolute -top-4 right-3 sm:-right-6">
            <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.7, ease }} className="glass rounded-3xl p-4 lift ring-1 ring-white">
              <p className="text-[13px] font-bold">Hasta koordinatörü</p>
              <div className="mt-2 flex gap-1.5">
                {["TR", "EN", "DE", "RU"].map((l) => <span key={l} className="grid h-8 w-9 place-items-center rounded-xl bg-lavender text-[11px] font-bold text-violet-deep">{l}</span>)}
              </div>
            </motion.div>
          </motion.div>

          {/* Prova rozeti */}
          <motion.div initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 1, ease }} className="absolute -bottom-6 right-8 flex items-center gap-3 rounded-full bg-ink py-2 pl-2 pr-5 text-white shadow-2xl">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-mint text-mint-deep">✓</span>
            <span className="text-[13px] font-bold leading-tight">Tedaviden önce<br /><span className="text-white/70">maket provası</span></span>
          </motion.div>
        </div>
      </div>

      {/* Tedavi şeridi */}
      <div className="relative mt-20 overflow-hidden py-2" aria-hidden>
        <div className="marquee gap-3">
          {[...treatments, ...treatments, ...treatments].map((t, k) => (
            <span key={k} className="mx-1.5 inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-white px-5 py-3 text-[15px] font-bold text-ink/80 ring-1 ring-ink/5">
              <span className={`h-2 w-2 rounded-full ${t.tone === "violet" ? "bg-violet" : t.tone === "mint" ? "bg-mint-deep" : "bg-blush-deep"}`} />
              {t.title}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
