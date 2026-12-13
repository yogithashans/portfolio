import { motion } from "framer-motion";
import { experiences } from "../data/content";

const Experience = () => (
  <section id="experience" className="pt-24">
    <h2 className="heading">Experience</h2>
    <ol className="space-y-4">
      {experiences.map((job) => (
        <motion.li
          key={job.company}
          className="card grid gap-4 md:grid-cols-[1fr_2fr] md:gap-10 md:p-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div>
            <p className="text-sm text-accent">{job.period}</p>
            <h3 className="mt-1 font-display text-xl font-semibold">{job.company}</h3>
            <p className="text-sm text-faint">{job.title}</p>
          </div>
          <div>
            <p className="font-medium">{job.summary}</p>
            <ul className="mt-3 space-y-2">
              {job.points.map((point) => (
                <li key={point} className="flex gap-3 text-sm text-muted">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-faint" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </motion.li>
      ))}
    </ol>
  </section>
);

export default Experience;
