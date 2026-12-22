// Read GitHub's public profile calendar. The events API only returns recent actions.
export function parseCalendar(html) {
  const counts = new Map();
  for (const [, id, n] of html.matchAll(
    /<tool-tip [^>]*for="(contribution-day-component-[^"]+)"[^>]*>(No|[\d,]+) contributions? on /g,
  )) {
    counts.set(id, n === "No" ? 0 : Number(n.replaceAll(",", "")));
  }
  const days = [];
  for (const [, date, id, level] of html.matchAll(
    /<td [^>]*data-date="([\d-]+)"[^>]*id="([^"]+)"[^>]*data-level="([0-4])"/g,
  )) {
    if (!counts.has(id)) throw Error("Missing daily count");
    days.push({ date, count: counts.get(id), level: Number(level) });
  }
  if (!days.length) throw Error("Missing calendar");
  return days.sort((a, b) => a.date.localeCompare(b.date));
}
export default async function contributions(req, res) {
  const year =
    new URL(req.url, "http://localhost").searchParams.get("year") || "last";
  if (
    year !== "last" &&
    (!/^\d{4}$/.test(year) ||
      +year < 2024 ||
      +year > new Date().getUTCFullYear())
  ) {
    res.statusCode = 400;
    return res.end();
  }
  const range = year === "last" ? "" : `?from=${year}-01-01&to=${year}-12-31`;
  res.setHeader("Content-Type", "application/json");
  try {
    const response = await fetch(
      "https://github.com/users/Mdsinan09/contributions" + range,
      {
        headers: { "Accept-Language": "en-US" },
        signal: AbortSignal.timeout(7000),
      },
    );
    if (!response.ok) throw Error();
    const days = parseCalendar(await response.text());
    if (year !== "last" && days.some((day) => !day.date.startsWith(year)))
      throw Error();
    res.setHeader(
      "Cache-Control",
      "public, max-age=900, s-maxage=3600, stale-while-revalidate=86400",
    );
    res.end(JSON.stringify(days));
  } catch {
    res.statusCode = 502;
    res.end("null");
  }
}
