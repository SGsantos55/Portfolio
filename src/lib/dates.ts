const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

// Parses the string directly so the result never depends on the timezone.
// Accepts "YYYY-MM" or "YYYY-MM-DD".
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const month = months[m - 1];
  return d ? `${d} ${month} ${y}` : `${month} ${y}`;
}
