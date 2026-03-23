"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FluidCardStackItem {
  id: string;
  title: string;
  subtitle: string;
  level: string;
  progress: string;
  icon: LucideIcon;
  accent: string;
  accentSoft: string;
}

export default function FluidCardStack({
  items,
  className,
}: {
  items: FluidCardStackItem[];
  className?: string;
}) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");

  return (
    <div className={cn("flex w-full flex-col gap-3", className)}>
      {items.map((item, index) => {
        const Icon = item.icon;
        const isActive = item.id === activeId;

        return (
          <motion.button
            key={item.id}
            layout
            type="button"
            onMouseEnter={() => setActiveId(item.id)}
            onFocus={() => setActiveId(item.id)}
            onClick={() => setActiveId(item.id)}
            className={cn(
              "group relative overflow-hidden rounded-[30px] border text-left",
              "border-[color:var(--surface-border)] bg-[color:var(--surface)] px-6 py-5 shadow-[0_20px_50px_-34px_rgba(0,0,0,0.35)]",
              isActive ? "min-h-[260px]" : "min-h-[92px]"
            )}
            transition={{ layout: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } }}
          >
            <div className={cn("absolute inset-0 bg-gradient-to-br opacity-80", item.accent)} />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,13,0.02),rgba(10,10,13,0.14))]" />

            <div className="relative z-10 flex h-full flex-col">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div
                    className={cn(
                      "flex h-14 w-14 items-center justify-center rounded-2xl border transition-all duration-300",
                      "border-[color:var(--surface-border)] bg-[color:var(--surface-strong)]",
                      isActive ? "scale-105" : "scale-100"
                    )}
                    style={{ color: item.accentSoft }}
                  >
                    <Icon className="h-7 w-7" />
                  </div>

                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-text-dim">
                      Skill {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-1 text-2xl font-black text-text-bright">{item.title}</h3>
                  </div>
                </div>

                <div className="rounded-full border border-[color:var(--surface-border)] bg-[color:var(--surface-strong)] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                  {item.level}
                </div>
              </div>

              <AnimatePresence initial={false}>
                {isActive && (
                  <motion.div
                    key={`${item.id}-body`}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-8 space-y-6"
                  >
                    <p className="max-w-2xl text-base leading-7 text-text-dim md:text-lg">{item.subtitle}</p>

                    <div className="rounded-[24px] border border-[color:var(--surface-border)] bg-[color:var(--surface-strong)] p-5">
                      <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.22em] text-text-dim">
                        <span>Proficiency</span>
                        <span className="text-text-bright">{item.progress}</span>
                      </div>
                      <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-[color:var(--surface-border)]">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: item.progress }}
                          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                          className="h-full rounded-full"
                          style={{ background: `linear-gradient(90deg, ${item.accentSoft}, var(--color-primary))` }}
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
