const DAY = 86400000
const utc = (y, m, d) => Date.UTC(y, m, d)
// start + n months, clamped to the last day of short months
const addMonths = (s, n) => {
  const last = new Date(utc(s.year, s.month - 1 + n + 1, 0)).getUTCDate()
  return utc(s.year, s.month - 1 + n, Math.min(s.day, last))
}
export function since(start, now = new Date()) {
  const today = utc(now.getFullYear(), now.getMonth(), now.getDate())
  let months = (now.getFullYear() - start.year) * 12 + now.getMonth() - (start.month - 1)
  if (addMonths(start, months) > today) months--
  return {
    years: Math.floor(months / 12),
    months: months % 12,
    days: Math.round((today - addMonths(start, months)) / DAY),
    total: Math.round((today - utc(start.year, start.month - 1, start.day)) / DAY),
  }
}
