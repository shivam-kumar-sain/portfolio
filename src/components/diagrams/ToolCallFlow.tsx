import {
  BrainCircuit,
  ChevronDown,
  CircleCheck,
  Database,
  Inbox,
  MessageSquare,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { useState, type ComponentType, type SVGProps } from "react";
import { toolCallSteps } from "@/data/ai";
import { cn } from "@/lib/cn";

const icons: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  request: MessageSquare,
  llm: BrainCircuit,
  selection: Workflow,
  api: Database,
  result: Inbox,
  final: CircleCheck,
};

export function ToolCallFlow() {
  const [active, setActive] = useState(0);

  return (
    <div className="panel h-full rounded-[1.8rem] p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-sage/20 bg-sage/[0.055] text-sage">
            <Workflow aria-hidden="true" className="h-4 w-4" />
          </span>
          <div>
            <p className="font-mono text-[0.52rem] uppercase tracking-[0.16em] text-sage/75">
              Tool calling
            </p>
            <h3 className="mt-1 font-display text-[1.05rem] font-medium tracking-[-0.02em] text-cream">
              From request to real action
            </h3>
          </div>
        </div>
        <span className="hidden shrink-0 rounded-full border border-white/[0.08] px-2.5 py-1 font-mono text-[0.48rem] uppercase tracking-[0.08em] text-muted/50 sm:block">
          LLM proposes · app executes
        </span>
      </div>

      <ol className="relative mt-5">
        {toolCallSteps.map((step, index) => {
          const Icon = icons[step.id] ?? Workflow;
          const isActive = active === index;
          const isLast = index === toolCallSteps.length - 1;

          return (
            <li key={step.id} className="relative pb-2 last:pb-0">
              {!isLast ? (
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute bottom-0 left-[1.08rem] top-9 w-px",
                    isActive
                      ? "bg-[linear-gradient(180deg,rgba(214,183,122,0.4),rgba(255,255,255,0.06))]"
                      : "bg-white/[0.065]",
                  )}
                />
              ) : null}
              <button
                type="button"
                onClick={() => setActive(isActive ? -1 : index)}
                aria-expanded={isActive}
                className={cn(
                  "group relative flex w-full items-start gap-3 rounded-xl border px-3 py-2.5 text-left transition-colors duration-300",
                  isActive
                    ? "border-gold/20 bg-gold/[0.035]"
                    : "border-transparent hover:border-white/[0.08] hover:bg-white/[0.025]",
                )}
              >
                <span
                  className={cn(
                    "relative z-10 mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors",
                    isActive
                      ? "border-gold/40 bg-[#171a15] text-gold"
                      : "border-white/10 bg-[#111512] text-muted/60 group-hover:text-cream/80",
                  )}
                >
                  <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-3">
                    <span className="flex items-baseline gap-2">
                      <span className="font-mono text-[0.48rem] uppercase tracking-[0.1em] text-muted/40">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[0.76rem] font-medium text-cream/90">
                        {step.label}
                      </span>
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={cn(
                        "h-3 w-3 shrink-0 text-muted/40 transition-transform duration-300",
                        isActive && "rotate-180 text-gold/70",
                      )}
                    />
                  </span>
                  {isActive ? (
                    <span className="mt-1.5 block text-[0.68rem] leading-5 text-muted">
                      {step.detail}
                    </span>
                  ) : (
                    <span className="mt-0.5 block font-mono text-[0.48rem] uppercase tracking-[0.1em] text-muted/40">
                      {step.short}
                    </span>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <p className="mt-4 flex items-start gap-2 border-t border-white/[0.06] pt-3.5 text-[0.6rem] leading-4 text-muted/45">
        <ShieldCheck aria-hidden="true" className="mt-0.5 h-3 w-3 shrink-0 text-gold/50" />
        The model never executes anything directly. Application code validates, authorizes,
        and performs each call.
      </p>
    </div>
  );
}
