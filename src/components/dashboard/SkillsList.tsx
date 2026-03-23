"use client";

import { motion } from "framer-motion";
import { Code2, Cpu, LayoutTemplate, Zap } from "lucide-react";
import ChromaGrid, { ChromaGridItem } from "@/components/ui/ChromaGrid";

const skills: ChromaGridItem[] = [
  {
    title: "Machine Learning",
    subtitle: "Neural networks, experimentation, real-world deployment",
    level: "Expert",
    progress: "90%",
    icon: Cpu,
    bgClass: "bg-cyan-300/12",
    colorClass: "bg-cyan-300 text-cyan-300",
    borderColor: "#67e8f9",
    gradient: "linear-gradient(145deg, rgba(103, 232, 249, 0.18), rgba(15, 23, 42, 0.04))",
  },
  {
    title: "Data Analysis",
    subtitle: "Pandas, statistics, feature engineering, insight storytelling",
    level: "Advanced",
    progress: "85%",
    icon: Code2,
    bgClass: "bg-orange-300/12",
    colorClass: "bg-orange-300 text-orange-300",
    borderColor: "#fdba74",
    gradient: "linear-gradient(180deg, rgba(253, 186, 116, 0.16), rgba(15, 23, 42, 0.04))",
  },
  {
    title: "Web Development",
    subtitle: "React, Next.js, responsive systems, product interfaces",
    level: "Pro",
    progress: "80%",
    icon: LayoutTemplate,
    bgClass: "bg-emerald-300/12",
    colorClass: "bg-emerald-300 text-emerald-300",
    borderColor: "#6ee7b7",
    gradient: "linear-gradient(215deg, rgba(110, 231, 183, 0.16), rgba(15, 23, 42, 0.04))",
  },
  {
    title: "Deep Learning",
    subtitle: "PyTorch, TensorFlow, computer vision workflows",
    level: "Intermediate",
    progress: "75%",
    icon: Zap,
    bgClass: "bg-sky-300/12",
    colorClass: "bg-sky-300 text-sky-300",
    borderColor: "#7dd3fc",
    gradient: "linear-gradient(135deg, rgba(125, 211, 252, 0.16), rgba(15, 23, 42, 0.04))",
  },
];

const milestones = [
  "Strong comfort with model iteration, analysis, and explainable outcomes.",
  "Growing portfolio of polished interfaces for technical and business-facing experiences.",
  "Best work sits at the overlap of intelligence, product thinking, and visual craft.",
];

export default function SkillsList() {
  return (
    <section id="skills" className="section-shell relative py-24">
      <div className="ambient-orb left-[4%] top-24 h-64 w-64 bg-primary/16" />
      <div className="container relative z-10 mx-auto px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex h-full"
          >
            <div className="glass mesh-panel flex w-full flex-col justify-between rounded-[32px] p-8 md:p-10">
              <div className="space-y-6">
                <div className="section-eyebrow w-fit">Capabilities</div>
                <h2 className="text-4xl font-black leading-tight text-text-bright md:text-5xl">
                  A technical stack shaped for both depth and presentation.
                </h2>
                <p className="max-w-xl text-lg leading-8 text-text-dim">
                  I like work that needs careful reasoning under the hood and a clean user experience on the
                  surface. That combination drives how I learn and what I build next.
                </p>
              </div>

              <div className="mt-8 rounded-[28px] border border-[color:var(--surface-border)] bg-[color:var(--surface)] p-6">
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-primary">What I bring</p>
                <div className="mt-5 space-y-4">
                  {milestones.map((point) => (
                    <div key={point} className="flex items-start gap-4">
                      <span className="mt-2 h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_16px_rgba(243,231,200,0.35)]" />
                      <p className="text-base leading-7 text-text-dim">{point}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex h-full"
          >
            <div className="absolute inset-6 rounded-[32px] bg-primary/8 blur-3xl" />
            <div className="glass mesh-panel flex w-full items-center rounded-[32px] p-5 md:p-6">
              <ChromaGrid items={skills} radius={420} damping={0.42} fadeOut={0.45} columns={2} rows={2} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
