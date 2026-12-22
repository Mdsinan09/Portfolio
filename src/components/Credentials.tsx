import { useRef, useState } from "react";
import { ArrowUpRight, Award, X, Maximize2 } from "lucide-react";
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
            [c.title, c.issuer, c.kind, c.date, c.notes, c.doi]
              .join(" ")
              .toLowerCase()
              .includes(query.trim().toLowerCase()),
        )
        .sort(
          (a, b) =>
            a.date.localeCompare(b.date) * (order === "Newest" ? -1 : 1),
        )
    : credentials.filter((c) => c.featured);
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
            {c.image ? (
              <button
                className="certificate"
                aria-label={"Preview certificate for " + c.title}
                aria-haspopup="dialog"
                onClick={() => {
                  select(c);
                  dialog.current?.showModal();
                }}
              >
                <img
                  loading="lazy"
                  decoding="async"
                  src={`/credentials/${c.image}-thumb.webp`}
                  alt=""
                />
                <span>
                  <Maximize2 />
                  Preview
                </span>
              </button>
            ) : (
              <Award aria-hidden="true" />
            )}
            <div>
              <small>{c.kind}</small>
              <Title>{c.title}</Title>
              <p>
                {c.issuer} ·{" "}
                <time dateTime={c.date}>
                  {new Date(c.date).toLocaleDateString("en-GB", {
                    ...(c.date.length === 7
                      ? { month: "long", year: "numeric" }
                      : { dateStyle: "medium" }),
                    timeZone: "UTC",
                  })}
                </time>
              </p>
              {c.notes && <p>{c.notes}</p>}
              {c.doi && (
                <a href={"https://doi.org/" + c.doi}>
                  Read paper · {c.doi}
                  <ArrowUpRight />
                </a>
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
      <dialog
        ref={dialog}
        aria-label="Certificate preview"
        onClose={() => select(undefined)}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        {selected && (
          <div className="viewer">
            <div className="heading">
              <a
                href={`/credentials/${selected.image}.webp`}
                target="_blank"
                rel="noopener"
              >
                Open full size <ArrowUpRight />
              </a>
              <button
                className="circle"
                aria-label="Close preview"
                onClick={() => dialog.current?.close()}
              >
                <X />
              </button>
            </div>
            <img
              src={`/credentials/${selected.image}.webp`}
              alt={selected.title + " — " + selected.issuer}
            />
          </div>
        )}
      </dialog>
    </section>
  );
}
