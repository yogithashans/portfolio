import { Award, GraduationCap } from "lucide-react";
import { credentials, education } from "../data/content";
import { Section } from "./ui";

const Education = () => (
  <Section id="education" eyebrow="Education" title="Always learning">
    <div className="grid gap-6 lg:grid-cols-[2fr_3fr]">
      <div className="rounded-3xl bg-brand p-8 text-white">
        <GraduationCap size={32} />
        <h3 className="mt-6 text-2xl font-bold">{education.degree}</h3>
        <p className="mt-2 text-indigo-100">{education.school}</p>
        <p className="text-indigo-100">{education.period}</p>
        <p className="mt-4 inline-block rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold">{education.result}</p>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2">
        {credentials.map(({ title, detail }) => (
          <li key={title} className="card">
            <Award size={22} className="text-brand" />
            <h3 className="mt-4 font-bold leading-snug">{title}</h3>
            <p className="mt-1 text-sm text-slate-500">{detail}</p>
          </li>
        ))}
      </ul>
    </div>
  </Section>
);

export default Education;
