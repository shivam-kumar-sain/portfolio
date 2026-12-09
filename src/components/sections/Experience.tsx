import { ArrowUpRight, Check } from "lucide-react";
import { experience } from "@/data/experience";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechIcon } from "@/components/ui/TechIcon";
import { cn } from "@/lib/cn";

const accentStyles = {
  gold: "border-gold/25 bg-gold/[0.07] text-gold",
  sage: "border-sage/20 bg-sage/[0.055] text-sage",
  saffron: "border-saffron/20 bg-saffron/[0.055] text-saffron",
};

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="section-space relative border-t border-white/[0.045]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-18rem] top-24 h-[38rem] w-[38rem] rounded-full aura-gold opacity-40"
      />
      <div className="container-shell relative">
        <SectionHeading
          index="02"
          eyebrow="Experience"
          title={
            <span id="experience-heading">
              A track record of{" "}
              <span className="gold-text">building real systems.</span>
            </span>
          }
          description="Four roles, one throughline: backend depth, full-stack delivery, and an increasing focus on intelligent, data-rich products."
        />

        <div className="mt-14 grid gap-10 lg:mt-16 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14">
          <aside className="hidden lg:block">
            <div className="sticky top-28 space-y-5">
              <div className="glass rounded-2xl p-5">
                <p className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-muted/60">
                  Career arc
                </p>
                <p className="mt-2 font-display text-[1.7rem] font-medium tracking-[-0.04em] text-cream">
                  2022 <span className="text-gold/50">→</span> Now
                </p>
                <div className="mt-5 space-y-4">
                  {[
                    ["01", "Build the backend", "APIs, data, and infrastructure"],
                    ["02", "Ship the product", "Full-stack delivery and workflows"],
                    ["03", "Add intelligence", "NLP, retrieval, and GenAI"],
                  ].map(([index, title, detail]) => (
                    <div key={index} className="flex gap-3">
                      <span className="mt-0.5 font-mono text-[0.55rem] tracking-[0.1em] text-gold/55">
                        {index}
                      </span>
                      <div>
                        <p className="text-[0.72rem] font-medium text-cream/85">{title}</p>
                        <p className="mt-0.5 text-[0.62rem] leading-4 text-muted/60">
                          {detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="hairline my-5" />
                <div className="flex items-start gap-2">
                  <span className="relative mt-1.5 flex h-1.5 w-1.5 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-pulse-soft rounded-full bg-sage" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-sage" />
                  </span>
                  <p className="text-[0.63rem] leading-4 text-muted/70">
                    Currently building digital library infrastructure at the National Book
                    Trust.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
                <p className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-muted/50">
                  Organizations
                </p>
                <ul className="mt-3 space-y-2.5">
                  {experience.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center gap-2 text-[0.66rem] text-muted/70"
                    >
                      <span className="h-px w-3 bg-gold/30" />
                      {item.company}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>

          <ol className="relative space-y-5 before:absolute before:bottom-6 before:left-[0.44rem] before:top-3 before:w-px before:bg-[linear-gradient(180deg,rgba(214,183,122,0.3),rgba(255,255,255,0.06)_60%,transparent)] sm:space-y-6">
            {experience.map((item, index) => (
              <li key={item.id} className="relative pl-8 sm:pl-10">
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute left-0 top-7 z-10 flex h-3.5 w-3.5 items-center justify-center rounded-full border bg-ink",
                    item.current
                      ? "border-gold/60 shadow-[0_0_0_4px_rgba(214,183,122,0.08)]"
                      : "border-white/15",
                  )}
                >
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      item.current ? "bg-gold" : "bg-white/25",
                    )}
                  />
                </span>

                <Reveal delay={index * 0.04}>
                  <article
                    className={cn(
                      "panel panel-hover relative overflow-hidden rounded-2xl p-5 sm:p-6",
                      item.current && "border-gold/20",
                    )}
                  >
                    {item.current ? (
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(214,183,122,0.55),transparent)]"
                      />
                    ) : null}

                    <header className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex items-start gap-3.5">
                        <span
                          className={cn(
                            "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border font-display text-[0.7rem] font-semibold tracking-[-0.02em]",
                            accentStyles[item.accent],
                          )}
                        >
                          {item.monogram}
                        </span>
                        <div>
                          <h3 className="text-[0.98rem] font-semibold leading-tight tracking-[-0.015em] text-cream">
                            {item.role}
                          </h3>
                          <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.76rem] text-gold/85">
                            {item.company}
                            {item.current ? (
                              <span className="inline-flex items-center gap-1.5 rounded-full border border-sage/20 bg-sage/[0.06] px-2 py-0.5 font-mono text-[0.48rem] uppercase tracking-[0.1em] text-sage">
                                Current
                              </span>
                            ) : null}
                          </p>
                        </div>
                      </div>
                      <p className="shrink-0 rounded-full border border-white/[0.075] bg-white/[0.025] px-3 py-1.5 font-mono text-[0.53rem] uppercase tracking-[0.08em] text-muted/70">
                        {item.period}
                      </p>
                    </header>

                    <p className="mt-4 text-[0.8rem] leading-6 text-muted">{item.summary}</p>

                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {item.stack.map((tech) => (
                        <li key={tech} className="tag">
                          <TechIcon name={tech} className="h-3 w-3 text-gold/70" />
                          {tech}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 border-t border-white/[0.06] pt-4">
                      <p className="font-mono text-[0.52rem] uppercase tracking-[0.16em] text-muted/50">
                        Engineering contributions
                      </p>
                      <ul className="mt-3 grid gap-2">
                        {item.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-2.5 text-[0.76rem] leading-[1.6] text-muted"
                          >
                            <span className="mt-[0.35rem] flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border border-gold/15 bg-gold/[0.045] text-gold/70">
                              <Check aria-hidden="true" className="h-2 w-2" />
                            </span>
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-4 flex items-center justify-end">
                      <span className="inline-flex items-center gap-1 font-mono text-[0.52rem] uppercase tracking-[0.1em] text-muted/35">
                        Role {String(index + 1).padStart(2, "0")}
                        <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
                      </span>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
