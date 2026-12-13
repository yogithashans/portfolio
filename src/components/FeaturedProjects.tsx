import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { useState } from "react";
import { projects } from "../data/content";
import ProjectSpotlight from "./ProjectSpotlight";
import { Section } from "./ui";

const FeaturedProjects = () => {
  const [active, setActive] = useState(0);
  const project = projects[active];

  return (
    <Section id="work" eyebrow="Selected work" title="Work that shows what I can do">
      <div className="grid gap-4 lg:grid-cols-[16rem_1fr]">
        <ul className="flex min-w-0 gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
          {projects.map((p, i) => (
            <li key={p.name} className="shrink-0">
              <button
                type="button"
                aria-pressed={i === active}
                onClick={() => setActive(i)}
                className={`w-full rounded-2xl border px-4 py-3 text-left transition ${
                  i === active
                    ? "border-brand bg-brand text-white"
                    : "border-slate-900/10 bg-white hover:border-brand"
                }`}
              >
                <span className="block font-bold">{p.name}</span>
                <span className={`hidden text-xs lg:block ${i === active ? "text-white/80" : "text-slate-500"}`}>
                  {p.domain}
                </span>
              </button>
            </li>
          ))}
        </ul>

        <motion.article
          key={project.name}
          className="card grid min-w-0 content-start gap-8 md:p-8 xl:grid-cols-2"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div>
            <p className="text-sm font-semibold text-brand">{project.domain}</p>
            <h3 className="mt-1 text-3xl font-extrabold tracking-tight">{project.name}</h3>
            <p className="mb-3 mt-6 text-xs font-semibold uppercase tracking-widest text-slate-500">What I delivered</p>
            <ul className="space-y-3">
              {project.contributions.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-slate-600">
                  <Check size={18} className="mt-0.5 shrink-0 text-brand" />
                  {item}
                </li>
              ))}
            </ul>
            <ul className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <li key={t} className="chip">{t}</li>
              ))}
            </ul>
          </div>
          <ProjectSpotlight project={project} />
        </motion.article>
      </div>
    </Section>
  );
};

export default FeaturedProjects;
