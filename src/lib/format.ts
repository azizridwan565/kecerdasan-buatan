const numberFormatter = new Intl.NumberFormat("id-ID");

/** 1240 → "1.240" */
export function formatNumber(value: number): string {
  return numberFormatter.format(value);
}

const dateFormatter = new Intl.DateTimeFormat("id-ID", {
  day: "2-digit",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/** "2024-11-14" → "14 November 2024". Nilai yang tidak dikenali dikembalikan apa adanya. */
export function formatDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  return Number.isNaN(date.getTime()) ? isoDate : dateFormatter.format(date);
}
