import {
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  CircleDot,
  FileText,
  Sparkles,
} from "lucide-react";
import type { Project } from "@/data/projects";
import { projects } from "@/data/projects";
import { ProjectVisual } from "@/components/visuals/ProjectVisuals";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechIcon } from "@/components/ui/TechIcon";
import { cn } from "@/lib/cn";

function StatusPill({ status }: { status: string }) {
  const isProfessional = status === "Professional Project";
  const isInDevelopment = status === "In Development";
  const Icon = isProfessional ? BriefcaseBusiness : isInDevelopment ? CircleDot : FileText;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[0.5rem] uppercase tracking-[0.1em]",
        isProfessional && "border-gold/25 bg-gold/[0.07] text-gold",
        isInDevelopment && "border-sage/20 bg-sage/[0.055] text-sage",
        !isProfessional && !isInDevelopment && "border-white/[0.08] bg-white/[0.03] text-muted/65",
      )}
    >
      <Icon aria-hidden="true" className="h-2.5 w-2.5" />
      {status}
    </span>
  );
}

function TechList({ stack }: { stack: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {stack.map((tech) => (
        <li key={tech} className="tag">
          <TechIcon name={tech} className="h-3 w-3 text-gold/65" />
          {tech}
        </li>
      ))}
    </ul>
  );
}

function Highlights({
  items,
  className,
}: {
  items: string[];
  className?: string;
}) {
  return (
    <ul className={cn("grid gap-2 sm:grid-cols-2", className)}>
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-2 text-[0.72rem] leading-[1.55] text-muted/85"
        >
          <span className="mt-[0.3rem] flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border border-gold/15 bg-gold/[0.04] text-gold/65">
            <Check aria-hidden="true" className="h-2 w-2" />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

function CaseLink() {
  return (
    <a
      href="#contact"
      className="group inline-flex items-center gap-1.5 text-[0.66rem] font-medium text-gold transition-colors hover:text-saffron"
    >
      Discuss this build
      <ArrowUpRight
        aria-hidden="true"
        className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </a>
  );
}

function FeaturedProject({
  project,
  reversed = false,
}: {
  project: Project;
  reversed?: boolean;
}) {
  return (
    <Reveal>
      <article
        className={cn(
          "relative overflow-hidden rounded-[2rem] border border-white/[0.08] p-5 sm:p-7 lg:p-8",
          project.flagship
            ? "glass"
            : "bg-[linear-gradient(150deg,rgba(255,255,255,0.035),rgba(255,255,255,0.008))]",
        )}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(214,183,122,0.4),transparent)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-2 -top-8 font-display text-[8rem] font-medium leading-none tracking-[-0.07em] text-white/[0.022] sm:text-[10rem]"
        >
          {project.index}
        </span>

        <div className="relative grid gap-7 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch lg:gap-9">
          <div className={cn("flex flex-col justify-between", reversed && "lg:order-2")}>
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <StatusPill status={project.status} />
                <span className="font-mono text-[0.5rem] uppercase tracking-[0.14em] text-muted/40">
                  {project.category}
                </span>
              </div>

              <h3 className="mt-4 max-w-[28rem] text-balance font-display text-[1.6rem] font-medium leading-[1.12] tracking-[-0.035em] text-cream sm:text-[1.9rem]">
                {project.title}
              </h3>
              <p className="mt-3 max-w-[32rem] text-[0.82rem] leading-6 text-muted">
                {project.description}
              </p>

              <div className="mt-5">
                <TechList stack={project.stack} />
              </div>

              <div className="mt-6 border-t border-white/[0.07] pt-4">
                <p className="font-mono text-[0.5rem] uppercase tracking-[0.16em] text-muted/45">
                  Architecture highlights
                </p>
                <Highlights items={project.highlights} className="mt-3" />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
              <CaseLink />
              <span className="font-mono text-[0.48rem] uppercase tracking-[0.1em] text-muted/30">
                Case {project.index}
              </span>
            </div>
          </div>

          <div className={cn("min-h-[22rem]", reversed && "lg:order-1")}>
            <ProjectVisual type={project.visual} />
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <Reveal className="h-full">
      <article className="panel panel-hover flex h-full flex-col overflow-hidden rounded-[1.75rem] p-3.5 sm:p-4">
        <div className="min-h-[19rem]">
          <ProjectVisual type={project.visual} />
        </div>

        <div className="relative flex flex-1 flex-col px-1.5 pb-1 pt-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <StatusPill status={project.status} />
            <span className="font-mono text-[0.5rem] uppercase tracking-[0.14em] text-muted/35">
              {project.index} / {project.category}
            </span>
          </div>

          <h3 className="mt-3 text-[1.15rem] font-semibold tracking-[-0.025em] text-cream">
            {project.title}
          </h3>
          <p className="mt-2 text-[0.76rem] leading-5.5 text-muted/80">
            {project.description}
          </p>

          <div className="mt-4">
            <TechList stack={project.stack} />
          </div>

          <div className="mt-5 border-t border-white/[0.06] pt-4">
            <p className="font-mono text-[0.48rem] uppercase tracking-[0.14em] text-muted/40">
              Key features
            </p>
            <Highlights items={project.highlights} className="mt-2.5" />
          </div>

          <div className="mt-auto flex items-center justify-between border-t border-white/[0.06] pt-4">
            <CaseLink />
            {project.metric ? (
              <span className="inline-flex items-center gap-1.5 font-mono text-[0.48rem] uppercase tracking-[0.06em] text-sage/70">
                <Sparkles aria-hidden="true" className="h-2.5 w-2.5" />
                {project.metric.value} {project.metric.label}
              </span>
            ) : (
              <span className="font-mono text-[0.48rem] uppercase tracking-[0.1em] text-muted/30">
                Case {project.index}
              </span>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function Projects() {
  const flagship = projects[0];
  const cloudTelephony = projects[1];
  const secondary = projects.slice(2);

  if (!flagship || !cloudTelephony) return null;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="section-space relative border-t border-white/[0.045]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-40 h-[36rem] w-[36rem] rounded-full aura-sage opacity-30"
      />
      <div className="container-shell relative">
        <SectionHeading
          index="05"
          eyebrow="Selected systems"
          title={
            <span id="projects-heading">
              From production infrastructure{" "}
              <span className="gold-text">to intelligent products.</span>
            </span>
          }
          description="A selection of professional platforms, in-development architecture, and AI-focused builds — presented without invented links or metrics."
        />

        <div className="mt-12 space-y-4 lg:mt-14">
          <FeaturedProject project={flagship} />
          <FeaturedProject project={cloudTelephony} reversed />
        </div>

        <div className="mt-4 grid items-stretch gap-4 lg:grid-cols-2">
          {secondary.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <Reveal delay={0.06}>
          <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-white/[0.055] bg-white/[0.018] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-[0.68rem] leading-5 text-muted/55">
              Professional and in-development systems are presented as engineering case
              studies. Public repositories and demos are linked only where they genuinely
              exist.
            </p>
            <a
              href="#architecture"
              className="group inline-flex shrink-0 items-center gap-1.5 text-[0.66rem] font-medium text-gold transition-colors hover:text-saffron"
            >
              See how I think about systems
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
