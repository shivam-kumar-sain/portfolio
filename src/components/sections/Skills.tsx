import { skillGroups } from "@/data/skills";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CategoryIcon, TechIcon } from "@/components/ui/TechIcon";
import { cn } from "@/lib/cn";

const columnClasses: Record<string, string> = {
  backend: "lg:col-span-7",
  ai: "lg:col-span-5",
  databases: "lg:col-span-4",
  frontend: "lg:col-span-4",
  devops: "lg:col-span-4",
  data: "lg:col-span-6",
  testing: "lg:col-span-6",
};

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="section-space relative border-t border-white/[0.045]"
    >
      <div className="container-shell relative">
        <SectionHeading
          index="03"
          eyebrow="Skill set"
          title={
            <span id="skills-heading">
              The tools behind{" "}
              <span className="gold-text">the systems.</span>
            </span>
          }
          description="A practical toolkit built by shipping: backend foundations, data and messaging, product interfaces, and applied AI."
        />

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:mt-14 lg:grid-cols-12">
          {skillGroups.map((group, index) => (
            <Reveal
              key={group.id}
              delay={index * 0.035}
              className={cn(
                "h-full",
                columnClasses[group.id] ?? "lg:col-span-4",
              )}
            >
              <article
                className={cn(
                  "panel panel-hover group relative h-full overflow-hidden rounded-[1.4rem] p-5 sm:p-6",
                  group.id === "ai" && "border-gold/15",
                )}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-14 -top-16 h-44 w-44 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(closest-side, rgba(214,183,122,0.12), transparent 72%)",
                  }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-6 right-3 font-display text-[4.6rem] font-medium leading-none tracking-[-0.06em] text-white/[0.022]"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <header className="relative flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        "flex h-9 w-9 items-center justify-center rounded-xl border",
                        group.id === "ai"
                          ? "border-gold/25 bg-gold/[0.07] text-gold"
                          : "border-white/[0.08] bg-white/[0.035] text-muted/80",
                      )}
                    >
                      <CategoryIcon id={group.id} className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="text-[0.88rem] font-semibold tracking-[-0.01em] text-cream">
                        {group.title}
                      </h3>
                      <p className="mt-0.5 text-[0.65rem] leading-4 text-muted/60">
                        {group.blurb}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full border border-white/[0.07] px-2 py-1 font-mono text-[0.48rem] uppercase tracking-[0.08em] text-muted/45">
                    {String(group.skills.length).padStart(2, "0")} tools
                  </span>
                </header>

                <ul className="relative mt-5 flex flex-wrap gap-1.5">
                  {group.skills.map((skill) => (
                    <li key={skill} className="tag">
                      <TechIcon name={skill} className="h-3 w-3 text-gold/65" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[0.7rem] leading-5 text-muted/65">
              Tools are grouped by where they fit — not turned into arbitrary proficiency
              bars.
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[0.52rem] uppercase tracking-[0.12em] text-muted/45">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1 w-1 rounded-full bg-gold/60" />
                Clean APIs
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1 w-1 rounded-full bg-gold/60" />
                Fast queries
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1 w-1 rounded-full bg-gold/60" />
                Observable systems
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
