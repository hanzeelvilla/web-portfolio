const monthYearFormatter = new Intl.DateTimeFormat("en", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

// Turns an ISO date ("2026-07-01") into "Jul 2026". Formatted in UTC so the
// month never shifts with the visitor's timezone.
export const formatMonthYear = (isoDate: string): string =>
  monthYearFormatter.format(new Date(isoDate));
