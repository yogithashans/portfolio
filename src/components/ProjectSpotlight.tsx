import { Bus, Dna, GraduationCap, LayoutDashboard, Sparkles, Truck, Users } from "lucide-react";
import type { Project } from "../data/content";

const looks: Record<string, { Icon: typeof Dna; gradient: string }> = {
  Skolasti: { Icon: GraduationCap, gradient: "from-indigo-500 to-violet-700" },
  Blackdart: { Icon: LayoutDashboard, gradient: "from-blue-600 to-slate-900" },
  GeneAura: { Icon: Dna, gradient: "from-teal-500 to-emerald-800" },
  "NTL Management Suite": { Icon: Truck, gradient: "from-sky-500 to-blue-800" },
  Splendid: { Icon: Users, gradient: "from-rose-500 to-orange-600" },
  SafeCommute: { Icon: Bus, gradient: "from-amber-600 to-red-700" },
  Witmer: { Icon: Sparkles, gradient: "from-fuchsia-600 to-purple-900" },
};

// The headline achievement of a project, set as a poster.
const ProjectSpotlight = ({ project }: { project: Project }) => {
  const { Icon, gradient } = looks[project.name];
  return (
    <div className={`relative flex min-h-96 flex-col xl:h-[29rem] xl:self-start justify-between gap-10 overflow-hidden rounded-3xl bg-gradient-to-br p-7 text-white ${gradient}`}>
      <Icon aria-hidden strokeWidth={0.8} className="absolute -right-10 -top-10 h-64 w-64 rotate-12 text-white/15" />
      <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/30">
        <Icon size={28} />
      </span>
      <div className="relative">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-white/75">Highlight</p>
        <p className="font-display text-3xl font-semibold leading-tight">{project.spotlight}</p>
        <ul className="mt-6 flex flex-wrap gap-2 border-t border-white/25 pt-5">
          {project.strengths.map((item) => (
            <li key={item} className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-ink">{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ProjectSpotlight;
