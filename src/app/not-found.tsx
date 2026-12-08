import Link from "next/link";

export default function NotFound() {
  return (
    <section className="aurora relative flex min-h-[85svh] items-center overflow-hidden px-5 pt-24 sm:px-8">
      <div className="relative mx-auto w-full max-w-[1320px]">
        <p className="label text-violet-deep">Hata 404</p>
        <h1 className="mt-4 max-w-[13ch] font-display text-[clamp(3rem,7vw,6.5rem)] font-bold leading-[0.95] tracking-[-0.045em]">Bu sayfa <span className="text-violet">kayıp.</span></h1>
        <p className="mt-6 max-w-md text-[17px] leading-relaxed text-mute">Aradığınız sayfa taşınmış olabilir. Ana sayfaya dönebilir veya bize doğrudan yazabilirsiniz.</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/" className="inline-flex h-14 items-center rounded-full bg-violet px-8 font-bold text-white">Ana sayfa</Link>
          <Link href="/iletisim" className="inline-flex h-14 items-center rounded-full bg-white px-8 font-bold ring-1 ring-ink/10">İletişim</Link>
        </div>
      </div>
    </section>
  );
}
