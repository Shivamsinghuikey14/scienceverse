import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { Tube, Ball } from "../../components/three/primitives.jsx";
import { circuitAnalysis } from "./circuitModel.js";

function Wire({ path, color = "#d89a66" }) {
  return (
    <>
      {path.slice(1).map((p, i) => (
        <Tube key={i} from={path[i]} to={p} color={color} r={0.045} />
      ))}
    </>
  );
}
const y = -0.62;
const pathLength = (pts) =>
  pts
    .slice(1)
    .reduce(
      (acc, p, i) =>
        acc + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1], p[2] - pts[i][2]),
      0,
    );
function Charges({ path, current, paused, count = 16 }) {
  const mesh = useRef(),
    distance = useRef(0);
  const lengths = useMemo(
    () =>
      path
        .slice(1)
        .map((p, i) =>
          Math.hypot(p[0] - path[i][0], p[1] - path[i][1], p[2] - path[i][2]),
        ),
    [path],
  );
  const len = lengths.reduce((a, b) => a + b, 0);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  useFrame((_, dt) => {
    if (!mesh.current) return;
    if (!paused)
      distance.current += Math.min(0.05, dt) * Math.min(3, current * 0.65);
    for (let i = 0; i < count; i++) {
      let progress = (distance.current + (i * len) / count) % len,
        j = 0;
      while (j < lengths.length - 1 && progress > lengths[j]) {
        progress -= lengths[j];
        j++;
      }
      const k = progress / Math.max(1e-6, lengths[j]),
        a = path[j],
        b = path[j + 1];
      dummy.position.set(
        a[0] + (b[0] - a[0]) * k,
        a[1] + (b[1] - a[1]) * k + 0.08,
        a[2] + (b[2] - a[2]) * k,
      );
      dummy.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.matrix);
    }
    mesh.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={mesh} args={[null, null, count]} frustumCulled={false}>
      <sphereGeometry args={[0.085, 16, 12]} />
      <meshStandardMaterial
        color="#85f2fa"
        emissive="#2bb7dc"
        emissiveIntensity={1.2}
      />
    </instancedMesh>
  );
}
function Bulb({ at, power, label }) {
  const lit = power > 0,
    glow = Math.min(2.1, Math.sqrt(power) * 0.42);
  return (
    <group position={at}>
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.28, 0.32, 0.25, 32]} />
        <meshPhysicalMaterial
          color="#a7b7c9"
          metalness={0.75}
          roughness={0.25}
        />
      </mesh>
      {[0.05, 0.11, 0.17].map((v) => (
        <mesh key={v} position={[0, v, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.3, 0.018, 8, 48]} />
          <meshStandardMaterial color="#c3b69b" metalness={0.8} />
        </mesh>
      ))}
      <mesh position={[0, 0.58, 0]} scale={[0.9, 1, 0.9]}>
        <sphereGeometry args={[0.43, 40, 28]} />
        <meshPhysicalMaterial
          color={lit ? "#ffdfa2" : "#8ca7bf"}
          clearcoat={1}
          roughness={0.07}
          transparent
          opacity={lit ? 0.28 : 0.19}
          depthWrite={false}
        />
      </mesh>
      <Tube
        from={[-0.11, 0.23, 0]}
        to={[-0.11, 0.61, 0]}
        r={0.023}
        color="#c6bdab"
      />
      <Tube
        from={[0.11, 0.23, 0]}
        to={[0.11, 0.61, 0]}
        r={0.023}
        color="#c6bdab"
      />
      <mesh position={[0, 0.61, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.125, 0.027, 10, 40]} />
        <meshStandardMaterial
          color={lit ? "#fff0a9" : "#9ca6af"}
          emissive={lit ? "#ffb83d" : "#000"}
          emissiveIntensity={glow}
        />
      </mesh>
      {lit && (
        <pointLight
          position={[0, 0.66, 0]}
          intensity={Math.min(8, power * 0.3)}
          color="#ffbd61"
          distance={2.5}
        />
      )}
      <Html position={[0, 1.14, 0]} center style={{ pointerEvents: "none" }}>
        <span className="circuit-label">
          {label} · {power.toFixed(1)} W
        </span>
      </Html>
    </group>
  );
}
export default function CircuitModel({ s, paused }) {
  const m = circuitAnalysis(s),
    L = -2.65,
    R = 2.65,
    Z = 1.5;
  const base = [
    [L, y, Z],
    [R, y, Z],
    [R, y, -Z],
    [L, y, -Z],
    [L, y, Z],
  ];
  const branches = m.parallel
    ? [-1.25, 1.25].map((z) => [
        [L, y, z],
        [R, y, z],
      ])
    : [
        [
          [L, y, -Z],
          [R, y, -Z],
        ],
      ];
  const loop = m.parallel ? null : base;
  const railLeft = [
      [L, y, -Z],
      [L, y, Z],
    ],
    railRight = [
      [R, y, -Z],
      [R, y, Z],
    ];
  return (
    <group>
      <RoundedBox
        position={[0, -1.0, 0]}
        args={[6, 0.3, 3.75]}
        radius={0.12}
        receiveShadow
      >
        <meshPhysicalMaterial
          color="#233d54"
          roughness={0.48}
          metalness={0.2}
        />
      </RoundedBox>
      {m.parallel ? (
        <>
          <Wire path={railLeft} />
          <Wire path={railRight} />
          <Wire
            path={[
              [L, y, 0],
              [R, y, 0],
            ]}
          />
          {branches.map((p, i) => (
            <Wire key={i} path={p} />
          ))}
          {m.current > 0 && (
            <>
              {branches.map((b, i) => (
                <Charges
                  key={i}
                  path={[b[0], b[1], [R, y, 0], [L, y, 0], b[0]]}
                  current={m.branchCurrent}
                  paused={paused}
                  count={12}
                />
              ))}
            </>
          )}
        </>
      ) : (
        <>
          {m.open ? (
            <>
              <Wire
                path={[
                  [L, y, Z],
                  [0.2, y, Z],
                ]}
              />
              <Wire
                path={[
                  [1.0, y, Z],
                  [R, y, Z],
                  [R, y, -Z],
                  [L, y, -Z],
                  [L, y, Z],
                ]}
              />
              <Tube
                from={[0.2, y, Z]}
                to={[0.85, y + 0.4, Z]}
                color="#bfd4e2"
                r={0.055}
              />
              {[
                [0.2, y, Z],
                [1, y, Z],
              ].map((p, i) => (
                <Ball key={i} at={p} r={0.095} color="#a8bfcd" />
              ))}
            </>
          ) : (
            <Wire path={base} />
          )}
          {!m.open && m.current > 0 && (
            <Charges path={loop} current={m.current} paused={paused} />
          )}
        </>
      )}
      <group position={m.parallel ? [0, y, 0] : [L, y, 0]}>
        <RoundedBox
          args={m.parallel ? [1.24, 0.54, 0.72] : [0.72, 0.54, 1.24]}
          radius={0.12}
        >
          <meshPhysicalMaterial
            color="#48718c"
            roughness={0.25}
            metalness={0.3}
          />
        </RoundedBox>
        {[-1, 1].map((side, i) => (
          <group
            key={i}
            position={
              m.parallel ? [side * 0.72, 0.08, 0] : [0, 0.08, side * 0.72]
            }
          >
            <mesh
              rotation={m.parallel ? [0, 0, Math.PI / 2] : [Math.PI / 2, 0, 0]}
            >
              <cylinderGeometry args={[0.125, 0.125, 0.22, 24]} />
              <meshStandardMaterial
                color={
                  (m.parallel ? side === -1 : side === 1)
                    ? "#e7756a"
                    : "#91bdd5"
                }
                metalness={0.5}
              />
            </mesh>
            <Html
              position={[0, 0.42, 0]}
              center
              style={{ pointerEvents: "none" }}
            >
              <span className="circuit-label">
                {(m.parallel ? side === -1 : side === 1) ? "+" : "−"}
              </span>
            </Html>
          </group>
        ))}
        <Html position={[0, 0.6, 0]} center style={{ pointerEvents: "none" }}>
          <span className="circuit-label">{s.voltage} V</span>
        </Html>
      </group>
      {m.parallel ? (
        <>
          {branches.map((p, i) => (
            <Bulb
              key={i}
              at={[0, y, p[0][2]]}
              power={m.lampPower}
              label={"Lamp " + (i + 1)}
            />
          ))}
        </>
      ) : (
        <>
          {(m.series ? [-1.05, 1.05] : [0]).map((x, i) => (
            <Bulb
              key={i}
              at={[x, y, -Z]}
              power={m.lampPower}
              label={"Lamp " + (i + 1)}
            />
          ))}
        </>
      )}
      {m.open && (
        <Html
          position={[0.57, y + 0.8, Z]}
          center
          style={{ pointerEvents: "none" }}
        >
          <span className="circuit-label">Open switch</span>
        </Html>
      )}
    </group>
  );
}
