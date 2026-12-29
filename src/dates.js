// Use UTC day numbers internally. Only "today" depends on the local time zone.
const DAY = 86400000;
export const formatDay = (n) => new Date(n * DAY).toISOString().slice(0, 10);
export function parseDay(s) {
  if (!/^[1-9]\d{3}-\d{2}-\d{2}$/.test(s)) return null;
  const n = Date.parse(s + "T00:00:00Z") / DAY;
  return Number.isInteger(n) && formatDay(n) === s ? n : null;
}
export const localDay = (now = new Date()) =>
  Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / DAY;
export function parts(n) {
  const d = new Date(n * DAY);
  return {
    year: d.getUTCFullYear(),
    month: d.getUTCMonth(),
    day: d.getUTCDate(),
    weekday: (d.getUTCDay() + 6) % 7,
  };
}
export function shiftMonth(n, delta) {
  const { year, month, day } = parts(n);
  return (
    Date.UTC(
      year,
      month + delta,
      Math.min(
        day,
        new Date(Date.UTC(year, month + delta + 1, 0)).getUTCDate(),
      ),
    ) / DAY
  );
}
export function monthGrid(n, firstDay = 0) {
  const start = n - parts(n).day + 1;
  return Array.from(
    { length: 42 },
    (_, i) => start - ((parts(start).weekday - firstDay + 7) % 7) + i,
  );
}
