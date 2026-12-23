import React, { useState } from "react";
import { Ball, Tube } from "../../components/three/primitives.jsx";
import AdvancedCanvas from "./AdvancedCanvas.jsx";
import { Slider, Value, Feedback } from "./LabFrame.jsx";
const structures = [
  {
    id: "molecular",
    name: "Molecular material",
    feature: "Covalent bonds inside molecules; attractions between molecules.",
    property:
      "A phase change can separate molecules without breaking their internal bonds.",
  },
  {
    id: "ionic",
    name: "Ionic crystal",
    feature: "Positive and negative ions alternate in an extended lattice.",
    property:
      "The solid lattice holds ions in position. When ions are mobile, electrical charge can be carried.",
  },
  {
    id: "metal",
    name: "Metallic structure",
    feature: "Positive ion cores arranged among delocalised electrons.",
    property:
      "Mobile electrons help explain electrical conductivity. The layers can slide while attraction remains.",
  },
];
function WaterCluster({ count, spacing }) {
  return (
    <group>
      {Array.from({ length: count }, (_, i) => (
        <group
          key={i}
          position={[
            ((i % 3) - 1) * spacing,
            ((Math.floor(i / 3) % 3) - 1) * spacing,
            (Math.floor(i / 9) - 0.5) * spacing,
          ]}
          rotation={[i * 0.49, i * 0.73, 0]}
        >
          <Ball r={0.19} color="#ff7771" />
          <Ball at={[-0.23, 0.16, 0]} r={0.115} color="#f4f9ff" />
          <Ball at={[0.23, 0.16, 0]} r={0.115} color="#f4f9ff" />
          <Tube from={[0, 0, 0]} to={[-0.23, 0.16, 0]} r={0.045} />
          <Tube from={[0, 0, 0]} to={[0.23, 0.16, 0]} r={0.045} />
        </group>
      ))}
    </group>
  );
}
function Lattice({ amount, spacing, metal }) {
  return (
    <group>
      {Array.from({ length: amount }, (_, i) => {
        const x = (i % 3) - 1,
          y = (Math.floor(i / 3) % 3) - 1,
          z = Math.floor(i / 9) - 1,
          positive = (x + y + z) % 2 === 0;
        const p = [x * spacing, y * spacing, z * spacing];
        return (
          <group key={i}>
            <Ball
              at={p}
              r={metal ? 0.26 : positive ? 0.23 : 0.31}
              color={metal ? "#9caec5" : positive ? "#a88ef8" : "#68dfad"}
            />
            {metal && (
              <Ball
                at={[p[0] + 0.3, p[1] + 0.26, p[2] + 0.17]}
                color="#63e9ef"
                r={0.065}
                glow={0.8}
              />
            )}
          </group>
        );
      })}
    </group>
  );
}
export default function MaterialBench() {
  const [type, setType] = useState("molecular"),
    [count, setCount] = useState(18),
    [spacing, setSpacing] = useState(1.05);
  const info = structures.find((s) => s.id === type);
  return (
    <section className="surface sv-material-bench">
      <div className="sv-panel-heading">
        <div>
          <h2>Materials assembly bench</h2>
          <p>
            Zoom out from single particles to compare three kinds of material
            structure.
          </p>
        </div>
      </div>
      <div className="sv-mode-tabs">
        {structures.map((s) => (
          <button
            className={type === s.id ? "active" : ""}
            key={s.id}
            onClick={() => setType(s.id)}
          >
            {s.name}
          </button>
        ))}
      </div>
      <div className="sv-material-grid">
        <div className="sv-material-canvas">
          <AdvancedCanvas camera={[5, 3.8, 6.7]}>
            {type === "molecular" ? (
              <WaterCluster count={count} spacing={spacing} />
            ) : (
              <Lattice
                amount={count}
                spacing={spacing}
                metal={type === "metal"}
              />
            )}
          </AdvancedCanvas>
        </div>
        <div className="sv-material-controls">
          <Slider
            label="Model particle count"
            value={count}
            min={9}
            max={27}
            step={1}
            onChange={setCount}
          />
          <Slider
            label="Relative spacing"
            value={spacing}
            min={0.8}
            max={1.6}
            step={0.05}
            onChange={setSpacing}
          />
          <Value label="Structure" value={info.name} detail={info.feature} />
          <Feedback ok title="Property explained">
            {info.property}
          </Feedback>
          <p className="small-note">
            Spheres and positions represent structure, not a synthesising
            process. Spacing is schematic. The metallic electrons are
            illustrated, not localised electrons bound to individual ions.
          </p>
        </div>
      </div>
    </section>
  );
}
