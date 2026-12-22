import { CERTIFICATIONS, PERSONAL_INFO as me } from "../data/portfolioData";
export function About() {
  return (
    <section className="split" id="about">
      <h2>About me</h2>
      <div>
        <p>
          I study Computer Science &amp; Design at KS Institute of Technology in
          Bengaluru. I’m especially interested in what happens when software
          fails. That’s why my deployment tool keeps the last working release
          and my API mocks still work when the AI service goes offline.
        </p>
        <p>
          I work across the stack, from React interfaces to backend services and
          cloud infrastructure. I’m looking for a software engineering role
          where I can keep building developer tools and distributed systems.
        </p>
        <h3>{me.education.degree}</h3>
        <p>KS Institute of Technology · {me.education.period}</p>
        <h3>Certifications</h3>
        <p>Forage job simulations · 2026</p>
        {CERTIFICATIONS.map(([name, experience]) => (
          <details key={name}>
            <summary>{name}</summary>
            <p>{experience}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
