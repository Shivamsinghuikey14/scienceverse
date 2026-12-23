import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Line, Grid, Html } from "@react-three/drei";
import * as THREE from "three";
import {
  shellCounts,
  quadratic as solveQuadratic,
} from "../../data/experiments.js";
import { Ball, Cube, Tube, Ring, P, N, E, G, V, Y } from "./primitives.jsx";
export function Cell({ s }) {
  const plant = s.type === 1;
  return (
    <group>
      {plant ? (
        <Cube size={[4.6, 3.4, 2.8]} color="#68bd7b" opacity={0.14} />
      ) : (
        <mesh scale={[2.4, 1.7, 1.4]}>
          <sphereGeometry args={[1, 48, 32]} />
          <meshPhysicalMaterial
            color="#85b5e6"
            transparent
            opacity={0.13}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}
      <Ball
        at={[-0.65, 0.2, 0]}
        color={s.focus === 1 ? Y : V}
        r={0.68}
        opacity={0.85}
      />
      <Ball at={[-0.65, 0.2, 0.3]} color="#e5baff" r={0.26} />
      {Array.from({ length: 6 }, (_, i) => (
        <mesh
          key={i}
          position={[Math.sin(i * 1.7) * 1.5, Math.cos(i * 1.7) * 1.1, 0.55]}
          rotation={[i * 0.3, 0, i * 0.65]}
          scale={[0.48, 0.2, 0.28]}
        >
          <sphereGeometry args={[1, 32, 18]} />
          <meshStandardMaterial
            color={s.focus === 2 ? Y : "#eaa56c"}
            roughness={0.35}
          />
        </mesh>
      ))}
      {plant && (
        <>
          <Ball
            at={[0.65, 0.3, -0.2]}
            color="#a2def2"
            opacity={0.33}
            r={0.88}
          />
          {Array.from({ length: 8 }, (_, i) => (
            <mesh
              key={i}
              position={[Math.sin(i * 2) * 1.8, Math.cos(i * 2) * 1.25, -0.45]}
              scale={[0.38, 0.18, 0.27]}
              rotation={[0, 0, i * 0.7]}
            >
              <sphereGeometry args={[1, 24, 18]} />
              <meshStandardMaterial color={s.focus === 3 ? Y : G} />
            </mesh>
          ))}
        </>
      )}
    </group>
  );
}
export function Leaf({ s }) {
  const leaves = Array.from({ length: 7 }, (_, i) => {
    const a = i * 2.4;
    return (
      <mesh
        key={i}
        position={[Math.sin(a) * 1.25, -0.6 + i * 0.29, Math.cos(a) * 0.65]}
        rotation={[0.3, a, 0.55]}
        scale={[0.82, 0.12, 0.39]}
      >
        <sphereGeometry args={[1, 32, 20]} />
        <meshStandardMaterial color={G} roughness={0.5} />
      </mesh>
    );
  });
  return (
    <group>
      <Cube at={[0, -1.5, 0]} size={[2.3, 0.4, 2.3]} color="#80634a" />
      <Tube from={[0, -1.3, 0]} to={[0, 1.5, 0]} color="#58b57b" r={0.11} />
      {leaves}
      <Ball at={[2, 2, 0]} r={0.45} color={Y} glow={s.light / 50} />
      <pointLight position={[2, 2, 1]} color={Y} intensity={s.light / 3} />
    </group>
  );
}
export function Eco({ s }) {
  return (
    <group>
      {[s.producer, s.consumer, s.predator].map((n, j) => (
        <group key={j}>
          {Array.from({ length: n }, (_, i) => (
            <Ball
              key={i}
              r={0.24}
              at={[
                ((i % 5) - 2) * 0.65,
                -1 + j * 1.05,
                Math.floor(i / 5) * 0.55,
              ]}
              color={[G, Y, P][j]}
            />
          ))}
        </group>
      ))}
    </group>
  );
}
export function Genes({ s }) {
  const a = ["AA", "Aa", "aa"][s.parent1],
    b = ["AA", "Aa", "aa"][s.parent2];
  const opts = [a[0] + b[0], a[0] + b[1], a[1] + b[0], a[1] + b[1]];
  return (
    <group>
      {opts.map((v, i) => (
        <group
          key={i}
          position={[
            ((i % 2) - 0.5) * 2.25,
            (0.5 - Math.floor(i / 2)) * 1.65,
            0,
          ]}
        >
          <Cube size={[1.95, 1.35, 0.12]} color="#233850" />
          {[...v].map((c, j) => (
            <Ball
              key={j}
              at={[(j - 0.5) * 0.7, 0, 0.28]}
              r={0.32}
              color={c === "A" ? E : V}
            />
          ))}
        </group>
      ))}
    </group>
  );
}
export function Enzyme({ s }) {
  let activity = Math.exp(-(((s.temp - 37) / 19) ** 2));
  return (
    <group>
      <mesh scale={[1.7, 0.85 + activity * 0.4, 1.05]}>
        <sphereGeometry args={[1, 40, 32, 0, Math.PI * 1.8]} />
        <meshStandardMaterial
          color={V}
          roughness={0.32}
          side={THREE.DoubleSide}
        />
      </mesh>
      {Array.from({ length: Math.round(s.substrate / 10) }, (_, i) => (
        <Ball
          key={i}
          at={[2.1 * Math.sin(i * 2.4), 1.4 * Math.cos(i * 2.4), 0.8]}
          r={0.25}
          color={G}
        />
      ))}
      <Ball
        at={activity > 0.65 ? [1.34, 0.08, 0.05] : [2.5, 0.65, 0]}
        r={0.32}
        color={Y}
      />
    </group>
  );
}
