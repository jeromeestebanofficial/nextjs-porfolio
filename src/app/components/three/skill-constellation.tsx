"use client";

import { Html, Line, OrbitControls, OrthographicCamera } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef, useState } from "react";
import type * as THREE from "three";
import { SKILL_GROUPS, type Skill } from "../../content/skills";
import { SkillIcon } from "../skill-icon";
import { useRenderLoop } from "./use-render-loop";

type Node = Skill & { position: [number, number, number] };

const RADIUS = 2.25;

function buildNodes(): Node[] {
  const flat = SKILL_GROUPS.flatMap((group) => group.skills);
  const golden = Math.PI * (3 - Math.sqrt(5));
  return flat.map((node, i) => {
    const y = 1 - (i / (flat.length - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    return {
      ...node,
      position: [Math.cos(theta) * r * RADIUS, y * RADIUS * 0.92, Math.sin(theta) * r * RADIUS],
    };
  });
}

function buildLinks(nodes: Node[]) {
  const seen = new Set<string>();
  const links: Array<[number, number]> = [];
  nodes.forEach((a, i) => {
    nodes
      .map((b, j) => ({ j, d: Math.hypot(a.position[0] - b.position[0], a.position[1] - b.position[1], a.position[2] - b.position[2]) }))
      .filter(({ j }) => j !== i)
      .sort((p, q) => p.d - q.d)
      .slice(0, 2)
      .forEach(({ j }) => {
        const key = i < j ? `${i}-${j}` : `${j}-${i}`;
        if (!seen.has(key)) {
          seen.add(key);
          links.push([i, j]);
        }
      });
  });
  return links;
}

function Constellation({
  active,
  still,
  onHover,
  onFocus,
}: {
  active: string | null;
  still: boolean;
  onHover: (name: string | null) => void;
  onFocus: (name: string | null) => void;
}) {
  const group = useRef<THREE.Group>(null);
  const nodes = useMemo(() => buildNodes(), []);
  const links = useMemo(() => buildLinks(nodes), [nodes]);

  useFrame((_, delta) => {
    if (!group.current || still) return;
    group.current.rotation.y += Math.min(delta, 0.05) * 0.07;
  });

  return (
    <group ref={group} rotation={[0.18, 0.6, 0]}>
      {links.map(([a, b]) => (
        <Line
          key={`${a}-${b}`}
          points={[nodes[a].position, nodes[b].position]}
          color="#0a0a0a"
          transparent
          opacity={0.13}
        />
      ))}

      {nodes.map(({ name, icon, position }) => (
        <Html
          key={name}
          position={position}
          center
          zIndexRange={active === name ? [100, 100] : [40, 0]}
          style={{ pointerEvents: "none" }}
        >
          <div
            role="img"
            aria-label={name}
            tabIndex={0}
            onPointerEnter={() => onHover(name)}
            onPointerLeave={() => onHover(null)}
            onFocus={() => onFocus(name)}
            onBlur={() => onFocus(null)}
            className="pointer-events-auto grid size-9 place-items-center rounded-control border border-line-strong bg-sheet shadow-float hover:border-accent focus-visible:border-accent"
          >
            <SkillIcon icon={icon} />
          </div>
        </Html>
      ))}
    </group>
  );
}

function MapCamera() {
  const { width, height } = useThree((state) => state.size);
  // Leave padding around the tiles at the outermost point of the orbit.
  const diameter = Math.max(1, Math.min(width, height) - 64);
  return <OrthographicCamera makeDefault position={[0, 0, 8]} zoom={diameter / (2 * RADIUS)} />;
}

function supportsWebGL() {
  const context = document.createElement("canvas").getContext("webgl2");
  context?.getExtension("WEBGL_lose_context")?.loseContext();
  return context !== null;
}

export default function SkillConstellation() {
  const [supported] = useState(supportsWebGL);
  const wrap = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [focused, setFocused] = useState<string | null>(null);
  const active = hovered ?? focused;
  const still = paused || active !== null;
  const { frameloop, reduced } = useRenderLoop(wrap, still);

  if (!supported) return null;

  function focusTool(name: string | null) {
    setFocused(name);
    if (name !== null) setHovered(null);
  }

  return (
    <figure className="min-w-0 rounded-card border border-line bg-well p-4">
      <figcaption className="mb-1 flex flex-wrap items-center gap-x-4 text-sm text-muted">
        {!reduced && (
          <button
            type="button"
            aria-pressed={paused}
            onClick={() => setPaused((value) => !value)}
            className="btn btn-quiet aria-pressed:bg-accent-tint"
          >
            Pause rotation
          </button>
        )}
        <span>Drag to turn</span>
      </figcaption>
      <div ref={wrap} role="group" aria-label="Interactive tool constellation" className="relative isolate h-[440px] overflow-hidden">
        <Canvas
          frameloop={frameloop}
          dpr={[1, 1.75]}
          gl={{ antialias: true, alpha: true }}
          resize={{ offsetSize: true }}
        >
          <MapCamera />
          <Constellation active={active} still={reduced || still} onHover={setHovered} onFocus={focusTool} />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            enableDamping={!reduced && !still}
            dampingFactor={0.12}
            rotateSpeed={0.6}
            minPolarAngle={Math.PI / 3}
            maxPolarAngle={(2 * Math.PI) / 3}
          />
        </Canvas>
        {active && (
          <p aria-hidden="true" className="pointer-events-none absolute bottom-2 left-1/2 z-[110] -translate-x-1/2 rounded-control bg-ink px-3 py-1.5 text-sm font-medium whitespace-nowrap text-white">
            {active}
          </p>
        )}
      </div>
    </figure>
  );
}
