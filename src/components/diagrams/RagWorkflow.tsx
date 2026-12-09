import { useReducedMotion } from "framer-motion";
import {
  BrainCircuit,
  ChevronRight,
  CircleCheck,
  Cpu,
  Layers,
  MessageSquare,
  Network,
  Play,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  Fragment,
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type SVGProps,
} from "react";
import { ragSteps } from "@/data/ai";
import { cn } from "@/lib/cn";

const stepIcons: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  query: MessageSquare,
  embedding: Cpu,
  "vector-search": Network,
  context: Layers,
  llm: BrainCircuit,
  response: Sparkles,
};

const defaultQuery = "Find Hindi literature on the freedom movement";

export function RagWorkflow() {
  const [query, setQuery] = useState(defaultQuery);
  const [submittedQuery, setSubmittedQuery] = useState(defaultQuery);
  const [active, setActive] = useState(-1);
  const [running, setRunning] = useState(false);
  const timers = useRef<number[]>([]);
  const reduceMotion = useReducedMotion();

  const clearTimers = () => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const trace = () => {
    clearTimers();
    const nextQuery = query.trim() || defaultQuery;
    setSubmittedQuery(nextQuery);
    setActive(0);

    if (reduceMotion) {
      setRunning(false);
      setActive(ragSteps.length - 1);
      return;
    }

    setRunning(true);
    ragSteps.forEach((_, index) => {
      const timer = window.setTimeout(() => {
        setActive(index);
        if (index === ragSteps.length - 1) {
          setRunning(false);
        }
      }, index * 850);
      timers.current.push(timer);
    });
  };

  const reset = () => {
    clearTimers();
    setRunning(false);
    setActive(-1);
  };

  const inspect = (index: number) => {
    clearTimers();
    setRunning(false);
    setActive(index);
  };

  const current = active >= 0 ? ragSteps[active] : undefined;

  return (
    <div className="glass relative rounded-[1.8rem] p-5 sm:p-7">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full aura-gold opacity-50"
      />

      <div className="relative flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-gold/25 bg-gold/[0.07] text-gold">
            <Layers aria-hidden="true" className="h-4.5 w-4.5" />
          </span>
          <div>
            <p className="font-mono text-[0.54rem] uppercase tracking-[0.18em] text-gold/70">
              Interactive architecture
            </p>
            <h3 className="mt-1 font-display text-[1.15rem] font-medium tracking-[-0.02em] text-cream">
              Retrieval-augmented generation
            </h3>
            <p className="mt-1 max-w-lg text-[0.72rem] leading-5 text-muted/70">
              From natural-language intent to an answer grounded in retrieved context.
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 font-mono text-[0.52rem] uppercase tracking-[0.1em] text-muted/60">
          <ShieldCheck aria-hidden="true" className="h-3 w-3 text-sage/80" />
          Frontend only
        </span>
      </div>

      <div className="relative mt-6 flex flex-col gap-2 sm:flex-row">
        <label className="relative flex-1">
          <span className="sr-only">Sample query for the RAG visualization</span>
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted/50"
          />
          <input
            type="text"
            value={query}
            maxLength={110}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={defaultQuery}
            className="h-11 w-full rounded-full border border-white/[0.09] bg-black/20 pl-10 pr-4 text-[0.76rem] text-cream/90 outline-none transition-colors placeholder:text-muted/35 focus:border-gold/35"
          />
        </label>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={trace}
            className="btn btn-primary h-11 flex-1 gap-2 px-5 text-xs sm:flex-none"
          >
            <Play aria-hidden="true" className="h-3.5 w-3.5 fill-current" />
            {running ? "Tracing…" : "Trace pipeline"}
          </button>
          {active >= 0 ? (
            <button
              type="button"
              onClick={reset}
              aria-label="Reset visualization"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/[0.09] bg-white/[0.03] text-muted transition-colors hover:border-gold/30 hover:text-gold"
            >
              <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
            </button>
          ) : null}
        </div>
      </div>

      {active >= 0 ? (
        <div className="relative mt-4 overflow-hidden rounded-xl border border-white/[0.06] bg-black/20 px-4 py-2.5 font-mono text-[0.65rem] text-muted/80">
          <span className="mr-2 text-sage">query ›</span>
          <span className="text-cream/85">{submittedQuery}</span>
          <span
            aria-hidden="true"
            className="ml-1 inline-block h-3 w-[2px] translate-y-[2px] animate-blink bg-gold/70"
          />
        </div>
      ) : null}

      <div className="relative mt-6">
        <div
          aria-hidden="true"
          className="absolute left-[4%] right-[4%] top-[2.15rem] hidden h-px bg-[linear-gradient(90deg,rgba(255,255,255,0.05),rgba(214,183,122,0.2),rgba(255,255,255,0.05))] lg:block"
        />
        <ol className="relative grid grid-cols-2 gap-2 sm:grid-cols-3 lg:flex lg:items-start lg:gap-0">
          {ragSteps.map((step, index) => {
            const Icon = stepIcons[step.id] ?? Sparkles;
            const isPast = active >= 0 && index < active;
            const isCurrent = active === index;

            return (
              <Fragment key={step.id}>
                <li className="relative lg:flex-1">
                  <button
                    type="button"
                    onClick={() => inspect(index)}
                    aria-pressed={isCurrent}
                    className={cn(
                      "group relative flex w-full flex-col items-start gap-3 rounded-2xl border p-3 text-left transition-all duration-300 lg:items-center lg:bg-transparent lg:p-2 lg:text-center",
                      isCurrent
                        ? "border-gold/35 bg-gold/[0.07]"
                        : isPast
                          ? "border-sage/20 bg-sage/[0.035]"
                          : "border-white/[0.065] bg-white/[0.02] hover:border-gold/25 hover:bg-white/[0.035]",
                    )}
                  >
                    <span
                      className={cn(
                        "relative z-10 flex h-9 w-9 items-center justify-center rounded-full border transition-colors duration-300",
                        isCurrent
                          ? "border-gold/55 bg-[#1b1d17] text-gold shadow-[0_0_0_5px_rgba(214,183,122,0.07)]"
                          : isPast
                            ? "border-sage/35 bg-[#151b16] text-sage"
                            : "border-white/12 bg-[#111512] text-muted/65 group-hover:text-gold/80",
                      )}
                    >
                      {isPast ? (
                        <CircleCheck aria-hidden="true" className="h-3.5 w-3.5" />
                      ) : (
                        <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                      )}
                    </span>
                    <span className="relative z-10 min-w-0">
                      <span
                        className={cn(
                          "block text-[0.68rem] font-semibold leading-tight tracking-[-0.005em]",
                          isCurrent || isPast ? "text-cream/90" : "text-cream/75",
                        )}
                      >
                        {step.label}
                      </span>
                      <span className="mt-1 block font-mono text-[0.48rem] uppercase tracking-[0.1em] text-muted/50">
                        {String(index + 1).padStart(2, "0")} · {step.short}
                      </span>
                    </span>

                    <span
                      role="tooltip"
                      className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-2 hidden w-48 -translate-x-1/2 rounded-xl border border-white/10 bg-[#101411]/95 px-3 py-2 text-[0.62rem] leading-4 text-muted opacity-0 shadow-xl backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 md:block"
                    >
                      {step.tooltip}
                    </span>
                  </button>
                </li>
                {index < ragSteps.length - 1 ? (
                  <li
                    aria-hidden="true"
                    className="hidden w-5 shrink-0 items-center justify-center pt-6 lg:flex"
                  >
                    <ChevronRight
                      className={cn(
                        "h-3.5 w-3.5",
                        active > index ? "text-gold/60" : "text-white/15",
                      )}
                    />
                  </li>
                ) : null}
              </Fragment>
            );
          })}
        </ol>
      </div>

      <div className="relative mt-6 rounded-2xl border border-white/[0.065] bg-white/[0.02] p-4 sm:p-5">
        <div aria-live="polite" className="min-h-[4.9rem]">
          {current ? (
            <div>
              <p className="flex items-center gap-2 font-mono text-[0.53rem] uppercase tracking-[0.14em] text-gold/70">
                <span className="h-px w-4 bg-gold/40" />
                Step {String(active + 1).padStart(2, "0")} — {current.label}
              </p>
              <p className="mt-2.5 max-w-3xl text-[0.8rem] leading-6 text-muted">
                {current.detail}
              </p>
            </div>
          ) : (
            <div>
              <p className="flex items-center gap-2 font-mono text-[0.53rem] uppercase tracking-[0.14em] text-muted/60">
                <span className="h-px w-4 bg-white/20" />
                Pipeline overview
              </p>
              <p className="mt-2.5 max-w-3xl text-[0.8rem] leading-6 text-muted">
                Select any stage to inspect it, or trace a sample query to watch the
                retrieval path light up. Every answer stays anchored to retrieved evidence.
              </p>
            </div>
          )}
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-3">
          <span className="inline-flex items-center gap-1.5 text-[0.6rem] text-muted/45">
            <ShieldCheck aria-hidden="true" className="h-3 w-3" />
            Illustrative trace. No model is called and no API keys are used.
          </span>
          <span className="font-mono text-[0.5rem] uppercase tracking-[0.12em] text-muted/35">
            RAG · v1.0
          </span>
        </div>
      </div>
    </div>
  );
}
