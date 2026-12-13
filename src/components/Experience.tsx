import { experiences } from "../data/content";
import { Reveal, Section } from "./ui";

const Experience = () => (
  <Section id="experience" eyebrow="Experience" title="Where I've worked">
    <ol className="border-l-2 border-slate-900/10">
      {experiences.map((job) => (
        <li key={job.company} className="relative pb-10 pl-8 last:pb-0">
          <span aria-hidden className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-4 border-paper bg-brand" />
          <Reveal>
            <p className="text-sm font-semibold text-brand">{job.period}</p>
            <h3 className="mt-1 text-xl font-bold">{job.company}</h3>
            <p className="text-sm text-slate-500">{job.title}</p>
            <p className="mt-2 max-w-3xl text-slate-600">{job.summary}</p>
          </Reveal>
        </li>
      ))}
    </ol>
  </Section>
);

export default Experience;
