import type { Metadata } from "next";
import { site } from "@/lib/site";
import { PageHero } from "@/components/page";

export const metadata: Metadata = { title: "KVKK Aydınlatma Metni", alternates: { canonical: "/kvkk" } };

const sections = [
  { h: "Veri sorumlusu", p: `6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında veri sorumlusu ${site.full}'dir (${site.address}).` },
  { h: "İşlenen veriler", p: "Randevu formu aracılığıyla ad soyad, telefon numarası, tercih ettiğiniz tedavi ve isteğe bağlı kısa not işlenir. Sağlık verileriniz yalnızca muayene ve tedavi sürecinde, açık rızanız ve mevzuattaki şartlar çerçevesinde işlenir." },
  { h: "Amaç ve hukuki sebep", p: "Veriler randevunuzun planlanması ve sizinle iletişime geçilmesi amacıyla, Kanun'un 5. ve 6. maddelerinde yer alan şartlara dayanılarak işlenir." },
  { h: "Aktarım", p: "Form bilgileri sitede saklanmaz; tercihinize göre WhatsApp veya e-posta hizmeti aracılığıyla iletilir. Bu hizmetlerin kendi gizlilik koşulları geçerlidir." },
  { h: "Haklarınız", p: `Kanun'un 11. maddesi kapsamındaki taleplerinizi ${site.email} adresine iletebilirsiniz.` },
];

export default function KvkkPage() {
  return (
    <>
      <PageHero crumbs={[{ href: "/", label: "Ana sayfa" }, { href: "/kvkk", label: "KVKK" }]} kicker="Aydınlatma metni" title="Kişisel verilerin" accent="korunması." />
      <section className="px-5 pb-24 sm:px-8">
        <div className="mx-auto max-w-[760px] space-y-4">
          {sections.map((s, i) => (
            <div key={s.h} className="rounded-[1.75rem] bg-white p-7 ring-1 ring-ink/5">
              <p className="label text-violet-deep">0{i + 1}</p>
              <h2 className="mt-1 font-display text-[1.6rem] font-bold tracking-tight">{s.h}</h2>
              <p className="mt-2 text-[16px] leading-relaxed text-ink/75">{s.p}</p>
            </div>
          ))}
          <p className="pt-2 text-[13px] text-mute">Bu metin bir taslaktır; yayına almadan önce kliniğin gerçek veri işleme faaliyetlerine göre güncellenmelidir.</p>
        </div>
      </section>
    </>
  );
}
