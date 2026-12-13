import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, MapPin } from "lucide-react";
import { highlights, profile, yearsOfExperience } from "../data/content";

const Hero = () => (
  <section id="top" className="mx-auto max-w-6xl px-5 pt-14 md:pt-20">
    <div className="grid items-center gap-12 lg:grid-cols-[3fr_2fr]">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-brand/10 px-4 py-1.5 text-sm font-semibold text-brand">
          Software Engineer · {yearsOfExperience}+ years
        </p>
        <h1 className="text-[clamp(2rem,9.2vw,3rem)] font-extrabold leading-[1.1] tracking-tight md:text-7xl">
          Complex data in.
          <span className="block text-brand">Clear screens out.</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-slate-600">
          React and React Native developer building web and mobile products, now growing into full stack.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#work" className="btn-brand">
            See my work <ArrowRight size={16} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-light">
            <Linkedin size={16} /> LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-light">
            <Github size={16} /> GitHub
          </a>
        </div>
      </motion.div>

      <motion.div
        className="relative mx-auto w-full max-w-sm"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.15 }}
      >
        <div aria-hidden className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] bg-brand" />
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
          <img src={profile.photo} alt={profile.name} className="h-full w-full object-cover" />
        </div>
        <p className="absolute -left-3 bottom-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold shadow-xl">
          <MapPin size={15} className="text-brand" /> {profile.location}
        </p>
      </motion.div>
    </div>

    <dl className="mt-20 grid gap-px overflow-hidden rounded-3xl bg-slate-900/10 sm:grid-cols-2 lg:grid-cols-4">
      {highlights.map(({ title, text }) => (
        <div key={title} className="bg-slate-950 p-7 text-white">
          <dt className="text-2xl font-extrabold tracking-tight text-indigo-300">{title}</dt>
          <dd className="mt-2 text-sm leading-relaxed text-slate-300">{text}</dd>
        </div>
      ))}
    </dl>
  </section>
);

export default Hero;
