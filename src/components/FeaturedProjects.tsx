import { motion } from "framer-motion";
import { useState } from "react";
import { projects } from "../data/content";
import ProjectSpotlight from "./ProjectSpotlight";

const FeaturedProjects = () => {
  const [active, setActive] = useState(0);
  const project = projects[active];

  return (
    <section id="projects" className="pt-24">
      <h2 className="heading">Work that shows what I can do</h2>
      <div className="grid gap-4 lg:grid-cols-[16rem_1fr]">
        <ul className="flex min-w-0 gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
          {projects.map((p, i) => (
            <li key={p.name} className="shrink-0">
              <button
                type="button"
                aria-pressed={i === active}
                onClick={() => setActive(i)}
                className={`w-full rounded-2xl border px-4 py-3 text-left transition ${
                  i === active ? "border-lime bg-lime text-ink" : "border-white/10 bg-panel hover:border-white/30"
                }`}
              >
                <span className="block font-display font-semibold">{p.name}</span>
                <span className={`hidden text-xs lg:block ${i === active ? "text-ink/70" : "text-zinc-500"}`}>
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
            <p className="text-sm text-lime">{project.domain}</p>
            <h3 className="mt-1 font-display text-3xl font-semibold">{project.name}</h3>
            <p className="mb-3 mt-6 text-xs uppercase tracking-widest text-zinc-500">What I delivered</p>
            <ul className="space-y-3">
              {project.contributions.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-zinc-300">
                  <span className="text-lime">✦</span>
                  {item}
                </li>
              ))}
            </ul>
            <ul className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <li key={t} className="rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-400">{t}</li>
              ))}
            </ul>
          </div>
          <ProjectSpotlight project={project} />
        </motion.article>
      </div>
    </section>
  );
};

export default FeaturedProjects;
