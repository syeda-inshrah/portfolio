"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { frameloopFor, type CanvasRenderProps } from "./CanvasShell";
import { FrameCap } from "./FrameCap";

const R = 1.6;
/** Six category anchors: the vertices of an octahedron. Order matches content.skills. */
export const CATEGORY_POSITIONS: [number, number, number][] = [
  [0, R, 0],
  [R, 0, 0],
  [0, 0, R],
  [-R, 0, 0],
  [0, 0, -R],
  [0, -R, 0],
];

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function buildNetwork(count: number) {
  const rand = seeded(7);
  const pts: THREE.Vector3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const th = golden * i;
    const rad = R * (0.92 + rand() * 0.16);
    pts.push(new THREE.Vector3(Math.cos(th) * r * rad, y * rad, Math.sin(th) * r * rad));
  }
  // A few inner nodes give the sculpture volume.
  for (let i = 0; i < Math.round(count * 0.12); i++) {
    const v = new THREE.Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5)
      .normalize()
      .multiplyScalar(R * (0.35 + rand() * 0.3));
    pts.push(v);
  }

  const seen = new Set<string>();
  const base: number[] = [];
  pts.forEach((p, i) => {
    const near = pts
      .map((q, j) => ({ j, d: p.distanceToSquared(q) }))
      .filter((o) => o.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 2);
    near.forEach(({ j }) => {
      const key = i < j ? `${i}-${j}` : `${j}-${i}`;
      if (seen.has(key)) return;
      seen.add(key);
      base.push(p.x, p.y, p.z, pts[j].x, pts[j].y, pts[j].z);
    });
  });

  const catLines = CATEGORY_POSITIONS.map((c) => {
    const cv = new THREE.Vector3(...c);
    const arr: number[] = [0, 0, 0, ...c]; // spoke to the core
    pts
      .map((q) => ({ q, d: cv.distanceToSquared(q) }))
      .sort((a, b) => a.d - b.d)
      .slice(0, 7)
      .forEach(({ q }) => arr.push(...c, q.x, q.y, q.z));
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(arr, 3));
    return g;
  });

  const baseGeo = new THREE.BufferGeometry();
  baseGeo.setAttribute("position", new THREE.Float32BufferAttribute(base, 3));
  return { pts, baseGeo, catLines };
}

const easeOut = (t: number) => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 3);

function Sculpture({
  selected,
  onSelect,
  reduced,
  density,
  active,
}: {
  active: boolean;
  selected: number;
  onSelect: (i: number) => void;
  reduced: boolean;
  density: number;
}) {
  const group = useRef<THREE.Group>(null);
  const inst = useRef<THREE.InstancedMesh>(null);
  const cats = useRef<(THREE.Mesh | null)[]>([]);
  const catLineMats = useRef<(THREE.LineBasicMaterial | null)[]>([]);
  const baseMat = useRef<THREE.LineBasicMaterial>(null);
  const start = useRef<number | null>(null);
  const assembled = useRef(false);
  const tilt = useRef({ x: 0, y: 0 });
  const spin = useRef(0);
  const invalidate = useThree((s) => s.invalidate);

  const net = useMemo(() => buildNetwork(density), [density]);
  const nodeGeo = useMemo(() => new THREE.IcosahedronGeometry(1, 1), []);
  const catGeo = useMemo(() => new THREE.IcosahedronGeometry(1, 3), []);
  useEffect(
    () => () => {
      net.baseGeo.dispose();
      net.catLines.forEach((g) => g.dispose());
      nodeGeo.dispose();
      catGeo.dispose();
    },
    [net, nodeGeo, catGeo],
  );
  useEffect(() => invalidate(), [selected, reduced, invalidate]);

  const tmp = useMemo(() => new THREE.Object3D(), []);

  useFrame(({ clock, pointer }, dt) => {
    const g = group.current;
    if (!g) return;
    // Hold the assembly until the scene is actually on screen.
    if (start.current === null && (active || reduced)) start.current = clock.elapsedTime;
    const t = start.current === null ? 0 : clock.elapsedTime - start.current;
    const p = reduced ? 1 : easeOut(t / 1.6);

    // Assemble: nodes travel out from the core, lines fade in behind them.
    if (inst.current && (!assembled.current || reduced)) {
      net.pts.forEach((pt, i) => {
        const local = reduced ? 1 : easeOut((t - (i / net.pts.length) * 0.6) / 1.0);
        tmp.position.copy(pt).multiplyScalar(local);
        tmp.scale.setScalar(0.035 * (0.4 + 0.6 * local));
        tmp.updateMatrix();
        inst.current!.setMatrixAt(i, tmp.matrix);
      });
      inst.current.instanceMatrix.needsUpdate = true;
      if (p >= 1) assembled.current = true;
    }
    if (baseMat.current) baseMat.current.opacity = 0.16 * easeOut((p - 0.35) / 0.65);

    const k = 1 - Math.exp(-Math.min(dt, 0.05) * 3);
    if (!reduced) {
      spin.current += Math.min(dt, 0.05) * 0.12;
      tilt.current.x += (pointer.y * 0.25 - tilt.current.x) * k;
      tilt.current.y += (pointer.x * 0.45 - tilt.current.y) * k;
    }
    g.rotation.set(0.35 + tilt.current.x, -0.6 + spin.current + tilt.current.y, 0);
    g.scale.setScalar(0.55 + 0.45 * p);

    cats.current.forEach((m, i) => {
      if (!m) return;
      const on = i === selected;
      const target = (on ? 0.15 : 0.085) * (on && !reduced ? 1 + Math.sin(clock.elapsedTime * 3) * 0.12 : 1);
      const s = m.scale.x + (target * p - m.scale.x) * (reduced ? 1 : 0.15);
      m.scale.setScalar(s);
      const mat = m.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = on ? 1.4 : 0.35;
    });
    catLineMats.current.forEach((mat, i) => {
      if (!mat) return;
      const target = (i === selected ? 0.85 : 0.14) * easeOut((p - 0.4) / 0.6);
      mat.opacity += (target - mat.opacity) * (reduced ? 1 : 0.12);
    });
  });

  return (
    <group ref={group}>
      <lineSegments geometry={net.baseGeo}>
        <lineBasicMaterial ref={baseMat} color="#F5EFE5" transparent opacity={0} depthWrite={false} />
      </lineSegments>
      {net.catLines.map((geo, i) => (
        <lineSegments key={i} geometry={geo}>
          <lineBasicMaterial
            ref={(m) => {
              catLineMats.current[i] = m;
            }}
            color={i === selected ? "#ff9da1" : "#c4474e"}
            transparent
            opacity={0}
            depthWrite={false}
          />
        </lineSegments>
      ))}
      <instancedMesh ref={inst} args={[nodeGeo, undefined, net.pts.length]}>
        <meshStandardMaterial color="#F5EFE5" emissive="#F5EFE5" emissiveIntensity={0.35} roughness={0.6} />
      </instancedMesh>
      <mesh geometry={catGeo} scale={0.12}>
        <meshStandardMaterial color="#791D22" emissive="#c4474e" emissiveIntensity={0.9} />
      </mesh>
      {CATEGORY_POSITIONS.map((pos, i) => (
        <mesh
          key={i}
          ref={(m) => {
            cats.current[i] = m;
          }}
          position={pos}
          geometry={catGeo}
          scale={0.0001}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(i);
          }}
          onPointerOver={() => (document.body.style.cursor = "pointer")}
          onPointerOut={() => (document.body.style.cursor = "")}
        >
          <meshStandardMaterial
            color={i === selected ? "#e2676d" : "#9b2d33"}
            emissive={i === selected ? "#ff7c82" : "#791D22"}
            roughness={0.35}
          />
        </mesh>
      ))}
    </group>
  );
}

export function NeuralNetworkCanvas({
  active,
  onLost,
  reduced,
  selected,
  onSelect,
  compact,
}: CanvasRenderProps & {
  reduced: boolean;
  selected: number;
  onSelect: (i: number) => void;
  compact: boolean;
}) {
  useEffect(() => () => {
    document.body.style.cursor = "";
  }, []);
  return (
    <Canvas
      frameloop={frameloopFor(active, reduced, compact)}
      dpr={[1, compact ? 1.5 : 2]}
      gl={{ alpha: true, antialias: true }}
      camera={{ position: [0, 0, 5.4], fov: 42 }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          onLost();
        });
      }}
    >
      <FrameCap fps={30} enabled={compact && active && !reduced} />
      <ambientLight intensity={0.7} />
      <pointLight position={[3, 3, 4]} intensity={30} color="#ffe9dc" />
      <pointLight position={[-3, -2, 2]} intensity={14} color="#c4474e" />
      <Sculpture active={active} selected={selected} onSelect={onSelect} reduced={reduced} density={compact ? 48 : 80} />
    </Canvas>
  );
}
