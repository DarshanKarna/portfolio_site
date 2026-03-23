"use client";

import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import GooeyNav from "@/components/ui/GooeyNav";
import ThemeToggle from "@/components/layout/ThemeToggle";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Contact Me", href: "#contact" },
];

export default function LandingHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div className="fixed right-5 top-5 z-[60]">
        <ThemeToggle />
      </div>

      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed left-1/2 top-5 z-50 w-[94%] max-w-6xl -translate-x-1/2"
      >
        <div
          className={cn(
            "flex items-center justify-between rounded-full border px-4 py-3 md:px-5",
            "transition-all duration-300",
            scrolled
              ? "glass shadow-[0_18px_40px_-22px_rgba(0,0,0,0.85)] backdrop-blur-2xl"
              : "border-white/8 bg-transparent"
          )}
        >
          <Link href="/" className="group flex items-center gap-3 text-text-bright">
            <span className="relative">
              <span className="relative block h-11 w-11 overflow-hidden rounded-full border border-white/12 bg-white/6 ring-1 ring-white/6 transition-transform duration-300 group-hover:scale-110">
                <Image
                  src="/darshan.png"
                  alt="Darshan Karna"
                  fill
                  sizes="44px"
                  className="object-cover"
                  style={{ objectPosition: "50% 16%" }}
                  priority
                />
              </span>
  
              <span className="pointer-events-none absolute left-1/2 top-1/2 z-20 hidden h-28 w-28 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border border-[color:var(--surface-border)] bg-[color:var(--surface-strong)] opacity-0 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.35)] ring-1 ring-white/8 backdrop-blur-xl transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 md:block scale-75">
                <span className="relative block h-full w-full overflow-hidden rounded-full">
                  <Image
                    src="/darshan.png"
                    alt="Darshan Karna portrait preview"
                    fill
                    sizes="112px"
                    className="object-cover"
                    style={{ objectPosition: "50% 12%" }}
                  />
                </span>
              </span>
            </span>
            <div className="hidden leading-none sm:block">
              <div className="text-sm font-semibold uppercase tracking-[0.3em] text-text-dim">Portfolio</div>
              <div className="text-lg font-black tracking-tight">Darshan Karna</div>
            </div>
          </Link>

          <div className="hidden md:block">
            <GooeyNav items={navLinks} />
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-text-bright hover:-translate-y-0.5 hover:border-primary/60 hover:bg-primary/20"
          >
            Let&apos;s build
            <ArrowUpRight className="h-4 w-4 text-primary" />
          </a>
        </div>
      </motion.header>
    </>
  );
}
