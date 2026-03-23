"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { ArrowUpRight, BarChart3, BrainCircuit, Database, Sparkles, Users } from "lucide-react";
import { motion } from "framer-motion";

type ProjectCategory = "All" | "Data Science" | "AI Engineering";

const projects = [
  {
    id: 1,
    title: "Student Behavior Analysis",
    description:
      "A real-time classroom intelligence system that tracks engagement cues, flags unusual patterns, and turns observational data into action.",
    category: "AI Engineering",
    icon: Users,
    stats: "98% accuracy",
    stack: "Vision models, alerting, dashboard UX",
    accent: "from-[#ffe099]/26 via-[#d6b36a]/10 to-transparent",
  },
  {
    id: 2,
    title: "Predictive Health Models",
    description:
      "Machine learning workflows for early anomaly detection with careful feature engineering, repeatable experiments, and readable decision support.",
    category: "Data Science",
    icon: BarChart3,
    stats: "92% recall",
    stack: "Model validation, risk scoring, reporting",
    accent: "from-[#ffb48e]/24 via-[#f3e7c8]/8 to-transparent",
  },
  {
    id: 3,
    title: "NLP Sentinel",
    description:
      "A transformer-based language pipeline for sentiment and intent classification designed for fast inference and dependable categorization.",
    category: "AI Engineering",
    icon: BrainCircuit,
    stats: "10x faster",
    stack: "Transformers, API flow, monitoring",
    accent: "from-[#9dd7ff]/22 via-[#d6b36a]/8 to-transparent",
  },
  {
    id: 4,
    title: "Database Architecture",
    description:
      "A resilient data layer migration strategy balancing relational integrity, NoSQL flexibility, and long-term scaling needs.",
    category: "Data Science",
    icon: Database,
    stats: "SQL + NoSQL",
    stack: "Schema strategy, optimization, resilience",
    accent: "from-[#cbe3a2]/18 via-[#d6b36a]/8 to-transparent",
  },
];

function ProjectPanel({
  project,
  index,
  total,
}: {
  project: (typeof projects)[number];
  index: number;
  total: number;
}) {
  return (
    <article className="relative flex h-full shrink-0 items-center justify-center px-3 md:px-6" style={{ width: `${100 / total}%` }}>
      <div className="premium-card mesh-panel group relative flex h-[70vh] w-full max-w-[1080px] overflow-hidden rounded-[32px] p-6 md:p-9">
        <div className={cn("absolute inset-0 bg-gradient-to-br opacity-85", project.accent)} />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, color-mix(in srgb, var(--color-midnight) 8%, transparent), color-mix(in srgb, var(--color-midnight) 94%, transparent))" }}
        />

        <div className="relative z-10 grid w-full gap-10 lg:grid-cols-[1.18fr_0.82fr] lg:items-end">
          <div className="flex flex-col justify-between gap-10">
            <div className="space-y-7">
              <div className="flex items-center justify-between gap-4">
                <div className="flex h-18 w-18 items-center justify-center rounded-[24px] border border-[color:var(--surface-border)] bg-[color:var(--surface)] text-text-bright">
                  <project.icon className="h-9 w-9" />
                </div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[color:var(--surface-border)] bg-[color:var(--surface)] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.24em] text-text-dim">
                  <Sparkles className="h-3.5 w-3.5 text-primary" />
                  {project.stats}
                </span>
              </div>

              <div className="space-y-5">
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">{project.category}</p>
                <h3 className="max-w-4xl text-4xl font-black leading-[0.96] text-text-bright md:text-5xl">
                  {project.title}
                </h3>
                <p className="max-w-3xl text-base leading-7 text-text-dim md:text-lg">{project.description}</p>
              </div>
            </div>

            <div className="flex flex-col gap-5 border-t border-[color:var(--surface-border)] pt-7 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-text-dim">Build focus</p>
                <p className="mt-2 text-base font-semibold text-text-bright">{project.stack}</p>
              </div>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.24em] text-text-bright hover:text-primary"
              >
                Discuss this direction
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="flex h-full flex-col justify-between rounded-[26px] border border-[color:var(--surface-border)] bg-[color:var(--surface)] p-5">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-text-dim">
                Project {String(index + 1).padStart(2, "0")}
              </p>
              <p className="mt-3 text-2xl font-black text-text-bright">One focused story at a time</p>
            </div>

            <div className="mt-10 space-y-4">
              {Array.from({ length: total }).map((_, dotIndex) => (
                <div key={dotIndex} className="flex items-center gap-3">
                  <span
                    className={cn(
                      "h-2.5 rounded-full transition-all duration-300",
                      dotIndex === index ? "w-12 bg-primary" : "w-2.5 bg-[color:var(--surface-border)]"
                    )}
                  />
                  <span
                    className={cn(
                      "text-xs font-bold uppercase tracking-[0.2em]",
                      dotIndex === index ? "text-text-bright" : "text-text-dim"
                    )}
                  >
                    {dotIndex === index ? "Current frame" : "Upcoming"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function ProjectGallery() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);
  const activeIndexRef = useRef(0);
  const wheelDeltaRef = useRef(0);
  const lastWheelTimeRef = useRef(0);
  const wheelCooldownUntilRef = useRef(0);
  const centeringCooldownUntilRef = useRef(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);

  const filteredProjects = useMemo(
    () => projects.filter((project) => activeCategory === "All" || project.category === activeCategory),
    [activeCategory]
  );
  const slideOffset = filteredProjects.length > 0 ? (activeIndex * 100) / filteredProjects.length : 0;

  const getStageMetrics = useCallback(() => {
    const viewport = viewportRef.current;
    if (!viewport) return null;
    const rect = viewport.getBoundingClientRect();
    const viewportCenter = rect.top + rect.height / 2;
    const screenCenter = window.innerHeight / 2;
    const centerTolerance = Math.min(90, window.innerHeight * 0.08);
    const centerDelta = viewportCenter - screenCenter;
    const isVisible = rect.top < window.innerHeight * 0.82 && rect.bottom > window.innerHeight * 0.18;

    return {
      centerDelta,
      isCentered: Math.abs(centerDelta) <= centerTolerance,
      isVisible,
    };
  }, []);

  const alignStageToCenter = useCallback(() => {
    const metrics = getStageMetrics();
    if (!metrics || !metrics.isVisible || metrics.isCentered) return false;

    window.scrollTo({
      top: window.scrollY + metrics.centerDelta,
      behavior: "smooth",
    });
    return true;
  }, [getStageMetrics]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const syncDesktop = () => setIsDesktop(mediaQuery.matches);
    syncDesktop();
    mediaQuery.addEventListener("change", syncDesktop);
    return () => mediaQuery.removeEventListener("change", syncDesktop);
  }, []);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !isDesktop) return;

    const handleWheel = (event: WheelEvent) => {
      const maxIndex = filteredProjects.length - 1;
      if (maxIndex <= 0 || Math.abs(event.deltaY) < 12) return;
      const metrics = getStageMetrics();
      if (!metrics?.isVisible) return;

      const now = window.performance.now();
      const currentIndex = activeIndexRef.current;
      const direction = Math.sign(event.deltaY);
      const threshold = 90;
      const isWithinCooldown = now < wheelCooldownUntilRef.current;
      const canAdvance = direction > 0 && currentIndex < maxIndex;
      const canRetreat = direction < 0 && currentIndex > 0;

      if (!metrics.isCentered) {
        event.preventDefault();
        if (now >= centeringCooldownUntilRef.current) {
          const didAlign = alignStageToCenter();
          if (didAlign) {
            centeringCooldownUntilRef.current = now + 650;
          }
        }
        return;
      }

      if (isWithinCooldown) {
        if (canAdvance || canRetreat) event.preventDefault();
        return;
      }

      if (now - lastWheelTimeRef.current > 180) {
        wheelDeltaRef.current = 0;
      }

      lastWheelTimeRef.current = now;
      wheelDeltaRef.current += event.deltaY;

      if (Math.abs(wheelDeltaRef.current) < threshold) {
        if (canAdvance || canRetreat) event.preventDefault();
        return;
      }

      if (wheelDeltaRef.current > 0 && currentIndex < maxIndex) {
        event.preventDefault();
        const nextIndex = Math.min(currentIndex + 1, maxIndex);
        activeIndexRef.current = nextIndex;
        wheelDeltaRef.current = 0;
        wheelCooldownUntilRef.current = now + 520;
        setActiveIndex(nextIndex);
        return;
      }

      if (wheelDeltaRef.current < 0 && currentIndex > 0) {
        event.preventDefault();
        const nextIndex = Math.max(currentIndex - 1, 0);
        activeIndexRef.current = nextIndex;
        wheelDeltaRef.current = 0;
        wheelCooldownUntilRef.current = now + 520;
        setActiveIndex(nextIndex);
      }
    };

    section.addEventListener("wheel", handleWheel, { passive: false });

    const handleKeyDown = (event: KeyboardEvent) => {
      const maxIndex = filteredProjects.length - 1;
      const metrics = getStageMetrics();
      if (maxIndex <= 0 || !metrics?.isVisible) return;

      const currentIndex = activeIndexRef.current;
      const isForwardKey = event.key === "ArrowDown" || event.key === "PageDown";
      const isBackwardKey = event.key === "ArrowUp" || event.key === "PageUp";
      if (!isForwardKey && !isBackwardKey) return;

      if (!metrics.isCentered) {
        event.preventDefault();
        alignStageToCenter();
        centeringCooldownUntilRef.current = window.performance.now() + 650;
        return;
      }

      if (window.performance.now() < wheelCooldownUntilRef.current) {
        event.preventDefault();
        return;
      }

      if (isForwardKey && currentIndex < maxIndex) {
        event.preventDefault();
        const nextIndex = Math.min(currentIndex + 1, maxIndex);
        activeIndexRef.current = nextIndex;
        wheelDeltaRef.current = 0;
        wheelCooldownUntilRef.current = window.performance.now() + 520;
        setActiveIndex(nextIndex);
        return;
      }

      if (isBackwardKey && currentIndex > 0) {
        event.preventDefault();
        const nextIndex = Math.max(currentIndex - 1, 0);
        activeIndexRef.current = nextIndex;
        wheelDeltaRef.current = 0;
        wheelCooldownUntilRef.current = window.performance.now() + 520;
        setActiveIndex(nextIndex);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      section.removeEventListener("wheel", handleWheel);
      window.removeEventListener("keydown", handleKeyDown);
      wheelDeltaRef.current = 0;
      lastWheelTimeRef.current = 0;
      wheelCooldownUntilRef.current = 0;
      centeringCooldownUntilRef.current = 0;
    };
  }, [alignStageToCenter, filteredProjects.length, getStageMetrics, isDesktop]);

  return (
    <section id="projects" className="section-shell relative overflow-hidden py-24">
      <div className="ambient-orb right-[8%] top-20 h-60 w-60 bg-accent/14" />
      <div ref={sectionRef} className="container relative z-10 mx-auto px-6">
        <div className="mb-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-5">
            <div className="section-eyebrow">Selected projects</div>
            <h2 className="text-4xl font-black leading-tight text-text-bright md:text-6xl">
              Interfaces and intelligence working in the same frame.
            </h2>
            <p className="text-lg leading-8 text-text-dim">
              A few projects that show how I approach systems thinking, design polish, and data-driven
              problem solving together.
            </p>
          </div>

          <div className="glass flex w-fit flex-wrap gap-2 rounded-full p-2">
            {(["All", "Data Science", "AI Engineering"] as ProjectCategory[]).map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  wheelDeltaRef.current = 0;
                  lastWheelTimeRef.current = 0;
                  wheelCooldownUntilRef.current = 0;
                  centeringCooldownUntilRef.current = 0;
                  setActiveCategory(cat);
                  setActiveIndex(0);
                  activeIndexRef.current = 0;
                }}
                className={cn(
                  "rounded-full px-5 py-3 text-xs font-bold uppercase tracking-[0.22em]",
                  activeCategory === cat
                    ? "bg-primary text-midnight shadow-[0_10px_30px_-15px_rgba(214,179,106,0.35)]"
                    : "text-text-dim hover:text-text-bright"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div
          ref={viewportRef}
          className="relative hidden h-[88vh] overflow-hidden lg:block"
        >
          <motion.div
            className="flex h-full"
            animate={{ x: `-${slideOffset}%` }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ width: `${filteredProjects.length * 100}%` }}
          >
            {filteredProjects.map((project, index) => (
              <ProjectPanel
                key={`${activeCategory}-${project.id}`}
                project={project}
                index={index}
                total={filteredProjects.length}
              />
            ))}
          </motion.div>
        </div>

        <div className="mt-8 hidden items-center justify-between lg:flex">
          <div className="text-xs font-bold uppercase tracking-[0.24em] text-text-dim">
            Project {String(activeIndex + 1).padStart(2, "0")} / {String(filteredProjects.length).padStart(2, "0")}
          </div>
          <div className="flex items-center gap-2">
            {filteredProjects.map((project, index) => (
              <button
                key={project.id}
                onClick={() => {
                  wheelDeltaRef.current = 0;
                  lastWheelTimeRef.current = 0;
                  wheelCooldownUntilRef.current = 0;
                  centeringCooldownUntilRef.current = 0;
                  activeIndexRef.current = index;
                  setActiveIndex(index);
                }}
                className={cn(
                  "h-2.5 rounded-full transition-all duration-300",
                  index === activeIndex ? "w-12 bg-primary" : "w-2.5 bg-[color:var(--surface-border)] hover:opacity-80"
                )}
                aria-label={`Go to ${project.title}`}
              />
            ))}
          </div>
        </div>

        <div className="grid gap-6 lg:hidden">
          {filteredProjects.map((project, index) => (
            <ProjectPanel
              key={`${activeCategory}-mobile-${project.id}`}
              project={project}
              index={index}
              total={filteredProjects.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
