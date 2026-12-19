"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { frameloopFor, type CanvasRenderProps } from "./CanvasShell";
import { FrameCap } from "./FrameCap";

const BURGUNDY = new THREE.Color("#791D22");
const BURGUNDY_DEEP = new THREE.Color("#531216");
const ROSE = new THREE.Color("#b8474c");

/** Normalised pointer (-1..1) relative to the window, shared by hero scenes. */
const pointer = { x: 0, y: 0, tx: 0, ty: 0, inside: false };
let pointerUsers = 0;
function onPointer(e: PointerEvent) {
  if (e.pointerType !== "mouse") return;
  pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
  pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
  pointer.inside = true;
}
function onLeave() {
  pointer.tx = 0;
  pointer.ty = 0;
  pointer.inside = false;
}
function usePointer() {
  useEffect(() => {
    if (pointerUsers++ === 0) {
      window.addEventListener("pointermove", onPointer, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
    }
    return () => {
      if (--pointerUsers === 0) {
        window.removeEventListener("pointermove", onPointer);
        document.documentElement.removeEventListener("pointerleave", onLeave);
      }
    };
  }, []);
}
let lastStep = 0;
/** Ease the shared pointer toward its target; safe to call from several canvases per frame. */
function stepPointer() {
  const now = performance.now();
  const dt = Math.min((now - lastStep) / 1000, 0.05);
  lastStep = now;
  const k = 1 - Math.exp(-dt * 4);
  pointer.x += (pointer.tx - pointer.x) * k;
  pointer.y += (pointer.ty - pointer.y) * k;
}

const easeOut = (t: number) => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 3);

function archShape(w: number, h: number, inset = 0) {
  // Rectangle with a semicircular head: the architectural portal motif.
  const r = w / 2 - inset;
  const bottom = -h / 2 + inset;
  const springLine = h / 2 - w / 2;
  const s = new THREE.Shape();
  s.moveTo(-r, bottom);
  s.lineTo(r, bottom);
  s.lineTo(r, springLine);
  s.absarc(0, springLine, r, 0, Math.PI, false);
  s.lineTo(-r, bottom);
  return s;
}

type PieceProps = {
  geometry: THREE.BufferGeometry;
  color: THREE.Color;
  opacity: number;
  position: [number, number, number];
  rotation: [number, number, number];
  depth: number; // parallax weight
  delay: number;
  drift: number;
  reduced: boolean;
  edges?: boolean;
};

function Piece({
  geometry,
  color,
  opacity,
  position,
  rotation,
  depth,
  delay,
  drift,
  reduced,
  edges = true,
}: PieceProps) {
  const ref = useRef<THREE.Group>(null);
  const start = useRef<number | null>(null);
  const edgeGeo = useMemo(
    () => (edges ? new THREE.EdgesGeometry(geometry, 20) : null),
    [geometry, edges],
  );
  useEffect(() => () => edgeGeo?.dispose(), [edgeGeo]);

  useFrame(({ clock }) => {
    const g = ref.current;
    if (!g) return;
    if (start.current === null) start.current = clock.elapsedTime;
    const t = clock.elapsedTime - start.current;
    const p = reduced ? 1 : easeOut((t - delay) / 1.1);
    const idle = reduced ? 0 : t;
    // Assemble: rise from below and settle from a slight twist.
    g.position.set(
      position[0] + pointer.x * depth * 0.22,
      position[1] - (1 - p) * 2.2 + Math.sin(idle * 0.5 + drift) * 0.05 - pointer.y * depth * 0.14,
      position[2],
    );
    g.rotation.set(
      rotation[0] + (1 - p) * 0.4 + Math.sin(idle * 0.3 + drift) * 0.03 + pointer.y * 0.05 * depth,
      rotation[1] + Math.sin(idle * 0.25 + drift) * 0.06 + pointer.x * 0.08 * depth,
      rotation[2] - (1 - p) * 0.25,
    );
    g.scale.setScalar(0.85 + 0.15 * p);
    const mat = (g.children[0] as THREE.Mesh).material as THREE.MeshStandardMaterial;
    mat.opacity = opacity * p;
    if (g.children[1]) {
      ((g.children[1] as THREE.LineSegments).material as THREE.LineBasicMaterial).opacity = 0.55 * p;
    }
  });

  return (
    <group ref={ref}>
      <mesh geometry={geometry} renderOrder={1}>
        <meshStandardMaterial
          color={color}
          emissive={BURGUNDY_DEEP}
          emissiveIntensity={0.25}
          roughness={0.35}
          metalness={0.05}
          transparent
          opacity={0}
          depthWrite={false}
          side={THREE.DoubleSide}
          flatShading
        />
      </mesh>
      {edgeGeo && (
        <lineSegments geometry={edgeGeo} renderOrder={2}>
          <lineBasicMaterial color={ROSE} transparent opacity={0} />
        </lineSegments>
      )}
    </group>
  );
}

function Slabs({ reduced, compact }: { reduced: boolean; compact: boolean }) {
  const geos = useMemo(() => {
    const extrude = (shape: THREE.Shape, depth: number) =>
      new THREE.ExtrudeGeometry(shape, {
        depth,
        bevelEnabled: false,
        curveSegments: 28,
      }).translate(0, 0, -depth / 2);
    const portal = extrude(archShape(3.2, 5.6), 0.14);
    const frameShape = archShape(3.9, 6.3);
    frameShape.holes.push(archShape(3.9, 6.3, 0.22));
    const frame = extrude(frameShape, 0.1);
    const slabTall = new THREE.BoxGeometry(0.9, 5.2, 0.12);
    const prism = new THREE.CylinderGeometry(0.55, 0.55, 3.4, 3, 1);
    const wedge = new THREE.CylinderGeometry(0.42, 0.42, 2.4, 4, 1);
    return { portal, frame, slabTall, prism, wedge };
  }, []);
  useEffect(() => () => Object.values(geos).forEach((g) => g.dispose()), [geos]);

  const spread = compact ? 0.72 : 1;
  return (
    <group position={[0, -0.25, 0]}>
      <Piece geometry={geos.frame} color={BURGUNDY} opacity={0.5} position={[0.35 * spread, 0.25, -1.4]} rotation={[0, -0.32, 0.03]} depth={1.4} delay={0.05} drift={1.2} reduced={reduced} />
      <Piece geometry={geos.portal} color={BURGUNDY} opacity={0.62} position={[0, 0, -0.6]} rotation={[0, 0.18, 0]} depth={1} delay={0} drift={0} reduced={reduced} />
      <Piece geometry={geos.slabTall} color={BURGUNDY_DEEP} opacity={0.55} position={[-2.45 * spread, -0.3, -0.2]} rotation={[0, 0.55, -0.1]} depth={1.8} delay={0.12} drift={2.1} reduced={reduced} />
      <Piece geometry={geos.prism} color={BURGUNDY} opacity={0.5} position={[2.35 * spread, -0.9, 0.1]} rotation={[0.2, 0.4, 0.22]} depth={2} delay={0.18} drift={3.3} reduced={reduced} />
      {!compact && (
        <Piece geometry={geos.wedge} color={ROSE} opacity={0.35} position={[-1.9, 1.95, -1.9]} rotation={[0.5, 0.2, 0.9]} depth={2.4} delay={0.24} drift={4.4} reduced={reduced} />
      )}
    </group>
  );
}

function FrameDriver({ reduced }: { reduced: boolean }) {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    invalidate();
  }, [reduced, invalidate]);
  useFrame(() => {
    if (!reduced) stepPointer();
  });
  return null;
}

function useLossHandler(onLost: () => void) {
  return ({ gl }: { gl: THREE.WebGLRenderer }) => {
    gl.domElement.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      onLost();
    });
  };
}

export function HeroSlabsCanvas({
  active,
  onLost,
  reduced,
  compact,
}: CanvasRenderProps & { reduced: boolean; compact: boolean }) {
  usePointer();
  const onCreated = useLossHandler(onLost);
  return (
    <Canvas
      frameloop={frameloopFor(active, reduced, compact)}
      dpr={[1, compact ? 1.5 : 2]}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 9.5], fov: 36 }}
      onCreated={onCreated}
    >
      <FrameCap fps={30} enabled={compact && active && !reduced} />
      <ambientLight intensity={1.1} />
      <directionalLight position={[-4, 6, 5]} intensity={1.6} color="#fff3e6" />
      <directionalLight position={[5, -2, 3]} intensity={0.6} color="#ffd6d0" />
      <Slabs reduced={reduced} compact={compact} />
      <FrameDriver reduced={reduced} />
    </Canvas>
  );
}

/* ------------------------------------------------------------------ */
/* Hero neural panel: 7 connected nodes, breathing, pointer tilt.      */
/* ------------------------------------------------------------------ */

const PANEL_NODES: [number, number, number][] = [
  [0, 0, 0],
  [1.25, 0.65, 0.35],
  [-1.15, 0.85, -0.25],
  [-0.95, -0.95, 0.55],
  [1.05, -0.85, -0.45],
  [0.15, 1.45, 0.6],
  [0.25, -1.5, -0.2],
];
const PANEL_EDGES: [number, number][] = [
  [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6],
  [1, 5], [2, 5], [3, 6], [4, 6], [1, 4], [2, 3],
];

function PanelNetwork({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const nodes = useRef<(THREE.Mesh | null)[]>([]);
  const lineGeo = useMemo(() => {
    const pts: number[] = [];
    PANEL_EDGES.forEach(([a, b]) => pts.push(...PANEL_NODES[a], ...PANEL_NODES[b]));
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    return g;
  }, []);
  const sphere = useMemo(() => new THREE.IcosahedronGeometry(1, 2), []);
  useEffect(() => () => {
    lineGeo.dispose();
    sphere.dispose();
  }, [lineGeo, sphere]);

  useFrame(({ clock }) => {
    const g = group.current;
    if (!g) return;
    const t = reduced ? 0 : clock.elapsedTime;
    g.rotation.y = t * 0.25 + pointer.x * 0.5;
    g.rotation.x = 0.25 + pointer.y * 0.35;
    const breathe = 1 + Math.sin(t * 1.4) * 0.04;
    g.scale.setScalar(breathe);
    nodes.current.forEach((m, i) => {
      if (!m) return;
      const pulse = i === 0 ? 1 + Math.sin(t * 2.2) * 0.18 : 1 + Math.sin(t * 1.6 + i) * 0.08;
      m.scale.setScalar((i === 0 ? 0.2 : 0.11) * pulse);
    });
  });

  return (
    <group ref={group}>
      <lineSegments geometry={lineGeo}>
        <lineBasicMaterial color="#791D22" transparent opacity={0.45} />
      </lineSegments>
      {PANEL_NODES.map((p, i) => (
        <mesh
          key={i}
          ref={(m) => {
            nodes.current[i] = m;
          }}
          position={p}
          geometry={sphere}
        >
          <meshStandardMaterial
            color={i === 0 ? "#791D22" : i % 3 === 0 ? "#b8474c" : "#531216"}
            emissive={i === 0 ? "#b8474c" : "#2a0a0c"}
            emissiveIntensity={i === 0 ? 0.6 : 0.2}
            roughness={0.4}
          />
        </mesh>
      ))}
    </group>
  );
}

export function HeroNeuralCanvas({
  active,
  onLost,
  reduced,
  compact,
}: CanvasRenderProps & { reduced: boolean; compact: boolean }) {
  usePointer();
  const onCreated = useLossHandler(onLost);
  return (
    <Canvas
      frameloop={frameloopFor(active, reduced, compact)}
      dpr={[1, compact ? 1.5 : 2]}
      gl={{ alpha: true, antialias: true }}
      camera={{ position: [0, 0, 5.2], fov: 40 }}
      onCreated={onCreated}
    >
      <FrameCap fps={30} enabled={compact && active && !reduced} />
      <ambientLight intensity={0.9} />
      <directionalLight position={[3, 4, 5]} intensity={1.4} />
      <PanelNetwork reduced={reduced} />
      <FrameDriver reduced={reduced} />
    </Canvas>
  );
}
