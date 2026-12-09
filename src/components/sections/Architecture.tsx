import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Layers3, Network, Sparkles } from "lucide-react";
import { useState } from "react";
import { ArchitectureDiagram } from "@/components/diagrams/ArchitectureDiagram";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  architectureCategories,
  architectureSystems,
} from "@/data/architecture";
import { cn } from "@/lib/cn";

export function Architecture() {
  const [activeId, setActiveId] = useState(architectureSystems[0]?.id ?? "");
  const reduceMotion = useReducedMotion();
  const activeIndex = Math.max(
    0,
    architectureSystems.findIndex((system) => system.id === activeId),
  );
  const activeSystem = architectureSystems[activeIndex] ?? architectureSystems[0];

  if (!activeSystem) return null;

  return (
    <section
      id="architecture"
      aria-labelledby="architecture-heading"
      className="section-space relative border-t border-white/[0.045]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-24 h-[40rem] w-[40rem] rounded-full aura-gold opacity-25"
      />
      <div className="container-shell relative">
        <SectionHeading
          index="06"
          eyebrow="Architecture design"
          title={
            <span id="architecture-heading">
              How I Think About <span className="gold-text">Systems.</span>
            </span>
          }
          description="Interactive explorations of the boundaries, data flow, and failure handling behind the systems I build — from API design to retrieval-augmented AI."
        />

        <div className="mt-12 grid gap-4 lg:mt-14 lg:grid-cols-[16.5rem_minmax(0,1fr)] lg:items-start">
          <Reveal className="min-w-0">
            <aside className="panel rounded-[1.5rem] p-2.5 lg:sticky lg:top-28">
              <div className="flex items-center justify-between px-2.5 pb-2 pt-2">
                <span className="inline-flex items-center gap-2 font-mono text-[0.52rem] uppercase tracking-[0.13em] text-cream/70">
                  <Network aria-hidden="true" className="h-3.5 w-3.5 text-gold/70" />
                  Architecture library
                </span>
                <span className="font-mono text-[0.48rem] text-muted/35">
                  {String(architectureSystems.length).padStart(2, "0")}
                </span>
              </div>

              <div className="space-y-2">
                {architectureCategories.map((category) => {
                  const systems = architectureSystems.filter(
                    (system) => system.category === category,
                  );

                  return (
                    <div key={category}>
                      <p className="flex items-center justify-between px-2.5 pb-1 pt-2 font-mono text-[0.44rem] uppercase tracking-[0.13em] text-muted/35">
                        {category}
                        <span>{String(systems.length).padStart(2, "0")}</span>
                      </p>
                      <ul className="grid grid-cols-2 gap-1 sm:grid-cols-3 lg:grid-cols-1">
                        {systems.map((system) => {
                          const index = architectureSystems.indexOf(system);
                          const isActive = system.id === activeSystem.id;

                          return (
                            <li key={system.id}>
                              <button
                                type="button"
                                onClick={() => setActiveId(system.id)}
                                aria-pressed={isActive}
                                className={cn(
                                  "group flex w-full items-center gap-2 rounded-lg border px-2 py-2 text-left transition-colors",
                                  isActive
                                    ? "border-gold/20 bg-gold/[0.075] text-cream"
                                    : "border-transparent text-muted/65 hover:border-white/[0.06] hover:bg-white/[0.025] hover:text-cream/85",
                                )}
                              >
                                <span
                                  className={cn(
                                    "font-mono text-[0.43rem] tabular-nums",
                                    isActive ? "text-gold/75" : "text-muted/30",
                                  )}
                                >
                                  {String(index + 1).padStart(2, "0")}
                                </span>
                                <span className="truncate text-[0.65rem] font-medium">
                                  {system.short}
                                </span>
                                <span
                                  aria-hidden="true"
                                  className={cn(
                                    "ml-auto h-1 w-1 shrink-0 rounded-full transition-colors",
                                    isActive
                                      ? "bg-gold"
                                      : "bg-transparent group-hover:bg-muted/30",
                                  )}
                                />
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  );
                })}
              </div>

              <div className="mt-2 hidden rounded-xl border border-white/[0.05] bg-white/[0.018] p-3 lg:block">
                <p className="inline-flex items-center gap-1.5 font-mono text-[0.43rem] uppercase tracking-[0.1em] text-gold/55">
                  <Layers3 aria-hidden="true" className="h-2.5 w-2.5" />
                  Design lens
                </p>
                <p className="mt-1.5 text-[0.6rem] leading-4 text-muted/50">
                  Each view isolates one concern: transport, scale, consistency, retrieval
                  quality, or model boundaries.
                </p>
              </div>
            </aside>
          </Reveal>

          <Reveal delay={0.08} className="min-w-0">
            <div className="panel min-w-0 overflow-hidden rounded-[1.75rem] p-4 sm:p-5">
              <div className="flex flex-wrap items-start justify-between gap-4 px-1">
                <div className="max-w-2xl">
                  <p className="font-mono text-[0.49rem] uppercase tracking-[0.13em] text-gold/60">
                    System {String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {activeSystem.category}
                  </p>
                  <h3 className="mt-1.5 font-display text-[1.55rem] font-medium tracking-[-0.03em] text-cream sm:text-[1.8rem]">
                    {activeSystem.title}
                  </h3>
                  <p className="mt-2 text-[0.78rem] leading-6 text-muted/80">
                    {activeSystem.summary}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.07] bg-white/[0.02] px-2.5 py-1 font-mono text-[0.44rem] uppercase tracking-[0.08em] text-muted/45">
                  <Sparkles aria-hidden="true" className="h-2.5 w-2.5 text-gold/60" />
                  Interactive
                </span>
              </div>

              <div className="mt-5">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeSystem.id}
                    initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <ArchitectureDiagram system={activeSystem} />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <p className="mt-4 px-1 font-mono text-[0.47rem] uppercase tracking-[0.1em] text-muted/25">
            Conceptual models · simplified to show decision boundaries, not exhaustive
            production topologies
          </p>
        </Reveal>
      </div>
    </section>
  );
}
