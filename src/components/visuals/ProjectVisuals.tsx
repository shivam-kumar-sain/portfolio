import { useReducedMotion } from "framer-motion";
import {
  BarChart,
  Bot,
  Calendar,
  Database,
  Globe2,
  Layers,
  MessageSquare,
  Network,
  Search,
  Share2,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";

function LibraryVisual() {
  const languages = ["हिन्दी", "English", "اردو"];

  return (
    <div
      role="img"
      aria-label="Conceptual illustration of a multilingual digital library discovery interface"
      className="relative flex h-full min-h-[23rem] flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0c100d] p-4"
    >
      <div aria-hidden="true" className="grid-surface grid-fade absolute inset-0 opacity-70" />
      <div
        aria-hidden="true"
        className="absolute -right-16 -top-20 h-56 w-56 rounded-full aura-gold opacity-70"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -left-16 h-52 w-52 rounded-full aura-sage opacity-50"
      />

      <div className="relative flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
          <span className="h-1.5 w-1.5 rounded-full bg-gold/60" />
        </div>
        <span className="font-mono text-[0.48rem] uppercase tracking-[0.14em] text-muted/45">
          Discovery / Digital library
        </span>
      </div>

      <div className="relative mt-4 flex flex-1 flex-col rounded-xl border border-white/[0.08] bg-[#101512]/85 p-3 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.9)] backdrop-blur-sm">
        <div className="flex items-center gap-2.5 rounded-lg border border-white/[0.08] bg-black/20 px-3 py-2.5">
          <Search aria-hidden="true" className="h-3.5 w-3.5 text-gold/75" />
          <span className="flex-1 text-[0.68rem] text-muted/60">
            Search a multilingual collection…
          </span>
          <span className="hidden items-center gap-1 rounded-full border border-gold/20 bg-gold/[0.06] px-2 py-1 font-mono text-[0.44rem] uppercase tracking-[0.08em] text-gold/75 sm:inline-flex">
            <Sparkles aria-hidden="true" className="h-2.5 w-2.5" />
            Semantic
          </span>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {languages.map((language, index) => (
            <span
              key={language}
              className={
                index === 0
                  ? "rounded-full border border-gold/25 bg-gold/[0.08] px-2.5 py-1 text-[0.56rem] text-gold/90"
                  : "rounded-full border border-white/[0.07] bg-white/[0.025] px-2.5 py-1 text-[0.56rem] text-muted/60"
              }
            >
              {language}
            </span>
          ))}
          <span className="rounded-full border border-white/[0.07] bg-white/[0.025] px-2.5 py-1 font-mono text-[0.48rem] uppercase tracking-[0.06em] text-muted/45">
            All formats
          </span>
        </div>

        <div className="mt-3.5 flex-1 space-y-2">
          {[0, 1, 2].map((row) => (
            <div
              key={row}
              className="group flex items-center gap-3 rounded-lg border border-white/[0.055] bg-white/[0.022] p-2.5 transition-colors hover:border-gold/20"
            >
              <div
                aria-hidden="true"
                className="relative h-12 w-9 shrink-0 overflow-hidden rounded-[3px] border border-white/10"
                style={{
                  background:
                    row === 0
                      ? "linear-gradient(150deg,#3a3122,#8a724a 55%,#d6b77a)"
                      : row === 1
                        ? "linear-gradient(150deg,#1d2a22,#3e5947 60%,#7dab8a)"
                        : "linear-gradient(150deg,#292927,#4c4a44 60%,#a5aaa5)",
                }}
              >
                <span className="absolute inset-y-2 left-1.5 w-px bg-white/25" />
                <span className="absolute bottom-2 left-2.5 right-1.5 h-px bg-white/30" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-2/3 rounded-full bg-white/20" />
                  {row === 0 ? (
                    <span className="rounded-full bg-gold/15 px-1.5 py-0.5 font-mono text-[0.4rem] uppercase tracking-[0.06em] text-gold/80">
                      Semantic match
                    </span>
                  ) : null}
                </div>
                <span className="mt-1.5 block h-1 w-full rounded-full bg-white/[0.065]" />
                <span className="mt-1 block h-1 w-4/5 rounded-full bg-white/[0.045]" />
                <div className="mt-2 flex gap-1">
                  <span className="rounded-sm bg-white/[0.045] px-1.5 py-0.5 font-mono text-[0.4rem] text-muted/45">
                    passage
                  </span>
                  <span className="rounded-sm bg-white/[0.045] px-1.5 py-0.5 font-mono text-[0.4rem] text-muted/45">
                    citation
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-white/[0.06] pt-2.5">
          {["Catalog API", "Redis", "Vector index"].map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-1 rounded-full border border-white/[0.07] bg-white/[0.02] px-2 py-1 font-mono text-[0.45rem] uppercase tracking-[0.06em] text-muted/45"
            >
              <span className="h-1 w-1 rounded-full bg-gold/60" />
              {item}
            </span>
          ))}
          <span className="ml-auto hidden items-center gap-1 font-mono text-[0.44rem] uppercase tracking-[0.1em] text-sage/60 sm:flex">
            <Globe2 aria-hidden="true" className="h-2.5 w-2.5" />
            Multilingual
          </span>
        </div>
      </div>

      <div className="relative mt-3 flex items-center justify-between px-1">
        <span className="font-mono text-[0.46rem] uppercase tracking-[0.12em] text-muted/35">
          Service-oriented · discovery first
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-[0.46rem] uppercase tracking-[0.1em] text-gold/55">
          <Zap aria-hidden="true" className="h-2.5 w-2.5" />
          Context-aware
        </span>
      </div>
    </div>
  );
}

const telephonyNodes = [
  { id: "web", label: "Web Console", sub: "Tenant UI", x: 16, y: 24, kind: "core" },
  { id: "sip", label: "SIP / DID", sub: "Voice ingress", x: 16, y: 292, kind: "voice" },
  { id: "gateway", label: "API Gateway", sub: "Routing · policy", x: 164, y: 158, kind: "core" },
  { id: "auth", label: "Auth & Tenancy", sub: "RBAC · context", x: 312, y: 24, kind: "core" },
  {
    id: "contact",
    label: "Contact Center",
    sub: "Queues · agents",
    x: 312,
    y: 158,
    kind: "voice",
  },
  {
    id: "freeswitch",
    label: "FreeSWITCH",
    sub: "SIP media core",
    x: 312,
    y: 292,
    kind: "voice",
  },
  { id: "postgres", label: "PostgreSQL", sub: "Tenant data", x: 448, y: 24, kind: "data" },
  { id: "kafka", label: "Kafka · Redis", sub: "Events · cache", x: 448, y: 158, kind: "data" },
  { id: "search", label: "Elasticsearch", sub: "Indexing", x: 448, y: 292, kind: "data" },
] as const;

const telephonyEdges: Array<{ from: string; to: string; dashed?: boolean }> = [
  { from: "web", to: "gateway" },
  { from: "gateway", to: "auth" },
  { from: "gateway", to: "contact" },
  { from: "auth", to: "postgres" },
  { from: "contact", to: "freeswitch" },
  { from: "sip", to: "freeswitch", dashed: true },
  { from: "contact", to: "kafka" },
  { from: "kafka", to: "search" },
];

function TelephonyDiagram() {
  const reduceMotion = useReducedMotion();
  const width = 576;
  const height = 364;
  const nodeWidth = 116;
  const nodeHeight = 48;

  const byId = new Map<string, (typeof telephonyNodes)[number]>(
    telephonyNodes.map((node) => [node.id, node]),
  );

  return (
    <div className="flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#0b0f0c] p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-md border border-gold/20 bg-gold/[0.06] text-gold">
            <Network aria-hidden="true" className="h-3 w-3" />
          </span>
          <span className="font-mono text-[0.48rem] uppercase tracking-[0.12em] text-muted/55">
            Telephony platform topology
          </span>
        </div>
        <span className="rounded-full border border-sage/20 bg-sage/[0.05] px-2 py-1 font-mono text-[0.44rem] uppercase tracking-[0.08em] text-sage/70">
          Multi-tenant
        </span>
      </div>

      <div className="relative mt-2 flex-1 overflow-hidden rounded-xl border border-white/[0.05] bg-[#0e130f]">
        <div aria-hidden="true" className="grid-surface absolute inset-0 opacity-60" />
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label="Cloud telephony architecture: web console and SIP trunks connect through an API gateway to auth, contact center, FreeSWITCH, Kafka and Redis, PostgreSQL, and Elasticsearch"
          className="relative h-full w-full"
        >
          <defs>
            <linearGradient id="telephony-edge" x1="0" y1="0" x2="1" y2="0">
              <stop stopColor="#D6B77A" stopOpacity="0.08" />
              <stop offset="0.5" stopColor="#D6B77A" stopOpacity="0.32" />
              <stop offset="1" stopColor="#7DAB8A" stopOpacity="0.22" />
            </linearGradient>
          </defs>
          {telephonyEdges.map((edge, index) => {
            const source = byId.get(edge.from);
            const target = byId.get(edge.to);
            if (!source || !target) return null;
            const startX = source.x + nodeWidth / 2;
            const startY = source.y + nodeHeight / 2;
            const endX = target.x + nodeWidth / 2;
            const endY = target.y + nodeHeight / 2;
            const midX = (startX + endX) / 2;
            const path = `M ${startX} ${startY} C ${midX} ${startY}, ${midX} ${endY}, ${endX} ${endY}`;

            return (
              <g key={`${edge.from}-${edge.to}`}>
                <path
                  d={path}
                  fill="none"
                  stroke="url(#telephony-edge)"
                  strokeWidth="1"
                  strokeDasharray={edge.dashed ? "3 4" : undefined}
                />
                {!reduceMotion ? (
                  <circle r="2" fill="#D6B77A" opacity="0.85">
                    <animateMotion
                      dur={`${4.4 + index * 0.35}s`}
                      repeatCount="indefinite"
                      path={path}
                    />
                  </circle>
                ) : null}
              </g>
            );
          })}
          {telephonyNodes.map((node) => {
            const isVoice = node.kind === "voice";
            const isData = node.kind === "data";
            const stroke = isVoice
              ? "rgba(214,183,122,0.35)"
              : isData
                ? "rgba(125,171,138,0.28)"
                : "rgba(255,255,255,0.12)";
            const dot = isVoice ? "#D6B77A" : isData ? "#7DAB8A" : "#A5AAA5";

            return (
              <g key={node.id}>
                <title>{`${node.label} — ${node.sub}`}</title>
                <rect
                  x={node.x}
                  y={node.y}
                  width={nodeWidth}
                  height={nodeHeight}
                  rx="9"
                  fill="#141a15"
                  stroke={stroke}
                />
                <circle cx={node.x + 12} cy={node.y + 15} r="2.2" fill={dot} opacity="0.9" />
                <text
                  x={node.x + 20}
                  y={node.y + 18}
                  fill="#F5F3EE"
                  fontSize="9.3"
                  fontFamily="Manrope, Arial, sans-serif"
                  fontWeight="600"
                >
                  {node.label}
                </text>
                <text
                  x={node.x + 20}
                  y={node.y + 32}
                  fill="#A5AAA5"
                  fontSize="7"
                  fontFamily="monospace"
                  letterSpacing="0.4"
                >
                  {node.sub}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1">
        {[
          ["Service", "#A5AAA5"],
          ["Voice", "#D6B77A"],
          ["Data", "#7DAB8A"],
        ].map(([label, color]) => (
          <span
            key={label}
            className="inline-flex items-center gap-1.5 font-mono text-[0.44rem] uppercase tracking-[0.08em] text-muted/40"
          >
            <span className="h-1 w-1 rounded-full" style={{ backgroundColor: color }} />
            {label}
          </span>
        ))}
        <span className="ml-auto font-mono text-[0.44rem] uppercase tracking-[0.08em] text-muted/30">
          API · voice · events
        </span>
      </div>
    </div>
  );
}

function ChatbotVisual() {
  return (
    <div
      role="img"
      aria-label="Conceptual AI chatbot interface with intent detection and an evaluated intent accuracy metric"
      className="relative flex h-full min-h-[19rem] flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0c100d] p-4"
    >
      <div aria-hidden="true" className="grid-surface absolute inset-0 opacity-50" />
      <div
        aria-hidden="true"
        className="absolute -right-16 -top-20 h-52 w-52 rounded-full aura-gold opacity-60"
      />
      <div className="relative flex items-center justify-between border-b border-white/[0.06] pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full border border-gold/25 bg-gold/[0.08] text-gold">
            <Bot aria-hidden="true" className="h-3 w-3" />
          </span>
          <span className="text-[0.64rem] font-medium text-cream/85">Conversation</span>
          <span className="h-1 w-1 rounded-full bg-sage" />
          <span className="font-mono text-[0.44rem] uppercase tracking-[0.08em] text-sage/60">
            Session active
          </span>
        </div>
        <MessageSquare aria-hidden="true" className="h-3 w-3 text-muted/35" />
      </div>

      <div className="relative mt-3 flex-1 space-y-2.5">
        <div className="ml-auto w-[82%] rounded-xl rounded-br-sm border border-white/[0.07] bg-white/[0.04] px-3 py-2.5">
          <p className="text-[0.65rem] leading-4.5 text-cream/80">
            Show me recently added Hindi titles from the library.
          </p>
          <span className="mt-1.5 flex items-center justify-end gap-1 font-mono text-[0.4rem] uppercase tracking-[0.08em] text-muted/35">
            User
          </span>
        </div>

        <div className="w-[92%] rounded-xl rounded-bl-sm border border-gold/15 bg-gold/[0.045] px-3 py-2.5">
          <div className="flex items-center gap-1.5">
            <Sparkles aria-hidden="true" className="h-2.5 w-2.5 text-gold/80" />
            <span className="font-mono text-[0.42rem] uppercase tracking-[0.1em] text-gold/70">
              Assistant
            </span>
          </div>
          <p className="mt-1 text-[0.65rem] leading-4.5 text-cream/80">
            Here are a few recent additions. I&apos;ve matched them to your language and
            category preferences.
          </p>
          <div className="mt-2 flex flex-wrap gap-1">
            <span className="rounded-full border border-gold/15 bg-gold/[0.05] px-1.5 py-0.5 font-mono text-[0.4rem] uppercase tracking-[0.06em] text-gold/65">
              Intent: discovery
            </span>
            <span className="rounded-full border border-white/[0.07] bg-white/[0.03] px-1.5 py-0.5 font-mono text-[0.4rem] uppercase tracking-[0.06em] text-muted/45">
              Context retained
            </span>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="inline-flex items-center gap-1 rounded-full border border-white/[0.06] bg-white/[0.025] px-2.5 py-1.5"
        >
          <span className="h-1 w-1 animate-pulse rounded-full bg-muted/40" />
          <span className="h-1 w-1 animate-pulse rounded-full bg-muted/40 [animation-delay:150ms]" />
          <span className="h-1 w-1 animate-pulse rounded-full bg-muted/40 [animation-delay:300ms]" />
        </div>
      </div>

      <div className="relative mt-3 grid grid-cols-[auto_1fr] items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.022] p-3">
        <div
          className="relative flex h-12 w-12 items-center justify-center rounded-full"
          style={{
            background:
              "conic-gradient(#7DAB8A 0deg 288deg, rgba(255,255,255,0.06) 288deg 360deg)",
          }}
        >
          <div className="absolute inset-[3px] flex items-center justify-center rounded-full bg-[#0e130f]">
            <span className="font-display text-[0.8rem] font-medium text-cream">80%</span>
          </div>
        </div>
        <div>
          <p className="text-[0.64rem] font-medium text-cream/85">Intent accuracy</p>
          <p className="mt-0.5 font-mono text-[0.45rem] uppercase tracking-[0.08em] text-muted/40">
            Evaluated on 200 test queries
          </p>
        </div>
      </div>
    </div>
  );
}

function SocialVisual() {
  const nodes = [
    { label: "Accounts", icon: Network, position: "left-[4%] top-[13%]" },
    { label: "Scheduler", icon: Calendar, position: "right-[4%] top-[15%]" },
    { label: "Queue", icon: Layers, position: "left-[7%] bottom-[18%]" },
    { label: "Analytics", icon: BarChart, position: "right-[6%] bottom-[16%]" },
  ];

  return (
    <div
      role="img"
      aria-label="Conceptual illustration of a centralized social account and publishing workflow hub"
      className="relative flex h-full min-h-[19rem] flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0c100d] p-4"
    >
      <div aria-hidden="true" className="grid-surface absolute inset-0 opacity-50" />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-60 w-60 -translate-x-1/2 -translate-y-1/2 rounded-full aura-sage opacity-50"
      />
      <div className="relative flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 font-mono text-[0.48rem] uppercase tracking-[0.12em] text-muted/50">
          <Share2 aria-hidden="true" className="h-3 w-3 text-gold/60" />
          Publishing graph
        </span>
        <span className="inline-flex items-center gap-1 rounded-full border border-white/[0.07] bg-white/[0.025] px-2 py-1 font-mono text-[0.43rem] uppercase tracking-[0.08em] text-muted/40">
          <ShieldCheck aria-hidden="true" className="h-2.5 w-2.5 text-sage/70" />
          RBAC
        </span>
      </div>

      <div className="relative flex flex-1 items-center justify-center py-3">
        <div className="relative h-[13.5rem] w-full max-w-[21rem]">
          <svg
            aria-hidden="true"
            viewBox="0 0 340 216"
            className="absolute inset-0 h-full w-full"
          >
            <g stroke="rgba(214,183,122,0.16)" fill="none">
              <path d="M170 108 C 115 108, 92 66, 64 43" />
              <path d="M170 108 C 225 108, 248 66, 276 43" />
              <path d="M170 108 C 115 108, 92 150, 64 173" />
              <path d="M170 108 C 225 108, 248 150, 276 173" />
            </g>
            <circle cx="170" cy="108" r="46" fill="none" stroke="rgba(255,255,255,0.045)" />
            <circle cx="170" cy="108" r="68" fill="none" stroke="rgba(214,183,122,0.07)" />
            <circle cx="64" cy="43" r="2" fill="#D6B77A" opacity="0.7" />
            <circle cx="276" cy="43" r="2" fill="#7DAB8A" opacity="0.7" />
            <circle cx="64" cy="173" r="2" fill="#A5AAA5" opacity="0.5" />
            <circle cx="276" cy="173" r="2" fill="#D6B77A" opacity="0.5" />
          </svg>

          <div className="absolute left-1/2 top-1/2 w-[7.5rem] -translate-x-1/2 -translate-y-1/2 rounded-xl border border-gold/20 bg-[#131811]/90 px-3 py-3 text-center shadow-[0_18px_40px_-20px_rgba(0,0,0,0.9)] backdrop-blur-sm">
            <Share2 aria-hidden="true" className="mx-auto h-4 w-4 text-gold" />
            <p className="mt-1.5 text-[0.6rem] font-semibold text-cream/90">Publishing hub</p>
            <p className="mt-0.5 font-mono text-[0.4rem] uppercase tracking-[0.08em] text-muted/40">
              Central control
            </p>
          </div>

          {nodes.map((node) => (
            <div
              key={node.label}
              className={`absolute flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#121713]/90 px-2.5 py-1.5 backdrop-blur-sm ${node.position}`}
            >
              <node.icon aria-hidden="true" className="h-2.5 w-2.5 text-gold/70" />
              <span className="font-mono text-[0.46rem] uppercase tracking-[0.06em] text-muted/65">
                {node.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="relative flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-2.5">
        <div className="flex items-center gap-1.5">
          {["Redis", "Kafka", "Elasticsearch"].map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-1 rounded-full border border-white/[0.065] bg-white/[0.02] px-1.5 py-1 font-mono text-[0.42rem] uppercase tracking-[0.04em] text-muted/40"
            >
              <Database aria-hidden="true" className="h-2 w-2 text-sage/60" />
              {item}
            </span>
          ))}
        </div>
        <span className="font-mono text-[0.43rem] uppercase tracking-[0.08em] text-muted/30">
          Async publishing
        </span>
      </div>
    </div>
  );
}

export function ProjectVisual({ type }: { type: "library" | "telephony" | "chatbot" | "social" }) {
  switch (type) {
    case "library":
      return <LibraryVisual />;
    case "telephony":
      return <TelephonyDiagram />;
    case "chatbot":
      return <ChatbotVisual />;
    case "social":
      return <SocialVisual />;
    default:
      return null;
  }
}
