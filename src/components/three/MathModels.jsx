import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Line, Grid, Html } from "@react-three/drei";
import * as THREE from "three";
import {
  shellCounts,
  quadratic as solveQuadratic,
} from "../../data/experiments.js";
import { Ball, Cube, Tube, Ring, P, N, E, G, V, Y } from "./primitives.jsx";
export function Blocks({ s }) {
  return (
    <group>
      {Array.from({ length: Math.max(s.whole, s.part) }, (_, i) => (
        <Cube
          key={i}
          at={[((i % 5) - 2) * 0.8, -1 + Math.floor(i / 5) * 0.8, 0]}
          size={[0.69, 0.69, 0.69]}
          color={i < s.part ? V : "#254c63"}
          opacity={i >= s.whole ? 0.35 : 1}
        />
      ))}
    </group>
  );
}
export function Balance({ s }) {
  const diff = s.a * s.x + s.b - s.rhs;
  return (
    <group>
      <Cube at={[0, -1.35, 0]} size={[0.4, 1.4, 0.4]} color="#61839e" />
      <group rotation={[0, 0, -Math.max(-0.33, Math.min(0.33, diff * 0.045))]}>
        <Cube size={[5, 0.12, 0.23]} color="#a6c1d7" />
        {[-1, 1].map((side) => (
          <group key={side} position={[side * 2, 0, 0]}>
            <Cube
              at={[0, -0.25, 0]}
              size={[1.45, 0.14, 1.2]}
              color={side === -1 ? V : E}
            />
            <Cube
              at={[0, 0.2, 0]}
              size={[
                0.85,
                0.3 +
                  Math.min(
                    1.6,
                    Math.abs(side === -1 ? s.a * s.x + s.b : s.rhs) * 0.035,
                  ),
                0.85,
              ]}
              color={side === -1 ? V : E}
            />
          </group>
        ))}
      </group>
    </group>
  );
}
export function Graph({ s, quadratic = false, paused = false }) {
  const tracer = useRef(),
    time = useRef(0);
  const fn = (x) => (quadratic ? s.a * x * x + s.b * x + s.c : s.m * x + s.c);
  useFrame((_, dt) => {
    if (!tracer.current) return;
    if (!paused) time.current += Math.min(dt, 0.05);
    const x = Math.sin(time.current * 0.45) * 6,
      y = fn(x) / 3;
    tracer.current.position.set(x, y, 0.08);
    tracer.current.visible = Math.abs(y) <= 4;
  });
  const roots = quadratic ? solveQuadratic(s.a, s.b, s.c, s.x).roots : [];
  const vertex = quadratic ? solveQuadratic(s.a, s.b, s.c, s.x).vertex : null;
  const samples = Array.from({ length: 201 }, (_, i) => {
      const x = -6 + i * 0.06;
      return [x, fn(x) / 3, 0];
    }),
    segments = [];
  let current = [];
  samples.forEach((p) => {
    if (Math.abs(p[1]) <= 4) {
      current.push(p);
    } else if (current.length) {
      segments.push(current);
      current = [];
    }
  });
  if (current.length) segments.push(current);
  return (
    <group scale={[0.68, 0.68, 0.68]}>
      <group rotation={[Math.PI / 2, 0, 0]}>
        <Grid
          args={[12, 8]}
          cellSize={1}
          cellColor="#34506e"
          sectionSize={2}
          sectionColor="#547391"
          fadeDistance={24}
        />
      </group>
      <Line
        points={[
          [-6, 0, 0],
          [6, 0, 0],
        ]}
        color="#96b8cc"
        lineWidth={1.5}
      />
      <Line
        points={[
          [0, -4, 0],
          [0, 4, 0],
        ]}
        color="#96b8cc"
        lineWidth={1.5}
      />
      {segments
        .filter((a) => a.length > 1)
        .map((pts, i) => (
          <Line key={i} points={pts} color={E} lineWidth={4} />
        ))}
      {[-6, -4, -2, 0, 2, 4, 6].map((x) => (
        <Html
          key={"x" + x}
          position={[x, -0.28, 0]}
          center
          style={{ color: "#9ab3c9", fontSize: "10px", pointerEvents: "none" }}
        >
          {x}
        </Html>
      ))}
      {[-3, 3].map((y) => (
        <Html
          key={"y" + y}
          position={[-0.45, y, 0]}
          center
          style={{ color: "#9ab3c9", fontSize: "10px", pointerEvents: "none" }}
        >
          {y * 3}
        </Html>
      ))}
      <Html
        position={[6, 0.32, 0]}
        center
        style={{ color: "#bfd9eb", fontSize: "12px", pointerEvents: "none" }}
      >
        x
      </Html>
      <Html
        position={[0.3, 4, 0]}
        center
        style={{ color: "#bfd9eb", fontSize: "12px", pointerEvents: "none" }}
      >
        y
      </Html>
      {quadratic && (
        <group ref={tracer}>
          <Ball r={0.1} color="#d5f3ff" glow={0.27} />
        </group>
      )}
      {roots
        .filter((x) => Math.abs(x) <= 6)
        .map((x, i) => (
          <Ball key={i} at={[x, 0, 0.03]} r={0.13} color={V} glow={0.6} />
        ))}
      {vertex && Math.abs(vertex[0]) <= 6 && Math.abs(vertex[1] / 3) <= 4 && (
        <Ball
          at={[vertex[0], vertex[1] / 3, 0.04]}
          r={0.13}
          color={G}
          glow={0.5}
        />
      )}{" "}
      {Math.abs(fn(s.x) / 3) <= 4 && Math.abs(s.x) <= 6 && (
        <Ball at={[s.x, fn(s.x) / 3, 0.06]} r={0.16} color={Y} glow={0.6} />
      )}
    </group>
  );
}
export function Geometry({ s }) {
  const scale = 0.52;
  return (
    <group>
      {s.shape === 0 ? (
        <Cube
          size={[s.w * scale, s.h * scale, s.d * scale]}
          color={V}
          opacity={0.84}
        />
      ) : (
        <mesh>
          <cylinderGeometry
            args={[(s.w * scale) / 2, (s.w * scale) / 2, s.h * scale, 64]}
          />
          <meshPhysicalMaterial
            color={V}
            roughness={0.15}
            metalness={0.25}
            transparent
            opacity={0.88}
          />
        </mesh>
      )}
    </group>
  );
}
export function Bars({ s }) {
  return (
    <group>
      {[s.a, s.b, s.c, s.d].map((v, i) => (
        <Cube
          key={i}
          at={[-1.8 + i * 1.2, -1.6 + v * 0.13, 0]}
          size={[0.85, Math.max(0.025, v * 0.26), 0.9]}
          color={[E, V, G, Y][i]}
        />
      ))}
    </group>
  );
}
export function Triangle({ s }) {
  let x = s.base * 0.45,
    h = x * Math.tan((s.angle * Math.PI) / 180),
    scale = Math.min(1, 3 / Math.max(x, h));
  x *= scale;
  h *= scale;
  let A = [-x / 2, -h / 2, 0],
    B = [x / 2, -h / 2, 0],
    C = [x / 2, h / 2, 0];
  return (
    <group>
      <Tube from={A} to={B} color={E} r={0.07} />
      <Tube from={B} to={C} color={V} r={0.07} />
      <Tube from={A} to={C} color={Y} r={0.07} />
      {[A, B, C].map((p, i) => (
        <Ball key={i} at={p} r={0.12} color="#effaff" />
      ))}
    </group>
  );
}
export function Vectors({ s }) {
  let a = [s.x * 0.45, s.y * 0.45, 0],
    b = [s.u * 0.45, s.v * 0.45, 0],
    end = [a[0] + b[0], a[1] + b[1], 0];
  return (
    <group>
      <Line points={[[0, 0, 0], a]} color={E} lineWidth={4} />
      <Line points={[a, end]} color={V} lineWidth={4} />
      <Line points={[[0, 0, 0], end]} color={Y} lineWidth={4} />
      {[a, end].map((p, i) => (
        <Ball key={i} at={p} color={i ? Y : E} r={0.1} />
      ))}
    </group>
  );
}
