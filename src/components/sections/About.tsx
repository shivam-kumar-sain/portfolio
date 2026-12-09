import {
  ArrowUpRight,
  BriefcaseBusiness,
  GraduationCap,
  MapPin,
  Quote,
  Sparkles,
  Target,
} from "lucide-react";
import { Link } from "react-router-dom";
import { profile } from "@/config/profile";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const profileFacts = [
  {
    icon: BriefcaseBusiness,
    label: "Currently",
    value: `${profile.currentTitle}, ${profile.organization}`,
    detail: profile.organizationContext,
  },
  {
    icon: MapPin,
    label: "Based in",
    value: profile.location,
    detail: "Working across time zones",
  },
  {
    icon: Target,
    label: "Focus",
    value: "Backend · Full stack · Applied AI",
    detail: "Systems that hold up in production",
  },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="section-space relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-56 top-1/3 h-[34rem] w-[34rem] rounded-full aura-sage opacity-40"
      />
      <div className="container-shell relative">
        <SectionHeading
          index="01"
          eyebrow="About"
          title={
            <span id="about-heading">
              Beyond Writing Code.{" "}
              <span className="gold-text">Engineering Solutions.</span>
            </span>
          }
          description="A backend-first engineer who enjoys the full path — from schema and service boundaries to the interface someone actually uses."
        />

        <div className="mt-14 grid gap-8 lg:mt-16 lg:grid-cols-[minmax(0,1.24fr)_minmax(0,0.76fr)] lg:gap-12">
          <div>
            <Reveal>
              <div className="space-y-5 text-[0.92rem] leading-[1.85] text-muted">
                <p>
                  My journey started in backend engineering: Python services, relational
                  databases, and APIs that had to behave predictably under real usage. Over
                  time that work expanded into full-stack product development, data-heavy
                  processing pipelines, and eventually{" "}
                  <span className="text-cream">AI-powered systems</span>.
                </p>
                <p>
                  Today I work on digital library infrastructure at the National Book Trust,
                  building services for discovery, access, and content delivery. Earlier
                  roles took me through NLP-based document parsing, CRM platforms, cloud
                  telephony, messaging automation, and event-driven backend systems.
                </p>
                <p>
                  I&apos;m most at home where architecture, data, and product meet —
                  designing clean service boundaries, making queries faster, introducing
                  asynchronous processing where it belongs, and using retrieval and language
                  models to make software genuinely more useful.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-9">
                <p className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-muted/60">
                  Areas of work
                </p>
                <div className="mt-4 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                  {profile.focusAreas.map((area) => (
                    <div
                      key={area}
                      className="flex items-center gap-2.5 border-b border-white/[0.055] py-2.5 text-[0.78rem] text-muted"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1 w-1 shrink-0 rounded-full bg-gold/70"
                      />
                      {area}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <blockquote className="relative mt-9 overflow-hidden rounded-2xl border border-gold/15 bg-gold/[0.035] p-5 sm:p-6">
                <Quote
                  aria-hidden="true"
                  className="absolute right-5 top-4 h-8 w-8 text-gold/10"
                />
                <p className="relative max-w-[40rem] font-display text-[1.05rem] leading-[1.65] tracking-[-0.015em] text-cream/90 sm:text-[1.15rem]">
                  “{profile.philosophy}”
                </p>
                <footer className="mt-4 flex items-center gap-2 font-mono text-[0.56rem] uppercase tracking-[0.16em] text-gold/70">
                  <span className="h-px w-6 bg-gold/40" />
                  Engineering philosophy
                </footer>
              </blockquote>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="glass relative overflow-hidden rounded-[1.75rem] p-5 sm:p-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full aura-gold opacity-60"
              />

              <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101511] p-5">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(circle_at_78%_20%,rgba(214,183,122,0.16),transparent_52%)]"
                />
                <div
                  aria-hidden="true"
                  className="grid-surface absolute inset-0 opacity-60"
                  style={{ backgroundSize: "30px 30px" }}
                />
                <div className="relative flex items-center gap-4">
                  <div className="relative flex h-[4.5rem] w-[4.5rem] shrink-0 items-center justify-center rounded-2xl border border-gold/25 bg-[linear-gradient(145deg,rgba(214,183,122,0.18),rgba(214,183,122,0.04))] font-display text-[1.55rem] font-medium tracking-[-0.04em] text-gold shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]">
                    {profile.initials}
                    <span
                      aria-hidden="true"
                      className="absolute -right-1 -top-1 flex h-3 w-3 items-center justify-center rounded-full border border-[#101511] bg-sage"
                    >
                      <span className="h-1 w-1 rounded-full bg-[#0b0d0c]" />
                    </span>
                  </div>
                  <div>
                    <p className="font-mono text-[0.52rem] uppercase tracking-[0.18em] text-gold/70">
                      Engineer profile
                    </p>
                    <p className="mt-1.5 text-[1.05rem] font-semibold tracking-[-0.02em] text-cream">
                      {profile.name}
                    </p>
                    <p className="mt-1 text-[0.7rem] leading-5 text-muted">
                      {profile.role}
                      <br />
                      Backend &amp; AI engineering
                    </p>
                  </div>
                </div>
                <div className="relative mt-3 flex flex-wrap gap-1.5">
                  {["Python", "FastAPI", "PostgreSQL", "RAG"].map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/[0.075] bg-white/[0.035] px-2.5 py-1 font-mono text-[0.52rem] uppercase tracking-[0.08em] text-muted"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <dl className="mt-5 space-y-4">
                {profileFacts.map((fact) => (
                  <div key={fact.label} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/[0.075] bg-white/[0.035] text-gold/80">
                      <fact.icon aria-hidden="true" className="h-3.5 w-3.5" />
                    </span>
                    <div>
                      <dt className="font-mono text-[0.52rem] uppercase tracking-[0.14em] text-muted/60">
                        {fact.label}
                      </dt>
                      <dd className="mt-1 text-[0.76rem] font-medium leading-5 text-cream/90">
                        {fact.value}
                      </dd>
                      <dd className="mt-0.5 text-[0.65rem] text-muted/65">{fact.detail}</dd>
                    </div>
                  </div>
                ))}
              </dl>

              <div className="mt-5 border-t border-white/[0.07] pt-5">
                <p className="flex items-center gap-2 font-mono text-[0.52rem] uppercase tracking-[0.14em] text-muted/60">
                  <GraduationCap aria-hidden="true" className="h-3.5 w-3.5 text-gold/70" />
                  Education
                </p>
                <ul className="mt-3 space-y-3">
                  {profile.education.map((item) => (
                    <li key={item.degree}>
                      <div className="flex items-start justify-between gap-3">
                        <p className="text-[0.74rem] font-medium leading-5 text-cream/90">
                          {item.degree}
                        </p>
                        <span className="mt-0.5 shrink-0 rounded-full border border-white/[0.08] px-2 py-0.5 font-mono text-[0.48rem] uppercase tracking-[0.08em] text-muted/60">
                          {item.status}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[0.63rem] text-muted/65">{item.detail}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4">
                <span className="inline-flex items-center gap-1.5 font-mono text-[0.52rem] uppercase tracking-[0.12em] text-sage">
                  <Sparkles aria-hidden="true" className="h-3 w-3" />
                  Still exploring
                </span>
                <Link
                  to={profile.resumeRoute}
                  className="group inline-flex items-center gap-1.5 text-[0.66rem] font-medium text-gold transition-colors hover:text-saffron"
                >
                  Full resume
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
