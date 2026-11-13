"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import * as THREE from "three";

// Ashima 3D simplex noise (MIT), used to displace the sphere surface.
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
varying float vDisp;
${NOISE}

float field(vec3 p){
  float slow = snoise(p * 0.85 + vec3(0.0, uTime * 0.22, uTime * 0.15));
  float fine = snoise(p * 1.7 - vec3(uTime * 0.3, 0.0, uTime * 0.18)) * 0.2;
  return (slow + fine) * uStrength;
}

vec3 displaced(vec3 p){
  return p + normalize(p) * field(p);
}

void main(){
  vec3 pos = displaced(position);

  // Rebuild the normal from two neighbouring displaced points so lighting follows the morph.
  vec3 n = normalize(position);
  vec3 tangent = normalize(cross(n, abs(n.y) > 0.9 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0)));
  vec3 bitangent = normalize(cross(n, tangent));
  float e = 0.012;
  vec3 pa = displaced(normalize(position + tangent * e) * length(position));
  vec3 pb = displaced(normalize(position + bitangent * e) * length(position));
  vec3 newNormal = normalize(cross(pa - pos, pb - pos));

  vDisp = field(position);
  vNormal = normalize(normalMatrix * newNormal);
  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  vView = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}
`;

const FRAGMENT = /* glsl */ `
uniform float uTime;
varying vec3 vNormal;
varying vec3 vView;
varying float vDisp;

vec3 palette(float t){
  vec3 cyan = vec3(0.13, 0.83, 0.93);
  vec3 violet = vec3(0.55, 0.36, 0.96);
  vec3 pink = vec3(0.94, 0.47, 0.98);
  t = fract(t);
  if (t < 0.33) return mix(cyan, violet, t / 0.33);
  if (t < 0.66) return mix(violet, pink, (t - 0.33) / 0.33);
  return mix(pink, cyan, (t - 0.66) / 0.34);
}

void main(){
  vec3 n = normalize(vNormal);
  vec3 v = normalize(vView);
  float fresnel = pow(1.0 - max(dot(n, v), 0.0), 2.4);

  vec3 lightA = normalize(vec3(0.6, 0.8, 0.7));
  vec3 lightB = normalize(vec3(-0.8, -0.3, 0.4));
  float diffuse = max(dot(n, lightA), 0.0);
  float spec = pow(max(dot(reflect(-lightA, n), v), 0.0), 42.0);
  float rim = pow(max(dot(reflect(-lightB, n), v), 0.0), 18.0);

  vec3 iridescent = palette(n.y * 0.35 + n.x * 0.25 + vDisp * 0.9 + uTime * 0.05);
  vec3 base = vec3(0.025, 0.03, 0.05);
  vec3 color = base + iridescent * (0.16 + diffuse * 0.34);
  color += iridescent * fresnel * 1.25;
  color += vec3(1.0) * spec * 0.85;
  color += palette(uTime * 0.05 + 0.5) * rim * 0.5;

  gl_FragColor = vec4(color, 1.0);
}
`;

const uniforms = { uTime: { value: 0 }, uStrength: { value: 0.3 } };

function Blob() {
  const mesh = useRef<THREE.Mesh>(null);

  // Pointer position across the whole window, normalised to -1..1.
  const pointer = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state, delta) => {
    uniforms.uTime.value += delta;
    const m = mesh.current;
    if (!m) {
      return;
    }
    // Ease toward the pointer so the blob leans where the cursor is.
    const { x, y } = pointer.current;
    m.rotation.x += (y * 0.45 - m.rotation.x) * 0.04;
    m.rotation.y += (x * 0.6 + state.clock.elapsedTime * 0.08 - m.rotation.y) * 0.04;
    const targetStrength = 0.3 + Math.min(0.2, Math.hypot(x, y) * 0.16);
    uniforms.uStrength.value += (targetStrength - uniforms.uStrength.value) * 0.05;
  });

  return (
    <mesh ref={mesh}>
      <icosahedronGeometry args={[1.35, 48]} />
      <shaderMaterial vertexShader={VERTEX} fragmentShader={FRAGMENT} uniforms={uniforms} />
    </mesh>
  );
}

export default function MorphBlob() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      // Size from layout, not the transformed box, so entrance/parallax scaling can't shrink the canvas.
      resize={{ offsetSize: true }}
      style={{ pointerEvents: "none" }}
    >
      <Blob />
    </Canvas>
  );
}
