import React from "react";
import * as THREE from "three";
export const P = "#f87171",
  N = "#9aaec9",
  E = "#60eafa",
  G = "#54e1ab",
  V = "#a68aff",
  Y = "#ffcc77";
export const sphere = (r) => [r, 32, 24];
export function Ball({
  at = [0, 0, 0],
  r = 0.24,
  color = E,
  glow = 0,
  opacity = 1,
  ...events
}) {
  return (
    <mesh position={at} castShadow receiveShadow {...events}>
      <sphereGeometry args={sphere(r)} />
      <meshPhysicalMaterial
        color={color}
        roughness={0.24}
        metalness={0.08}
        clearcoat={0.75}
        clearcoatRoughness={0.19}
        emissive={color}
        emissiveIntensity={glow}
        transparent={opacity < 1}
        opacity={opacity}
      />
    </mesh>
  );
}
export function Cube({
  at = [0, 0, 0],
  size = [1, 1, 1],
  color = E,
  opacity = 1,
}) {
  return (
    <mesh position={at} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial
        color={color}
        metalness={0.22}
        roughness={0.32}
        transparent={opacity < 1}
        opacity={opacity}
      />
    </mesh>
  );
}
export function Tube({ from, to, r = 0.06, color = "#7996aa" }) {
  const a = new THREE.Vector3(...from),
    b = new THREE.Vector3(...to),
    d = b.clone().sub(a);
  return (
    <mesh
      position={a.clone().add(b).multiplyScalar(0.5)}
      quaternion={new THREE.Quaternion().setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        d.clone().normalize(),
      )}
    >
      <cylinderGeometry args={[r, r, d.length(), 20]} />
      <meshStandardMaterial color={color} metalness={0.5} roughness={0.28} />
    </mesh>
  );
}
export function Ring({
  radius = 1,
  rotation = [Math.PI / 2, 0, 0],
  color = E,
  opacity = 0.45,
}) {
  return (
    <mesh rotation={rotation}>
      <torusGeometry args={[radius, 0.013, 10, 128]} />
      <meshBasicMaterial color={color} transparent opacity={opacity} />
    </mesh>
  );
}
