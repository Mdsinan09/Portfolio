import { SKILLS } from "../data/portfolioData";
import { renderTechIcon } from "./Icons";

const groups = [
  ["Programming", ["python", "typescript", "javascript", "cpp", "java", "go"]],
  ["AI & machine learning", ["pytorch", "opencv", "ocr"]],
  ["Cloud & DevOps", ["aws", "docker", "kubernetes", "git"]],
  ["Data", ["postgresql", "mongodb", "redis"]],
] as const;
export function TechStack() {
  const skills = new Map<string, typeof SKILLS>([
    ...groups.map(([name]) => [name, []] as [string, typeof SKILLS]),
    ["Development", []],
  ]);
  for (const skill of SKILLS) {
    const group = groups.find(([, icons]) =>
      icons.some((id) => id === skill.iconType),
    );
    skills.get(group?.[0] ?? "Development")!.push(skill);
  }
  return (
    <section id="skills" className="split">
      <h2>Technical skills</h2>
      <div>
        {Array.from(skills, ([label, items]) => (
          <div key={label} className="skillset">
            <h3>{label}</h3>
            <ul>
              {items.map((s) => (
                <li title={s.category} key={s.name}>
                  {renderTechIcon(s.iconType, "size-5")}
                  {s.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
