"use client";

import { motion, type Transition } from "framer-motion";
import { ArrowRight, Github, Linkedin, Sparkles } from "lucide-react";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { SplineScene } from "@/components/ui/splite";
import FancyTextHover from "@/components/ui/fancy-text-hover";

const heroStats = [
  { label: "Focus", value: "AI Engineering" },
  { label: "Base", value: "Kathmandu, Nepal" },
  { label: "Build Style", value: "Fast + human-centered" },
];

const introTransition = (index = 0): Transition => ({
  duration: 0.72,
  delay: index * 0.08,
  ease: [0.16, 1, 0.3, 1],
});

export default function HeroSection() {
  return (
    <section id="about" className="section-shell relative overflow-hidden px-0 pb-16 pt-32 md:pb-24 md:pt-36">
      <div className="ambient-orb left-[6%] top-20 h-56 w-56 bg-primary/25" />
      <div className="ambient-orb right-[8%] top-28 h-64 w-64 bg-accent/20" />

      <div className="container relative z-10 mx-auto px-6">
        <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={introTransition(0)}
              className="section-eyebrow"
            >
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              Data science, AI, and digital product craft
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={introTransition(1)}
              className="space-y-6"
            >
              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-[0.34em] text-text-dim">
                  Namaste, I&apos;m Darshan
                </p>
                <h1 className="max-w-4xl text-5xl font-black leading-[0.94] text-text-bright sm:text-6xl lg:text-8xl">
                  <FancyTextHover text={"Darshan\nKarna."} />
                </h1>
              </div>

              <p className="max-w-lg text-xl leading-relaxed text-text-dim">
                Focusing on <span className="font-bold text-text-bright">Data Science</span> and{" "}
                <span className="font-bold text-text-bright">AI Engineering</span> to build intelligent,
                high-impact digital systems.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={introTransition(2)}
              className="flex flex-col gap-5 sm:flex-row sm:items-center"
            >
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-3 rounded-full border border-primary/25 bg-primary px-7 py-4 text-sm font-black uppercase tracking-[0.24em] text-midnight hover:-translate-y-1 hover:brightness-110"
                style={{ boxShadow: "0 20px 50px -24px color-mix(in srgb, var(--color-primary) 58%, transparent)" }}
              >
                Explore projects
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-3 rounded-full border border-[color:var(--surface-border)] bg-[color:var(--surface)] px-7 py-4 text-sm font-black uppercase tracking-[0.24em] text-text-bright hover:-translate-y-1 hover:border-accent/50 hover:bg-accent/10"
              >
                Start a conversation
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={introTransition(3)}
              className="grid gap-4 md:grid-cols-[1.3fr_1fr]"
            >
              <div className="glass mesh-panel rounded-[28px] p-5">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.26em] text-text-dim">Current direction</p>
                    <p className="mt-2 text-2xl font-black text-text-bright">AI systems with product polish</p>
                  </div>
                  <div className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.22em] text-primary">
                    Available
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  {heroStats.map((item) => (
                    <div key={item.label} className="rounded-[20px] border border-[color:var(--surface-border)] bg-[color:var(--surface)] p-4">
                      <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-text-dim">{item.label}</p>
                      <p className="mt-2 text-sm font-semibold leading-6 text-text-bright">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>

              <SpotlightCard
                className="glass mesh-panel flex flex-col justify-between rounded-[28px] p-5"
                spotlightColor="rgba(61, 217, 184, 0.16)"
              >
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.26em] text-text-dim">Contact</p>
                  <a
                    href="mailto:darshankarna30@gmail.com"
                    className="mt-3 block text-lg font-black text-text-bright hover:text-primary"
                  >
                    darshankarna30@gmail.com
                  </a>
                </div>
                <div className="mt-8 flex items-center gap-3">
                  <a
                    href="https://github.com/DarshanKarna"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[color:var(--surface-border)] bg-[color:var(--surface)] text-text-bright hover:-translate-y-1 hover:border-primary/40 hover:text-primary"
                  >
                    <Github className="h-5 w-5" />
                  </a>
                  <a
                    href="#"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[color:var(--surface-border)] bg-[color:var(--surface)] text-text-bright hover:-translate-y-1 hover:border-primary/40 hover:text-primary"
                  >
                    <Linkedin className="h-5 w-5" />
                  </a>
                </div>
              </SpotlightCard>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 32 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="absolute inset-8 rounded-full bg-primary/12 blur-[130px]" />
            <div className="absolute inset-x-[10%] top-[8%] h-[52%] rounded-full bg-accent/6 blur-[100px]" />
            <div className="relative overflow-hidden rounded-[36px] border border-transparent bg-transparent p-0 shadow-none">
              <div className="relative aspect-[4/4.6] overflow-hidden rounded-[30px] bg-transparent">
                <SplineScene
                  scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                  className="h-full w-full object-contain"
                />
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(214,179,106,0.06),transparent_30%),radial-gradient(circle_at_72%_34%,rgba(243,231,200,0.05),transparent_18%)]" />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-56"
                  style={{ background: "linear-gradient(to top, var(--background), color-mix(in srgb, var(--background) 98%, transparent) 30%, transparent)" }}
                />
                <div
                  className="pointer-events-none absolute inset-y-0 left-0 w-28"
                  style={{ background: "linear-gradient(to right, color-mix(in srgb, var(--background) 68%, transparent), color-mix(in srgb, var(--background) 18%, transparent), transparent)" }}
                />
                <div
                  className="pointer-events-none absolute inset-y-0 right-0 w-28"
                  style={{ background: "linear-gradient(to left, color-mix(in srgb, var(--background) 68%, transparent), color-mix(in srgb, var(--background) 18%, transparent), transparent)" }}
                />
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-24"
                  style={{ background: "linear-gradient(to bottom, color-mix(in srgb, var(--background) 34%, transparent), transparent)" }}
                />
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: -20, y: 20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -bottom-8 left-0 hidden max-w-[240px] rounded-[26px] border border-[color:var(--surface-border)] bg-[color:var(--surface-strong)] p-5 backdrop-blur-xl md:block"
            >
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-text-dim">Signature focus</p>
              <p className="mt-3 text-3xl font-black text-text-bright">5+</p>
              <p className="mt-2 text-sm leading-6 text-text-dim">
                projects across intelligent systems, data products, and interface design.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
