import { useReducedMotion } from "framer-motion";
import { Activity, Crosshair, MousePointer2, X } from "lucide-react";
import { useMemo, useState } from "react";
import type { ArchEdge, ArchNode, ArchitectureSystem } from "@/data/architecture";
import {
  ARCH_HEIGHT,
  ARCH_WIDTH,
  NODE_HEIGHT,
  NODE_WIDTH,
} from "@/data/architecture";
import { cn } from "@/lib/cn";

function edgeGeometry(source: ArchNode, target: ArchNode) {
  const startX = source.x + NODE_WIDTH / 2;
  const startY = source.y + NODE_HEIGHT / 2;
  const endX = target.x + NODE_WIDTH / 2;
  const endY = target.y + NODE_HEIGHT / 2;
  const horizontal = Math.abs(endX - startX) >= Math.abs(endY - startY);
  const controlX = startX + (endX - startX) * 0.5;
  const controlY = startY + (endY - startY) * 0.5;

  const path = horizontal
    ? `M ${startX} ${startY} C ${controlX} ${startY}, ${controlX} ${endY}, ${endX} ${endY}`
    : `M ${startX} ${startY} C ${startX} ${controlY}, ${endX} ${controlY}, ${endX} ${endY}`;

  return {
    path,
    midX: (startX + 3 * controlX + 3 * controlX + endX) / 8,
    midY: horizontal
      ? (startY + 3 * startY + 3 * endY + endY) / 8
      : (startY + 3 * controlY + 3 * controlY + endY) / 8,
  };
}

function EdgeLabel({
  edge,
  source,
  target,
}: {
  edge: ArchEdge;
  source: ArchNode;
  target: ArchNode;
}) {
  if (!edge.label) return null;
  const { midX, midY } = edgeGeometry(source, target);
  const width = Math.max(30, edge.label.length * 5.1 + 12);

  return (
    <g pointerEvents="none">
      <rect
        x={midX - width / 2}
        y={midY - 8}
        width={width}
        height="16"
        rx="8"
        fill="#0d120f"
        stroke="rgba(255,255,255,0.08)"
      />
      <text
        x={midX}
        y={midY + 2.6}
        textAnchor="middle"
        fill="#A5AAA5"
        fontSize="7.5"
        fontFamily="'JetBrains Mono Variable', monospace"
        letterSpacing="0.4"
      >
        {edge.label}
      </text>
    </g>
  );
}

type ArchitectureDiagramProps = {
  system: ArchitectureSystem;
};

export function ArchitectureDiagram({ system }: ArchitectureDiagramProps) {
  const reduceMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [flowEnabled, setFlowEnabled] = useState(!reduceMotion);

  const nodesById = useMemo(
    () => new Map(system.nodes.map((node) => [node.id, node])),
    [system.nodes],
  );

  const selectedNode = selectedId ? nodesById.get(selectedId) : undefined;
  const hoveredNode = hoveredId ? nodesById.get(hoveredId) : undefined;
  const focusId = hoveredId ?? selectedId;

  const connectionsForSelected = selectedNode
    ? system.edges.filter(
        (edge) => edge.from === selectedNode.id || edge.to === selectedNode.id,
      )
    : [];

  const selectNode = (id: string) => {
    setSelectedId((current) => (current === id ? null : id));
  };

  const tooltipBelow = hoveredNode ? hoveredNode.y < 110 : false;
  const tooltipLeft = hoveredNode
    ? Math.min(86, Math.max(14, ((hoveredNode.x + NODE_WIDTH / 2) / ARCH_WIDTH) * 100))
    : 50;
  const tooltipTop = hoveredNode
    ? tooltipBelow
      ? ((hoveredNode.y + NODE_HEIGHT + 8) / ARCH_HEIGHT) * 100
      : (hoveredNode.y / ARCH_HEIGHT) * 100
    : 0;

  return (
    <div className="min-w-0">
      <div className="min-w-0">
        <div className="overflow-x-auto rounded-2xl border border-white/[0.07] architecture-canvas">
          <div className="relative min-w-[760px]">
            <div
              aria-hidden="true"
              className="grid-surface absolute inset-0 opacity-70"
              style={{ backgroundSize: "34px 34px" }}
            />

            <svg
              viewBox={`0 0 ${ARCH_WIDTH} ${ARCH_HEIGHT}`}
              role="group"
              aria-label={`${system.title} diagram. Select a component to inspect its role.`}
              className="relative h-auto w-full"
            >
              <defs>
                <linearGradient id="arch-line" x1="0" y1="0" x2="1" y2="0">
                  <stop stopColor="#FFFFFF" stopOpacity="0.07" />
                  <stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0.16" />
                  <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.07" />
                </linearGradient>
              </defs>

              <g>
                {system.edges.map((edge) => {
                  const source = nodesById.get(edge.from);
                  const target = nodesById.get(edge.to);
                  if (!source || !target) return null;
                  const { path } = edgeGeometry(source, target);
                  const isFocused =
                    focusId !== null && (edge.from === focusId || edge.to === focusId);
                  const dimmed = focusId !== null && !isFocused;

                  return (
                    <g key={`${edge.from}-${edge.to}`} opacity={dimmed ? 0.35 : 1}>
                      <path
                        d={path}
                        fill="none"
                        stroke={isFocused ? "rgba(214,183,122,0.42)" : "url(#arch-line)"}
                        strokeWidth={isFocused ? 1.4 : 1}
                      />
                      {flowEnabled ? (
                        <path
                          d={path}
                          fill="none"
                          stroke={isFocused ? "#D6B77A" : "rgba(214,183,122,0.34)"}
                          strokeWidth={isFocused ? 1.6 : 1.1}
                          strokeLinecap="round"
                          strokeDasharray="1 10"
                          className="arch-edge-flow"
                        />
                      ) : null}
                      <EdgeLabel edge={edge} source={source} target={target} />
                    </g>
                  );
                })}
              </g>

              <g>
                {system.nodes.map((node) => {
                  const isSelected = selectedId === node.id;
                  const isHovered = hoveredId === node.id;
                  const isFocused = isSelected || isHovered;

                  return (
                    <g
                      key={node.id}
                      role="button"
                      tabIndex={0}
                      aria-label={`${node.label}. ${node.sub ?? ""}. Inspect component`}
                      aria-pressed={isSelected}
                      onClick={() => selectNode(node.id)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          selectNode(node.id);
                        }
                        if (event.key === "Escape") setSelectedId(null);
                      }}
                      onMouseEnter={() => setHoveredId(node.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      onFocus={() => setHoveredId(node.id)}
                      onBlur={() => setHoveredId(null)}
                      className="cursor-pointer outline-none"
                    >
                      <rect
                        x={node.x}
                        y={node.y}
                        width={NODE_WIDTH}
                        height={NODE_HEIGHT}
                        rx="12"
                        fill={isFocused ? "rgba(41,42,31,0.96)" : "rgba(20,25,21,0.95)"}
                        stroke={
                          isSelected
                            ? "rgba(214,183,122,0.75)"
                            : isHovered
                              ? "rgba(214,183,122,0.45)"
                              : "rgba(255,255,255,0.11)"
                        }
                        strokeWidth={isSelected ? 1.5 : 1}
                      />
                      <rect
                        x={node.x}
                        y={node.y}
                        width={NODE_WIDTH}
                        height="18"
                        rx="12"
                        fill="rgba(255,255,255,0.018)"
                        pointerEvents="none"
                      />
                      <circle
                        cx={node.x + 12}
                        cy={node.y + 18}
                        r="2.4"
                        fill={isSelected || isHovered ? "#D6B77A" : "#7DAB8A"}
                        opacity={isSelected || isHovered ? 1 : 0.65}
                      />
                      <text
                        x={node.x + 21}
                        y={node.y + 22}
                        fill="#F5F3EE"
                        fontSize="10.5"
                        fontWeight="600"
                        fontFamily="'Manrope Variable', Arial, sans-serif"
                      >
                        {node.label}
                      </text>
                      {node.sub ? (
                        <text
                          x={node.x + 12}
                          y={node.y + 41}
                          fill="#A5AAA5"
                          fontSize="8.2"
                          fontFamily="'JetBrains Mono Variable', monospace"
                          letterSpacing="0.2"
                          opacity="0.8"
                        >
                          {node.sub}
                        </text>
                      ) : null}
                    </g>
                  );
                })}
              </g>
            </svg>

            <button
              type="button"
              onClick={() => setFlowEnabled((current) => !current)}
              aria-pressed={flowEnabled}
              className={cn(
                "absolute right-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 font-mono text-[0.48rem] uppercase tracking-[0.08em] transition-colors",
                flowEnabled
                  ? "border-gold/25 bg-[#171a14]/90 text-gold/80"
                  : "border-white/10 bg-[#111512]/90 text-muted/50 hover:text-cream/80",
              )}
            >
              <Activity aria-hidden="true" className="h-2.5 w-2.5" />
              Flow {flowEnabled ? "on" : "off"}
            </button>

            {hoveredNode ? (
              <div
                role="tooltip"
                className="pointer-events-none absolute z-20 hidden w-52 md:block"
                style={{
                  left: `${tooltipLeft}%`,
                  top: `${tooltipTop}%`,
                  transform: tooltipBelow
                    ? "translate(-50%, 0)"
                    : "translate(-50%, calc(-100% - 12px))",
                }}
              >
                <div className="rounded-xl border border-gold/20 bg-[#101411]/95 p-3 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.9)] backdrop-blur-md">
                  <p className="font-mono text-[0.46rem] uppercase tracking-[0.1em] text-gold/65">
                    {hoveredNode.sub ?? "Component"}
                  </p>
                  <p className="mt-1 text-[0.68rem] font-semibold text-cream">
                    {hoveredNode.label}
                  </p>
                  <p className="mt-1 line-clamp-4 text-[0.58rem] leading-4 text-muted/75">
                    {hoveredNode.detail}
                  </p>
                </div>
              </div>
            ) : null}
          </div>
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-1">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-mono text-[0.46rem] uppercase tracking-[0.08em] text-muted/40">
              <span className="h-1.5 w-1.5 rounded-sm border border-white/20" />
              Component
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[0.46rem] uppercase tracking-[0.08em] text-muted/40">
              <span className="h-1 w-3 rounded-full bg-gold/50" />
              Data flow
            </span>
            <span className="hidden items-center gap-1.5 font-mono text-[0.46rem] uppercase tracking-[0.08em] text-muted/40 sm:inline-flex">
              <MousePointer2 aria-hidden="true" className="h-2.5 w-2.5" />
              Select to inspect
            </span>
          </div>
          <span className="font-mono text-[0.44rem] uppercase tracking-[0.08em] text-muted/25 lg:hidden">
            Scroll horizontally
          </span>
        </div>
      </div>

      <div className="mt-3 grid gap-3 md:grid-cols-2">
        <aside className="relative flex flex-col rounded-2xl border border-white/[0.065] bg-white/[0.018] p-4">
        <div className="flex items-center justify-between">
          <p className="font-mono text-[0.49rem] uppercase tracking-[0.14em] text-muted/50">
            Inspection
          </p>
          {selectedNode ? (
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              aria-label="Clear selected component"
              className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/[0.08] text-muted/50 transition-colors hover:border-gold/30 hover:text-gold"
            >
              <X aria-hidden="true" className="h-2.5 w-2.5" />
            </button>
          ) : (
            <Crosshair aria-hidden="true" className="h-3 w-3 text-gold/40" />
          )}
        </div>

        <div aria-live="polite" className="mt-4 flex-1">
          {selectedNode ? (
            <div>
              <span className="inline-flex rounded-full border border-gold/20 bg-gold/[0.055] px-2 py-0.5 font-mono text-[0.43rem] uppercase tracking-[0.08em] text-gold/70">
                {selectedNode.sub ?? "Component"}
              </span>
              <h4 className="mt-2.5 font-display text-[1rem] font-medium tracking-[-0.02em] text-cream">
                {selectedNode.label}
              </h4>
              <p className="mt-2 text-[0.68rem] leading-5 text-muted/80">
                {selectedNode.detail}
              </p>
              <div className="mt-4 border-t border-white/[0.06] pt-3">
                <p className="font-mono text-[0.44rem] uppercase tracking-[0.1em] text-muted/35">
                  Connections
                </p>
                <p className="mt-1.5 text-[0.6rem] leading-4 text-muted/55">
                  {connectionsForSelected.length > 0
                    ? connectionsForSelected
                        .map((edge) => {
                          const otherId =
                            edge.from === selectedNode.id ? edge.to : edge.from;
                          return nodesById.get(otherId)?.label ?? otherId;
                        })
                        .join(" · ")
                    : "Entry or terminal node in this view."}
                </p>
              </div>
            </div>
          ) : (
            <div>
              <h4 className="font-display text-[0.95rem] font-medium tracking-[-0.02em] text-cream/90">
                Pick a component
              </h4>
              <p className="mt-2 text-[0.66rem] leading-5 text-muted/60">
                Hover for a quick explanation, or select a node to inspect its role and
                adjacent connections.
              </p>
              <div className="mt-4 rounded-xl border border-white/[0.05] bg-white/[0.015] p-3">
                <p className="font-mono text-[0.44rem] uppercase tracking-[0.1em] text-muted/35">
                  Try this
                </p>
                <p className="mt-1.5 text-[0.6rem] leading-4 text-muted/50">
                  Select the gateway or a data store to see how requests and state move
                  through the system.
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3">
          <span className="inline-flex items-center gap-1.5 font-mono text-[0.43rem] uppercase tracking-[0.08em] text-muted/30">
            <span className="h-1 w-1 rounded-full bg-sage/70" />
            Conceptual view
          </span>
          <span className="font-mono text-[0.43rem] uppercase tracking-[0.08em] text-muted/25">
            {system.nodes.length} nodes
          </span>
        </div>
        </aside>

        <div className="relative flex flex-col rounded-2xl border border-white/[0.065] bg-white/[0.018] p-4">
          <div className="flex items-center justify-between">
            <p className="font-mono text-[0.49rem] uppercase tracking-[0.14em] text-muted/50">
              Design notes
            </p>
            <span className="font-mono text-[0.43rem] uppercase tracking-[0.08em] text-muted/25">
              {system.short}
            </span>
          </div>
          <ul className="mt-4 space-y-3">
            {system.notes.map((note) => (
              <li
                key={note}
                className="flex items-start gap-2 text-[0.66rem] leading-5 text-muted/65"
              >
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold/55" />
                {note}
              </li>
            ))}
          </ul>
          <p className="mt-auto border-t border-white/[0.06] pt-3 font-mono text-[0.44rem] uppercase leading-4 tracking-[0.06em] text-muted/25">
            {system.category} · simplified to show decision boundaries
          </p>
        </div>
      </div>
    </div>
  );
}
