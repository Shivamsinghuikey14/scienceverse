import React, { useEffect, useState } from "react";
import {
  Thermometer,
  Flame,
  Snowflake,
  Wind,
  Activity,
  Atom,
  RotateCcw,
} from "lucide-react";
import AdvancedCanvas from "./AdvancedCanvas.jsx";
import LabFrame, { StagePanel, Slider, Value, Feedback } from "./LabFrame.jsx";
import { GasParticles, WaterParticles, PairModel } from "./ParticleModels.jsx";
import {
  waterPhase,
  phaseStops,
  idealGas,
  interaction,
} from "./chemistryModel.js";
import LabNotebook from "../notebook/LabNotebook.jsx";

function HeatingCurve({ q }) {
  const w = 560,
    h = 206,
    left = 54,
    top = 14,
    chartw = 488,
    charth = 150;
  const x = (v) => left + (v / 3132) * chartw,
    y = (t) => top + ((135 - t) / 170) * charth;
  const points = phaseStops
    .map((v) => x(v) + "," + y(waterPhase(v).temperature))
    .join(" ");
  return (
    <div className="sv-curve">
      <svg
        viewBox={"0 0 " + w + " " + h}
        role="img"
        aria-label="Heating curve. Flat sections at zero and one hundred degrees Celsius."
      >
        {[0, 50, 100].map((temp) => (
          <g key={temp}>
            <line
              x1={left}
              x2={w - 15}
              y1={y(temp)}
              y2={y(temp)}
              stroke="#37536b"
              strokeDasharray="4 4"
            />
            <text x={left - 10} y={y(temp) + 4} textAnchor="end">
              {temp}°
            </text>
          </g>
        ))}
        <rect
          x={x(63)}
          y={top}
          width={x(397) - x(63)}
          height={charth}
          fill="#84b3ff"
          opacity=".09"
        />
        <rect
          x={x(815)}
          y={top}
          width={x(3072) - x(815)}
          height={charth}
          fill="#f6ba70"
          opacity=".08"
        />
        <polyline
          points={points}
          fill="none"
          stroke="#7ee9e5"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <line
          x1={x(q)}
          y1={top}
          x2={x(q)}
          y2={top + charth}
          stroke="#ffd28c"
          strokeDasharray="3 4"
        />
        <circle
          cx={x(q)}
          cy={y(waterPhase(q).temperature)}
          r="6"
          fill="#ffd28c"
          stroke="#17263b"
          strokeWidth="2"
        />
        {[0, 800, 1600, 2400, 3132].map((v) => (
          <text key={v} x={x(v)} y={top + charth + 19} textAnchor="middle">
            {v}
          </text>
        ))}
        <text x={left + chartw / 2} y="202" textAnchor="middle">
          Specific energy added (kJ/kg)
        </text>
        <text x={x(220)} y={y(0) - 9} textAnchor="middle">
          Melting
        </text>
        <text x={x(1850)} y={y(100) - 10} textAnchor="middle">
          Boiling
        </text>
      </svg>
    </div>
  );
}
function ForceCurve({ distance, strength }) {
  const X = (r) => 45 + ((r - 0.8) / 2.2) * 470,
    Y = (v) => 75 - Math.min(4, Math.max(-2, v)) * 23;
  const points = Array.from({ length: 181 }, (_, i) => {
    const r = 0.8 + (i * 2.2) / 180;
    return X(r) + "," + Y(interaction(r, strength).energy);
  }).join(" ");
  return (
    <div className="sv-curve">
      <svg
        viewBox="0 0 560 150"
        role="img"
        aria-label="Interaction energy curve with a minimum at equilibrium"
      >
        <line x1="45" x2="515" y1="75" y2="75" stroke="#4a6078" />
        <polyline
          points={points}
          fill="none"
          stroke="#9de6de"
          strokeWidth="3"
        />
        <circle
          cx={X(distance)}
          cy={Y(interaction(distance, strength).energy)}
          r="6"
          fill="#ffd28c"
        />
        <text x="45" y="138">
          0.8
        </text>
        <text x="515" y="138" textAnchor="end">
          3.0
        </text>
        <text x="280" y="138" textAnchor="middle">
          Relative separation
        </text>
        <text x="110" y="22">
          Repulsion
        </text>
        <text x="255" y="112">
          Attraction well
        </text>
      </svg>
    </div>
  );
}
export default function MatterLab(props) {
  const [mode, setMode] = useState("water"),
    [q, setQ] = useState(0),
    [rate, setRate] = useState(0);
  const [gas, setGas] = useState({ kelvin: 300, volume: 24, moles: 1 }),
    [pair, setPair] = useState({ distance: 1.5, strength: 1 });
  const [paused, setPaused] = useState(false),
    [camera, setCamera] = useState(0),
    [expand, setExpand] = useState(false);
  const state = waterPhase(q),
    readout = idealGas(gas),
    force = interaction(pair.distance, pair.strength);
  useEffect(() => {
    if (!rate || paused || mode !== "water") return;
    const timer = setInterval(
      () => setQ((v) => Math.max(0, Math.min(3132, v + rate * 12))),
      100,
    );
    return () => clearInterval(timer);
  }, [rate, paused, mode]);
  const reset = () => {
    setQ(0);
    setRate(0);
    setGas({ kelvin: 300, volume: 24, moles: 1 });
    setPair({ distance: 1.5, strength: 1 });
    setPaused(false);
  };
  return (
    <LabFrame
      {...props}
      title="Matter & energy laboratory"
      description="Investigate matter at the molecular level: add or remove energy, compress a model gas, and compare particle attraction with short-range repulsion."
    >
      <div className="sv-mode-tabs">
        {[
          ["water", "Phase changes", Thermometer],
          ["gas", "Gas pressure", Wind],
          ["force", "Particle interactions", Atom],
        ].map(([id, name, Icon]) => (
          <button
            key={id}
            className={mode === id ? "active" : ""}
            onClick={() => {
              setMode(id);
              setRate(0);
            }}
          >
            <Icon size={20} />
            {name}
          </button>
        ))}
      </div>
      <div className="sv-workspace">
        <StagePanel
          label={
            mode === "water"
              ? "Water molecular chamber"
              : mode === "gas"
                ? "Ideal gas chamber"
                : "Interparticle force viewer"
          }
          paused={paused}
          setPaused={setPaused}
          reset={() => setCamera((v) => v + 1)}
          expand={expand}
          setExpand={setExpand}
          overlay={
            <div className="sv-overlay">
              <small>
                {mode === "water"
                  ? "PHASE"
                  : mode === "gas"
                    ? "PRESSURE"
                    : "NET INTERACTION"}
              </small>
              <strong className="sv-phase-title">
                {mode === "water"
                  ? state.phase
                  : mode === "gas"
                    ? readout.pressure.toFixed(1) + " kPa"
                    : Math.abs(force.force) < 0.02
                      ? "Weak"
                      : force.force > 0
                        ? "Repulsive"
                        : "Attractive"}
              </strong>
              <span>
                {mode === "water"
                  ? state.temperature.toFixed(1) + " °C"
                  : mode === "gas"
                    ? gas.kelvin + " K"
                    : "Dimensionless model"}
              </span>
            </div>
          }
        >
          <AdvancedCanvas
            reset={camera}
            camera={[6, 4, 8]}
            animated={mode !== "force"}
          >
            {mode === "water" ? (
              <WaterParticles state={state} paused={paused} />
            ) : mode === "gas" ? (
              <GasParticles {...gas} paused={paused} />
            ) : (
              <PairModel {...pair} />
            )}
          </AdvancedCanvas>
        </StagePanel>
        <aside className="surface sv-instruments">
          <div className="sv-panel-heading">
            <h2>
              {mode === "water"
                ? "Thermal controls"
                : mode === "gas"
                  ? "Gas measurements"
                  : "Interaction controls"}
            </h2>
            <button
              className="iconbutton"
              aria-label="Reset chamber"
              onClick={reset}
            >
              <RotateCcw size={18} />
            </button>
          </div>
          {mode === "water" ? (
            <>
              <div className="sv-segment thermal">
                <button
                  className={rate < 0 ? "active" : ""}
                  onClick={() => setRate(-1)}
                >
                  <Snowflake size={16} /> Cool
                </button>
                <button
                  className={rate === 0 ? "active" : ""}
                  onClick={() => setRate(0)}
                >
                  Hold
                </button>
                <button
                  className={rate > 0 ? "active" : ""}
                  onClick={() => setRate(1)}
                >
                  <Flame size={16} /> Heat
                </button>
              </div>
              <Slider
                label="Specific energy added"
                value={q}
                min={0}
                max={3132}
                step={1}
                unit="kJ/kg"
                onChange={(v) => {
                  setQ(v);
                  setRate(0);
                }}
              />
              <div className="sv-presets">
                {[
                  ["Ice", 0],
                  ["Melting", 230],
                  ["Water", 500],
                  ["Boiling", 1943],
                  ["Vapour", 3132],
                ].map(([name, v]) => (
                  <button
                    key={name}
                    onClick={() => {
                      setQ(v);
                      setRate(0);
                    }}
                  >
                    {name}
                  </button>
                ))}
              </div>
              <div className="sv-values">
                <Value
                  label="Temperature"
                  value={state.temperature.toFixed(1) + " °C"}
                />
                <Value label="Pressure" value="1 atm" />
                <Value label="Phase" value={state.phase} />
              </div>
              <div className="sv-phase-meter">
                {[
                  ["Solid", state.solid, "#9bbdff"],
                  ["Liquid", state.liquid, "#40c8ec"],
                  ["Gas", state.gas, "#ffc37e"],
                ].map(([name, f, color]) => (
                  <div key={name}>
                    <div>
                      <span>{name}</span>
                      <b>{Math.round(f * 100)}%</b>
                    </div>
                    <div className="sv-meter">
                      <i style={{ width: f * 100 + "%", background: color }} />
                    </div>
                  </div>
                ))}
              </div>
              <Feedback
                ok={state.latent}
                title={
                  state.latent
                    ? "Energy changes phase, not temperature"
                    : "Temperature and particle motion"
                }
              >
                {state.latent
                  ? "At this idealised plateau, added energy goes into overcoming intermolecular attractions. The temperature stays approximately constant while both phases coexist."
                  : "Added energy increases average particle kinetic energy. Cooling reverses the process. Water molecules remain H₂O throughout."}
              </Feedback>
              <p className="small-note">
                Approximate equilibrium heating curve of pure water at standard
                pressure. Motion and spacing are illustrative, not a molecular
                dynamics calculation.
              </p>
            </>
          ) : mode === "gas" ? (
            <>
              <Slider
                label="Temperature"
                value={gas.kelvin}
                min={150}
                max={600}
                step={5}
                unit="K"
                onChange={(v) => setGas((s) => ({ ...s, kelvin: v }))}
              />
              <Slider
                label="Volume"
                value={gas.volume}
                min={8}
                max={40}
                step={1}
                unit="L"
                onChange={(v) => setGas((s) => ({ ...s, volume: v }))}
              />
              <Slider
                label="Amount"
                value={gas.moles}
                min={0.25}
                max={2}
                step={0.25}
                unit="mol"
                onChange={(v) => setGas((s) => ({ ...s, moles: v }))}
              />
              <div className="sv-values">
                <Value
                  label="Pressure"
                  value={readout.pressure.toFixed(1) + " kPa"}
                />
                <Value
                  label="Kinetic energy"
                  value={(readout.kinetic / 1000).toFixed(2) + " kJ/mol"}
                  detail="Translational"
                />
              </div>
              <Feedback ok title="PV = nRT">
                At fixed temperature and amount, less volume means higher
                pressure. At fixed volume, doubling Kelvin temperature doubles
                ideal-gas pressure. Represented particles are a sample, not
                actual molecules.
              </Feedback>
              <p className="small-note">
                The visual particle paths bounce at the box boundary. The
                pressure is computed from the ideal gas law, not measured from
                simulated collisions.
              </p>
            </>
          ) : (
            <>
              <Slider
                label="Relative separation"
                value={pair.distance}
                min={0.8}
                max={3}
                step={0.01}
                onChange={(v) => setPair((s) => ({ ...s, distance: v }))}
              />
              <Slider
                label="Attraction strength"
                value={pair.strength}
                min={0.5}
                max={2}
                step={0.1}
                onChange={(v) => setPair((s) => ({ ...s, strength: v }))}
              />
              <div className="sv-values">
                <Value label="Potential" value={force.energy.toFixed(2)} />
                <Value label="Signed force" value={force.force.toFixed(2)} />
              </div>
              <Feedback
                ok={force.force < 0}
                title={
                  force.force > 0
                    ? "Too close: repulsion"
                    : "Attraction draws particles together"
                }
              >
                The model has a minimum near separation 1.12. Below that
                position the force pushes particles apart; above it attraction
                becomes weaker with distance. This is a normalised pair
                potential, not a chemical bond-energy calculator.
              </Feedback>
            </>
          )}
        </aside>
      </div>
      {mode === "water" && (
        <section className="surface sv-chart-card">
          <div className="sv-panel-heading">
            <div>
              <h2>Live heating curve</h2>
              <p>
                Locate the marker as the same molecules warm, melt and boil.
              </p>
            </div>
            <Activity size={23} />
          </div>
          <HeatingCurve q={q} />
          <div className="sv-values">
            <Value
              label="Specific heat of liquid water"
              value="≈ 4.18 kJ/kg·K"
            />
            <Value label="Energy of melting" value="≈ 334 kJ/kg" />
            <Value label="Energy of vaporisation" value="≈ 2,257 kJ/kg" />
          </div>
        </section>
      )}
      {mode === "force" && (
        <section className="surface sv-chart-card">
          <h2>Potential energy versus separation</h2>
          <ForceCurve {...pair} />
        </section>
      )}
      <LabNotebook
        key={mode}
        labId={props.chapter.id + "-" + mode}
        values={
          mode === "water"
            ? {
                energy: q,
                temperature: +state.temperature.toFixed(2),
                phase: state.phase,
              }
            : mode === "gas"
              ? gas
              : pair
        }
        metric={
          mode === "water"
            ? {
                label: "Temperature",
                value: state.temperature.toFixed(1) + " °C",
                detail: state.phase,
              }
            : mode === "gas"
              ? {
                  label: "Pressure",
                  value: readout.pressure.toFixed(2) + " kPa",
                  detail: "Ideal gas",
                }
              : {
                  label: "Relative force",
                  value: force.force.toFixed(3),
                  detail: "Dimensionless",
                }
        }
      />
    </LabFrame>
  );
}
