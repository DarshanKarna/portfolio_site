import Header from "@/components/layout/Header";
import HeroSection from "@/components/dashboard/HeroSection";
import ProjectGallery from "@/components/dashboard/ProjectGallery";
import SkillsList from "@/components/dashboard/SkillsList";
import ServicesSection from "@/components/dashboard/ServicesSection";
import ContactSection from "@/components/dashboard/ContactSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Header />

      <main className="flex flex-col">
        <HeroSection />
        <ProjectGallery />
        <SkillsList />
        <ServicesSection />
        <ContactSection />

        <footer className="section-shell py-12">
          <div className="ambient-orb left-12 top-0 h-28 w-28 bg-primary/30" />
          <div className="container relative z-10 mx-auto px-6">
            <div className="glass mesh-panel flex flex-col items-center justify-between gap-8 rounded-[28px] px-6 py-8 md:flex-row md:px-8">
              <div className="text-xl font-black tracking-tighter text-text-bright">
                DARSHAN<span className="text-primary">.</span>
              </div>
              <p className="max-w-md text-center text-sm font-medium text-text-dim md:text-left">
                © 2026 Darshan Karna. Designed to feel cinematic, fast, and thoughtfully engineered.
              </p>
              <div className="flex gap-6 text-xs font-bold uppercase tracking-[0.24em] text-text-dim">
                <a href="#projects" className="hover:text-text-bright">Projects</a>
                <a href="#contact" className="hover:text-text-bright">Contact</a>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
