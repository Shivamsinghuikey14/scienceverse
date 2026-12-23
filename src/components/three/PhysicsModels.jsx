import React, { useMemo, useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { Line, Grid, Html, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import {
  shellCounts,
  quadratic as solveQuadratic,
} from "../../data/experiments.js";
import { Ball, Cube, Tube, Ring, P, N, E, G, V, Y } from "./primitives.jsx";
function ForceArrow({ direction, amount, color }) {
  if (amount <= 0) return null;
  const l = 0.5 + Math.min(1.25, amount / 25);
  return (
    <group
      position={[direction * 0.72, 0.43, 0]}
      rotation={[0, 0, (-direction * Math.PI) / 2]}
    >
      <mesh position={[0, l / 2, 0]}>
        <cylinderGeometry args={[0.034, 0.034, l, 14]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[0, l + 0.08, 0]}>
        <coneGeometry args={[0.12, 0.22, 20]} />
        <meshStandardMaterial color={color} />
      </mesh>
    </group>
  );
}
export function Track({ s, paused }) {
  const ref = useRef(),
    wheel = useRef([]),
    run = useRef(0);
  const isForce = s.force !== undefined;
  const a = isForce ? (s.force - s.friction) / s.mass : 0;
  useEffect(() => {
    run.current = 0;
  }, [s.force, s.friction, s.mass, s.height]);
  useFrame((_, dt) => {
    if (!ref.current) return;
    if (!paused) run.current += Math.min(dt, 0.05);
    let x = 0,
      velocity = 0;
    if (isForce && Math.abs(a) > 0.001) {
      const duration = Math.sqrt(9 / Math.abs(a));
      const t = run.current % (duration + 0.65),
        motion = Math.min(t, duration);
      x = (a > 0 ? -2.25 : 2.25) + 0.5 * a * motion * motion;
      velocity = t < duration ? a * motion : 0;
    } else if (!isForce) {
      x = Math.sin(run.current * 0.4 * Math.sqrt(s.height || 5)) * 2.1;
      velocity =
        Math.cos(run.current * 0.4 * Math.sqrt(s.height || 5)) *
        0.84 *
        Math.sqrt(s.height || 5);
    }
    ref.current.position.x = x;
    if (!paused)
      wheel.current.forEach((w) => {
        if (w) w.rotation.z -= (velocity * Math.min(dt, 0.05)) / 0.24;
      });
  });
  return (
    <group>
      <RoundedBox
        args={[6.5, 0.24, 1.9]}
        radius={0.07}
        position={[0, -1.08, 0]}
      >
        <meshPhysicalMaterial
          color="#2c435b"
          roughness={0.48}
          metalness={0.35}
        />
      </RoundedBox>
      {[-0.66, 0.66].map((z) => (
        <Tube
          key={z}
          from={[-3.2, -0.91, z]}
          to={[3.2, -0.91, z]}
          r={0.043}
          color="#a5bfcc"
        />
      ))}
      {Array.from({ length: 13 }, (_, i) => (
        <mesh key={i} position={[-3 + i * 0.5, -0.938, 0.87]}>
          <boxGeometry args={[0.018, 0.012, 0.11]} />
          <meshStandardMaterial color="#a7c7db" />
        </mesh>
      ))}
      <group ref={ref} position={[0, -0.6, 0]}>
        <RoundedBox args={[1.35, 0.46, 0.95]} radius={0.13}>
          <meshPhysicalMaterial
            color={isForce ? "#8175ec" : "#4ac3d5"}
            metalness={0.25}
            roughness={0.25}
            clearcoat={0.8}
          />
        </RoundedBox>
        <RoundedBox
          args={[0.82, 0.2, 0.8]}
          radius={0.065}
          position={[0, 0.31, 0]}
        >
          <meshPhysicalMaterial
            color="#b7cbdc"
            metalness={0.55}
            roughness={0.22}
          />
        </RoundedBox>
        {[-0.43, 0.43].flatMap((x, i) =>
          [-0.56, 0.56].map((z, j) => (
            <group
              key={x + "," + z}
              position={[x, -0.27, z]}
              ref={(el) => (wheel.current[i * 2 + j] = el)}
            >
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.23, 0.23, 0.18, 32]} />
                <meshPhysicalMaterial color="#1b2432" roughness={0.55} />
              </mesh>
              <mesh position={[0, 0, z > 0 ? 0.102 : -0.102]}>
                <circleGeometry args={[0.13, 24]} />
                <meshStandardMaterial
                  color="#9db1c4"
                  side={THREE.DoubleSide}
                  metalness={0.7}
                />
              </mesh>
              <mesh position={[0.078, 0, z > 0 ? 0.112 : -0.112]}>
                <circleGeometry args={[0.035, 10]} />
                <meshStandardMaterial color="#263f55" side={THREE.DoubleSide} />
              </mesh>
            </group>
          )),
        )}
        {isForce && (
          <>
            <ForceArrow direction={1} amount={s.force} color="#76e8d1" />
            <ForceArrow direction={-1} amount={s.friction} color="#ff8e86" />
          </>
        )}
      </group>
      {!isForce && (
        <>
          <Cube
            at={[2.25, s.height * 0.24 - 0.8, 0]}
            size={[0.46, 0.48 * s.height, 0.46]}
            color={Y}
          />
          <Ball at={[2.25, s.height * 0.48 - 0.5, 0]} r={0.28} color={Y} />
        </>
      )}
    </group>
  );
}
export function Wave({ s, paused }) {
  const ref = useRef(),
    phase = useRef(0),
    long = s.waveType === 1;
  useFrame((_, dt) => {
    if (!ref.current) return;
    if (!paused)
      phase.current =
        (phase.current + Math.min(dt, 0.05) * s.frequency * 0.32) % 1;
    ref.current.children.forEach((m, i) => {
      const x = -3.2 + (i * 6.4) / 64,
        displacement =
          Math.sin(2 * Math.PI * (x / s.wavelength - phase.current)) *
          s.amplitude;
      m.position.set(
        long ? x + displacement * 0.11 : x,
        long ? 0 : displacement * 0.72,
        0,
      );
    });
  });
  return (
    <group>
      <Tube from={[-3.45, 0, 0]} to={[3.45, 0, 0]} r={0.018} color="#617c94" />
      <Line
        points={[
          [0, -1.55, 0],
          [0, 1.55, 0],
        ]}
        color="#bda776"
        dashed
        dashSize={0.08}
        gapSize={0.08}
      />
      <group ref={ref}>
        {Array.from({ length: 65 }, (_, i) => (
          <Ball
            key={i}
            at={[-3.2 + i * 0.1, 0, 0]}
            r={i === 32 ? 0.12 : 0.069}
            color={i === 32 ? "#ffcf69" : "#62c8ed"}
            glow={i === 32 ? 0.22 : 0.045}
          />
        ))}
      </group>
      {[-3, -2, -1, 0, 1, 2, 3].map((x) => (
        <group key={x}>
          <Tube
            from={[x, -1.62, 0.2]}
            to={[x, -1.62, 0.32]}
            r={0.012}
            color="#a9bfcf"
          />
          <Html
            position={[x, -1.85, 0.22]}
            center
            style={{ pointerEvents: "none", fontSize: 10, color: "#b9d0e2" }}
          >
            {x}
          </Html>
        </group>
      ))}
      <Html position={[0, 1.82, 0]} center style={{ pointerEvents: "none" }}>
        <span className="circuit-label">
          {long
            ? "Longitudinal · motion parallel"
            : "Transverse · motion perpendicular"}
        </span>
      </Html>
    </group>
  );
}
export function Circuit({ s, paused }) {
  const power = s.topology === 3 ? 0 : s.voltage / s.resistance;
  const lamp = (x, z) => (
    <group position={[x, -0.1, z]}>
      <Cube at={[0, -0.4, 0]} size={[0.85, 0.3, 0.8]} color="#758da9" />
      <Ball
        at={[0, 0.2, 0]}
        color={power ? "#ffcb6c" : "#71869b"}
        r={0.43}
        glow={Math.min(2, power / 3)}
        opacity={0.9}
      />
    </group>
  );
  return (
    <group>
      <Cube at={[-2, -0.1, 0]} size={[0.65, 1.1, 0.7]} color="#426b7f" />
      <Cube at={[-2, 0.5, 0]} size={[0.25, 0.12, 0.2]} color={P} />
      {[
        [-2, -0.4, -1.2],
        [-2, -0.4, 1.2],
        [2, -0.4, 1.2],
        [2, -0.4, -1.2],
      ].map((q, i, ar) => (
        <Tube
          key={i}
          from={q}
          to={ar[(i + 1) % ar.length]}
          r={0.06}
          color={power ? E : "#536c82"}
        />
      ))}
      {lamp(1.4, 0)}
      {(s.topology === 1 || s.topology === 2) &&
        lamp(0, s.topology === 2 ? -0.75 : 0)}
      {power > 0 && (
        <pointLight
          position={[1.4, 0.7, 0]}
          color="#ffb848"
          intensity={Math.min(30, power * 5)}
        />
      )}
    </group>
  );
}
export function Orbit({ s, paused }) {
  const ref = useRef();
  const angle = useRef(0);
  useFrame((_, dt) => {
    if (!paused && ref.current) {
      angle.current += Math.min(dt, 0.05) * Math.sqrt(s.mass / s.radius) * 0.55;
      const a = angle.current;
      ref.current.position.set(
        Math.cos(a) * s.radius * 0.36,
        0,
        Math.sin(a) * s.radius * 0.36,
      );
    }
  });
  return (
    <group>
      <Ball r={0.48 + s.mass * 0.05} color={Y} glow={0.8} />
      <Ring radius={s.radius * 0.36} color={E} />
      <group ref={ref}>
        <Ball r={0.22} color="#62a8f0" />
      </group>
    </group>
  );
}
export function Optics({ s }) {
  let a = (s.angle * Math.PI) / 180,
    b = Math.asin(Math.sin(a) / s.index);
  return (
    <group>
      <Cube
        at={[0, -0.9, 0]}
        size={[5, 1.7, 3]}
        color="#70c4f2"
        opacity={0.23}
      />
      <Line
        points={[
          [0, -2.3, 0],
          [0, 2.3, 0],
        ]}
        dashed
        dashSize={0.15}
        gapSize={0.12}
        color="#a6bfd1"
        lineWidth={1}
      />
      <Line
        points={[
          [-Math.sin(a) * 2.4, Math.cos(a) * 2.4, 0],
          [0, 0, 0],
          [Math.sin(b) * 2.4, -Math.cos(b) * 2.4, 0],
        ]}
        color={Y}
        lineWidth={4}
      />
    </group>
  );
}
export function Projectile({ s, paused }) {
  const ref = useRef();
  const elapsed = useRef(0);
  useEffect(() => {
    elapsed.current = 0;
  }, [s.height, s.speed]);
  const tmax =
    (s.speed + Math.sqrt(s.speed * s.speed + 19.62 * s.height)) / 9.81;
  const path = Array.from({ length: 81 }, (_, i) => {
    let t = (tmax * i) / 80;
    return [
      -3 + (6 * t) / tmax,
      Math.max(0, (s.height + s.speed * t - 4.905 * t * t) * 0.47) - 1.1,
      0,
    ];
  });
  useFrame((_, dt) => {
    if (!paused && ref.current) {
      elapsed.current += Math.min(dt, 0.05) * 0.65;
      let t = Math.min(elapsed.current % (tmax + 0.42), tmax);
      ref.current.position.set(
        -3 + (6 * t) / tmax,
        Math.max(0, (s.height + s.speed * t - 4.905 * t * t) * 0.47) - 1.1,
        0,
      );
    }
  });
  return (
    <group>
      <Cube at={[0, -1.3, 0]} size={[7, 0.12, 3.7]} color="#715235" />
      {[-1.65, 1.65].map((z, i) => (
        <Tube
          key={i}
          from={[-3.4, -1.2, z]}
          to={[3.4, -1.2, z]}
          r={0.018}
          color="#f3e0c6"
        />
      ))}
      <Ring radius={0.85} color="#f0d8c3" opacity={0.9} />
      <Line points={path} color={E} lineWidth={3} />
      <group ref={ref} position={path[0]}>
        <Ball color="#ee963f" r={0.22} />
        <Ring radius={0.221} rotation={[0, 0, 0]} color="#392d2c" opacity={1} />
        <Ring radius={0.222} color="#392d2c" opacity={1} />
      </group>
      <Tube
        from={[3.25, -1.2, -0.75]}
        to={[3.25, 1.4, -0.75]}
        r={0.045}
        color="#b0c1cc"
      />
      <Cube
        at={[3.25, 1.48, -0.75]}
        size={[0.06, 0.75, 1.1]}
        color="#daf1f4"
        opacity={0.54}
      />
    </group>
  );
}
