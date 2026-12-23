import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Ball, Ring, P, N, E } from "./primitives.jsx";
import { shellCounts } from "../../data/experiments.js";

function ElectronShell({ index, count, selected, paused, onPick }) {
  const rotor = useRef();
  const radius = 1.1 + index * 0.67;
  useFrame((_, dt) => {
    if (!paused && rotor.current)
      rotor.current.rotation.y += Math.min(dt, 0.05) * (0.65 - index * 0.11);
  });
  return (
    <group rotation={[0.25 + index * 0.31, index * 0.62, 0.14 + index * 0.17]}>
      <Ring
        radius={radius}
        color={count ? "#77bdd8" : "#52768e"}
        opacity={count ? 0.75 : 0.26}
      />
      <group ref={rotor}>
        {Array.from({ length: count }, (_, i) => {
          const a = (2 * Math.PI * i) / count + index * 0.48;
          const position = [radius * Math.cos(a), 0, radius * Math.sin(a)];
          return (
            <group key={i} position={position}>
              <Ball
                r={0.126}
                color={E}
                glow={selected === "e" ? 0.68 : 0.23}
                onClick={(e) => {
                  e.stopPropagation();
                  onPick?.("e");
                }}
              />
            </group>
          );
        })}
      </group>
    </group>
  );
}
export default function AtomModel({ s, paused = false, onPick }) {
  const p = s.p ?? 8,
    n = s.n ?? 8,
    e = s.e ?? p;
  const total = p + n,
    sh = shellCounts(e);
  const shellCount = Math.max(sh.length, s.targetShells || 1);
  const positions = useMemo(
    () =>
      Array.from({ length: total }, (_, i) => {
        // Interleave types instead of separating the nucleus into proton/neutron hemispheres.
        const proton =
          Math.floor(((i + 1) * p) / Math.max(1, total)) >
          Math.floor((i * p) / Math.max(1, total));
        if (total === 1) return { pos: [0, 0, 0], type: proton ? "p" : "n" };
        const y = 1 - (2 * (i + 0.5)) / total;
        const radius = 0.235 * Math.cbrt(total);
        const spiral = i * 2.399963;
        return {
          pos: [
            radius * Math.sqrt(1 - y * y) * Math.cos(spiral),
            radius * y,
            radius * Math.sqrt(1 - y * y) * Math.sin(spiral),
          ],
          type: proton ? "p" : "n",
        };
      }),
    [p, n, total],
  );
  return (
    <group position={[0, 0.25, 0]}>
      {positions.map(({ pos, type }, i) => (
        <group key={i} position={pos}>
          <Ball
            r={0.205}
            color={type === "p" ? P : N}
            glow={s.selected === type ? 0.35 : 0}
            onClick={(ev) => {
              ev.stopPropagation();
              onPick?.(type);
            }}
          />
        </group>
      ))}
      {Array.from({ length: shellCount }, (_, i) => (
        <ElectronShell
          key={i}
          index={i}
          count={sh[i] || 0}
          paused={paused}
          selected={s.selected}
          onPick={onPick}
        />
      ))}
    </group>
  );
}
