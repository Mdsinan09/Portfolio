import { ArrowDown, Download, MapPin } from "lucide-react";
import { PERSONAL_INFO as me } from "../data/portfolioData";
import {
  GithubIcon,
  LinkedinIcon,
  InstagramIcon,
  XIcon,
  MailIcon,
} from "./Icons";
export function Socials() {
  return (
    <div className="flex socials">
      {(
        [
          ["GitHub", me.socials.github, GithubIcon],
          ["LinkedIn", me.socials.linkedin, LinkedinIcon],
          ["Instagram", me.socials.instagram, InstagramIcon],
          ["X", me.socials.x, XIcon],
          ["Email", "mailto:" + me.email, MailIcon],
        ] as const
      ).map(([name, url, Icon]) => (
        <a
          key={name}
          href={url}
          className="circle"
          aria-label={name}
          title={name}
        >
          <Icon />
        </a>
      ))}
    </div>
  );
}
export function Hero() {
  return (
    <section className="intro">
      <div className="status">{me.status}</div>
      <h1>
        Mohammed
        <br />
        Sinan<span>.</span>
      </h1>
      <figure>
        <img
          fetchPriority="high"
          src="/images/sinan.webp"
          width="840"
          height="889"
          alt="Mohammed Sinan"
        />
        <figcaption>
          <MapPin /> Bengaluru, India
        </figcaption>
      </figure>
      <div className="summary">
        <strong>{me.role}</strong>
        <p>
          I'm a Computer Science Engineering student focused on software
          development, full-stack systems, and engineering practical technology
          that solves real problems.
        </p>
        <div className="flex flex-wrap gap-3">
          <a className="pill gold" href="#work">
            View projects <ArrowDown />
          </a>
          <a className="pill" href={me.resumePath} download>
            Résumé <Download />
          </a>
        </div>
        <Socials />
      </div>
    </section>
  );
}
