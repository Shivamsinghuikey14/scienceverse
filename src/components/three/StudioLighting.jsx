import React from "react";
import { Environment, Lightformer, Grid } from "@react-three/drei";

// Self-contained studio reflection map: no external HDRI or download.
// Generated once per scene; moving meshes then reuse the same environment.
export default function StudioLighting({ floor = true, graph = false }) {
  return (
    <>
      <color attach="background" args={["#0b1628"]} />
      <ambientLight intensity={0.42} />
      <hemisphereLight args={["#d8efff", "#18263b", 0.62]} />
      <directionalLight position={[4, 7, 5]} intensity={1.65} color="#fff6e9" />
      <directionalLight
        position={[-3, 2, -5]}
        intensity={0.75}
        color="#8cbcff"
      />
      {!graph && (
        <Environment resolution={128} frames={1} environmentIntensity={0.95}>
          <Lightformer
            form="rect"
            position={[0, 5, 2]}
            scale={[8, 3, 1]}
            rotation={[Math.PI / 2, 0, 0]}
            intensity={3.2}
            color="#eaf5ff"
          />
          <Lightformer
            form="rect"
            position={[-5, 0, 1]}
            scale={[2.5, 5, 1]}
            rotation={[0, Math.PI / 2, 0]}
            intensity={1.9}
            color="#83b4ff"
          />
          <Lightformer
            form="rect"
            position={[5, 2, -2]}
            scale={[2, 4, 1]}
            rotation={[0, -Math.PI / 2, 0]}
            intensity={1.7}
            color="#ffbf93"
          />
        </Environment>
      )}
      {floor && (
        <Grid
          position={[0, -2.15, 0]}
          args={[14, 14]}
          cellSize={0.5}
          cellColor="#223953"
          sectionColor="#3a586f"
          sectionSize={2}
          fadeDistance={16}
        />
      )}
    </>
  );
}
