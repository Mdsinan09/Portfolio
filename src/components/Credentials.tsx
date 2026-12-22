import { useRef, useState } from "react";
import { ArrowUpRight, Award, X } from "lucide-react";
import { credentials, type Credential } from "../data/portfolioData";
import { Filters } from "./Projects";
export function Credentials({ archive = false }) {
  const [query, search] = useState("");
  const [kind, filter] = useState("All");
  const [order, sort] = useState("Newest");
  const [selected, select] = useState<Credential>();
  const dialog = useRef<HTMLDialogElement>(null);
  const Title = archive ? "h2" : "h3";
  const rows = archive
    ? credentials
        .filter(
          (c) =>
            (kind === "All" || c.kind === kind) &&
            [c.title, c.issuer, c.kind, c.date]
              .join(" ")
              .toLowerCase()
              .includes(query.trim().toLowerCase()),
        )
        .sort(
          (a, b) =>
            a.date.localeCompare(b.date) * (order === "Newest" ? -1 : 1),
        )
    : credentials.slice(0, 4);
  return (
    <section className={archive ? "catalog" : "split"} id="credentials">
      {archive ? (
        <>
          <a href="/">← Portfolio</a>
          <h1>
            Credentials<span>.</span>
          </h1>
          <div className="tools">
            <input
              type="search"
              aria-label="Search credentials"
              placeholder="Search title, issuer or year"
              value={query}
              onChange={(e) => search(e.target.value)}
            />
            <select
              aria-label="Sort by issue date"
              value={order}
              onChange={(e) => sort(e.target.value)}
            >
              <option>Newest</option>
              <option>Oldest</option>
            </select>
          </div>
          <Filters
            items={credentials.map((c) => c.kind)}
            value={kind}
            change={filter}
          />
          <p role="status">
            {rows.length
              ? rows.length + " of " + credentials.length
              : "No matches. Try another title or category."}
          </p>
        </>
      ) : (
        <h2>Credentials</h2>
      )}
      <div>
        {rows.map((c) => (
          <div key={c.title} className="record">
            <Award aria-hidden="true" />
            <div>
              <small>{c.kind}</small>
              <Title>{c.title}</Title>
              <p>
                {c.issuer} ·{" "}
                <time dateTime={c.date}>
                  {new Date(c.date).toLocaleDateString("en-GB", {
                    dateStyle: "medium",
                    timeZone: "UTC",
                  })}
                </time>
              </p>
              {c.notes && <p>{c.notes}</p>}
              {c.image && (
                <button
                  onClick={() => {
                    select(c);
                    dialog.current?.showModal();
                  }}
                >
                  Preview certificate
                </button>
              )}
              {c.url && (
                <a href={c.url}>
                  Verify credential <ArrowUpRight />
                </a>
              )}
            </div>
          </div>
        ))}
        {!archive && (
          <a className="pill gold browse" href="/credentials">
            View all credentials <ArrowUpRight />
          </a>
        )}
      </div>
      <dialog ref={dialog} aria-label="Certificate preview">
        <button aria-label="Close" onClick={() => dialog.current?.close()}>
          <X />
        </button>
        {selected && <img src={selected.image} alt={selected.title} />}
      </dialog>
    </section>
  );
}
