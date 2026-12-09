import type { ReactNode } from "react";
import { ArrowLeft, Download, Mail, MapPin, Phone } from "lucide-react";
import { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { profile } from "@/config/profile";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";

function ResumeSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-5">
      <div className="flex items-center gap-3 break-after-avoid">
        <h2 className="font-mono text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-[#7c5f28]">
          {title}
        </h2>
        <span aria-hidden="true" className="h-px flex-1 bg-[#d3cdbf]" />
      </div>
      <div className="mt-2.5">{children}</div>
    </section>
  );
}

export function ResumePage() {
  const [searchParams] = useSearchParams();

  useEffect(() => {
    document.title = `${profile.name} — Resume`;
    if (searchParams.get("print") === "1") {
      const timer = setTimeout(() => window.print(), 600);
      return () => clearTimeout(timer);
    }
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-ink px-3 py-6 text-cream sm:px-5 sm:py-8 print:bg-white print:p-0">
      <div className="no-print mx-auto mb-5 flex max-w-[54rem] flex-wrap items-center justify-between gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-[0.7rem] font-medium text-muted transition-colors hover:border-gold/30 hover:text-gold"
        >
          <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
          Back to portfolio
        </Link>
        <div className="flex items-center gap-2">
          <span className="hidden font-mono text-[0.48rem] uppercase tracking-[0.1em] text-muted/35 sm:inline">
            PDF download · print-ready page
          </span>
          <a
            href={profile.resumeFile}
            download={profile.resumeFileName}
            className="btn btn-primary px-4 py-2 text-[0.7rem]"
          >
            <Download aria-hidden="true" className="h-3.5 w-3.5" />
            Download PDF
          </a>
        </div>
      </div>

      <article className="resume-paper mx-auto max-w-[54rem] rounded-2xl bg-[#f7f4ec] px-6 py-8 text-[#252822] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)] sm:px-10 sm:py-11 print:rounded-none print:shadow-none">
        <header className="flex flex-col gap-4 border-b-2 border-[#31352d] pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[0.52rem] uppercase tracking-[0.2em] text-[#8a6a2f]">
              Curriculum vitae
            </p>
            <h1 className="mt-1.5 font-display text-[2.4rem] font-semibold leading-none tracking-[-0.04em] text-[#1d201b] sm:text-[3rem]">
              {profile.name}
            </h1>
            <p className="mt-2 text-[0.78rem] font-medium text-[#4a4e46]">
              Python Full Stack Developer · Backend &amp; AI / GenAI Engineer
            </p>
          </div>
          <div className="flex flex-col gap-1 text-[0.66rem] leading-5 text-[#4a4e46] sm:items-end">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#8a6a2f] print:text-[#4a4e46] print:no-underline"
            >
              <Mail aria-hidden="true" className="h-3 w-3 text-[#8a6a2f]" />
              {profile.email}
            </a>
            <a
              href={`tel:${profile.phoneHref}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#8a6a2f] print:text-[#4a4e46] print:no-underline"
            >
              <Phone aria-hidden="true" className="h-3 w-3 text-[#8a6a2f]" />
              {profile.phone}
            </a>
            <span className="inline-flex items-center gap-1.5 sm:justify-end">
              <MapPin aria-hidden="true" className="h-3 w-3 text-[#8a6a2f]" />
              {profile.location}
            </span>
          </div>
        </header>

        <ResumeSection title="Profile">
          <p className="text-[0.7rem] leading-[1.65] text-[#3d4139]">{profile.summary}</p>
        </ResumeSection>

        <ResumeSection title="Experience">
          <div className="space-y-4">
            {experience.map((item) => (
              <div key={item.id} className="break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                  <div>
                    <h3 className="text-[0.8rem] font-semibold text-[#20231e]">
                      {item.role}
                    </h3>
                    <p className="text-[0.68rem] text-[#6a6e65]">{item.company}</p>
                  </div>
                  <p className="font-mono text-[0.52rem] uppercase tracking-[0.06em] text-[#7c5f28]">
                    {item.period}
                  </p>
                </div>
                <p className="mt-1 text-[0.66rem] leading-[1.55] text-[#4a4e46]">
                  {item.summary}
                </p>
                <ul className="mt-1.5 space-y-0.5">
                  {item.highlights.slice(0, 4).map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2 text-[0.63rem] leading-[1.55] text-[#3d4139] before:mt-[0.45rem] before:h-1 before:w-1 before:shrink-0 before:rounded-full before:bg-[#8a6a2f]/60"
                    >
                      {highlight}
                    </li>
                  ))}
                </ul>
                <p className="mt-1 font-mono text-[0.53rem] leading-4 text-[#777b72]">
                  {item.stack.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </ResumeSection>

        <ResumeSection title="Technical Skills">
          <div className="grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
            {skillGroups.map((group) => (
              <div key={group.id} className="break-inside-avoid">
                <p className="text-[0.6rem] font-semibold text-[#31352d]">
                  {group.title}
                </p>
                <p className="mt-0.5 font-mono text-[0.55rem] leading-[1.6] text-[#555a50]">
                  {group.skills.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </ResumeSection>

        <ResumeSection title="Selected Projects">
          <div className="space-y-3">
            {projects.slice(0, 2).map((project) => (
              <div key={project.id} className="break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                  <h3 className="text-[0.76rem] font-semibold text-[#20231e]">
                    {project.title}
                  </h3>
                  <span className="font-mono text-[0.5rem] uppercase tracking-[0.05em] text-[#7c5f28]">
                    {project.category}
                  </span>
                </div>
                <p className="mt-0.5 text-[0.64rem] leading-[1.55] text-[#4a4e46]">
                  {project.description}
                </p>
                <p className="mt-1 font-mono text-[0.52rem] leading-4 text-[#777b72]">
                  {project.stack.join(" · ")}
                </p>
                <ul className="mt-1 flex flex-wrap gap-x-4 gap-y-0.5">
                  {project.highlights.slice(0, 3).map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-center gap-1.5 text-[0.6rem] text-[#3d4139] before:h-1 before:w-1 before:rounded-full before:bg-[#8a6a2f]/60"
                    >
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </ResumeSection>

        <ResumeSection title="Education">
          <div className="grid gap-2 sm:grid-cols-2">
            {profile.education.map((item) => (
              <div key={item.degree} className="break-inside-avoid">
                <p className="text-[0.68rem] font-semibold text-[#31352d]">
                  {item.degree}
                </p>
                <p className="text-[0.6rem] text-[#6a6e65]">{item.detail}</p>
              </div>
            ))}
          </div>
        </ResumeSection>

        <ResumeSection title="Focus">
          <p className="text-[0.63rem] leading-[1.6] text-[#3d4139]">
            {profile.focusAreas.join(" · ")}
          </p>
        </ResumeSection>
      </article>

      <p className="no-print mx-auto mt-4 max-w-[54rem] text-center font-mono text-[0.48rem] uppercase tracking-[0.08em] text-muted/25">
        Tip: download the PDF for applications, or use this print-ready page for a physical copy
      </p>
    </div>
  );
}
