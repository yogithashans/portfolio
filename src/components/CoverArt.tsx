import { BarChart3, Bus, Dna, GraduationCap, Sparkles, Truck, Users } from "lucide-react";
import type { Art } from "../data/content";

const styles: Record<Art, { Icon: typeof Dna; gradient: string }> = {
  course: { Icon: GraduationCap, gradient: "from-indigo-500 to-violet-600" },
  data: { Icon: BarChart3, gradient: "from-slate-800 to-blue-700" },
  health: { Icon: Dna, gradient: "from-teal-500 to-emerald-700" },
  commerce: { Icon: Users, gradient: "from-rose-500 to-orange-500" },
  fleet: { Icon: Truck, gradient: "from-sky-500 to-blue-700" },
  commute: { Icon: Bus, gradient: "from-amber-500 to-orange-600" },
  ai: { Icon: Sparkles, gradient: "from-fuchsia-600 to-purple-800" },
};

// Cover artwork drawn in code, so no screenshots are needed.
const CoverArt = ({ art, className = "" }: { art: Art; className?: string }) => {
  const { Icon, gradient } = styles[art];
  return (
    <div aria-hidden className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br ${gradient} ${className}`}>
      {[18, 13, 8].map((size) => (
        <span
          key={size}
          className="absolute rounded-full border border-white/20 transition-transform duration-500 group-hover:scale-110"
          style={{ width: `${size}rem`, height: `${size}rem` }}
        />
      ))}
      <span className="relative flex h-24 w-24 rotate-[-6deg] items-center justify-center rounded-3xl bg-white/15 text-white shadow-2xl ring-1 ring-white/30 backdrop-blur transition-transform duration-500 group-hover:rotate-0">
        <Icon size={44} strokeWidth={1.5} />
      </span>
    </div>
  );
};

export default CoverArt;
