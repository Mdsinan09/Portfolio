import { useEffect, useState } from "react";
import { PERSONAL_INFO as me } from "../data/portfolioData";
type EventRow = {
  id: string;
  type: string;
  created_at: string;
  repo: { name: string };
};
const cacheKey = "public-events-v1";
async function recent(signal: AbortSignal): Promise<EventRow[]> {
  try {
    const cached = JSON.parse(localStorage.getItem(cacheKey) || "null");
    if (cached && Date.now() - cached.time < 900000) return cached.rows;
  } catch {
    /* Private browsing */
  }
  const response = await fetch(
    "https://api.github.com/users/Mdsinan09/events/public?per_page=100",
    { signal },
  );
  if (!response.ok) throw Error();
  const events: EventRow[] = await response.json();
  const rows = events.filter(
    (e) =>
      e.repo.name.startsWith("Mdsinan09/") &&
      ["PushEvent", "CreateEvent", "PullRequestEvent", "ReleaseEvent"].includes(
        e.type,
      ),
  );
  try {
    localStorage.setItem(cacheKey, JSON.stringify({ time: Date.now(), rows }));
  } catch {
    /* Optional cache */
  }
  return rows;
}
export function Activity() {
  const [rows, set] = useState<EventRow[]>();
  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    let active = true;
    recent(controller.signal)
      .then((data) => {
        if (active) set(data);
      })
      .catch(() => {
        if (active) set([]);
      });
    return () => {
      active = false;
      clearTimeout(timer);
      controller.abort();
    };
  }, []);
  return (
    <section className="activity">
      <div className="heading">
        <h2>GitHub activity</h2>
        <a href={me.socials.github}>@mdsinan09 ↗</a>
      </div>
      <Calendar />
      <h3>Recent activity</h3>
      <div aria-live="polite">
        {!rows ? (
          "Loading public activity…"
        ) : rows.length ? (
          <>
            {rows.slice(0, 3).map((e) => (
              <a
                className="event"
                key={e.id}
                href={"https://github.com/" + e.repo.name}
              >
                <span>
                  {e.type
                    .replace("Event", "")
                    .replace("PullRequest", "Pull request")}{" "}
                  · {e.repo.name.split("/")[1]}
                </span>
                <time dateTime={e.created_at}>{e.created_at.slice(0, 10)}</time>
              </a>
            ))}
          </>
        ) : (
          <p>
            Recent activity is unavailable.{" "}
            <a href={me.socials.github}>View contributions on GitHub ↗</a>
          </p>
        )}
      </div>
    </section>
  );
}

type Day = { date: string; count: number; level: number };
const months = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");
const weekday = (date: string) => new Date(date).getUTCDay();
function Calendar() {
  const [year, select] = useState("last");
  const current = new Date().getUTCFullYear();
  return (
    <div className="calendar">
      <div className="heading">
        <label htmlFor="period">Contribution calendar</label>
        <select
          id="period"
          value={year}
          onChange={(e) => select(e.target.value)}
        >
          <option value="last">Last 12 months</option>
          {Array.from({ length: current - 2024 + 1 }, (_, i) => (
            <option key={i}>{current - i}</option>
          ))}
        </select>
      </div>
      <YearGrid key={year} year={year} />
    </div>
  );
}
function YearGrid({ year }: { year: string }) {
  const [days, setDays] = useState<Day[] | null>();
  const [index, focus] = useState<number>();
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/contributions?year=" + year, { signal: controller.signal })
      .then((r) => r.json())
      .then((data) => {
        if (!controller.signal.aborted)
          setDays(Array.isArray(data) && data.length ? data : null);
      })
      .catch(() => {
        if (!controller.signal.aborted) setDays(null);
      });
    return () => controller.abort();
  }, [year]);
  if (days === undefined) return <p role="status">Loading contributions…</p>;
  if (!days)
    return <a href={me.socials.github}>View contributions on GitHub ↗</a>;
  const start = weekday(days[0].date);
  const cols = Math.ceil((start + days.length) / 7);
  const active = index ?? days.length - 1;
  const total = days.reduce((s, d) => s + d.count, 0);
  const describe = (d: Day) =>
    d.count +
    " contribution" +
    (d.count === 1 ? "" : "s") +
    " on " +
    new Date(d.date).toLocaleDateString("en-GB", {
      dateStyle: "medium",
      timeZone: "UTC",
    });
  return (
    <>
      <p aria-live="polite">
        {total.toLocaleString()} contributions{" "}
        {year === "last" ? "in the last year" : "in " + year}
      </p>
      <div
        className="calendar-scroll"
        ref={(el) => {
          if (el && index === undefined) el.scrollLeft = el.scrollWidth;
        }}
      >
        <div
          className="weeks"
          style={{
            gridTemplateColumns: "32px repeat(" + cols + ",minmax(0,1fr))",
          }}
        >
          {["Mon", "Wed", "Fri"].map((label, i) => (
            <span key={label} style={{ gridColumn: 1, gridRow: 3 + i * 2 }}>
              {label}
            </span>
          ))}
          {days.map((d, i) => {
            const col = Math.floor((start + i) / 7) + 2;
            const month = Number(d.date.slice(5, 7)) - 1;
            return (
              <div key={d.date} style={{ display: "contents" }}>
                {d.date.endsWith("-01") && col < cols && (
                  <span style={{ gridColumn: col, gridRow: 1 }}>
                    {months[month]}
                  </span>
                )}
                <button
                  className={"day level" + d.level}
                  style={{ gridColumn: col, gridRow: ((start + i) % 7) + 2 }}
                  tabIndex={i === active ? 0 : -1}
                  aria-label={describe(d)}
                  title={describe(d)}
                  onClick={() => focus(i)}
                  onMouseEnter={() => focus(i)}
                  onFocus={() => focus(i)}
                  onKeyDown={(e) => {
                    const step = (
                      {
                        ArrowLeft: -7,
                        ArrowRight: 7,
                        ArrowDown: 1,
                        ArrowUp: -1,
                      } as Record<string, number>
                    )[e.key];
                    if (!step) return;
                    e.preventDefault();
                    e.currentTarget
                      .closest(".weeks")
                      ?.querySelectorAll("button")
                      [i + step]?.focus();
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>
      <div className="heading calendar-key">
        <span>
          {index !== undefined
            ? describe(days[index])
            : "Select a day for details"}
        </span>
        <div>
          Less{" "}
          {[0, 1, 2, 3, 4].map((n) => (
            <i key={n} className={"level" + n} />
          ))}{" "}
          More
        </div>
      </div>
    </>
  );
}
