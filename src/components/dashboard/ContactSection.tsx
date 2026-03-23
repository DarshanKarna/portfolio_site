"use client";

import { Github, Instagram, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";

const contactItems = [
  {
    icon: Mail,
    label: "Email",
    value: "darshankarna30@gmail.com",
    href: "mailto:darshankarna30@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+977 9762225888",
    href: "tel:+9779762225888",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Kathmandu, Nepal",
    href: "#",
  },
];

const socialLinks = [
  { icon: Github, href: "https://github.com/DarshanKarna", label: "GitHub" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Instagram, href: "https://www.instagram.com/darshan.karna", label: "Instagram" },
];

export default function ContactSection() {
  return (
    <section id="contact" className="section-shell relative overflow-hidden py-24">
      <div className="ambient-orb left-[10%] top-10 h-64 w-64 bg-accent/18" />

      <div className="container relative z-10 mx-auto max-w-6xl px-6">
        <ContainerScroll
          titleComponent={
            <div className="mb-6 space-y-4 md:-mt-16">
              <div className="section-eyebrow mx-auto">Let&apos;s connect</div>
              <h2 className="text-4xl font-black leading-tight text-text-bright md:text-6xl lg:text-7xl">
                If you have an idea,
                <br className="hidden md:block" /> let&apos;s make it feel real.
              </h2>
              <p className="mx-auto max-w-xl text-lg leading-8 text-text-dim">
                I&apos;m open to collaborations, freelance work, internships, and conversations around AI,
                data products, and better digital experiences.
              </p>
            </div>
          }
        >
          <div className="glass mesh-panel grid h-full w-full gap-8 overflow-y-auto rounded-[36px] p-4 md:p-8 lg:grid-cols-[0.88fr_1.12fr] lg:gap-12 lg:p-10">
            <div className="space-y-8 rounded-[30px] border border-[color:var(--surface-border)] bg-[color:var(--surface-strong)] p-6 lg:p-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-primary">Open for meaningful work</p>
                <h3 className="mt-4 text-3xl font-black text-text-bright">Reach out directly</h3>
                <p className="mt-4 text-base leading-7 text-text-dim">
                  Whether you need help shaping a portfolio, launching a product interface, or building an
                  intelligent workflow, I&apos;d love to hear what you&apos;re working on.
                </p>
              </div>

              <div className="space-y-4">
                {contactItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      className="glass flex items-center gap-5 rounded-[24px] p-5 hover:-translate-y-1 hover:border-primary/35"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[color:var(--surface-border)] bg-[color:var(--surface)] text-primary">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-text-dim">{item.label}</p>
                        <p className="mt-1 text-base font-semibold text-text-bright">{item.value}</p>
                      </div>
                    </a>
                  );
                })}
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-text-dim">Social</p>
                <div className="mt-4 flex gap-3">
                  {socialLinks.map((item) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[color:var(--surface-border)] bg-[color:var(--surface)] text-text-bright hover:-translate-y-1 hover:border-primary/35 hover:text-primary"
                        aria-label={item.label}
                      >
                        <Icon className="h-5 w-5" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            <div
              className="relative overflow-hidden rounded-[30px] border border-[color:var(--surface-border)] p-8 md:p-10"
              style={{ background: "linear-gradient(180deg, var(--surface-strong), var(--surface))" }}
            >
              <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-primary/14 to-transparent" />

              <form
                action="https://formsubmit.co/darshankarna30@gmail.com"
                method="POST"
                className="relative z-10 space-y-6"
              >
                <input type="hidden" name="_subject" value="New Contact Form Submission from Website" />
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_template" value="box" />

                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <label htmlFor="name" className="block pl-1 text-xs font-bold uppercase tracking-[0.22em] text-text-bright">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      placeholder="Your name"
                      required
                      className="w-full rounded-[20px] border border-[color:var(--surface-border)] bg-[color:var(--surface)] px-5 py-4 text-text-bright outline-none focus:border-primary/40"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="email" className="block pl-1 text-xs font-bold uppercase tracking-[0.22em] text-text-bright">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="email@example.com"
                      required
                      className="w-full rounded-[20px] border border-[color:var(--surface-border)] bg-[color:var(--surface)] px-5 py-4 text-text-bright outline-none focus:border-primary/40"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="block pl-1 text-xs font-bold uppercase tracking-[0.22em] text-text-bright">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Tell me about your project, idea, or the kind of help you need."
                    rows={6}
                    required
                    className="h-40 w-full resize-none rounded-[24px] border border-[color:var(--surface-border)] bg-[color:var(--surface)] px-5 py-4 text-text-bright outline-none focus:border-primary/40"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-primary px-6 py-4 text-sm font-black uppercase tracking-[0.24em] text-midnight hover:-translate-y-1 hover:brightness-110"
                  style={{ boxShadow: "0 24px 60px -28px color-mix(in srgb, var(--color-primary) 62%, transparent)" }}
                >
                  Send message
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        </ContainerScroll>
      </div>
    </section>
  );
}
