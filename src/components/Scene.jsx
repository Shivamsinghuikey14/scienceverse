import React from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import StudioLighting from "./three/StudioLighting.jsx";
import Atom from "./three/AtomModel.jsx";
import Circuit from "../features/physics/CircuitModel.jsx";
import {
  Molecule,
  Particles,
  Separation,
  Reaction,
} from "./three/ChemistryModels.jsx";
import {
  Track,
  Wave,
  Orbit,
  Optics,
  Projectile,
} from "./three/PhysicsModels.jsx";
import { Cell, Leaf, Eco, Genes, Enzyme } from "./three/BiologyModels.jsx";
import {
  Blocks,
  Balance,
  Graph,
  Geometry,
  Bars,
  Triangle,
  Vectors,
} from "./three/MathModels.jsx";
const views = {
  projectile: Projectile,
  enzyme: Enzyme,
  orbit: Orbit,
  optics: Optics,
  triangle: Triangle,
  vectors: Vectors,
  genes: Genes,
  atom: Atom,
  molecule: Molecule,
  matter: Particles,
  separation: Separation,
  reaction: Reaction,
  track: Track,
  wave: Wave,
  circuit: Circuit,
  cell: Cell,
  membrane: Particles,
  leaf: Leaf,
  blocks: Blocks,
  balance: Balance,
  graph: Graph,
  quadratic: Graph,
  geometry: Geometry,
  bars: Bars,
  ecosystem: Eco,
};
function Stage({ kind, s, paused, onPick }) {
  const View = views[kind] || Atom;
  const params =
    kind === "matter"
      ? { state: 2, ...s }
      : kind === "molecule"
        ? { model: 0, spread: 100, ...s }
        : s;
  return (
    <>
      <StudioLighting
        floor={!["graph", "quadratic"].includes(kind)}
        graph={["graph", "quadratic"].includes(kind)}
      />
      <View
        s={params}
        paused={paused}
        membrane={kind === "membrane"}
        quadratic={kind === "quadratic"}
        onPick={onPick}
      />
      <OrbitControls
        makeDefault
        enableDamping
        dampingFactor={0.095}
        enablePan={false}
        minDistance={3.5}
        maxDistance={17}
        enableRotate={true}
      />
    </>
  );
}
export default function Scene({
  kind,
  s,
  paused = false,
  reset = 0,
  flat = false,
  onPick,
}) {
  return (
    <Canvas
      key={reset}
      frameloop={
        [
          "atom",
          "matter",
          "membrane",
          "track",
          "wave",
          "orbit",
          "projectile",
          "circuit",
          "quadratic",
          "separation",
        ].includes(kind)
          ? "always"
          : "demand"
      }
      camera={{
        position: flat
          ? [0, 0, 9]
          : kind === "graph" || kind === "quadratic"
            ? [0, 0, 10]
            : kind === "atom"
              ? [3.7, 2.6, 5.2]
              : [5, 3.6, 7],
        fov: 43,
      }}
      dpr={[1, 1.7]}
      gl={{ antialias: true, alpha: false }}
      fallback={
        <div className="no-webgl">
          3D requires WebGL. You can still use the controls and calculations.
        </div>
      }
    >
      <Stage kind={kind} s={s} paused={paused} onPick={onPick} />
    </Canvas>
  );
}
