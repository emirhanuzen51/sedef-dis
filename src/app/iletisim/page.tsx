import type { Metadata } from "next";
import Image from "next/image";
import { site, whatsappUrl } from "@/lib/site";
import { PageHero } from "@/components/page";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "İletişim ve Randevu",
  description: `${site.full} randevu ve iletişim. ${site.address}.`,
  alternates: { canonical: "/iletisim" },
};

export default function ContactPage() {
  const rows = [
    { k: "Adres", v: site.address },
    { k: "Telefon", v: site.phoneDisplay, href: site.phoneHref },
    { k: "E-posta", v: site.email, href: `mailto:${site.email}` },
    { k: "Çalışma saatleri", v: site.hours },
    { k: "Ulaşım", v: site.airport },
  ];
  return (
    <>
      <PageHero crumbs={[{ href: "/", label: "Ana sayfa" }, { href: "/iletisim", label: "İletişim" }]} kicker="Randevu" title="Gülüşünüz için" accent="ilk adım." lead="Formu doldurun; talebiniz WhatsApp veya e-posta ile gönderilmek üzere hazırlansın. Aynı gün içinde dönüş yapıyoruz." />
      <section className="px-5 pb-24 sm:px-8">
        <div className="mx-auto grid max-w-[1320px] gap-5 lg:grid-cols-12">
          <div className="lg:col-span-7"><ContactForm /></div>
          <aside className="space-y-4 lg:col-span-5">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem]">
              <Image src="/img/bekleme.jpg" alt="Aydınlık bekleme salonu" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
            </div>
            <dl className="rounded-[2rem] bg-white p-7 lift">
              {rows.map((r) => (
                <div key={r.k} className="border-b border-ink/8 py-4 first:pt-0 last:border-0 last:pb-0">
                  <dt className="label text-[10.5px] text-mute">{r.k}</dt>
                  <dd className="mt-1.5 text-[16px] font-semibold">{r.href ? <a href={r.href} className="hover:text-violet-deep">{r.v}</a> : r.v}</dd>
                </div>
              ))}
            </dl>
            <div className="grid grid-cols-2 gap-3">
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="flex h-14 items-center justify-center rounded-full bg-violet font-bold text-white">WhatsApp</a>
              <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`} target="_blank" rel="noopener noreferrer" className="flex h-14 items-center justify-center rounded-full bg-white font-bold ring-1 ring-ink/10">Yol tarifi</a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
