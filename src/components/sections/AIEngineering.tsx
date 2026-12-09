import {
  BrainCircuit,
  Braces,
  Command,
  Cpu,
  Layers,
  Link2,
  MessagesSquare,
  Network,
  ScanSearch,
  Sparkles,
  Waypoints,
  Workflow,
} from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { aiConcepts, aiPrinciples } from "@/data/ai";
import { RagWorkflow } from "@/components/diagrams/RagWorkflow";
import { ToolCallFlow } from "@/components/diagrams/ToolCallFlow";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const conceptIcons: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  llms: BrainCircuit,
  "prompt-engineering": Command,
  "function-calling": Braces,
  "tool-calling": Workflow,
  rag: Layers,
  embeddings: Cpu,
  "vector-search": Network,
  "semantic-search": ScanSearch,
  nlp: MessagesSquare,
  langchain: Link2,
  langgraph: Waypoints,
  "ai-integrations": Sparkles,
};

export function AIEngineering() {
  return (
    <section
      id="ai"
      aria-labelledby="ai-heading"
      className="section-space relative border-t border-white/[0.045]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-10 h-[40rem] w-[60rem] -translate-x-1/2 rounded-full aura-gold opacity-30"
      />
      <div className="container-shell relative">
        <SectionHeading
          index="04"
          eyebrow="AI engineering"
          title={
            <span id="ai-heading">
              Exploring intelligence{" "}
              <span className="gold-text">through engineering.</span>
            </span>
          }
          description="Combining backend engineering with modern AI technologies to build intelligent applications and smarter user experiences."
        />

        <div className="mt-12 grid gap-2.5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {aiConcepts.map((concept, index) => {
            const Icon = conceptIcons[concept.id] ?? Sparkles;
            return (
              <Reveal key={concept.id} delay={index * 0.02}>
                <article className="group relative h-full overflow-hidden rounded-xl border border-white/[0.065] bg-white/[0.02] p-3.5 transition-colors duration-300 hover:border-gold/25 hover:bg-white/[0.035]">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-gold/65 transition-colors group-hover:text-gold">
                      <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                      <span className="font-mono text-[0.48rem] uppercase tracking-[0.08em] text-muted/35">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 rounded-full bg-white/10 transition-colors group-hover:bg-gold/60"
                    />
                  </div>
                  <h3 className="mt-2.5 text-[0.75rem] font-semibold leading-tight text-cream/90">
                    {concept.name}
                  </h3>
                  <p className="mt-1.5 text-[0.63rem] leading-4 text-muted/60">
                    {concept.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-4">
          <RagWorkflow />
        </Reveal>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <ToolCallFlow />
          </Reveal>

          <Reveal delay={0.06}>
            <div className="flex h-full flex-col rounded-[1.8rem] border border-white/[0.06] bg-white/[0.018] p-5 sm:p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[0.52rem] uppercase tracking-[0.16em] text-gold/65">
                    Working principles
                  </p>
                  <h3 className="mt-1 font-display text-[1.05rem] font-medium tracking-[-0.02em] text-cream">
                    How I approach applied AI
                  </h3>
                </div>
                <Sparkles aria-hidden="true" className="h-4 w-4 text-gold/50" />
              </div>

              <div className="mt-5 grid flex-1 gap-2.5">
                {aiPrinciples.map((principle, index) => (
                  <article
                    key={principle.title}
                    className="group rounded-xl border border-white/[0.06] bg-white/[0.022] p-3.5 transition-colors hover:border-gold/20"
                  >
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 font-mono text-[0.52rem] tracking-[0.1em] text-gold/55">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h4 className="text-[0.74rem] font-semibold text-cream/90">
                          {principle.title}
                        </h4>
                        <p className="mt-1 text-[0.66rem] leading-4.5 text-muted/60">
                          {principle.body}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-4">
                <span className="font-mono text-[0.5rem] uppercase tracking-[0.12em] text-muted/40">
                  Retrieval · Evaluation · Orchestration
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sage/15 bg-sage/[0.045] px-2.5 py-1 font-mono text-[0.48rem] uppercase tracking-[0.08em] text-sage/80">
                  <span className="h-1 w-1 rounded-full bg-sage" />
                  Practical focus
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
