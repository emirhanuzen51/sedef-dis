import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTreatment, treatments } from "@/lib/treatments";
import { disclaimer } from "@/lib/site";
import { PageHero } from "@/components/page";
import { Reveal } from "@/components/motion";
import { ContactBand } from "@/components/home";
import { BookButton } from "@/components/book-button";

export function generateStaticParams() {
  return treatments.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const t = getTreatment((await params).slug);
  if (!t) return {};
  return { title: t.title, description: t.short, alternates: { canonical: `/tedaviler/${t.slug}` } };
}

export default async function TreatmentPage({ params }: { params: Promise<{ slug: string }> }) {
  const t = getTreatment((await params).slug);
  if (!t) notFound();
  const others = treatments.filter((x) => x.slug !== t.slug).slice(0, 3);
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: t.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHero crumbs={[{ href: "/", label: "Ana sayfa" }, { href: "/#tedaviler", label: "Tedaviler" }]} kicker="Tedavi" title={t.title} lead={t.lead} image={t.image}>
        <div className="mt-8 grid max-w-xl grid-cols-3 gap-3">
          {t.facts.map((f) => (
            <div key={f.k} className="rounded-2xl bg-white p-4 ring-1 ring-ink/5">
              <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-mute">{f.k}</p>
              <p className="mt-1 font-display text-[1.35rem] font-bold tracking-tight text-violet-deep">{f.v}</p>
            </div>
          ))}
        </div>
        <div className="mt-6"><BookButton title={t.title} /></div>
      </PageHero>

      <section className="px-5 pb-24 sm:px-8">
        <div className="mx-auto grid max-w-[1320px] gap-5 lg:grid-cols-12">
          <div className="rounded-[2rem] bg-ink p-8 text-white sm:p-10 lg:col-span-7">
            <h2 className="font-display text-[2.2rem] font-bold tracking-[-0.04em]">Tedavi nasıl ilerler?</h2>
            <ol className="mt-8 space-y-6">
              {t.steps.map((s, i) => (
                <li key={s.t} className="flex gap-5">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-violet to-[#e0567a] font-display text-lg font-bold">{i + 1}</span>
                  <div>
                    <p className="text-[17px] font-bold">{s.t}</p>
                    <p className="mt-1 text-[15px] leading-relaxed text-white/70">{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="flex flex-col gap-5 lg:col-span-5">
            <div className="rounded-[2rem] bg-white p-8 lift">
              <h2 className="font-display text-[1.7rem] font-bold tracking-[-0.03em]">Kimler için uygun?</h2>
              <ul className="mt-5 space-y-3">
                {t.forWho.map((w) => <li key={w} className="flex gap-3 text-[15px]"><span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-mint text-[12px] text-mint-deep">✓</span>{w}</li>)}
              </ul>
            </div>
            <div className="rounded-[2rem] bg-lavender p-8">
              <h2 className="font-display text-[1.7rem] font-bold tracking-[-0.03em]">Sonrası bakım</h2>
              <ul className="mt-5 space-y-3">
                {t.care.map((c) => <li key={c} className="flex gap-3 text-[15px]"><span className="text-violet">●</span>{c}</li>)}
              </ul>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-14 max-w-[1320px]">
          <h2 className="font-display text-[2.2rem] font-bold tracking-[-0.04em]">Sık sorulanlar</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {t.faq.map((f) => (
              <Reveal key={f.q}>
                <div className="h-full rounded-[1.75rem] bg-white p-7 ring-1 ring-ink/5">
                  <h3 className="font-display text-[1.3rem] font-bold leading-tight tracking-tight">{f.q}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-mute">{f.a}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-[13px] text-mute">{disclaimer}</p>
        </div>

        <div className="mx-auto mt-14 max-w-[1320px]">
          <p className="label mb-5 text-mute">Diğer tedaviler</p>
          <div className="grid gap-4 sm:grid-cols-3">
            {others.map((o) => (
              <Link key={o.slug} href={`/tedaviler/${o.slug}`} className="group flex items-center gap-4 rounded-[1.5rem] bg-white p-3 lift">
                <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl"><Image src={o.image} alt="" fill sizes="64px" className="object-cover" /></span>
                <span className="font-display text-[1.2rem] font-bold tracking-tight group-hover:text-violet-deep">{o.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
