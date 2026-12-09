import {
  Braces,
  Check,
  Copy,
  CornerDownLeft,
  Loader2,
  Play,
  ShieldCheck,
  Sparkles,
  Terminal,
  Wrench,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";

type EndpointId = "rag" | "tools";

type Endpoint = {
  id: EndpointId;
  label: string;
  path: string;
  description: string;
};

const ENDPOINTS: Endpoint[] = [
  {
    id: "rag",
    label: "RAG query",
    path: "/v1/rag/query",
    description: "Hybrid retrieval, reranking, and grounding checks.",
  },
  {
    id: "tools",
    label: "Tool runtime",
    path: "/v1/agent/tools",
    description: "Schema-validated tool calls with repair behavior.",
  },
];

const PRESETS: Record<EndpointId, string[]> = {
  rag: [
    "How does hybrid retrieval work in this RAG pipeline?",
    "How do you prevent ungrounded answers?",
    "What happens when retrieval confidence is low?",
  ],
  tools: [
    "Check the status of demo order 1042.",
    "What happens if the model calls a tool with invalid arguments?",
    "How does the runtime handle a failed tool call?",
  ],
};

function buildRagResponse(query: string, latency: number) {
  const promptTokens = 286 + query.length * 3;
  const completionTokens = 74 + (query.length % 23);

  return {
    simulated: true,
    endpoint: "POST /v1/rag/query",
    question: query,
    retrieval: {
      strategy: "hybrid (dense + BM25)",
      top_k: 4,
      reranked: true,
      grounding_threshold_met: true,
    },
    answer:
      "The pipeline retrieves evidence before generation, reranks the merged candidates against the question, and checks a grounding threshold. If the best evidence is weak, it declines instead of fabricating an answer.",
    citations: [
      {
        source: "architecture/retrieval.md#hybrid-search",
        score: 0.91,
      },
      {
        source: "evals/rag-baseline.json#grounding",
        score: 0.84,
      },
    ],
    guardrails: {
      refuse_when_ungrounded: true,
      unsupported_claims_blocked: true,
      pii_redaction: "enabled",
    },
    usage: {
      prompt_tokens: promptTokens,
      completion_tokens: completionTokens,
      total_tokens: promptTokens + completionTokens,
    },
    latency_ms: latency,
  };
}

function buildToolResponse(query: string, latency: number) {
  const normalized = query.toLowerCase();
  const isOrderLookup = normalized.includes("1042") || normalized.includes("status");
  const isFailure = normalized.includes("invalid") || normalized.includes("fail");

  const toolResult = isOrderLookup
    ? {
        tool: "get_order_status",
        arguments: { order_id: "demo-1042" },
        status: "ok",
        observation: {
          state: "in_transit",
          last_scan: "regional_hub",
          next_step: "await_delivery_scan",
        },
      }
    : {
        tool: "get_order_status",
        arguments: { order_id: null },
        status: isFailure ? "validation_error" : "ok",
        observation: {
          error: "Missing required field: order_id",
          repair: {
            strategy: "return schema error to model",
            attempts_allowed: 1,
            fallback: "ask_user_for_clarification",
          },
        },
      };

  return {
    simulated: true,
    endpoint: "POST /v1/agent/tools",
    request: query,
    intent: "resolve_order_question",
    plan: {
      step_count: 2,
      tools_considered: ["get_order_status", "search_help_center"],
    },
    tool_call: toolResult,
    final_answer: isOrderLookup
      ? "Demo order 1042 is in transit. The most recent scan was at the regional hub, and the next expected event is a delivery scan."
      : "The runtime validates arguments against the tool schema before execution. A schema mismatch is returned to the model, which can repair the call once before asking the user for clarification.",
    guardrails: {
      max_tool_rounds: 2,
      schema_validation: true,
      human_handoff_on_repeat_failure: true,
    },
    latency_ms: latency,
  };
}

function JsonLine({ line }: { line: string }) {
  const match = line.match(/^(\s*)("[^"]+")(: )(.*)$/);

  if (!match) {
    return <span className="text-muted/55">{line}</span>;
  }

  const [, indent, key, colon, rest] = match;
  const trimmed = rest.trimStart();
  const valueClass = trimmed.startsWith('"')
    ? "text-sage/85"
    : trimmed.startsWith("true") ||
        trimmed.startsWith("false") ||
        trimmed.startsWith("null")
      ? "text-gold/80"
      : trimmed.startsWith('"')
        ? "text-sage/85"
        : "text-muted/70";

  return (
    <>
      <span>{indent}</span>
      <span className="text-gold/60">{key}</span>
      <span className="text-muted/35">{colon}</span>
      <span className={valueClass}>{rest}</span>
    </>
  );
}

function JsonPreview({ value }: { value: unknown }) {
  const json = JSON.stringify(value, null, 2);

  return (
    <pre className="min-w-max font-mono text-[0.62rem] leading-[1.75]">
      {json.split("\n").map((line, index) => (
        <div key={`${index}-${line.slice(0, 8)}`} className="flex">
          <span className="w-8 shrink-0 select-none pr-3 text-right text-white/12">
            {index + 1}
          </span>
          <span className="whitespace-pre">
            <JsonLine line={line} />
          </span>
        </div>
      ))}
    </pre>
  );
}

export function EngineeringLab() {
  const [endpointId, setEndpointId] = useState<EndpointId>("rag");
  const [query, setQuery] = useState(PRESETS.rag[0] ?? "");
  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState<Record<string, unknown> | null>(null);
  const [meta, setMeta] = useState<{ latency: number; size: number } | null>(null);
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const endpoint = ENDPOINTS.find((item) => item.id === endpointId) ?? ENDPOINTS[0];

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const switchEndpoint = (id: EndpointId) => {
    if (id === endpointId) return;
    setEndpointId(id);
    setQuery(PRESETS[id][0] ?? "");
    setResult(null);
    setMeta(null);
  };

  const runRequest = () => {
    if (isRunning) return;
    if (timerRef.current) clearTimeout(timerRef.current);

    setIsRunning(true);
    setCopied(false);

    const latency = 480 + Math.round(Math.random() * 420);
    timerRef.current = setTimeout(() => {
      const response =
        endpointId === "rag"
          ? buildRagResponse(query, latency)
          : buildToolResponse(query, latency);

      setResult(response);
      setMeta({ latency, size: JSON.stringify(response).length });
      setIsRunning(false);
    }, latency);
  };

  const copyResponse = async () => {
    if (!result || !navigator.clipboard) return;

    try {
      await navigator.clipboard.writeText(JSON.stringify(result, null, 2));
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="lab"
      aria-labelledby="lab-heading"
      className="section-space relative border-t border-white/[0.045]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-10 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full aura-sage opacity-20"
      />
      <div className="container-shell relative">
        <SectionHeading
          index="07"
          eyebrow="Engineering lab"
          title={
            <span id="lab-heading">
              AI You Can <span className="gold-text">Actually Probe.</span>
            </span>
          }
          description="A small, fully client-side workbench for poking at retrieval and tool-calling behavior. Simulated responses make the design decisions visible without a live API."
        />

        <Reveal delay={0.06}>
          <div className="mt-12 overflow-hidden rounded-[1.75rem] border border-white/[0.08] bg-[#0d110e]/80 lg:mt-14">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] px-4 py-3 sm:px-5">
              <div className="flex items-center gap-3">
                <span className="flex gap-1.5" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-[#f0a3a3]/55" />
                  <span className="h-2 w-2 rounded-full bg-gold/55" />
                  <span className="h-2 w-2 rounded-full bg-sage/55" />
                </span>
                <span className="font-mono text-[0.53rem] uppercase tracking-[0.12em] text-cream/60">
                  Engineering playground
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sage/20 bg-sage/[0.055] px-2 py-1 font-mono text-[0.43rem] uppercase tracking-[0.07em] text-sage/75">
                  <span className="h-1 w-1 animate-pulse-soft rounded-full bg-sage" />
                  Simulated · local
                </span>
                <span className="hidden font-mono text-[0.45rem] uppercase tracking-[0.08em] text-muted/30 sm:inline">
                  no API key
                </span>
              </div>
            </div>

            <div className="grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
              <div className="border-b border-white/[0.06] p-4 sm:p-5 lg:border-b-0 lg:border-r">
                <div className="flex items-center justify-between">
                  <p className="inline-flex items-center gap-2 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-muted/55">
                    <Terminal aria-hidden="true" className="h-3 w-3 text-gold/60" />
                    Request
                  </p>
                  <span className="font-mono text-[0.43rem] uppercase tracking-[0.08em] text-muted/25">
                    editable
                  </span>
                </div>

                <div
                  role="group"
                  aria-label="Choose an endpoint"
                  className="mt-3 grid grid-cols-2 gap-1 rounded-xl border border-white/[0.06] bg-black/20 p-1"
                >
                  {ENDPOINTS.map((item) => {
                    const active = item.id === endpointId;
                    const Icon = item.id === "rag" ? Braces : Wrench;

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => switchEndpoint(item.id)}
                        aria-pressed={active}
                        className={cn(
                          "flex items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-[0.66rem] font-medium transition-colors",
                          active
                            ? "bg-white/[0.07] text-cream shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                            : "text-muted/55 hover:bg-white/[0.025] hover:text-cream/80",
                        )}
                      >
                        <Icon
                          aria-hidden="true"
                          className={cn(
                            "h-3 w-3",
                            active ? "text-gold/80" : "text-muted/35",
                          )}
                        />
                        {item.label}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-3 flex items-center gap-2 rounded-lg border border-white/[0.055] bg-black/25 px-3 py-2 font-mono text-[0.55rem]">
                  <span className="rounded bg-sage/10 px-1.5 py-0.5 text-[0.45rem] font-semibold tracking-wide text-sage/80">
                    POST
                  </span>
                  <span className="text-muted/60">{endpoint?.path}</span>
                  <span className="ml-auto hidden text-[0.42rem] uppercase tracking-[0.08em] text-muted/25 sm:inline">
                    JSON
                  </span>
                </div>

                <label
                  htmlFor="lab-query"
                  className="mt-4 flex items-center justify-between font-mono text-[0.48rem] uppercase tracking-[0.1em] text-muted/45"
                >
                  Request body · question
                  <span className="text-muted/25">{query.length}/240</span>
                </label>
                <textarea
                  id="lab-query"
                  value={query}
                  onChange={(event) => setQuery(event.target.value.slice(0, 240))}
                  onKeyDown={(event) => {
                    if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
                      event.preventDefault();
                      runRequest();
                    }
                  }}
                  rows={4}
                  spellCheck={false}
                  className="mt-2 w-full resize-none rounded-xl border border-white/[0.07] bg-[#0a0e0b]/80 px-3.5 py-3 font-mono text-[0.68rem] leading-5 text-cream/85 outline-none transition-colors placeholder:text-muted/25 focus:border-gold/25 focus:bg-[#0b0f0c]"
                  placeholder="Ask about retrieval quality, grounding, or tool-call failure handling…"
                />

                <div className="mt-3">
                  <p className="font-mono text-[0.44rem] uppercase tracking-[0.1em] text-muted/35">
                    Try a prompt
                  </p>
                  <div className="mt-2 flex flex-col gap-1">
                    {PRESETS[endpointId].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setQuery(preset)}
                        className="group flex items-start gap-2 rounded-lg border border-transparent px-2 py-1.5 text-left text-[0.62rem] leading-4 text-muted/55 transition-colors hover:border-white/[0.06] hover:bg-white/[0.02] hover:text-cream/80"
                      >
                        <CornerDownLeft
                          aria-hidden="true"
                          className="mt-0.5 h-2.5 w-2.5 shrink-0 text-gold/35 transition-colors group-hover:text-gold/70"
                        />
                        {preset}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={runRequest}
                  disabled={isRunning || query.trim().length === 0}
                  className="btn btn-primary mt-4 w-full justify-center disabled:cursor-not-allowed disabled:opacity-55"
                >
                  {isRunning ? (
                    <>
                      <Loader2 aria-hidden="true" className="h-3.5 w-3.5 animate-spin" />
                      Running simulation
                    </>
                  ) : (
                    <>
                      <Play aria-hidden="true" className="h-3.5 w-3.5" />
                      Run request
                    </>
                  )}
                </button>

                <p className="mt-3 flex items-start gap-1.5 text-[0.56rem] leading-4 text-muted/35">
                  <ShieldCheck
                    aria-hidden="true"
                    className="mt-0.5 h-3 w-3 shrink-0 text-sage/50"
                  />
                  Runs entirely in your browser. No external requests, credentials, or
                  data collection.
                </p>
              </div>

              <div className="flex min-h-[26rem] flex-col bg-[#0a0d0b]/60">
                <div className="flex items-center justify-between gap-2 border-b border-white/[0.055] px-4 py-2.5 sm:px-5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[0.49rem] uppercase tracking-[0.11em] text-muted/50">
                      Response
                    </span>
                    <span className="rounded border border-white/[0.07] px-1.5 py-0.5 font-mono text-[0.41rem] uppercase tracking-[0.06em] text-muted/30">
                      200 OK
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={copyResponse}
                    disabled={!result}
                    className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.06] px-2 py-1 font-mono text-[0.44rem] uppercase tracking-[0.06em] text-muted/45 transition-colors hover:border-gold/25 hover:text-gold disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    {copied ? (
                      <>
                        <Check aria-hidden="true" className="h-2.5 w-2.5 text-sage" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy aria-hidden="true" className="h-2.5 w-2.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <div className="relative flex-1 overflow-auto p-4 sm:p-5">
                  {isRunning ? (
                    <div className="flex h-full min-h-[18rem] flex-col items-center justify-center text-center">
                      <span className="relative flex h-10 w-10 items-center justify-center rounded-full border border-gold/15 bg-gold/[0.04]">
                        <Loader2
                          aria-hidden="true"
                          className="h-4 w-4 animate-spin text-gold/70"
                        />
                      </span>
                      <p className="mt-3 font-mono text-[0.55rem] uppercase tracking-[0.1em] text-muted/50">
                        Executing simulated request
                      </p>
                      <p className="mt-1.5 max-w-[16rem] text-[0.6rem] leading-4 text-muted/30">
                        Validating schema · assembling context · running guardrail checks
                      </p>
                    </div>
                  ) : result ? (
                    <JsonPreview value={result} />
                  ) : (
                    <div className="flex h-full min-h-[18rem] flex-col items-center justify-center text-center">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.07] bg-white/[0.02]">
                        <Braces aria-hidden="true" className="h-4 w-4 text-muted/35" />
                      </span>
                      <p className="mt-3 font-mono text-[0.55rem] uppercase tracking-[0.1em] text-muted/45">
                        Awaiting request
                      </p>
                      <p className="mt-1.5 max-w-[16rem] text-[0.6rem] leading-4 text-muted/30">
                        Choose an endpoint, edit the prompt, and run the simulation to
                        inspect a structured response.
                      </p>
                    </div>
                  )}

                  {isRunning ? (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-4 bottom-4 space-y-2 sm:inset-x-5"
                    >
                      {[82, 64, 90, 48].map((width) => (
                        <span
                          key={width}
                          className="block h-1.5 animate-pulse-soft rounded-full bg-white/[0.04]"
                          style={{ width: `${width}%` }}
                        />
                      ))}
                    </div>
                  ) : null}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.055] px-4 py-2.5 font-mono text-[0.43rem] uppercase tracking-[0.07em] text-muted/30 sm:px-5">
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles aria-hidden="true" className="h-2.5 w-2.5 text-gold/45" />
                    {meta ? `${meta.latency} ms · ${meta.size} B` : "not executed"}
                  </span>
                  <span>{meta ? "simulated response" : "idle"}</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
