import { motion } from "framer-motion";
import type { ReactNode } from "react";

export const Reveal = ({ children, className }: { children: ReactNode; className?: string }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-40px" }}
    transition={{ duration: 0.5 }}
  >
    {children}
  </motion.div>
);

export const Section = ({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: ReactNode }) => (
  <section id={id} className="mx-auto max-w-6xl px-5 pt-24">
    <p className="text-sm font-semibold uppercase tracking-widest text-brand">{eyebrow}</p>
    <h2 className="mb-10 mt-2 text-3xl font-extrabold tracking-tight md:text-4xl">{title}</h2>
    {children}
  </section>
);
