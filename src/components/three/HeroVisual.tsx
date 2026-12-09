import { useReducedMotion } from "framer-motion";
import {
  Component,
  Suspense,
  lazy,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { TechIcon } from "@/components/ui/TechIcon";
import { cn } from "@/lib/cn";

const HeroScene = lazy(() => import("./HeroScene"));

type BoundaryProps = { fallback: ReactNode; children: ReactNode };
type BoundaryState = { failed: boolean };

class SceneBoundary extends Component<BoundaryProps, BoundaryState> {
  state: BoundaryState = { failed: false };

  static getDerivedStateFromError(): BoundaryState {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const context =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    if (!context) return false;
    const gl = context as WebGLRenderingContext;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

function isConstrainedDevice(): boolean {
  const extendedNavigator = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  const memory = extendedNavigator.deviceMemory ?? 8;
  const cores = navigator.hardwareConcurrency ?? 8;
  return memory <= 2 || cores <= 2 || extendedNavigator.connection?.saveData === true;
}

function OrbFallback() {
  return (
    <div className="absolute inset-0" aria-hidden="true">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="orb-ring" style={{ width: "94%", height: "94%" }} />
        <div
          className="orb-ring orb-ring-reverse"
          style={{ width: "78%", height: "78%" }}
        />
        <div
          className="orb-ring orb-ring-solid"
          style={{ width: "62%", height: "62%" }}
        />
        <div
          className="orb-orbit"
          style={{ width: "88%", height: "88%" }}
        />
        <div className="orb-core relative aspect-square w-[56%]">
          <div className="orb-dots absolute inset-0" />
          <span className="absolute left-[28%] top-[18%] h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_14px_rgba(214,183,122,0.9)]" />
          <span className="absolute right-[22%] top-[34%] h-1 w-1 rounded-full bg-sage shadow-[0_0_12px_rgba(125,171,138,0.8)]" />
          <span className="absolute bottom-[28%] left-[20%] h-1.5 w-1.5 rounded-full bg-cream/70" />
          <span className="absolute bottom-[18%] right-[30%] h-1 w-1 rounded-full bg-gold/80" />
          <span className="absolute left-[46%] top-[8%] h-1 w-1 rounded-full bg-gold/60" />
          <span className="absolute bottom-[40%] right-[12%] h-1.5 w-1.5 rounded-full bg-sage/60" />
        </div>
      </div>
    </div>
  );
}

const orbitTags = [
  { label: "FastAPI", position: "left-0 top-[19%]", delay: "0s" },
  { label: "Kafka", position: "right-0 top-[14%]", delay: "1.4s" },
  { label: "PostgreSQL", position: "bottom-[17%] left-[3%]", delay: "0.8s" },
  { label: "RAG", position: "bottom-[23%] right-[2%]", delay: "2s" },
];

export function HeroVisual() {
  const reduceMotion = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [{ webgl, constrained }] = useState(() => ({
    webgl: supportsWebGL(),
    constrained: isConstrainedDevice(),
  }));
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const element = wrapperRef.current;
    if (!element || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(Boolean(entry?.isIntersecting)),
      { rootMargin: "120px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const showScene = webgl && !constrained;

  return (
    <div
      ref={wrapperRef}
      role="img"
      aria-label="Abstract three-dimensional neural network sphere representing connected data and intelligent systems"
      className="relative mx-auto w-full max-w-[35rem] select-none"
    >
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-[82%] w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full aura-gold opacity-80"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-[8%] right-[4%] h-40 w-40 rounded-full aura-sage opacity-60"
      />

      <div className="relative aspect-square w-full">
        <div className="absolute inset-x-[4%] top-0 flex items-center justify-between font-mono text-[0.54rem] uppercase tracking-[0.18em] text-muted/55">
          <span>Neural core</span>
          <span>001 / 900</span>
        </div>

        <div className="absolute inset-[7%] overflow-hidden rounded-full border border-white/[0.09] bg-[#0d110e] shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_40px_120px_-45px_rgba(0,0,0,0.95)]">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(214,183,122,0.09),transparent_62%)]"
          />
          <div aria-hidden="true" className="grid-surface grid-fade absolute inset-0 opacity-70" />
          <Suspense fallback={<OrbFallback />}>
            {showScene ? (
              <SceneBoundary fallback={<OrbFallback />}>
                <HeroScene reducedMotion={Boolean(reduceMotion)} paused={!visible} />
              </SceneBoundary>
            ) : (
              <OrbFallback />
            )}
          </Suspense>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_115%,rgba(11,13,12,0.72),transparent_50%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[3%] rounded-full border border-white/[0.035]"
          />
        </div>

        {orbitTags.map((tag) => (
          <span
            key={tag.label}
            className={cn(
              "orb-node animate-float-gentle",
              tag.position,
              tag.label === "PostgreSQL" && "hidden sm:inline-flex",
              tag.label === "Kafka" && "hidden sm:inline-flex",
            )}
            style={{ animationDelay: tag.delay }}
          >
            <TechIcon name={tag.label} className="h-3 w-3 text-gold" />
            {tag.label}
          </span>
        ))}

        <div className="absolute bottom-0 left-1/2 flex -translate-x-1/2 items-center gap-2.5 rounded-full border border-white/[0.09] bg-[#111512]/80 px-3.5 py-2 backdrop-blur-md">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-pulse-soft rounded-full bg-sage" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-sage" />
          </span>
          <span className="whitespace-nowrap font-mono text-[0.54rem] uppercase tracking-[0.16em] text-muted/85">
            {showScene ? "WebGL · Neural constellation" : "Ambient mode · CSS render"}
          </span>
        </div>

        <span
          aria-hidden="true"
          className="absolute right-0 top-[52%] h-px w-8 bg-gradient-to-r from-white/15 to-transparent"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-[34%] left-0 h-px w-7 bg-gradient-to-l from-white/15 to-transparent"
        />
      </div>
    </div>
  );
}
