/** "2026-12-03" in the reader's language, e.g. "3 tháng 12, 2026" or "2026年12月3日". Fixed to UTC so the build is stable. */
export function formatDate(iso: string, htmlLang: string): string {
  return new Intl.DateTimeFormat(htmlLang, { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));
}
