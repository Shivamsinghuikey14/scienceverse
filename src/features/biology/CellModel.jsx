import React from "react";
import { RoundedBox, Line, Html } from "@react-three/drei";
import * as THREE from "three";
import { Ball, Tube } from "../../components/three/primitives.jsx";
import { cellFact } from "./cellFacts.js";

function Part({ id, focus, at = [0, 0, 0], pick, children, label = true }) {
  const select = (e) => {
    e.stopPropagation();
    pick?.(id);
  };
  return (
    <group position={at} onClick={select}>
      {children}
      {focus === id && label && (
        <Html
          center
          position={[0, 0.45, 0.36]}
          style={{ pointerEvents: "none" }}
        >
          <span className="cell-label">{cellFact(id).name}</span>
        </Html>
      )}
    </group>
  );
}
function Mito({ at, rotation, focus, pick, label }) {
  return (
    <Part id={2} focus={focus} at={at} pick={pick} label={label}>
      <group rotation={rotation}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <capsuleGeometry args={[0.23, 0.5, 10, 28]} />
          <meshPhysicalMaterial
            color="#f98164"
            opacity={0.64}
            transparent
            depthWrite={false}
            clearcoat={0.85}
            roughness={0.2}
          />
        </mesh>
        {Array.from({ length: 5 }, (_, i) => (
          <mesh
            key={i}
            position={[-0.29 + i * 0.145, 0.025, 0]}
            rotation={[0, 0.4, 0]}
            scale={[0.045, 0.16, 0.15]}
          >
            <sphereGeometry args={[1, 18, 14]} />
            <meshStandardMaterial color="#ffc690" roughness={0.3} />
          </mesh>
        ))}
      </group>
    </Part>
  );
}
function Chloroplast({ at, focus, pick, label }) {
  return (
    <Part id={3} focus={focus} at={at} pick={pick} label={label}>
      <mesh scale={[0.55, 0.27, 0.31]}>
        <sphereGeometry args={[1, 32, 22]} />
        <meshPhysicalMaterial
          color="#45b879"
          opacity={0.7}
          transparent
          depthWrite={false}
          clearcoat={0.7}
        />
      </mesh>
      {[-0.21, 0, 0.21].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          {[-0.08, 0, 0.08].map((y) => (
            <mesh key={y} position={[0, y, 0]}>
              <cylinderGeometry args={[0.145, 0.145, 0.045, 18]} />
              <meshStandardMaterial color="#9cde75" />
            </mesh>
          ))}
        </group>
      ))}
    </Part>
  );
}
export default function CellModel({ s, onPick }) {
  const plant = s.type === 1,
    focus = s.focus;
  const select = (e) => {
    e.stopPropagation();
    onPick?.(4);
  };
  const mito = [
    [-1.35, 0.84, 0.65],
    [1.45, 1.03, 0.35],
    [-1.4, -0.83, 0.45],
    [0.35, -1.45, 0.6],
    [1.55, -0.9, -0.35],
  ];
  const green = [
    [-1.9, 1.45, 0.2],
    [1.7, 1.4, 0.1],
    [-1.8, -1.4, -0.35],
    [1.7, -1.35, 0.2],
  ];
  return (
    <group scale={0.96}>
      {/* translucent rear hemisphere/cell wall exposes internal structures; front edge is selectable */}
      {plant ? (
        <>
          <RoundedBox
            args={[4.9, 3.8, 3.3]}
            radius={0.24}
            smoothness={5}
            raycast={() => null}
          >
            <meshPhysicalMaterial
              color="#619f67"
              transparent
              opacity={0.1}
              depthWrite={false}
              side={THREE.BackSide}
            />
          </RoundedBox>
          <group
            onClick={(e) => {
              e.stopPropagation();
              onPick?.(6);
            }}
          >
            {[
              [-2.37, 0, 0],
              [2.37, 0, 0],
            ].map((p, i) => (
              <RoundedBox
                key={i}
                position={p}
                args={[0.19, 3.8, 3.3]}
                radius={0.09}
              >
                <meshPhysicalMaterial
                  color={focus === 6 ? "#b5f5a4" : "#64bc70"}
                  transparent
                  opacity={0.37}
                  roughness={0.25}
                />
              </RoundedBox>
            ))}
            {[-1.85, 1.85].map((y, i) => (
              <RoundedBox
                key={i}
                position={[0, y, 0]}
                args={[4.75, 0.18, 3.3]}
                radius={0.08}
              >
                <meshPhysicalMaterial
                  color={focus === 6 ? "#b5f5a4" : "#64bc70"}
                  transparent
                  opacity={0.32}
                />
              </RoundedBox>
            ))}
          </group>
          <group onClick={select}>
            <Line
              points={[
                [-2.16, -1.62, 1.57],
                [2.16, -1.62, 1.57],
                [2.16, 1.62, 1.57],
                [-2.16, 1.62, 1.57],
                [-2.16, -1.62, 1.57],
              ]}
              lineWidth={focus === 4 ? 4 : 2}
              color="#70d7ed"
            />
          </group>
        </>
      ) : (
        <>
          <mesh scale={[2.43, 1.85, 1.6]} raycast={() => null}>
            <sphereGeometry args={[1, 64, 40]} />
            <meshPhysicalMaterial
              color="#63cbd0"
              roughness={0.23}
              transparent
              opacity={0.16}
              side={THREE.BackSide}
              depthWrite={false}
            />
          </mesh>
          <mesh rotation={[0, 0, 0]} scale={[2.43, 1.85, 1]} onClick={select}>
            <torusGeometry args={[1, 0.013, 12, 100]} />
            <meshPhysicalMaterial
              color={focus === 4 ? "#b6f8ff" : "#52b4c0"}
              emissive="#359098"
              emissiveIntensity={0.28}
            />
          </mesh>
        </>
      )}
      <Part id={1} focus={focus} at={[-0.57, 0.25, 0.4]} pick={onPick}>
        <Ball r={0.67} color="#9276e9" opacity={0.82} />
        <Ball at={[0.14, 0.13, 0.55]} r={0.23} color="#c4a8f3" />
        <mesh scale={[0.69, 0.69, 0.69]}>
          <sphereGeometry args={[1, 32, 24]} />
          <meshPhysicalMaterial
            color="#c2b2fb"
            wireframe
            transparent
            opacity={0.095}
          />
        </mesh>
      </Part>
      {mito.map((p, i) => (
        <Mito
          key={i}
          at={p}
          rotation={[0.25 * i, 0.1 * i, i * 0.65]}
          focus={focus}
          label={i === 0}
          pick={onPick}
        />
      ))}
      <group
        onClick={(e) => {
          e.stopPropagation();
          onPick?.(5);
        }}
      >
        {Array.from({ length: 32 }, (_, i) => {
          const a = i * 2.39996;
          const r = 1.25 + 0.6 * Math.sin(i * 1.8) ** 2;
          return (
            <Ball
              key={i}
              r={focus === 5 ? 0.074 : 0.052}
              at={[
                r * Math.cos(a),
                1.25 * Math.sin(a),
                0.8 * Math.sin(i * 3.1),
              ]}
              color="#f5ce75"
              glow={0.04}
            />
          );
        })}
      </group>
      {plant && (
        <>
          <Part id={7} focus={focus} at={[0.74, -0.1, -0.52]} pick={onPick}>
            <mesh scale={[1.12, 1.27, 0.85]}>
              <sphereGeometry args={[1, 40, 28]} />
              <meshPhysicalMaterial
                color="#71bcff"
                transparent
                opacity={0.3}
                depthWrite={false}
                roughness={0.14}
                clearcoat={0.8}
              />
            </mesh>
          </Part>
          {green.map((p, i) => (
            <Chloroplast
              key={i}
              at={p}
              focus={focus}
              pick={onPick}
              label={i === 0}
            />
          ))}
        </>
      )}
      {focus === 8 && (
        <Html
          center
          position={[0, -0.52, 1.45]}
          style={{ pointerEvents: "none" }}
        >
          <span className="cell-label">Cytoplasm</span>
        </Html>
      )}
    </group>
  );
}
