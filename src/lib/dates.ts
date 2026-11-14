const MONTHS = [
  "jan",
  "feb",
  "mar",
  "apr",
  "may",
  "jun",
  "jul",
  "aug",
  "sep",
  "oct",
  "nov",
  "dec",
];

// Turns "Jul 2026" into a sortable number (year * 12 + month).
// Unparseable dates sort as oldest so a typo never hides an entry.
export const monthYearToNumber = (value: string): number => {
  const [month, year] = value.trim().split(/\s+/);
  const monthIndex = MONTHS.indexOf(month?.slice(0, 3).toLowerCase() ?? "");
  const yearNumber = Number(year);
  if (monthIndex === -1 || !Number.isInteger(yearNumber)) return -Infinity;
  return yearNumber * 12 + monthIndex;
};
