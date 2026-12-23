import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Line, Grid, Html } from "@react-three/drei";
import * as THREE from "three";
import {
  shellCounts,
  quadratic as solveQuadratic,
} from "../../data/experiments.js";
import { Ball, Cube, Tube, Ring, P, N, E, G, V, Y } from "./primitives.jsx";
export function Atom({ s }) {
  let p = s.p ?? 8,
    n = s.n ?? 8,
    e = s.e ?? p;
  const shell = shellCounts(e);
  return (
    <group position={[0, 0.4, 0]}>
      {Array.from({ length: p + n }, (_, i) => {
        const count = p + n;
        let y = count === 1 ? 0 : 1 - (2 * i) / (count - 1),
          a = i * 2.399963,
          r = 0.21 * Math.cbrt(count);
        return (
          <Ball
            key={i}
            at={
              count === 1
                ? [0, 0, 0]
                : [
                    r * Math.sqrt(Math.max(0, 1 - y * y)) * Math.cos(a),
                    r * y,
                    r * Math.sqrt(Math.max(0, 1 - y * y)) * Math.sin(a),
                  ]
            }
            r={0.17}
            color={i < p ? P : N}
          />
        );
      })}
      {shell.map((count, j) => (
        <group key={j} rotation={[j * 0.38 + 0.45, j * 0.54, 0]}>
          <Ring
            radius={1.08 + j * 0.68}
            rotation={[Math.PI / 2, 0, 0]}
            color={E}
          />
          {Array.from({ length: count }, (_, i) => {
            const a = (i * Math.PI * 2) / count;
            return (
              <Ball
                key={i}
                at={[
                  (1.08 + j * 0.68) * Math.cos(a),
                  0,
                  (1.08 + j * 0.68) * Math.sin(a),
                ]}
                r={0.105}
                color={E}
                glow={0.85}
              />
            );
          })}
        </group>
      ))}
      {!shell.length && <Ring radius={1.08} opacity={0.2} />}
    </group>
  );
}
export function Molecule({ s }) {
  const scale = (s.spread ?? 100) / 100;
  const structures = [
    [
      [[0, 0, 0], P, 0.48],
      [[0.9, 0.55, 0], "#f4f7ff", 0.27],
      [[-0.9, 0.55, 0], "#f4f7ff", 0.27],
    ],
    [
      [[0, 0, 0], "#566a80", 0.42],
      [[-1.3, 0, 0], P, 0.48],
      [[1.3, 0, 0], P, 0.48],
    ],
    [
      [[0, 0, 0], "#617089", 0.45],
      [[0.9, 0.9, 0.9], "#f4f7ff", 0.25],
      [[-0.9, -0.9, 0.9], "#f4f7ff", 0.25],
      [[0.9, -0.9, -0.9], "#f4f7ff", 0.25],
      [[-0.9, 0.9, -0.9], "#f4f7ff", 0.25],
    ],
  ];
  if (s.model === 3)
    return (
      <group>
        {Array.from({ length: 27 }, (_, i) => (
          <Ball
            key={i}
            at={[
              ((i % 3) - 1) * scale,
              ((Math.floor(i / 3) % 3) - 1) * scale,
              (Math.floor(i / 9) - 1) * scale,
            ]}
            color={(i + Math.floor(i / 3) + Math.floor(i / 9)) % 2 ? G : V}
            r={0.35}
          />
        ))}
      </group>
    );
  const data = structures[s.model ?? 0];
  return (
    <group scale={scale}>
      {data.map(([at, c, r], i) => (
        <React.Fragment key={i}>
          <Ball at={at} color={c} r={r} />
          {i > 0 && <Tube from={[0, 0, 0]} to={at} r={0.09} />}
        </React.Fragment>
      ))}
    </group>
  );
}
export function Particles({ s, membrane = false, paused }) {
  const ref = useRef();
  const elapsed = useRef(0);
  const points = useMemo(
    () =>
      Array.from({ length: 100 }, (_, i) => [
        Math.sin(i * 12.989) * 0.5 + 0.5,
        Math.sin(i * 78.23) * 0.5 + 0.5,
        Math.cos(i * 42.23) * 0.5 + 0.5,
      ]),
    [],
  );
  useFrame((_, dt) => {
    if (paused || !ref.current) return;
    elapsed.current += Math.min(dt, 0.05);
    const t = elapsed.current;
    ref.current.children.forEach((m, i) => {
      const [x, y, z] = points[i],
        phase = i * 1.3;
      if (membrane) {
        const f = (s.time ?? 0) / 100;
        const start = i < (s.left ?? 80) ? -1 : 1;
        const next = Math.sin(i * 2.3) > 0 ? 1 : -1;
        m.position.set(
          (start * (1 - f) + next * f) * (0.55 + x * 1.3),
          -1 + y * 2 + 0.08 * Math.sin(t + phase),
          -1 + z * 2,
        );
      } else if (s.state === 0) {
        m.position.set(
          ((i % 5) - 2) * 0.45 + Math.sin(t * 3 + phase) * 0.02 * (s.temp / 30),
          ((Math.floor(i / 5) % 5) - 2) * 0.45,
          (Math.floor(i / 25) - 1.5) * 0.45,
        );
      } else {
        let w = s.state === 1 ? 1.5 : 2.45;
        let h = s.state === 1 ? 0.85 : 1.8;
        const rate = 0.2 + s.temp * 0.012;
        m.position.set(
          Math.sin(t * rate + phase) * w,
          Math.sin(t * rate * 0.72 + phase * 2) * h -
            (s.state === 1 ? 0.55 : 0),
          Math.cos(t * rate * 0.8 + phase * 3) * 1.2,
        );
      }
    });
  });
  return (
    <group>
      <Cube size={[5.2, 3.9, 3.3]} color="#8fcce8" opacity={0.07} />
      {membrane && <Cube size={[0.035, 3.8, 3.2]} color={V} opacity={0.3} />}
      <group ref={ref}>
        {points
          .slice(
            0,
            s.concentration === undefined
              ? 100
              : Math.max(10, Math.round(s.concentration)),
          )
          .map((p, i) => (
            <Ball
              key={i}
              at={[p[0] * 3 - 1.5, p[1] * 2 - 1, p[2] * 2 - 1]}
              r={0.105}
              color={
                membrane
                  ? i % 2
                    ? E
                    : V
                  : s.state === 0
                    ? E
                    : s.state === 1
                      ? "#56a8f8"
                      : Y
              }
            />
          ))}
      </group>
    </group>
  );
}
export function Vessel({ x = 0, y = -0.5, fill = 0.5, color = "#48b9f4" }) {
  return (
    <group position={[x, y, 0]}>
      <mesh>
        <cylinderGeometry args={[0.62, 0.56, 1.6, 48, 1, true]} />
        <meshPhysicalMaterial
          color="#a1dafa"
          transparent
          opacity={0.23}
          roughness={0.08}
          metalness={0.12}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh position={[0, -0.8, 0]}>
        <cylinderGeometry args={[0.56, 0.56, 0.05, 48]} />
        <meshStandardMaterial color="#8bafc9" transparent opacity={0.4} />
      </mesh>
      {fill > 0 && (
        <mesh position={[0, -0.8 + fill * 0.8, 0]}>
          <cylinderGeometry args={[0.53, 0.52, fill * 1.6, 48]} />
          <meshPhysicalMaterial
            color={color}
            transparent
            opacity={0.64}
            roughness={0.2}
            metalness={0.05}
          />
        </mesh>
      )}
    </group>
  );
}
export function Separation({ s }) {
  let f = s.progress / 100,
    correct = s.mixture === s.method;
  return (
    <group>
      <Vessel
        x={-2}
        fill={Math.max(0.12, 0.8 - f * 0.6)}
        color={s.mixture === 0 ? "#bf985f" : "#49b9ff"}
      />
      <Vessel x={2} fill={correct ? f * 0.75 : 0} color="#57c9ef" />
      {s.method === 0 ? (
        <group position={[0, 0.2, 0]}>
          <mesh rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.7, 1.1, 40, 1, true]} />
            <meshPhysicalMaterial
              color="#e1f2ff"
              transparent
              opacity={0.45}
              side={THREE.DoubleSide}
            />
          </mesh>
          <Tube from={[0, -0.55, 0]} to={[0, -1.1, 0]} color="#b9e9ff" />
          {correct &&
            Array.from({ length: 12 }, (_, i) => (
              <Ball
                key={i}
                at={[
                  ((i % 4) - 1.5) * 0.14,
                  0.08 + Math.floor(i / 4) * 0.06,
                  0,
                ]}
                r={0.07}
                color={Y}
              />
            ))}
        </group>
      ) : s.method === 2 ? (
        <group>
          <Cube at={[0, 0.1, 0]} size={[1.2, 2.8, 0.08]} color="#d8e6e7" />
          {[Y, V, E].map((col, i) => (
            <Ball
              key={i}
              at={[0.23 * i - 0.23, -0.85 + f * (0.5 + i * 0.65), 0.08]}
              r={0.14}
              color={col}
            />
          ))}
        </group>
      ) : (
        <group>
          <Vessel fill={0.65 * (1 - f)} color="#5dd4f4" />
          <Cube at={[0, -1.5, 0]} size={[1.6, 0.2, 1.2]} color="#3a5268" />
          {s.method === 3 && (
            <Tube from={[0, 0.5, 0]} to={[2, 0.3, 0]} r={0.12} />
          )}
        </group>
      )}
      {f > 0 &&
        correct &&
        Array.from({ length: 8 }, (_, i) => (
          <Ball
            key={i}
            at={[-1.4 + i * 0.4, 0.85 - Math.sin((i / 7) * Math.PI) * 0.6, 0]}
            r={0.05}
            color={E}
            glow={0.5}
          />
        ))}
    </group>
  );
}
export function Reaction({ s }) {
  const molecule = (at, kind, k) => (
    <group key={k} position={at}>
      {(kind === "water"
        ? [
            [0, 0, 0],
            [0.25, 0.18, 0],
            [-0.25, 0.18, 0],
          ]
        : [
            [-0.17, 0, 0],
            [0.17, 0, 0],
          ]
      ).map((p, i) => (
        <Ball
          key={i}
          at={p}
          r={0.16}
          color={
            kind === "oxygen" || (kind === "water" && i === 0) ? P : "#f2f6ff"
          }
        />
      ))}
    </group>
  );
  return (
    <group>
      {Array.from({ length: s.left }, (_, i) =>
        molecule(
          [-2.4 + (i % 3) * 0.65, 0.8 - Math.floor(i / 3) * 0.55, 0],
          "hydrogen",
          "h" + i,
        ),
      )}
      {Array.from({ length: s.oxygen }, (_, i) =>
        molecule(
          [-2.4 + (i % 3) * 0.65, -0.65 - Math.floor(i / 3) * 0.55, 0],
          "oxygen",
          "o" + i,
        ),
      )}
      {Array.from({ length: s.right }, (_, i) =>
        molecule(
          [1.1 + (i % 3) * 0.65, 0.8 - Math.floor(i / 3) * 0.7, 0],
          "water",
          "w" + i,
        ),
      )}
      <Tube from={[-0.5, 0, 0]} to={[0.65, 0, 0]} color={G} />
    </group>
  );
}
