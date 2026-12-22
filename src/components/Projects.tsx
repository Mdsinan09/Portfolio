import { useState } from "react";
import {
  ArrowUpRight,
  Link2,
  CodeXml,
  MailOpen,
  PersonStanding,
} from "lucide-react";
import { PROJECTS, PERSONAL_INFO, type Project } from "../data/portfolioData";
import { ProjectArt } from "./ProjectArt";
import { GithubIcon } from "./Icons";

export function Filters({
  items,
  value,
  change,
}: {
  items: string[];
  value: string;
  change: (item: string) => void;
}) {
  return (
    <div className="filters">
      {["All", ...new Set(items)].map((item) => (
        <button
          key={item}
          aria-pressed={value === item}
          onClick={() => change(item)}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
function Artwork({ id }: { id: string }) {
  const Icon = { synclab: CodeXml, inbox: MailOpen, humanpose: PersonStanding }[
    id
  ];
  if (!Icon) return <ProjectArt id={id} />;
  return (
    <div aria-hidden="true" className={"art print " + id}>
      <div>
        <Icon />
      </div>
    </div>
  );
}
function ProjectCard({
  project: p,
  archive,
}: {
  project: Project;
  archive: boolean;
}) {
  const Heading = archive ? "h2" : "h3";
  return (
    <article id={p.id}>
      <div className="copy">
        <div className="folio">
          <small>
            {p.number} / {p.category}
          </small>
          <a aria-label={"Permalink to " + p.title} href={"/projects#" + p.id}>
            <Link2 />
          </a>
        </div>
        <Heading>{p.title}</Heading>
        <Artwork id={p.id} />
        <p>{p.shortDescription}</p>
        <ul>
          {p.technologies.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <details>
          <summary>How it works</summary>
          <p>{p.fullDescription}</p>
        </details>
        <div className="links">
          <a href={p.repoUrl} aria-label={"GitHub for " + p.title}>
            <GithubIcon /> GitHub
          </a>
          {p.liveUrl && (
            <a href={p.liveUrl} aria-label={"Live demo of " + p.title}>
              Live demo <ArrowUpRight />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
export function Projects({ archive = false }) {
  const [filter, setFilter] = useState("All");
  const visible = archive
    ? PROJECTS.filter((p) => filter === "All" || p.topics.includes(filter))
    : PROJECTS.slice(0, 3);
  return (
    <section id="work" className={archive ? "catalog" : ""}>
      {archive ? (
        <>
          <a href="/">← Portfolio</a>
          <h1>
            Projects<span>.</span>
          </h1>
          <Filters
            items={PROJECTS.flatMap((p) => p.topics)}
            value={filter}
            change={setFilter}
          />
          <p role="status">
            {visible.length} {visible.length === 1 ? "project" : "projects"}
          </p>
        </>
      ) : (
        <h2>Selected projects</h2>
      )}
      <div className="projects">
        {visible.map((p) => (
          <ProjectCard key={p.id} project={p} archive={archive} />
        ))}
      </div>
      <div className="heading browse">
        {!archive && (
          <a className="pill gold" href="/projects">
            View all projects <ArrowUpRight />
          </a>
        )}
        <a href={PERSONAL_INFO.socials.github + "?tab=repositories"}>
          All repositories <ArrowUpRight />
        </a>
      </div>
    </section>
  );
}
