"use client";

/** Hızlı randevu panelini ilgili tedavi seçili olarak açar */
export function BookButton({ title }: { title: string }) {
  return (
    <button onClick={() => window.dispatchEvent(new CustomEvent("sd:book", { detail: title }))} className="inline-flex h-14 items-center gap-3 rounded-full bg-violet pl-7 pr-2 text-[15px] font-bold text-white transition-colors hover:bg-violet-deep">
      Bu tedavi için randevu
      <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-violet">↗</span>
    </button>
  );
}
