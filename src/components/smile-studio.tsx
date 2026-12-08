"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView, animate } from "framer-motion";
import { Eyebrow, Lines } from "./motion";

/* ───────── Diş geometrisi ───────── */
const SHADES = {
  A3: { label: "A3", name: "Doğal sarımsı", base: "#e2cda2", top: "#cdb386" },
  A2: { label: "A2", name: "Doğal", base: "#ecdcba", top: "#dcc79f" },
  A1: { label: "A1", name: "Açık", base: "#f4ecd9", top: "#e7dabd" },
  BL: { label: "BL", name: "Parlak beyaz", base: "#fcfaf4", top: "#efe9dc" },
} as const;
type Shade = keyof typeof SHADES;

const SHAPES = {
  oval: { label: "Oval", d: "Yumuşak, genç ve doğal görünüm", r: 0.46 },
  yumusak: { label: "Yumuşak kare", d: "Dengeli ve en sık tercih edilen", r: 0.28 },
  kare: { label: "Kare", d: "Belirgin, güçlü ve karakterli", r: 0.12 },
} as const;
type Shape = keyof typeof SHAPES;

// Merkezden dışa: santral, lateral, kanin, 1. küçük azı, 2. küçük azı
const W = [54, 42, 40, 34, 30];
const H = [90, 76, 84, 66, 58];
// Çapraşık (önce) durumu için dişe özel sapmalar (soldan sağa 10 diş)
const ROT = [-3, 4, -7, 6, -3, 5, -8, 3, -4, 2];
const DY = [4, -2, 7, -5, 3, 9, -4, 5, 0, 3];
const LEN = [0.95, 1, 0.9, 1.07, 0.96, 0.9, 1.05, 0.94, 1, 0.96];
const DX = [0, 1, -2, 3, -4, 3, 1, -2, 0, 0];

function toothPath(cx: number, y0: number, w: number, h: number, rbRatio: number) {
  const x0 = cx - w / 2;
  const x1 = cx + w / 2;
  const y1 = y0 + h;
  const rt = 7;
  const rb = Math.min(w * rbRatio, h / 2);
  return `M${x0 + rt},${y0} H${x1 - rt} Q${x1},${y0} ${x1},${y0 + rt} V${y1 - rb} Q${x1},${y1} ${x1 - rb},${y1} H${x0 + rb} Q${x0},${y1} ${x0},${y1 - rb} V${y0 + rt} Q${x0},${y0} ${x0 + rt},${y0} Z`;
}

function layout() {
  // 10 üst diş: soldan sağa x merkezleri
  const gap = 3;
  const right: number[] = [];
  let x = 300 + gap / 2;
  for (let i = 0; i < 5; i++) {
    right.push(x + W[i] / 2);
    x += W[i] + gap;
  }
  const left = right.map((c) => 600 - c).reverse();
  const idx = [4, 3, 2, 1, 0, 0, 1, 2, 3, 4];
  return [...left, ...right].map((cx, i) => ({ cx, k: idx[i] }));
}
const TEETH = layout();

function Teeth({ shade, shape, aligned, uid }: { shade: Shade; shape: Shape; aligned: boolean; uid: string }) {
  const s = SHADES[shade];
  const r = SHAPES[shape].r;
  return (
    <g>
      <defs>
        <linearGradient id={`t-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={s.top} />
          <stop offset="0.35" stopColor={s.base} />
          <stop offset="0.86" stopColor={s.base} />
          <stop offset="1" stopColor="#c9d3e6" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id={`lw-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5a2a33" />
          <stop offset="0.45" stopColor={s.top} />
          <stop offset="1" stopColor={s.base} />
        </linearGradient>
      </defs>
      {/* Alt dişler (gölgede) */}
      {TEETH.map(({ cx, k }, i) => {
        const w = W[k] * 0.72;
        const h = 44;
        return <path key={`l${i}`} d={toothPath(cx, 200 - k * 3, w, h, 0.3)} fill={`url(#lw-${uid})`} />;
      })}
      {/* Üst dişler */}
      {TEETH.map(({ cx, k }, i) => {
        const y0 = 100 + k * 4;
        const h = H[k] * (aligned ? 1 : LEN[i]);
        const shadeOut = k >= 3 ? 0.82 : 1;
        return (
          <motion.g
            key={`u${i}`}
            initial={false}
            animate={{ rotate: aligned ? 0 : ROT[i], y: aligned ? 0 : DY[i], x: aligned ? 0 : DX[i] }}
            transition={{ type: "spring", stiffness: 120, damping: 14 }}
            style={{ transformOrigin: `${cx}px ${y0}px`, transformBox: "view-box" as React.CSSProperties["transformBox"] }}
          >
            <path d={toothPath(cx, y0, W[k], h, r)} fill={`url(#t-${uid})`} opacity={shadeOut} stroke="rgba(120,90,60,0.18)" strokeWidth="1" />
            <ellipse cx={cx - W[k] * 0.16} cy={y0 + h * 0.42} rx={W[k] * 0.12} ry={h * 0.22} fill="#fff" opacity={0.35} />
          </motion.g>
        );
      })}
    </g>
  );
}

const LIPS = "M50 152 C120 88, 220 58, 300 84 C380 58, 480 88, 550 152 C470 262, 380 302, 300 302 C220 302, 130 262, 50 152 Z";
const MOUTH = "M92 152 C170 110, 240 104, 300 108 C360 104, 430 110, 508 152 C430 230, 360 252, 300 252 C240 252, 170 230, 92 152 Z";

function Mouth({ shade, shape, aligned, uid }: { shade: Shade; shape: Shape; aligned: boolean; uid: string }) {
  return (
    <g>
      <defs>
        <clipPath id={`m-${uid}`}>
          <path d={MOUTH} />
        </clipPath>
        <radialGradient id={`lip-${uid}`} cx="0.5" cy="0.45" r="0.6">
          <stop offset="0" stopColor="#e88a97" />
          <stop offset="1" stopColor="#c45d6d" />
        </radialGradient>
      </defs>
      <path d={LIPS} fill={`url(#lip-${uid})`} />
      <ellipse cx="300" cy="278" rx="90" ry="8" fill="#fff" opacity=".18" />
      <g clipPath={`url(#m-${uid})`}>
        <rect x="0" y="0" width="600" height="320" fill="#3f1822" />
        <ellipse cx="300" cy="250" rx="150" ry="40" fill="#a2414f" opacity=".7" />
        <rect x="80" y="92" width="440" height="24" fill="#d9707f" />
        <Teeth shade={shade} shape={shape} aligned={aligned} uid={uid} />
        <path d={MOUTH} fill="none" stroke="#2a0d14" strokeOpacity=".5" strokeWidth="10" />
      </g>
    </g>
  );
}

/* ───────── Stüdyo ───────── */
export function SmileStudio() {
  const uid = useId().replace(/:/g, "");
  const [shade, setShade] = useState<Shade>("A1");
  const [shape, setShape] = useState<Shape>("yumusak");
  const [aligned, setAligned] = useState(true);
  const [pos, setPos] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const inView = useInView(box, { once: true, margin: "-20% 0px" });

  // İlk görünüşte kaydırıcı kendiliğinden gezinsin
  useEffect(() => {
    if (!inView) return;
    const c = animate(88, 32, { duration: 2.4, ease: [0.65, 0, 0.35, 1], onUpdate: (v) => setPos(v), onComplete: () => animate(32, 50, { duration: 0.9, onUpdate: (v) => setPos(v) }) });
    return () => c.stop();
  }, [inView]);

  const recs = useMemo(() => {
    const r: { t: string; slug: string }[] = [];
    if (shade === "A2" || shade === "A1") r.push({ t: "Diş beyazlatma", slug: "dis-beyazlatma" });
    if (shade === "BL") r.push({ t: "Porselen lamina", slug: "porselen-lamina" });
    if (aligned) r.push({ t: "Şeffaf plak", slug: "seffaf-plak" });
    if (shape !== "yumusak" && shade !== "BL") r.push({ t: "Lamina ile form düzenleme", slug: "porselen-lamina" });
    r.push({ t: "Dijital gülüş tasarımı", slug: "gulus-tasarimi" });
    return r;
  }, [shade, shape, aligned]);

  const cut = (pos / 100) * 600;

  return (
    <section id="gulus-studyosu" className="relative scroll-mt-24 overflow-hidden px-5 py-24 sm:px-8 lg:py-32">
      <div className="aurora absolute inset-0" aria-hidden />
      <div className="relative mx-auto max-w-[1320px]">
        <div className="mb-12 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow>Gülüş tasarım stüdyosu</Eyebrow>
            <Lines className="font-display text-[clamp(2.4rem,5vw,4.6rem)] font-bold leading-[0.98] tracking-[-0.04em]" lines={["Hayalinizdeki gülüşü", <span key="a" className="text-violet">kendiniz tasarlayın.</span>]} />
          </div>
          <p className="text-[16.5px] leading-relaxed text-mute lg:col-span-4 lg:col-start-9">Renk, form ve dizilimi seçin; kaydırıcıyla önce ve sonra arasında gezinin. Bu bir temsili çizimdir. Gerçek planlama muayene ve dijital tarama ile yapılır.</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Sahne */}
          <div ref={box} className="relative flex flex-col overflow-hidden rounded-[2rem] bg-white p-4 lift sm:p-6 lg:col-span-8">
            <div className="relative aspect-[600/340] w-full overflow-hidden rounded-[1.5rem] bg-gradient-to-b from-[#fdf3ee] to-[#f7e3dc]">
              <svg viewBox="0 10 600 330" className="absolute inset-0 h-full w-full" role="img" aria-label="Temsili gülüş çizimi: solda önceki, sağda tasarlanan görünüm">
                <defs>
                  <clipPath id={`after-${uid}`}>
                    <rect x={cut} y="0" width={600 - cut} height="360" />
                  </clipPath>
                  <clipPath id={`before-${uid}`}>
                    <rect x="0" y="0" width={cut} height="360" />
                  </clipPath>
                </defs>
                <g clipPath={`url(#before-${uid})`}>
                  <Mouth shade="A3" shape="yumusak" aligned={false} uid={`b${uid}`} />
                </g>
                <g clipPath={`url(#after-${uid})`}>
                  <Mouth shade={shade} shape={shape} aligned={aligned} uid={`a${uid}`} />
                </g>
                <line x1={cut} y1="0" x2={cut} y2="360" stroke="#fff" strokeWidth="3" />
              </svg>
              <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11.5px] font-bold text-mute">ÖNCE</span>
              <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-violet px-3 py-1 text-[11.5px] font-bold text-white">SONRA</span>
              <input type="range" min={0} max={100} step={0.5} value={pos} onChange={(e) => setPos(Number(e.target.value))} aria-label="Önce ve sonra karşılaştırma kaydırıcısı" className="scrub absolute inset-0 h-full w-full cursor-ew-resize" />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
              {[
                { k: "Renk", a: "A3", b: SHADES[shade].label },
                { k: "Form", a: "Düzensiz", b: SHAPES[shape].label },
                { k: "Dizilim", a: "Çapraşık", b: aligned ? "Hizalı" : "Mevcut" },
              ].map((x) => (
                <div key={x.k} className="rounded-2xl bg-lavender-2 px-3 py-3 sm:px-4">
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-mute">{x.k}</p>
                  <p className="mt-1 flex flex-wrap items-center gap-1.5 text-[13.5px] font-bold sm:text-[15px]">
                    <span className="text-mute line-through decoration-1">{x.a}</span>
                    <span className="text-violet">→</span>
                    <motion.span key={x.b} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="text-ink">{x.b}</motion.span>
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-3 px-1 pt-4">
              <p className="text-[13px] text-mute">Temsili çizimdir; gerçek hasta sonucu değildir.</p>
              <div className="flex gap-1.5">
                {[15, 50, 85].map((v) => (
                  <button key={v} onClick={() => animate(pos, v, { duration: 0.6, onUpdate: (x) => setPos(x) })} className="rounded-full bg-lavender-2 px-3 py-1.5 text-[12px] font-bold text-violet-deep">
                    {v === 15 ? "Sonra" : v === 50 ? "Yarı" : "Önce"}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Kontroller */}
          <div className="flex flex-col gap-4 lg:col-span-4">
            <div className="rounded-[1.75rem] bg-white p-6 lift">
              <p className="label text-mute">Renk tonu</p>
              <div className="mt-3 grid grid-cols-4 gap-2">
                {(Object.keys(SHADES) as Shade[]).map((k) => (
                  <button key={k} onClick={() => setShade(k)} aria-pressed={shade === k} className={`group flex flex-col items-center gap-1.5 rounded-2xl p-2 transition ${shade === k ? "bg-lavender ring-2 ring-violet" : "hover:bg-lavender-2"}`}>
                    <span className="h-10 w-7 rounded-b-[14px] rounded-t-md shadow-inner ring-1 ring-black/5" style={{ background: `linear-gradient(${SHADES[k].top}, ${SHADES[k].base})` }} />
                    <span className="text-[12px] font-bold">{SHADES[k].label}</span>
                  </button>
                ))}
              </div>
              <p className="mt-2 text-[13px] text-mute">{SHADES[shade].name}</p>
            </div>
            <div className="rounded-[1.75rem] bg-white p-6 lift">
              <p className="label text-mute">Diş formu</p>
              <div className="mt-3 grid gap-2">
                {(Object.keys(SHAPES) as Shape[]).map((k) => (
                  <button key={k} onClick={() => setShape(k)} aria-pressed={shape === k} className={`flex items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition ${shape === k ? "bg-lavender ring-2 ring-violet" : "bg-lavender-2/60 hover:bg-lavender-2"}`}>
                    <svg viewBox="0 0 30 40" className="h-8 w-6 shrink-0" aria-hidden>
                      <path d={toothPath(15, 3, 22, 34, SHAPES[k].r)} fill="#fff" stroke="#5b4cf0" strokeWidth="2" />
                    </svg>
                    <span>
                      <span className="block text-[14.5px] font-bold">{SHAPES[k].label}</span>
                      <span className="block text-[12.5px] text-mute">{SHAPES[k].d}</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
            <div className="rounded-[1.75rem] bg-white p-6 lift">
              <div className="flex items-center justify-between">
                <p className="label text-mute">Dizilim</p>
                <div role="group" aria-label="Dizilim" className="flex rounded-full bg-lavender-2 p-1 text-[12.5px] font-bold">
                  {[{ v: false, t: "Mevcut" }, { v: true, t: "Hizalı" }].map((o) => (
                    <button key={o.t} onClick={() => setAligned(o.v)} aria-pressed={aligned === o.v} className={`rounded-full px-3.5 py-1.5 transition-colors ${aligned === o.v ? "bg-violet text-white shadow" : "text-mute"}`}>{o.t}</button>
                  ))}
                </div>
              </div>
              <p className="label mt-5 text-mute">Konuşulabilecek tedaviler</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {recs.map((r) => (
                  <Link key={r.t} href={`/tedaviler/${r.slug}`} className="rounded-full bg-mint px-3 py-1.5 text-[12.5px] font-bold text-mint-deep transition hover:bg-mint-deep hover:text-white">{r.t}</Link>
                ))}
              </div>
              <button onClick={() => window.dispatchEvent(new CustomEvent("sd:book", { detail: "Gülüş Tasarımı" }))} className="mt-5 flex h-12 w-full items-center justify-center rounded-full bg-violet text-[14px] font-bold text-white transition-colors hover:bg-violet-deep">Bu tasarımı hekimle konuş</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
