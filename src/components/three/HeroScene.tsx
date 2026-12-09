import { Sparkles } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

type HeroSceneProps = {
  reducedMotion: boolean;
  paused: boolean;
};

function createGlowTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;

  if (!context) return texture;

  const gradient = context.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2,
  );
  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.18, "rgba(255,255,255,0.92)");
  gradient.addColorStop(0.42, "rgba(255,255,255,0.32)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, size, size);
  texture.needsUpdate = true;

  return texture;
}

type ClusterGeometry = {
  nodePositions: Float32Array;
  nodeColors: Float32Array;
  linePositions: Float32Array;
  haloPositions: Float32Array;
};

function buildCluster(): ClusterGeometry {
  const count = 165;
  const radius = 1.72;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const points: THREE.Vector3[] = [];
  const nodePositions = new Float32Array(count * 3);
  const nodeColors = new Float32Array(count * 3);
  const haloPositions: number[] = [];
  const linePositions: number[] = [];

  const gold = new THREE.Color("#d6b77a");
  const cream = new THREE.Color("#f5f3ee");
  const sage = new THREE.Color("#7dab8a");

  for (let index = 0; index < count; index += 1) {
    const y = 1 - (index / (count - 1)) * 2;
    const radial = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * index;
    const jitter = 0.985 + (Math.sin(index * 12.9898) * 43758.5453) % 1 * 0.03;

    const x = Math.cos(theta) * radial * radius * jitter;
    const py = y * radius * jitter;
    const z = Math.sin(theta) * radial * radius * jitter;
    const point = new THREE.Vector3(x, py, z);
    points.push(point);

    nodePositions[index * 3] = x;
    nodePositions[index * 3 + 1] = py;
    nodePositions[index * 3 + 2] = z;

    const selector = index % 13;
    const color = selector === 0 ? sage : selector < 4 ? cream : gold;
    nodeColors[index * 3] = color.r;
    nodeColors[index * 3 + 1] = color.g;
    nodeColors[index * 3 + 2] = color.b;

    if (index % 9 === 0) {
      haloPositions.push(x, py, z);
    }
  }

  let edgeCount = 0;
  for (let i = 0; i < points.length; i += 1) {
    for (let j = i + 1; j < points.length; j += 1) {
      if (edgeCount >= 430) break;
      const first = points[i];
      const second = points[j];
      if (!first || !second) continue;
      if (first.distanceTo(second) < 0.47) {
        linePositions.push(first.x, first.y, first.z, second.x, second.y, second.z);
        edgeCount += 1;
      }
    }
    if (edgeCount >= 430) break;
  }

  return {
    nodePositions,
    nodeColors,
    linePositions: new Float32Array(linePositions),
    haloPositions: new Float32Array(haloPositions),
  };
}

function NeuralCluster({ reducedMotion, paused }: HeroSceneProps) {
  const group = useRef<THREE.Group>(null);
  const smoothing = useRef({ x: 0, y: 0 });
  const geometry = useMemo(() => buildCluster(), []);
  const glowTexture = useMemo(() => createGlowTexture(), []);

  useEffect(() => {
    return () => {
      glowTexture.dispose();
    };
  }, [glowTexture]);

  useFrame((state, delta) => {
    if (!group.current || reducedMotion || paused) return;

    const step = Math.min(delta, 0.05);
    smoothing.current.x += (state.pointer.x - smoothing.current.x) * Math.min(1, step * 3.2);
    smoothing.current.y += (state.pointer.y - smoothing.current.y) * Math.min(1, step * 3.2);

    group.current.rotation.y =
      state.clock.elapsedTime * 0.055 + smoothing.current.x * 0.24;
    group.current.rotation.x = 0.16 - smoothing.current.y * 0.18;
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.35) * 0.045;
  });

  return (
    <group ref={group} rotation={[0.16, 0.7, 0.04]}>
      <mesh>
        <sphereGeometry args={[0.52, 40, 40]} />
        <meshStandardMaterial
          color="#1a201b"
          emissive="#d6b77a"
          emissiveIntensity={0.22}
          metalness={0.65}
          roughness={0.28}
        />
      </mesh>

      <mesh scale={1.02}>
        <icosahedronGeometry args={[1.62, 2]} />
        <meshBasicMaterial
          color="#d6b77a"
          transparent
          opacity={0.035}
          wireframe
          depthWrite={false}
        />
      </mesh>

      <sprite scale={[5.2, 5.2, 1]}>
        <spriteMaterial
          map={glowTexture}
          color="#d6b77a"
          transparent
          opacity={0.17}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </sprite>

      <points frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[geometry.haloPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          map={glowTexture}
          color="#d6b77a"
          size={0.2}
          sizeAttenuation
          transparent
          opacity={0.11}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <points frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[geometry.nodePositions, 3]}
          />
          <bufferAttribute attach="attributes-color" args={[geometry.nodeColors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          map={glowTexture}
          size={0.055}
          vertexColors
          sizeAttenuation
          transparent
          opacity={0.95}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <lineSegments frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[geometry.linePositions, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#d6b77a"
          transparent
          opacity={0.16}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>

      <mesh rotation={[Math.PI / 2.35, 0.2, 0.3]}>
        <torusGeometry args={[2.03, 0.0035, 6, 160]} />
        <meshBasicMaterial color="#d6b77a" transparent opacity={0.28} depthWrite={false} />
      </mesh>
      <mesh rotation={[Math.PI / 1.72, -0.35, 0.6]}>
        <torusGeometry args={[2.16, 0.0025, 6, 160]} />
        <meshBasicMaterial color="#a5aaa5" transparent opacity={0.14} depthWrite={false} />
      </mesh>

      {!reducedMotion ? (
        <Sparkles
          count={55}
          scale={7}
          size={1.35}
          speed={0.25}
          opacity={0.32}
          color="#d6b77a"
        />
      ) : null}

      <ambientLight intensity={0.32} />
      <pointLight position={[3, 2.5, 3.5]} intensity={20} color="#f1e3c4" />
      <pointLight position={[-3, -1.8, -2]} intensity={9} color="#7dab8a" />
    </group>
  );
}

export default function HeroScene({ reducedMotion, paused }: HeroSceneProps) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.65]}
      camera={{ position: [0, 0, 5.9], fov: 42, near: 0.1, far: 30 }}
      frameloop={paused ? "demand" : "always"}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
      }}
      style={{ position: "absolute", inset: 0 }}
    >
      <NeuralCluster reducedMotion={reducedMotion} paused={paused} />
    </Canvas>
  );
}
