"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ease, Lines } from "./motion";

export function PageHero({ crumbs, kicker, title, accent, lead, image, children }: { crumbs: { href: string; label: string }[]; kicker: string; title: string; accent?: string; lead?: string; image?: string; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden px-5 pb-14 pt-32 sm:px-8 lg:pb-20 lg:pt-40">
      <div className="aurora absolute inset-0" aria-hidden />
      <div className={`relative mx-auto grid max-w-[1320px] gap-10 ${image ? "lg:grid-cols-12 lg:items-center" : ""}`}>
        <div className={image ? "lg:col-span-7" : ""}>
          <nav aria-label="Konum" className="mb-7 flex flex-wrap items-center gap-2 text-[13px] font-semibold text-mute">
            {crumbs.map((c, i) => (
              <span key={c.href} className="flex items-center gap-2">
                {i > 0 && <span className="text-ink/25">/</span>}
                <Link href={c.href} className="hover:text-violet-deep">{c.label}</Link>
              </span>
            ))}
          </nav>
          <p className="label inline-flex rounded-full bg-lavender px-3.5 py-1.5 text-violet-deep">{kicker}</p>
          <Lines as="h1" className="mt-5 max-w-[15ch] font-display text-[clamp(2.8rem,6vw,5.6rem)] font-bold leading-[0.96] tracking-[-0.045em]" lines={accent ? [title, <span key="a" className="text-violet">{accent}</span>] : [title]} />
          {lead && (
            <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.3, ease }} className="mt-6 max-w-2xl text-[17.5px] leading-relaxed text-mute">
              {lead}
            </motion.p>
          )}
          {children}
        </div>
        {image && (
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, ease }} className="relative aspect-[4/3] overflow-hidden rounded-[2.5rem] lift lg:col-span-5">
            <Image src={image} alt="" fill priority sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
          </motion.div>
        )}
      </div>
    </section>
  );
}
