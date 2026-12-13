import { Check } from "lucide-react";
import { featured, moreProjects, type Project } from "../data/content";
import CoverArt from "./CoverArt";
import { Reveal, Section } from "./ui";

const Tags = ({ items }: { items: string[] }) => (
  <ul className="flex flex-wrap gap-2">
    {items.map((item) => (
      <li key={item} className="chip">{item}</li>
    ))}
  </ul>
);

const CaseStudy = ({ project, flip }: { project: Project; flip: boolean }) => (
  <article className="card group grid overflow-hidden !p-0 lg:grid-cols-[2fr_3fr]">
    <CoverArt art={project.art} className={`min-h-56 ${flip ? "lg:order-2" : ""}`} />
    <div className="p-6 md:p-10">
      <p className="text-sm font-semibold text-brand">{project.name} · {project.domain}</p>
      <h3 className="mt-2 text-2xl font-bold leading-snug tracking-tight">{project.headline}</h3>
      <ul className="my-6 space-y-3">
        {project.points.map((point) => (
          <li key={point} className="flex gap-3 text-sm text-slate-600">
            <Check size={18} className="mt-0.5 shrink-0 text-brand" />
            {point}
          </li>
        ))}
      </ul>
      <Tags items={project.tech} />
    </div>
  </article>
);

const FeaturedProjects = () => (
  <Section id="work" eyebrow="Selected work" title="Problems I've helped solve">
    <div className="space-y-6">
      {featured.map((project, i) => (
        <Reveal key={project.name}>
          <CaseStudy project={project} flip={i % 2 === 1} />
        </Reveal>
      ))}
    </div>
    <div className="mt-6 grid gap-6 md:grid-cols-3">
      {moreProjects.map((project) => (
        <Reveal key={project.name} className="h-full">
          <article className="card group flex h-full flex-col overflow-hidden !p-0">
            <CoverArt art={project.art} className="h-40" />
            <div className="flex flex-1 flex-col p-6">
              <p className="text-sm font-semibold text-brand">{project.name}</p>
              <h3 className="mt-1 text-lg font-bold leading-snug">{project.headline}</h3>
              <p className="mt-1 text-xs text-slate-500">{project.domain}</p>
              <ul className="my-4 list-disc space-y-2 pl-4 text-sm text-slate-600">
                {project.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <div className="mt-auto">
                <Tags items={project.tech} />
              </div>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  </Section>
);

export default FeaturedProjects;
