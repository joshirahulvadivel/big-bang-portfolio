"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { globe } from "@/content/site";
import { latLngToXYZ } from "@/lib/shapes";
import { scrollState } from "@/lib/store";

const WARM = "#f2c27a";
const COOL = "#9db4e0";

const v3 = (lat: number, lng: number, r = 1.004) => new THREE.Vector3(...latLngToXYZ(lat, lng, r));

/** The markers belong to the final chapter, "Now", and clear away for the closing call to action. */
const globeVisibility = () => THREE.MathUtils.smoothstep(scrollState.story, 5.75, 6.0) * (1 - THREE.MathUtils.smoothstep(scrollState.tail, 0.05, 0.35));

function Marker({ at, color, animate }: { at: THREE.Vector3; color: string; animate: boolean }) {
  const ring = useRef<THREE.Mesh>(null);
  const dot = useRef<THREE.Mesh>(null);
  const quaternion = useMemo(
    () => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), at.clone().normalize()),
    [at],
  );

  useFrame(({ clock }) => {
    const vis = globeVisibility();
    if (ring.current) {
      const t = animate ? (clock.elapsedTime * 0.7) % 1 : 0.3;
      ring.current.scale.setScalar(1 + t * 2.4);
      (ring.current.material as THREE.MeshBasicMaterial).opacity = 0.7 * (1 - t) * vis;
    }
    if (dot.current) (dot.current.material as THREE.MeshBasicMaterial).opacity = vis;
  });

  return (
    <group position={at} quaternion={quaternion}>
      <mesh ref={dot}>
        <circleGeometry args={[0.012, 24]} />
        <meshBasicMaterial color={color} transparent toneMapped={false} />
      </mesh>
      <mesh ref={ring}>
        <ringGeometry args={[0.016, 0.021, 40]} />
        <meshBasicMaterial color={color} transparent side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
    </group>
  );
}

export default function GlobeDetails({ animate }: { animate: boolean }) {
  const home = useMemo(() => v3(globe.home.lat, globe.home.lng), []);
  const links = useMemo(() => globe.links.map((l) => v3(l.lat, l.lng)), []);
  return (
    <group>
      <Marker at={home} color={WARM} animate={animate} />
      {globe.links.map((l, i) => (
        <Marker key={l.name} at={links[i]} color={COOL} animate={animate} />
      ))}
    </group>
  );
}
