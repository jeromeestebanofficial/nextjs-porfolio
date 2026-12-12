"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import type * as THREE from "three";
import { useRenderLoop } from "./use-render-loop";

/*
  A slowly morphing ink sculpture for the hero. Adapted from the previous
  design's MorphBlob: same noise displacement, but the iridescent rainbow is
  replaced by glossy ink that reflects the paper, with a cobalt rim (the
  accent) and a warm rim on the side of the page's warm glow.
*/

// Ashima 3D simplex noise (MIT).
const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);
  const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));
  vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);
  vec3 l=1.0-g;
  vec3 i1=min(g.xyz,l.zxy);
  vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;
  vec3 x2=x0-i2+C.yyy;
  vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;
  vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);
  vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;
  vec4 y=y_*ns.x+ns.yyyy;
  vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);
  vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;
  vec4 s1=floor(b1)*2.0+1.0;
  vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
  vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);
  vec3 p1=vec3(a0.zw,h.y);
  vec3 p2=vec3(a1.xy,h.z);
  vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);
  m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
`;

const VERTEX = /* glsl */ `
uniform float uTime;
uniform float uStrength;
varying vec3 vNormal;
varying vec3 vView;
${NOISE}

float field(vec3 p){
  float slow = snoise(p * 0.55 + vec3(0.0, uTime * 0.14, uTime * 0.1));
  float fine = snoise(p * 1.2 - vec3(uTime * 0.16, 0.0, uTime * 0.11)) * 0.12;
  return (slow + fine) * uStrength;
}

vec3 displaced(vec3 p){ return p + normalize(p) * field(p); }

void main(){
  vec3 pos = displaced(position);
  vec3 n = normalize(position);
  vec3 tangent = normalize(cross(n, abs(n.y) > 0.9 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0)));
  vec3 bitangent = normalize(cross(n, tangent));
  float e = 0.012;
  vec3 pa = displaced(normalize(position + tangent * e) * length(position));
  vec3 pb = displaced(normalize(position + bitangent * e) * length(position));
  vNormal = normalize(normalMatrix * normalize(cross(pa - pos, pb - pos)));
  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  vView = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}
`;

const FRAGMENT = /* glsl */ `
varying vec3 vNormal;
varying vec3 vView;

void main(){
  vec3 n = normalize(vNormal);
  vec3 v = normalize(vView);
  float facing = max(dot(n, v), 0.0);
  float fresnel = pow(1.0 - facing, 1.7);

  vec3 ink    = vec3(0.030, 0.030, 0.036);
  vec3 paper  = vec3(0.949, 0.945, 0.933);
  vec3 cobalt = vec3(0.184, 0.271, 0.820);
  vec3 warm   = vec3(1.000, 0.800, 0.640);

  vec3 key = normalize(vec3(0.5, 0.85, 0.6));

  // The room it sits in: bright paper above and around, a darker floor below.
  vec3 r = reflect(-v, n);
  vec3 room = mix(vec3(0.22, 0.22, 0.23), paper, clamp(0.6 + 0.5 * r.y, 0.0, 1.0));
  // Warm light spills in from the glow at the top right of the page.
  room = mix(room, warm, smoothstep(0.35, 1.0, r.x * 0.6 + r.y * 0.6) * 0.55);

  // Lacquered ink: dark where it faces you, the room reflected toward the edges.
  vec3 color = ink + vec3(0.035) * max(dot(n, key), 0.0);
  color = mix(color, room, 0.04 + fresnel * 0.78);

  // A thin cobalt rim along the lower left edge only.
  float lowerLeft = smoothstep(0.1, 0.9, -n.x * 0.7 - n.y * 0.7);
  color = mix(color, cobalt, pow(fresnel, 1.6) * lowerLeft * 0.9);

  // One sharp highlight and a soft sheen.
  float hl = max(dot(reflect(-key, n), v), 0.0);
  color += vec3(1.0) * pow(hl, 90.0) * 0.9;
  color += vec3(1.0) * pow(hl, 10.0) * 0.06;

  gl_FragColor = vec4(color, 1.0);
}
`;

// One sculpture per page, so a single uniforms object is enough.
const UNIFORMS = { uTime: { value: 3.2 }, uStrength: { value: 0.2 } };

function Sculpture({ reduced }: { reduced: boolean }) {
  const mesh = useRef<THREE.Mesh>(null);
  const material = useRef<THREE.ShaderMaterial>(null);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (reduced) return;
    const onMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced]);

  useFrame((state, delta) => {
    const m = mesh.current;
    if (!m || !material.current || reduced) return;
    material.current.uniforms.uTime.value += Math.min(delta, 0.05);
    const { x, y } = pointer.current;
    // Lean gently toward the cursor.
    m.rotation.x += (y * 0.35 - m.rotation.x) * 0.035;
    m.rotation.y += (x * 0.5 + state.clock.elapsedTime * 0.05 - m.rotation.y) * 0.035;
  });

  return (
    <mesh ref={mesh} rotation={[0.25, -0.4, 0]}>
      <icosahedronGeometry args={[1.32, 40]} />
      <shaderMaterial ref={material} vertexShader={VERTEX} fragmentShader={FRAGMENT} uniforms={UNIFORMS} />
    </mesh>
  );
}

export default function InkSculpture() {
  const wrap = useRef<HTMLDivElement>(null);
  const { frameloop, reduced } = useRenderLoop(wrap);
  const [ready, setReady] = useState(false);

  return (
    <div
      ref={wrap}
      aria-hidden
      className={`h-full w-full transition-opacity duration-700 motion-reduce:transition-none ${ready ? "opacity-100" : "opacity-0"}`}
    >
      <Canvas
        frameloop={frameloop}
        camera={{ position: [0, 0, 5], fov: 42 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        resize={{ offsetSize: true }}
        onCreated={() => setReady(true)}
        style={{ pointerEvents: "none" }}
      >
        <Sculpture reduced={reduced} />
      </Canvas>
    </div>
  );
}
