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
    <section className="split">
      <div>
        <h2>GitHub activity</h2>
        <a href={me.socials.github}>@mdsinan09 ↗</a>
      </div>
      <div aria-live="polite">
        {!rows ? (
          "Loading public activity…"
        ) : rows.length ? (
          <>
            <p>
              Public activity over 28 days · sampled from the latest 100 events
            </p>
            <div className="heat">
              {Array.from({ length: 28 }, (_, i) => {
                const day = new Date(Date.now() - (27 - i) * 86400000)
                  .toISOString()
                  .slice(0, 10);
                const n = rows.filter((e) =>
                  e.created_at.startsWith(day),
                ).length;
                return (
                  <span
                    key={day}
                    title={day + " · " + n + " events"}
                    style={{
                      background: n ? "var(--accent)" : "var(--line)",
                      opacity: n ? Math.min(1, 0.45 + n * 0.15) : 1,
                    }}
                  />
                );
              })}
            </div>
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
