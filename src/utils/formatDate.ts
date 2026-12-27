// src/utils/formatDate.ts
import type { Lang } from "@/i18n/ui"

type DateStyle = "long" | "medium" | "short" | "compact" | "month" | "year"

const dateStyles: Record<DateStyle, Intl.DateTimeFormatOptions> = {
  long: { dateStyle: "long" },
  medium: { dateStyle: "medium" },
  short: { dateStyle: "short" },
  compact: { year: "numeric", month: "2-digit" },
  month: { year: "numeric", month: "long" },
  year: { year: "numeric" },
}

export function formatDate(
  date: Date,
  lang: Lang,
  style: DateStyle = "long",
  options?: Intl.DateTimeFormatOptions,
) {
  return new Intl.DateTimeFormat(lang, {
    timeZone: "UTC",
    ...dateStyles[style],
    ...options,
  }).format(date)
}
