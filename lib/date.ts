export function monthsBetween(start: Date, end: Date) {
  const startYear = start.getFullYear();
  const startMonth = start.getMonth();
  const endYear = end.getFullYear();
  const endMonth = end.getMonth();
  return endYear * 12 + endMonth - (startYear * 12 + startMonth) + 1;
}

export function formatPeriod(date: Date) {
  return date.toISOString().slice(0, 7);
}
