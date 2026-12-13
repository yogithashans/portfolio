import { skills } from "../data/content";
import { Section } from "./ui";

const Skills = () => (
  <Section id="skills" eyebrow="Skills" title="What I work with">
    <dl className="card divide-y divide-slate-900/10 !py-2">
      {skills.map(({ category, items }) => (
        <div key={category} className="grid gap-3 py-5 md:grid-cols-[14rem_1fr]">
          <dt className="font-bold">{category}</dt>
          <dd className="flex flex-wrap gap-2">
            {items.map((item) => (
              <span key={item} className="chip">{item}</span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  </Section>
);

export default Skills;
