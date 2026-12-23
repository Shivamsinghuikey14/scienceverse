import React, { useState } from "react";
import {
  Atom,
  Plus,
  Minus,
  Search,
  RotateCcw,
  ArrowUpRight,
} from "lucide-react";
import Scene from "../../components/Scene.jsx";
import LabFrame, { StagePanel, Value, Feedback } from "./LabFrame.jsx";
import {
  classroomElements,
  atomByNumber,
  inspectAtom,
  missions,
} from "./chemistryModel.js";
import LabNotebook from "../notebook/LabNotebook.jsx";
import AtomCoach, { ParticleInspector } from "./AtomCoach.jsx";
import { shellCounts } from "../../data/experiments.js";

const particles = [
  { key: "p", name: "Protons", color: "#ff8882", charge: "+1", max: 20 },
  { key: "n", name: "Neutrons", color: "#b4c7db", charge: "0", max: 24 },
  { key: "e", name: "Electrons", color: "#67e7f2", charge: "−1", max: 20 },
];

function ElementAtlas({ selected, onSelect }) {
  const [search, setSearch] = useState("");
  const [group, setGroup] = useState("all");
  return (
    <section className="surface sv-atlas">
      <div className="sv-panel-heading">
        <div>
          <h2>Element atlas</h2>
          <p>Interactive first 20 elements, arranged by group and period.</p>
        </div>
        <a
          className="secondary"
          href="https://periodic-table.rsc.org/"
          target="_blank"
          rel="noopener noreferrer"
        >
          All 118 · RSC <ArrowUpRight size={16} />
        </a>
      </div>
      <div className="sv-atlas-filters">
        <label>
          <Search size={16} />
          <input
            aria-label="Search classroom elements"
            placeholder="Name, symbol or number"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
        <select
          aria-label="Element group filter"
          value={group}
          onChange={(e) => setGroup(e.target.value)}
        >
          <option value="all">All groups</option>
          {[1, 2, 13, 14, 15, 16, 17, 18].map((g) => (
            <option key={g} value={g}>
              Group {g}
            </option>
          ))}
        </select>
      </div>
      <div className="sv-period-scroll">
        <div className="sv-period-grid">
          {Array.from({ length: 18 }, (_, i) => (
            <span
              style={{ gridColumn: i + 1, gridRow: 1 }}
              className="sv-group-label"
              key={i}
            >
              {i + 1}
            </span>
          ))}
          {classroomElements.map((e) => {
            const match =
              (group === "all" || Number(group) === e.group) &&
              [e.name.toLowerCase(), e.symbol.toLowerCase(), String(e.z)].some(
                (v) => v.includes(search.trim().toLowerCase()),
              );
            return (
              <button
                key={e.z}
                aria-label={"Inspect " + e.name}
                disabled={!match}
                className={
                  "sv-element group-" +
                  e.group +
                  (selected === e.z ? " chosen" : "")
                }
                style={{ gridColumn: e.group, gridRow: e.period + 1 }}
                onClick={() => onSelect(e)}
              >
                <small>{e.z}</small>
                <strong>{e.symbol}</strong>
                <span>{e.name}</span>
              </button>
            );
          })}
        </div>
      </div>
      <p className="small-note">
        Select an element to load a neutral model of a common isotope. For all
        118 entries, properties and electronic configurations, open the Royal
        Society of Chemistry reference. The classroom shell model is limited to
        20 electrons.
      </p>
    </section>
  );
}
export default function AtomLab(props) {
  const periodic = props.chapter.lab === "periodic";
  const [s, setS] = useState(
    periodic ? { p: 8, n: 8, e: 8 } : { p: 0, n: 0, e: 0 },
  );
  const [task, setTask] = useState(periodic ? -1 : 3);
  const [camera, setCamera] = useState(0);
  const [expand, setExpand] = useState(false);
  const [selected, setSelected] = useState("p");
  const [paused, setPaused] = useState(false);
  const result = inspectAtom(s, missions[task]);
  const change = (key, delta, max) =>
    setS((old) => ({
      ...old,
      [key]: Math.min(max, Math.max(0, old[key] + delta)),
    }));
  function loadElement(e) {
    setS({ p: e.z, n: e.mass - e.z, e: e.z });
    setTask(-1);
  }
  return (
    <LabFrame
      {...props}
      title={periodic ? "Element observatory" : "Atomic foundry"}
      description="Create a virtual atom. Inspect its nucleus, electrical charge and electron arrangement; then compare with the periodic table."
    >
      <div className="sv-workspace">
        <StagePanel
          label="Atomic inspection chamber — click a particle"
          paused={paused}
          setPaused={setPaused}
          reset={() => setCamera((x) => x + 1)}
          expand={expand}
          setExpand={setExpand}
          overlay={
            <div className="sv-overlay">
              <small>ATOMIC IDENTITY</small>
              <strong>{result.element?.symbol || "—"}</strong>
              <span>{result.element?.name || "No element"}</span>
            </div>
          }
        >
          <Scene
            kind="atom"
            s={{
              ...s,
              selected,
              targetShells: missions[task]
                ? shellCounts(missions[task].e).length
                : 0,
            }}
            paused={paused}
            reset={camera}
            onPick={setSelected}
          />
        </StagePanel>
        <aside className="surface sv-instruments">
          <div className="sv-panel-heading">
            <h2>Particle builder</h2>
            <button
              className="iconbutton"
              aria-label="Clear atom"
              onClick={() => setS({ p: 0, n: 0, e: 0 })}
            >
              <RotateCcw size={18} />
            </button>
          </div>
          <label className="sv-select-label">
            Mission
            <select
              aria-label="Atom mission"
              value={task}
              onChange={(e) => {
                setTask(+e.target.value);
                setS({ p: 0, n: 0, e: 0 });
              }}
            >
              <option value="-1">Free exploration</option>
              {missions.map((m, i) => (
                <option key={m.name} value={i}>
                  {m.name}
                </option>
              ))}
            </select>
          </label>
          <ParticleInspector selected={selected} onSelect={setSelected} />
          {particles.map((p) => (
            <div className="sv-particle-row" key={p.key}>
              <span
                className="particle-orb"
                style={{ "--particle": p.color }}
              />
              <div>
                <b>{p.name}</b>
                <small>Relative charge {p.charge}</small>
              </div>
              <button
                onClick={() => change(p.key, -1, p.max)}
                disabled={s[p.key] === 0}
                aria-label={"Remove " + p.name.toLowerCase()}
              >
                <Minus size={16} />
              </button>
              <input
                type="number"
                aria-label={p.name}
                min={0}
                max={p.max}
                value={s[p.key]}
                onChange={(e) =>
                  setS((v) => ({
                    ...v,
                    [p.key]: Math.min(
                      p.max,
                      Math.max(0, Math.floor(Number(e.target.value) || 0)),
                    ),
                  }))
                }
              />
              <button
                disabled={s[p.key] === p.max}
                aria-label={"Add " + p.name.toLowerCase()}
                onClick={() => change(p.key, 1, p.max)}
              >
                <Plus size={16} />
              </button>
            </div>
          ))}
          <div className="sv-values">
            <Value label="Atomic number" value={s.p} />
            <Value label="Mass number" value={result.mass} />
            <Value
              label="Charge"
              value={result.charge > 0 ? "+" + result.charge : result.charge}
            />
          </div>
          <div className="sv-shells">
            <span>Occupied shells (simplified)</span>
            {result.shell?.length ? (
              result.shell.map((count, i) => (
                <div key={i}>
                  <b>{i + 1}</b>
                  <span>
                    <i
                      style={{
                        width:
                          Math.min(100, (count / (i === 0 ? 2 : 8)) * 100) +
                          "%",
                      }}
                    />
                  </span>
                  <strong>{count}</strong>
                </div>
              ))
            ) : (
              <p>No electrons displayed</p>
            )}
          </div>
          <Feedback ok={result.success} title={result.title}>
            {result.detail}
          </Feedback>
          {result.success && (
            <button className="primary" onClick={props.done}>
              Save mission completion
            </button>
          )}
        </aside>
      </div>
      <AtomCoach s={s} target={missions[task]} />
      <section className="sv-explainer surface">
        <Atom size={26} />
        <div>
          <h3>What changes when a particle is added?</h3>
          <p>
            Changing protons changes the element. Changing neutrons changes the
            isotope without changing the element. Changing electrons changes the
            charge. Chemical bonding rearranges electrons rather than changing
            nuclei. Model particle counts do not demonstrate nuclear stability
            or a method of producing elements.
          </p>
        </div>
      </section>
      <ElementAtlas selected={s.p} onSelect={loadElement} />
      <LabNotebook
        labId={props.chapter.id}
        values={s}
        metric={{
          label: "Atomic identity",
          value: result.element?.name || "None",
          detail: "A = " + result.mass + "; charge " + result.charge,
        }}
      />
    </LabFrame>
  );
}
