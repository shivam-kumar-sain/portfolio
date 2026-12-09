import {
  ArrowDownRight,
  ArrowUpRight,
  Building2,
  Clock,
  FileText,
  Layers,
  MapPin,
  Server,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import { profile } from "@/config/profile";
import { marqueeSkills } from "@/data/skills";
import { HeroVisual } from "@/components/three/HeroVisual";
import { Reveal } from "@/components/ui/Reveal";
import { TechIcon } from "@/components/ui/TechIcon";

const highlightIcons = [Clock, Server, Layers, Sparkles];

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pb-16 pt-32 sm:pt-36 lg:pb-20 lg:pt-40"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-[22rem] -top-[16rem] h-[52rem] w-[52rem] rounded-full aura-gold opacity-80" />
        <div className="absolute -left-[20rem] bottom-[-18rem] h-[42rem] w-[42rem] rounded-full aura-sage opacity-60" />
        <div className="absolute inset-x-0 top-28 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.055)_30%,rgba(255,255,255,0.055)_70%,transparent)]" />
        <div className="absolute left-[6%] top-[14%] hidden h-24 w-px bg-[linear-gradient(180deg,transparent,rgba(214,183,122,0.25),transparent)] xl:block" />
        <span className="absolute bottom-[32%] left-[3.8%] hidden font-mono text-[0.52rem] uppercase tracking-[0.2em] text-muted/35 xl:block">
          28.5355° N
        </span>
      </div>

      <div className="container-shell relative">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.06fr)_minmax(0,0.94fr)] lg:gap-10 xl:gap-16">
          <div className="relative z-10">
            <Reveal>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-muted">
                  <MapPin aria-hidden="true" className="h-3 w-3 text-gold" />
                  {profile.location}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-sage/20 bg-sage/[0.06] px-3 py-1.5 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-sage">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-pulse-soft rounded-full bg-sage" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-sage" />
                  </span>
                  {profile.experience} experience
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <h1
                id="hero-heading"
                className="mt-7 font-display text-[2.65rem] font-medium leading-[0.99] tracking-[-0.045em] text-cream sm:text-[3.5rem] lg:text-[3.55rem] xl:text-[4.15rem]"
              >
                <span className="block">Engineering Scalable</span>
                <span className="block">
                  Systems<span className="text-gold">.</span>
                </span>
                <span className="mt-1.5 block">
                  Building <span className="gold-text">Intelligent</span>
                </span>
                <span className="block">Experiences.</span>
              </h1>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-7 max-w-[34rem] text-[0.94rem] leading-[1.8] text-muted">
                Hi, I&apos;m <span className="font-medium text-cream">Shivam Kumar</span> — a
                Python Full Stack Developer and AI Engineer passionate about backend
                architecture, distributed systems, and intelligent software solutions.
              </p>
              <p className="mt-3 max-w-[33rem] text-[0.82rem] leading-6 text-muted/75">
                {profile.heroSupporting}
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-7 flex flex-wrap items-center gap-2.5">
                <a href="#projects" className="btn btn-primary gap-2">
                  Explore My Work
                  <ArrowDownRight aria-hidden="true" className="h-4 w-4" />
                </a>
                <a
                  href={profile.resumeFile}
                  download={profile.resumeFileName}
                  className="btn btn-secondary"
                >
                  Download Resume
                </a>
                <Link to={profile.resumeRoute} className="btn btn-ghost">
                  <FileText aria-hidden="true" className="h-3.5 w-3.5" />
                  View Resume
                </Link>
                <a href="#contact" className="btn btn-ghost group">
                  Let&apos;s Connect
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-8 grid max-w-[34rem] grid-cols-1 gap-2 sm:grid-cols-2">
                {profile.highlights.map((highlight, index) => {
                  const Icon = highlightIcons[index] ?? Sparkles;
                  return (
                    <div
                      key={highlight.label}
                      className="group flex items-start gap-3 rounded-2xl border border-white/[0.065] bg-white/[0.025] p-3.5 transition-colors duration-400 hover:border-gold/25 hover:bg-white/[0.04]"
                    >
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-gold/20 bg-gold/[0.06] text-gold">
                        <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                      </span>
                      <span>
                        <span className="block text-[0.73rem] font-semibold leading-tight tracking-[-0.005em] text-cream">
                          {highlight.label}
                        </span>
                        <span className="mt-1 block font-mono text-[0.56rem] uppercase tracking-[0.1em] text-muted/65">
                          {highlight.detail}
                        </span>
                      </span>
                    </div>
                  );
                })}
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.72rem] text-muted/70">
                <span className="inline-flex items-center gap-2">
                  <Building2 aria-hidden="true" className="h-3.5 w-3.5 text-gold/70" />
                  {profile.organization}
                  <span className="hidden text-muted/40 sm:inline">·</span>
                  <span className="hidden sm:inline">{profile.organizationContext}</span>
                </span>
                <a
                  href={`mailto:${profile.email}`}
                  className="text-muted/70 underline decoration-white/15 underline-offset-4 transition-colors hover:text-gold hover:decoration-gold/40"
                >
                  {profile.email}
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.2} className="relative">
            <HeroVisual />
          </Reveal>
        </div>

        <div className="mt-14 border-y border-white/[0.055] py-4 sm:mt-16">
          <div className="flex items-center gap-6">
            <span className="hidden shrink-0 font-mono text-[0.54rem] uppercase tracking-[0.18em] text-muted/50 md:block">
              Working across
            </span>
            <div className="marquee" aria-hidden="true">
              <div className="marquee-track">
                {[...marqueeSkills, ...marqueeSkills].map((skill, index) => (
                  <span
                    key={`${skill}-${index}`}
                    className="flex shrink-0 items-center gap-2 px-5 font-mono text-[0.62rem] uppercase tracking-[0.09em] text-muted/60"
                  >
                    <TechIcon name={skill} className="h-3.5 w-3.5 text-gold/70" />
                    {skill}
                    <span className="ml-4 h-1 w-1 rounded-full bg-white/15" />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
