"use client";

import { useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { RoundedBox, Text } from "@react-three/drei";
import * as THREE from "three";
import { projects } from "@/content/site";
import { scrollState, scrollToY, useUi } from "@/lib/store";

const SANS = "/fonts/inter-latin-400-normal.woff";
const SANS_MED = "/fonts/inter-latin-500-normal.woff";
const SERIF = "/fonts/instrument-serif-latin-400-normal.woff";

const W = 2.5;
const H = 1.8;
const RADIUS = 4.2;
const STEP = 0.72; // radians between panels
const PAD = 0.14;
const GOLD = new THREE.Color(2.2, 1.6, 0.9); // over 1 so bloom lifts it into a glow

/** Text drawn on its front face only, so panels turned away never show it mirrored through the glass. */
function useFrontMaterial() {
  return useMemo(() => new THREE.MeshBasicMaterial({ side: THREE.FrontSide }), []);
}

/** Rounded-rectangle outline centred on the origin. */
function outline(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false);
  s.lineTo(x + w, y + h - r);
  s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false);
  s.lineTo(x + r, y + h);
  s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(x, y + r);
  s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false);
  return new THREE.BufferGeometry().setFromPoints(s.getPoints(8));
}

type Synced = { textRenderInfo?: { blockBounds: number[] } };
const blockSize = (t: Synced) => {
  const b = t.textRenderInfo?.blockBounds;
  return b ? { w: b[2] - b[0], h: b[3] - b[1] } : null;
};

/** One row of tag pills, laid out from their measured widths. */
function Tags({ tags, material }: { tags: string[]; material: THREE.Material }) {
  const [widths, setWidths] = useState<number[]>(() => tags.map(() => 0));
  const gap = 0.05;
  const padX = 0.06;
  const pillH = 0.12;
  const shapes = useMemo(() => widths.map((w) => (w > 0 ? outline(w + padX * 2, pillH, pillH / 2) : null)), [widths]);
  let x = 0;
  return (
    <group>
      {tags.map((t, i) => {
        const w = widths[i] + padX * 2;
        const left = x;
        x += w + gap;
        return (
          <group key={t} position={[left, 0, 0]} visible={widths[i] > 0}>
            {shapes[i] && (
              <lineLoop geometry={shapes[i]} position={[w / 2, pillH / 2, 0]}>
                <lineBasicMaterial color="#f2c27a" transparent opacity={0.45} />
              </lineLoop>
            )}
            <Text
              font={SANS_MED}
              fontSize={0.05}
              letterSpacing={0.04}
              color="#f2c27a"
              anchorX="left"
              anchorY="middle"
              position={[padX, pillH / 2, 0.001]}
              material={material}
              onSync={(m: Synced) => {
                const size = blockSize(m);
                if (size) setWidths((cur) => (Math.abs(cur[i] - size.w) < 1e-4 ? cur : cur.map((v, j) => (j === i ? size.w : v))));
              }}
            >
              {t}
            </Text>
          </group>
        );
      })}
    </group>
  );
}

function Panel({ index }: { index: number }) {
  const project = projects[index];
  const ref = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);
  const rule = useRef<THREE.MeshBasicMaterial>(null);
  const edge = useRef<THREE.LineBasicMaterial>(null);
  const glass = useRef<THREE.MeshPhysicalMaterial>(null);
  const [hovered, setHovered] = useState(false);
  const [titleH, setTitleH] = useState(0.18);
  const openProject = useUi((s) => s.openProject);
  const setCursorLabel = useUi((s) => s.setCursorLabel);
  const front = useFrontMaterial();
  const frame = useMemo(() => outline(W - 0.012, H - 0.012, 0.05), []);

  const angle = () => index * STEP - scrollState.work * (projects.length - 1) * STEP;
  const isFront = () => Math.abs(angle()) < STEP / 2;

  useFrame((_, delta) => {
    if (!ref.current || !inner.current) return;
    const a = angle();
    ref.current.position.set(Math.sin(a) * RADIUS, 0, Math.cos(a) * RADIUS - RADIUS);
    ref.current.rotation.y = a;
    // only the front panel and its two neighbours; further ones would show their gold lines through the glass from behind
    ref.current.visible = Math.abs(a) < 1.1;
    const lift = hovered ? 1 : 0;
    inner.current.position.z = THREE.MathUtils.damp(inner.current.position.z, lift * 0.18, 6, delta);
    inner.current.scale.setScalar(THREE.MathUtils.damp(inner.current.scale.x, 1 + lift * 0.03, 6, delta));
    const focus = 1 - Math.min(Math.abs(a) / STEP, 1);
    if (rule.current) rule.current.opacity = THREE.MathUtils.damp(rule.current.opacity, 0.25 + focus * 0.75 + lift * 0.3, 6, delta);
    if (edge.current) edge.current.opacity = THREE.MathUtils.damp(edge.current.opacity, 0.08 + focus * 0.7 + lift * 0.2, 6, delta);
    if (glass.current) glass.current.opacity = THREE.MathUtils.damp(glass.current.opacity, 0.32 + focus * 0.2, 6, delta);
  });

  const titleY = -0.3;
  const summaryY = titleY - titleH - 0.08;

  return (
    <group ref={ref}>
      <group
        ref={inner}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          setCursorLabel(isFront() ? "Open" : "View");
        }}
        onPointerOut={() => {
          setHovered(false);
          setCursorLabel(null);
        }}
        onClick={(e) => {
          e.stopPropagation();
          setCursorLabel(null);
          if (isFront()) openProject(index);
          else scrollToY(scrollState.workTargets[index]);
        }}
      >
        {/* frosted glass: tinted, translucent, catching a little light on its clearcoat */}
        <RoundedBox args={[W, H, 0.03]} radius={0.05} smoothness={4}>
          <meshPhysicalMaterial
            ref={glass}
            color="#2a3040"
            roughness={0.25}
            metalness={0.05}
            clearcoat={1}
            clearcoatRoughness={0.2}
            envMapIntensity={0.6}
            sheen={0.6}
            sheenColor="#f2c27a"
            transparent
            opacity={0.4}
            depthWrite={false}
          />
        </RoundedBox>
        {/* glowing gold edge, brightest on the front panel */}
        <lineLoop geometry={frame} position={[0, 0, 0.017]}>
          <lineBasicMaterial ref={edge} color={GOLD} toneMapped={false} transparent opacity={0.1} />
        </lineLoop>
        <group position={[-W / 2 + PAD, H / 2 - PAD, 0.02]}>
          {/* number and accent rule on one line */}
          <Text font={SANS_MED} fontSize={0.07} color="#f2c27a" anchorX="left" anchorY="middle" position={[0, -0.04, 0]} material={front}>
            {String(index + 1).padStart(2, "0")}
          </Text>
          <mesh position={[0.36, -0.04, 0]}>
            <planeGeometry args={[0.36, 0.006]} />
            <meshBasicMaterial ref={rule} color={GOLD} toneMapped={false} transparent side={THREE.FrontSide} />
          </mesh>
          <Text font={SANS_MED} fontSize={0.058} letterSpacing={0.18} color="#9aa0ad" anchorX="left" anchorY="top" position={[0, -0.2, 0]} material={front}>
            {project.client.toUpperCase()}
          </Text>
          <Text
            font={SERIF}
            fontSize={0.17}
            color="#f6f2eb"
            anchorX="left"
            anchorY="top"
            maxWidth={W - PAD * 2}
            lineHeight={1.05}
            position={[0, titleY, 0]}
            material={front}
            onSync={(m: Synced) => {
              const size = blockSize(m);
              if (size && Math.abs(size.h - titleH) > 1e-4) setTitleH(size.h);
            }}
          >
            {project.name}
          </Text>
          <Text font={SANS} fontSize={0.068} color="#b4b9c4" anchorX="left" anchorY="top" maxWidth={W - PAD * 2 - 0.05} lineHeight={1.45} position={[0, summaryY, 0]} material={front}>
            {project.summary}
          </Text>
          <group position={[0, -H + PAD * 2 + 0.2, 0]}>
            <Tags tags={project.tags} material={front} />
          </group>
          <Text font={SANS_MED} fontSize={0.058} color="#f1ede6" anchorX="left" anchorY="bottom" position={[0, -H + PAD * 2, 0]} material={front}>
            {project.role}
          </Text>
          <Text font={SANS_MED} fontSize={0.058} color="#f2c27a" anchorX="right" anchorY="bottom" position={[W - PAD * 2, -H + PAD * 2, 0]} material={front}>
            {"Open case  →"}
          </Text>
        </group>
      </group>
    </group>
  );
}

/**
 * Curved carousel of project panels, carried in front of the camera while the work section is pinned.
 * Scroll turns it; the front panel opens the case study.
 */
export default function WorkGallery() {
  const { camera } = useThree();
  const rig = useRef<THREE.Group>(null);
  const group = useRef<THREE.Group>(null);
  const active = useUi((s) => s.activeProject);

  useFrame((_, delta) => {
    const r = rig.current;
    const g = group.current;
    if (!r || !g) return;
    r.position.copy(camera.position);
    r.quaternion.copy(camera.quaternion);
    const vis = scrollState.workVis;
    const e = vis * vis * (3 - 2 * vis);
    r.visible = e > 0.01;
    // arrive from below, leave upward with the page
    g.position.y = (1 - e) * (scrollState.work >= 1 ? 2.4 : -2.4);
    g.position.z = THREE.MathUtils.damp(g.position.z, active !== null ? -7.2 : -5.6, 4, delta);
    g.scale.setScalar(0.85 + e * 0.15);
  });

  return (
    <group ref={rig}>
      <group ref={group} position={[0, -2.4, -5.6]}>
        {projects.map((p, i) => (
          <Panel key={p.name} index={i} />
        ))}
      </group>
    </group>
  );
}
