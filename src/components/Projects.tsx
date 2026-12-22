import { ArrowUpRight } from "lucide-react";
import { PROJECTS, PERSONAL_INFO, type Project } from "../data/portfolioData";
import { ProjectArt } from "./ProjectArt";
import { GithubIcon } from "./Icons";
export function ProjectCard({ project: p }: { project: Project }) {
  return (
    <article id={p.id}>
      <ProjectArt id={p.id} />
      <div className="copy">
        <small>
          {p.number} / {p.category}
        </small>
        <h3>{p.title}</h3>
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
export function Projects() {
  return (
    <section id="work">
      <div className="heading">
        <h2>Selected projects</h2>
        <a href={PERSONAL_INFO.socials.github + "?tab=repositories"}>
          All repositories <ArrowUpRight />
        </a>
      </div>
      <div className="projects">
        {PROJECTS.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </section>
  );
}
