"use client";

import { Html, Line, OrbitControls, OrthographicCamera } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef, useState } from "react";
import type * as THREE from "three";
import { ICON_BASE, SKILL_GROUPS, type SkillGroupId } from "../../content/skills";
import { useRenderLoop } from "./use-render-loop";

/*
  The previous design's TechHub3D, rebuilt for the light theme. Nodes sit on
  a Fibonacci sphere in group order, so each group forms its own band. The
  skill columns beside it drive `active`: that group's tiles stay sharp, its
  links turn cobalt, and the rest recede.
*/

type Node = {
  name: string;
  icon?: string;
  group: SkillGroupId;
  position: [number, number, number];
};

const RADIUS = 2.25;

function buildNodes(): Node[] {
  const flat = SKILL_GROUPS.flatMap((group) =>
    group.skills.map((skill) => ({ ...skill, group: group.id })),
  );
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

function Constellation({ active, still }: { active: SkillGroupId | null; still: boolean }) {
  const group = useRef<THREE.Group>(null);
  const nodes = useMemo(() => buildNodes(), []);
  const links = useMemo(() => buildLinks(nodes), [nodes]);

  useFrame((_, delta) => {
    if (!group.current || still) return;
    group.current.rotation.y += Math.min(delta, 0.05) * 0.07;
  });

  return (
    <group ref={group} rotation={[0.18, 0.6, 0]}>
      {links.map(([a, b]) => {
        const lit = active !== null && nodes[a].group === active && nodes[b].group === active;
        return (
          <Line
            key={`${a}-${b}`}
            points={[nodes[a].position, nodes[b].position]}
            color={lit ? "#2f45d1" : "#0a0a0a"}
            lineWidth={lit ? 1.6 : 1}
            transparent
            opacity={lit ? 0.75 : active ? 0.06 : 0.13}
          />
        );
      })}

      {nodes.map((node) => {
        const dim = active !== null && node.group !== active;
        return (
          <Html key={node.name} position={node.position} center zIndexRange={dim ? [20, 0] : [40, 21]} style={{ pointerEvents: "none" }}>
            <div
              className="grid h-8 min-w-8 place-items-center rounded-[10px] bg-white px-1 text-[10px] font-semibold shadow-[0_1px_2px_rgba(10,10,10,0.08),0_6px_16px_-6px_rgba(10,10,10,0.25)] ring-1 ring-black/[0.06] transition-[opacity,filter] duration-300 motion-reduce:transition-none sm:h-10 sm:min-w-10"
              style={{ opacity: dim ? 0.22 : 1, filter: dim ? "grayscale(1)" : "none" }}
            >
              {node.icon ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={`${ICON_BASE}/${node.icon}.svg`}
                  alt=""
                  className="size-[22px] object-contain"
                  draggable={false}
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                node.name
              )}
            </div>
          </Html>
        );
      })}
    </group>
  );
}

function MapCamera() {
  const { width, height } = useThree((state) => state.size);
  // Leave padding around the tiles at the outermost point of the orbit.
  const diameter = Math.max(1, Math.min(width, height) - 64);
  return <OrthographicCamera makeDefault position={[0, 0, 8]} zoom={diameter / (2 * RADIUS)} />;
}

export default function SkillConstellation({ active, paused }: { active: SkillGroupId | null; paused: boolean }) {
  const wrap = useRef<HTMLDivElement>(null);
  const { frameloop, reduced } = useRenderLoop(wrap, paused);
  // Client-only component (loaded with ssr: false), so window is available here.
  const [finePointer] = useState(() => window.matchMedia("(pointer: fine)").matches);

  return (
    <div ref={wrap} aria-hidden className="h-full w-full" style={{ touchAction: "pan-y" }}>
      <Canvas
        frameloop={frameloop}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true }}
        resize={{ offsetSize: true }}
      >
        <MapCamera />
        <Constellation active={active} still={reduced || paused} />
        {/* Drag to turn it on desktop; on touch screens the page keeps scrolling. */}
        {finePointer ? (
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            enableDamping={!reduced && !paused}
            dampingFactor={0.12}
            rotateSpeed={0.6}
            minPolarAngle={Math.PI / 3}
            maxPolarAngle={(2 * Math.PI) / 3}
          />
        ) : null}
      </Canvas>
    </div>
  );
}
