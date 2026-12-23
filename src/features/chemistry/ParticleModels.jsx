import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Ball, Tube, Cube } from "../../components/three/primitives.jsx";
import { Line } from "@react-three/drei";
import { interaction, phaseStops, waterPhase } from "./chemistryModel.js";

const dummy = new THREE.Object3D();
const rotation = new THREE.Euler();
const offset = new THREE.Vector3();
const center = new THREE.Vector3();
function wall(x, v, bound, t) {
  const period = 4 * bound;
  const u = (((x + v * t + bound) % period) + period) % period;
  return u < 2 * bound ? u - bound : 3 * bound - u;
}
export function Chamber({ bounds = [2.45, 1.8, 1.6], lid = true }) {
  const [x, y, z] = bounds;
  const vertices = [
    [-x, -y, -z],
    [x, -y, -z],
    [x, -y, z],
    [-x, -y, z],
    [-x, y, -z],
    [x, y, -z],
    [x, y, z],
    [-x, y, z],
  ];
  return (
    <group>
      <mesh>
        <boxGeometry args={[2 * x, 2 * y, 2 * z]} />
        <meshPhysicalMaterial
          color="#9bdbff"
          transparent
          opacity={0.055}
          roughness={0.12}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>
      {[
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 0],
        [0, 4],
        [1, 5],
        [2, 6],
        [3, 7],
        ...(lid
          ? [
              [4, 5],
              [5, 6],
              [6, 7],
              [7, 4],
            ]
          : []),
      ].map(([a, b], i) => (
        <Tube
          key={i}
          from={vertices[a]}
          to={vertices[b]}
          r={0.018}
          color="#57788e"
        />
      ))}
      <Cube
        at={[0, -y - 0.12, 0]}
        size={[2 * x + 0.18, 0.22, 2 * z + 0.18]}
        color="#2b4763"
      />
    </group>
  );
}
// Render 60 representative particles. Phase-dependent kinematics are
// deliberately qualitative; this is not molecular dynamics or a real-time fluid solver.
export function WaterParticles({ state, paused }) {
  const oxy = useRef(),
    hyd = useRef(),
    t = useRef(0);
  const count = 60;
  const previous = useRef(
    Array.from({ length: count }, () => new THREE.Vector3()),
  );
  const ready = useRef(false);
  const random = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const n = (j) =>
          (((Math.sin((i + 1) * 12.9898 + j * 78.233) * 43758.5453) % 1) + 1) %
          1;
        return [n(1), n(2), n(3), n(4), n(5), n(6)];
      }),
    [],
  );
  useFrame((_, delta) => {
    if (!oxy.current || !hyd.current) return;
    if (!paused) t.current += Math.min(0.07, delta);
    const time = t.current,
      speed = Math.sqrt((state.temperature + 273.15) / 273.15);
    for (let i = 0; i < count; i++) {
      const [a, b, c, d, e, f] = random[i];
      const p = i / count;
      const solid = p < state.solid,
        liquid = !solid && p < state.solid + state.liquid;
      if (solid) {
        center.set(
          ((i % 5) - 2) * 0.53,
          -1.28 + (Math.floor(i / 5) % 4) * 0.52,
          (Math.floor(i / 20) - 1) * 0.62,
        );
        const jitter = 0.028 * speed;
        center.x += jitter * Math.sin(time * 9 + i);
        center.y += jitter * Math.sin(time * 10 + i * 0.4);
        center.z += jitter * Math.cos(time * 7 + i * 2);
      } else if (liquid) {
        center.set(
          wall((a - 0.5) * 3.7, (d - 0.5) * 0.7 * speed, 2.03, time),
          -1.38 + 0.9 * (Math.sin(time * 0.8 * speed + i * 2.1) * 0.5 + 0.5),
          wall((c - 0.5) * 2.2, (e - 0.5) * 0.55 * speed, 1.3, time),
        );
      } else {
        center.set(
          wall((a - 0.5) * 4, (d - 0.5) * 3.5 * speed, 2.18, time),
          wall((b - 0.5) * 3, (e - 0.5) * 3.5 * speed, 1.6, time),
          wall((c - 0.5) * 2.6, (f - 0.5) * 3.5 * speed, 1.4, time),
        );
      }
      if (!ready.current) previous.current[i].copy(center);
      else
        previous.current[i].lerp(
          center,
          1 - Math.exp(-Math.min(delta, 0.07) * 10),
        );
      center.copy(previous.current[i]);
      rotation.set(
        i + time * (solid ? 0.08 : 0.5),
        i * 0.7 + time * (solid ? 0.03 : 0.65),
        i * 0.3,
      );
      dummy.position.copy(center);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      oxy.current.setMatrixAt(i, dummy.matrix);
      for (let j = 0; j < 2; j++) {
        offset
          .set(j === 0 ? -0.135 : 0.135, 0.102, 0)
          .applyEuler(rotation)
          .add(center);
        dummy.position.copy(offset);
        dummy.updateMatrix();
        hyd.current.setMatrixAt(i * 2 + j, dummy.matrix);
      }
    }
    ready.current = true;
    oxy.current.instanceMatrix.needsUpdate = true;
    hyd.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <>
      <Chamber />
      <instancedMesh ref={oxy} args={[null, null, count]} frustumCulled={false}>
        <sphereGeometry args={[0.118, 20, 14]} />
        <meshPhysicalMaterial
          clearcoat={0.65}
          color="#ff766d"
          roughness={0.25}
          metalness={0.08}
        />
      </instancedMesh>
      <instancedMesh
        ref={hyd}
        args={[null, null, count * 2]}
        frustumCulled={false}
      >
        <sphereGeometry args={[0.073, 16, 12]} />
        <meshPhysicalMaterial
          color="#f5f9ff"
          clearcoat={0.6}
          roughness={0.24}
        />
      </instancedMesh>
    </>
  );
}
export function GasParticles({ volume, kelvin, moles, paused }) {
  const mesh = useRef(),
    t = useRef(0);
  const half = 1 + volume / 20,
    n = Math.round(moles * 90);
  useFrame((_, delta) => {
    if (!mesh.current) return;
    if (!paused) t.current += Math.min(delta, 0.07);
    const speed = Math.sqrt(kelvin / 300) * 1.4;
    for (let i = 0; i < n; i++) {
      const a = Math.sin(i * 53.21),
        b = Math.cos(i * 79.2),
        c = Math.sin(i * 11.54);
      dummy.position.set(
        wall(a * half * 0.8, Math.sin(i * 24) * speed, half - 0.12, t.current),
        wall(b * 1.3, Math.cos(i * 33) * speed, 1.58, t.current),
        wall(c * 1.2, Math.sin(i * 73) * speed, 1.35, t.current),
      );
      dummy.scale.setScalar(1);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.matrix);
    }
    mesh.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <>
      <Chamber bounds={[half, 1.8, 1.6]} />
      <instancedMesh
        ref={mesh}
        args={[null, null, n]}
        key={n}
        frustumCulled={false}
      >
        <sphereGeometry args={[0.11, 20, 14]} />
        <meshStandardMaterial
          color="#71d4f8"
          roughness={0.22}
          metalness={0.2}
        />
      </instancedMesh>
    </>
  );
}
export function PairModel({ distance, strength }) {
  const { force } = interaction(distance, strength);
  const x = distance * 0.9;
  const color = force > 0 ? "#ff9b82" : "#7fe5d0";
  const size = Math.min(0.65, Math.abs(force) * 0.35);
  return (
    <group>
      <Ball at={[-x, 0, 0]} r={0.38} color="#65cde7" />
      <Ball at={[x, 0, 0]} r={0.38} color="#87a5f4" />
      <Line
        points={[
          [-x, 0, 0],
          [x, 0, 0],
        ]}
        color="#9fb9d0"
        dashed
        dashSize={0.12}
        gapSize={0.12}
        lineWidth={1.5}
      />
      {Math.abs(force) > 0.02 &&
        [-1, 1].map((side) => (
          <group
            key={side}
            position={[side * x, 0.68, 0]}
            rotation={[0, 0, ((force > 0 ? -side : side) * Math.PI) / 2]}
          >
            <mesh position={[0, 0.25, 0]}>
              <cylinderGeometry args={[0.035, 0.035, 0.42 + size, 12]} />
              <meshStandardMaterial color={color} />
            </mesh>
            <mesh position={[0, 0.5 + size / 2, 0]}>
              <coneGeometry args={[0.12, 0.22, 18]} />
              <meshStandardMaterial color={color} />
            </mesh>
          </group>
        ))}
    </group>
  );
}
