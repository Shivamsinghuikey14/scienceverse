import React from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import StudioLighting from "../../components/three/StudioLighting.jsx";

export default function AdvancedCanvas({
  children,
  reset = 0,
  camera = [5, 3.8, 7],
  floor = true,
  animated = false,
}) {
  return (
    <Canvas
      key={reset}
      frameloop={animated ? "always" : "demand"}
      camera={{ position: camera, fov: 42 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true }}
      fallback={
        <p className="no-webgl">
          WebGL is unavailable. Use the controls and numerical readouts.
        </p>
      }
    >
      <StudioLighting floor={floor} />
      {children}
      <OrbitControls
        makeDefault
        enableDamping
        dampingFactor={0.095}
        enablePan={false}
        minDistance={3.2}
        maxDistance={22}
      />
    </Canvas>
  );
}
