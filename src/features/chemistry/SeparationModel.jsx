import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { Ball, Tube, Ring } from "../../components/three/primitives.jsx";

const v3 = (x, y, z) => [x, y, z];
const water = "#52b7f6",
  sand = "#cc9e55",
  salt = "#e4edf5";
const seeded = (n) => {
  const r = Math.sin(n * 127.137 + 78.2) * 43758.5453;
  return r - Math.floor(r);
};
const disc = (i, r, y) => {
  const a = i * 2.39996,
    rr = r * Math.sqrt(seeded(i + 17));
  return [rr * Math.cos(a), y, rr * Math.sin(a)];
};
function Label({ at, text }) {
  return (
    <Html position={at} center style={{ pointerEvents: "none" }}>
      <span className="apparatus-label">{text}</span>
    </Html>
  );
}
function Glass({ at, r = 0.85, h = 1.7, fill = 0, liquid = water }) {
  return (
    <group position={at}>
      <mesh>
        <cylinderGeometry args={[r, r, h, 64, 1, true]} />
        <meshPhysicalMaterial
          color="#c4e6f5"
          transparent
          opacity={0.19}
          roughness={0.06}
          depthWrite={false}
          side={THREE.DoubleSide}
          clearcoat={1}
        />
      </mesh>
      <mesh position={[0, -h / 2, 0]}>
        <cylinderGeometry args={[r, r, 0.06, 48]} />
        <meshPhysicalMaterial
          color="#c9e4f4"
          transparent
          opacity={0.3}
          roughness={0.1}
        />
      </mesh>
      {[-h / 2, h / 2].map((y, i) => (
        <group key={i} position={[0, y, 0]}>
          <Ring radius={r} color="#c4e8f6" opacity={0.85} />
        </group>
      ))}
      {fill > 0.001 && (
        <mesh position={[0, -h / 2 + (h * fill) / 2 + 0.025, 0]}>
          <cylinderGeometry args={[r * 0.91, r * 0.91, h * fill, 48]} />
          <meshPhysicalMaterial
            color={liquid}
            roughness={0.12}
            clearcoat={0.7}
            transparent
            opacity={0.66}
          />
        </mesh>
      )}
      {[0.2, 0.4, 0.6, 0.8].map((f, i) => (
        <Tube
          key={i}
          from={[r * 0.65, -h / 2 + h * f, r * 0.74]}
          to={[r * 0.34, -h / 2 + h * f, r * 0.94]}
          color="#d7eff8"
          r={0.013}
        />
      ))}
    </group>
  );
}
function ParticleFlow({
  count = 26,
  color = water,
  position,
  active,
  paused,
  r = 0.055,
}) {
  const ref = useRef(),
    t = useRef(0),
    dummy = useMemo(() => new THREE.Object3D(), []);
  useFrame((_, dt) => {
    if (!ref.current) return;
    if (!paused) t.current += Math.min(dt, 0.065);
    for (let i = 0; i < count; i++) {
      const p = active ? position((t.current * 0.7 + i / count) % 1, i) : null;
      dummy.position.set(...(p || [0, -10, 0]));
      dummy.scale.setScalar(p ? 1 : 0);
      dummy.updateMatrix();
      ref.current.setMatrixAt(i, dummy.matrix);
    }
    ref.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={ref} args={[null, null, count]} frustumCulled={false}>
      <sphereGeometry args={[r, 16, 12]} />
      <meshPhysicalMaterial color={color} roughness={0.19} clearcoat={0.68} />
    </instancedMesh>
  );
}
function CrystalBed({ at, n = 18, color = salt, r = 0.63 }) {
  return (
    <group position={at}>
      {Array.from({ length: n }, (_, i) => (
        <mesh
          key={i}
          position={disc(i, r, 0.02 + seeded(i + 99) * 0.11)}
          rotation={[seeded(i) * 2, seeded(i + 1) * 3, 0]}
        >
          <boxGeometry args={[0.1 + seeded(i + 8) * 0.07, 0.1, 0.1]} />
          <meshPhysicalMaterial color={color} roughness={0.55} />
        </mesh>
      ))}
    </group>
  );
}
function Filtration({ f, paused }) {
  return (
    <>
      <Glass
        at={[-1.8, 0.48, 0]}
        r={0.75}
        h={1.55}
        fill={0.69 * (1 - f)}
        liquid="#c6a76c"
      />
      <group position={[1.1, 0.39, 0]}>
        <mesh>
          <cylinderGeometry args={[0.88, 0.12, 1.1, 48, 1, true]} />
          <meshPhysicalMaterial
            color="#eaf0ea"
            transparent
            opacity={0.54}
            depthWrite={false}
            side={THREE.DoubleSide}
            roughness={0.45}
          />
        </mesh>
        <mesh position={[0, -0.59, 0]}>
          <cylinderGeometry args={[0.105, 0.105, 0.65, 24, 1, true]} />
          <meshPhysicalMaterial
            color="#a8d9ed"
            transparent
            opacity={0.28}
            side={THREE.DoubleSide}
            roughness={0.08}
          />
        </mesh>
        <CrystalBed
          at={[0, -0.24, 0]}
          n={Math.round(24 * f)}
          color={sand}
          r={0.43}
        />
      </group>
      <Glass at={[1.1, -1.32, 0]} r={0.86} h={1.38} fill={0.72 * f} />
      <ParticleFlow
        paused={paused}
        active={f > 0 && f < 1}
        color={water}
        position={(k, i) =>
          k < 0.6
            ? [
                -1.35 + (2.45 * k) / 0.6,
                1.28 + 0.45 * Math.sin((Math.PI * k) / 0.6),
                0.03 * Math.sin(i * 3),
              ]
            : [1.1, 0.8 - (2.48 * (k - 0.6)) / 0.4, 0.02 * Math.sin(i)]
        }
      />
      <Label at={[-1.8, 1.58, 0]} text="Mixture" />
      <Label at={[1.1, 1.28, 0]} text="Filter / residue" />
      <Label at={[1.1, -0.45, 0.9]} text="Filtrate" />
    </>
  );
}
function Evaporation({ f, paused }) {
  return (
    <>
      <RoundedBox position={[0, -1.8, 0]} args={[3.2, 0.25, 2.8]} radius={0.13}>
        <meshStandardMaterial color="#38546a" metalness={0.45} />
      </RoundedBox>
      <Glass at={[0, -1.05, 0]} r={1.48} h={0.7} fill={0.65 * (1 - f)} />
      <CrystalBed at={[0, -1.34, 0]} n={Math.round(65 * f)} r={1.26} />
      <ParticleFlow
        paused={paused}
        active={f > 0 && f < 1}
        count={30}
        color="#b3dff4"
        r={0.065}
        position={(k, i) => {
          const [x, , z] = disc(i, 1.18, 0);
          return [x + 0.16 * Math.sin(k * 5 + i), -0.7 + k * 3, z];
        }}
      />
      <Label at={[0, 1.45, 0]} text="Water vapour" />
      <Label at={[0, -0.47, 1.1]} text="Salt remaining" />
    </>
  );
}
function Distillation({ f, paused }) {
  const path = [
    [-2.1, 0.7, 0],
    [-2.1, 1.25, 0],
    [1.85, 0.67, 0],
    [1.85, -0.45, 0],
  ];
  return (
    <>
      <Glass
        at={[-2.1, -0.85, 0]}
        r={0.73}
        h={1.85}
        fill={0.7 * (1 - f)}
        liquid="#6cbbdd"
      />
      <CrystalBed at={[-2.1, -1.67, 0]} n={Math.round(20 * f)} r={0.59} />
      <Tube from={path[0]} to={path[1]} r={0.1} color="#b5cbd9" />
      <Tube from={path[1]} to={path[2]} r={0.16} color="#7f98b0" />
      <mesh position={[-0.125, 0.96, 0]} rotation={[0, 0, Math.PI / 2 - 0.146]}>
        <cylinderGeometry args={[0.32, 0.32, 3.85, 36, 1, true]} />
        <meshPhysicalMaterial
          color="#a8e0fa"
          transparent
          opacity={0.27}
          depthWrite={false}
          roughness={0.08}
          side={THREE.DoubleSide}
        />
      </mesh>
      <Tube from={path[2]} to={path[3]} r={0.08} color="#94bad0" />
      <Glass at={[1.85, -1.25, 0]} r={0.72} h={1.43} fill={0.75 * f} />
      <ParticleFlow
        paused={paused}
        active={f > 0 && f < 1}
        count={26}
        color="#abdefa"
        position={(k, i) =>
          k < 0.25
            ? [-2.1, 0.0 + k * 5, 0]
            : k < 0.78
              ? [
                  -2.1 + (3.95 * (k - 0.25)) / 0.53,
                  1.25 - (0.58 * (k - 0.25)) / 0.53,
                  0,
                ]
              : [1.85, 0.67 - (2.2 * (k - 0.78)) / 0.22, 0]
        }
      />
      <Label at={[-2.1, 0.35, 0.8]} text="Original solution" />
      <Label at={[-0.15, 1.56, 0]} text="Condensation zone" />
      <Label at={[1.85, -0.3, 0.8]} text="Collected liquid" />
    </>
  );
}
function Chromatography({ f }) {
  return (
    <group>
      <Glass
        at={[0, -1.66, 0]}
        r={1.52}
        h={0.65}
        fill={0.33}
        liquid="#90d9ed"
      />
      <mesh position={[0, 0.05, 0]}>
        <planeGeometry args={[2.2, 3.9]} />
        <meshPhysicalMaterial
          color="#f0eee1"
          side={THREE.DoubleSide}
          roughness={0.85}
        />
      </mesh>
      <Tube
        from={[-1.04, -1.3, 0.023]}
        to={[1.04, -1.3, 0.023]}
        r={0.013}
        color="#657483"
      />
      {f > 0 && (
        <>
          <mesh position={[0, -1.3 + 1.35 * f, 0.018]}>
            <planeGeometry args={[2.2, 2.7 * f]} />
            <meshBasicMaterial
              color="#93d5ef"
              transparent
              opacity={0.23}
              depthWrite={false}
            />
          </mesh>
          <Tube
            from={[-1.04, -1.3 + 2.7 * f, 0.035]}
            to={[1.04, -1.3 + 2.7 * f, 0.035]}
            r={0.013}
            color="#4b91af"
          />
        </>
      )}
      {[
        ["#d4498b", 0.86],
        ["#eac84e", 0.58],
        ["#447bd9", 0.31],
      ].map(([c, rel], i) => (
        <mesh
          key={i}
          position={[0, -1.3 + 2.7 * f * rel, 0.046 + i * 0.005]}
          scale={[1 + f * 0.3, 0.55 + f * 0.4, 1]}
        >
          <circleGeometry args={[0.12, 36]} />
          <meshBasicMaterial
            color={f === 0 ? "#3b385d" : c}
            transparent
            opacity={0.83}
          />
        </mesh>
      ))}
      <Label at={[0, 2.25, 0]} text="Stationary phase" />
      <Label at={[1.6, -1.3 + 2.7 * f, 0]} text="Solvent front" />
      <Label at={[0, -1.98, 0.9]} text="Mobile phase" />
    </group>
  );
}
export default function SeparationModel({ sample, method, progress, paused }) {
  const f = sample === method ? progress / 100 : 0;
  return method === 0 ? (
    <Filtration f={f} paused={paused} />
  ) : method === 1 ? (
    <Evaporation f={f} paused={paused} />
  ) : method === 2 ? (
    <Chromatography f={f} />
  ) : (
    <Distillation f={f} paused={paused} />
  );
}
