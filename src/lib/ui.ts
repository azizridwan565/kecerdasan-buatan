/** Lebar konten mengikuti desain: bingkai 1280 px dengan padding sisi 72 px (20 px di ponsel). */
export const container = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-[72px]";

const btnBase =
  "inline-flex h-11 items-center justify-center gap-2 rounded-full px-6 text-[13px] font-bold tracking-[0.01em] transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.98]";

export const btnPrimary = `${btnBase} bg-accent text-white hover:bg-accent-bright`;

export const btnOutline = `${btnBase} border border-line-strong text-mist hover:border-lilac hover:bg-lilac/5`;
