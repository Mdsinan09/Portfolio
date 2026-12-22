import { SKILLS } from "../data/portfolioData";
import { renderTechIcon } from "./Icons";
export function TechStack() {
  return (
    <section id="skills" className="split">
      <h2>Technical skills</h2>
      <ul>
        {SKILLS.map((s) => (
          <li title={s.category} key={s.name}>
            {renderTechIcon(s.iconType, "size-5")}
            {s.name}
          </li>
        ))}
      </ul>
    </section>
  );
}
