"use client";

import { Sparkles, Globe, PenTool, Brain, AreaChart, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import AnimatedList from "@/components/ui/AnimatedList";

const services = [
  {
    icon: Globe,
    title: "Web Development",
    description:
      "Architecting lightning-fast, scalable web applications using modern frameworks designed for peak performance and seamless user experiences.",
    color: "text-primary transition-colors duration-300 group-hover:text-[#ffd978]",
    hoverTextColor: "group-hover:text-[#ffd978]",
    bg: "bg-primary/10",
    shadow: "group-hover:shadow-[0_0_40px_5px_rgba(214,179,106,0.18)] group-hover:bg-primary/5",
  },
  {
    icon: PenTool,
    title: "Web Designing",
    description:
      "Crafting intuitive, user-centric, and visually stunning digital experiences that convert visitors into loyal customers.",
    color: "text-primary transition-colors duration-300 group-hover:text-[#ff9ac0]",
    hoverTextColor: "group-hover:text-[#ff9ac0]",
    bg: "bg-primary/10",
    shadow: "group-hover:shadow-[0_0_40px_5px_rgba(243,231,200,0.12)] group-hover:bg-accent/5",
  },
  {
    icon: Brain,
    title: "AI & Machine Learning",
    description:
      "Designing custom machine learning models and intelligent algorithms to automate processes and uncover powerful data-driven insights.",
    color: "text-primary transition-colors duration-300 group-hover:text-[#8cf0ff]",
    hoverTextColor: "group-hover:text-[#8cf0ff]",
    bg: "bg-primary/10",
    shadow: "group-hover:shadow-[0_0_40px_5px_rgba(214,179,106,0.18)] group-hover:bg-primary/5",
  },
  {
    icon: AreaChart,
    title: "Data Analysis",
    description:
      "Transforming raw complex data into actionable intelligence through advanced analytics.",
    color: "text-primary transition-colors duration-300 group-hover:text-[#b8ff9a]",
    hoverTextColor: "group-hover:text-[#b8ff9a]",
    bg: "bg-primary/10",
    shadow: "group-hover:shadow-[0_0_40px_5px_rgba(214,179,106,0.16)] group-hover:bg-primary/5",
  },
  {
    icon: FileText,
    title: "Content Writing",
    description:
      "Expressing ideas through engaging blogs, technical articles, and compelling essays with a strong focus on clarity and storytelling.",
    color: "text-primary transition-colors duration-300 group-hover:text-[#c7a6ff]",
    hoverTextColor: "group-hover:text-[#c7a6ff]",
    bg: "bg-primary/10",
    shadow: "group-hover:shadow-[0_0_40px_5px_rgba(243,231,200,0.12)] group-hover:bg-accent/5",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="section-shell relative overflow-hidden py-24">
      <div className="ambient-orb right-[14%] top-16 h-56 w-56 bg-primary/12" />

      <div className="container relative z-10 mx-auto px-6">
        <div className="mb-10 flex max-w-3xl flex-col items-center space-y-4 text-center mx-auto">
          <div className="section-eyebrow mx-auto">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            Specialized Services
          </div>

          <h2 className="mx-auto text-center text-4xl font-black tracking-tight text-text-bright md:text-5xl">
            Transforming Ideas
            <br className="hidden md:block" />
            <span className="text-primary"> Into Reality.</span>
          </h2>

          <p className="max-w-2xl text-base leading-relaxed text-text-dim md:text-lg">
            I specialize in engineering robust web experiences and deploying intelligent AI solutions to help
            you innovate, scale, and stand out.
          </p>
        </div>

        <div className="mx-auto flex max-w-4xl flex-col gap-4">
          <AnimatedList
            items={services}
            displayScrollbar={false}
            showGradients={false}
            renderItem={(service) => {
              const Icon = service.icon;

              return (
                <div className={cn("premium-card group relative w-full overflow-hidden p-4 md:p-6", service.shadow)}>
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  <div className="relative z-10 flex flex-col items-start gap-8 md:flex-row md:items-center">
                    <div
                      className={cn(
                        "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-all duration-300 group-hover:scale-125 group-hover:shadow-lg",
                        service.bg,
                        service.color
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </div>

                    <div className="flex w-full flex-col justify-center">
                      <h3
                        className={cn(
                          "text-2xl font-black text-text-bright transition-colors duration-300 md:text-3xl",
                          service.hoverTextColor
                        )}
                      >
                        {service.title}
                      </h3>
                      <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-out group-hover:grid-rows-[1fr]">
                        <div className="overflow-hidden">
                          <p className="pt-2 text-sm leading-relaxed text-text-dim transition-all duration-300 group-hover:text-base group-hover:text-accent md:text-base md:group-hover:text-lg">
                            {service.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            }}
          />
        </div>
      </div>
    </section>
  );
}
