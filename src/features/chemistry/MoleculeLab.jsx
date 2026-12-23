import React, { useState } from "react";
import { Plus, Trash2, RotateCcw, Link2, Atom } from "lucide-react";
import AdvancedCanvas from "./AdvancedCanvas.jsx";
import LabFrame, { StagePanel, Value, Feedback } from "./LabFrame.jsx";
import { Ball, Tube } from "../../components/three/primitives.jsx";
import {
  atomTypes,
  moleculeTemplates,
  verifyBond,
  formula,
  bondCount,
  inspectMolecule,
} from "./chemistryModel.js";
import LabNotebook from "../notebook/LabNotebook.jsx";
import MaterialBench from "./MaterialBench.jsx";

function arrange(atoms) {
  if (!atoms.length) return [];
  return atoms.map((a, i) => ({
    ...a,
    pos:
      atoms.length === 1
        ? [0, 0, 0]
        : [
            Math.cos((i * Math.PI * 2) / atoms.length) *
              Math.min(2, atoms.length * 0.43),
            Math.sin((i * Math.PI * 2) / atoms.length) *
              Math.min(1.5, atoms.length * 0.34),
            0.32 * Math.sin(i * 2.1),
          ],
  }));
}
function MolecularModel({ atoms, bonds, selected, onSelect, target, matched }) {
  const arranged = arrange(atoms);
  if (matched && target) {
    // Match identical symbols to the template positions while preserving atom IDs.
    const used = new Set();
    for (const a of arranged) {
      const idx = target.atoms.findIndex(
        (s, i) => s === a.symbol && !used.has(i),
      );
      if (idx >= 0) {
        used.add(idx);
        a.pos = target.positions[idx];
      }
    }
  }
  return (
    <group>
      {bonds.map((b, i) => {
        const a = arranged.find((x) => x.id === b.a),
          c = arranged.find((x) => x.id === b.b);
        if (!a || !c) return null;
        return (
          <group key={i}>
            {Array.from({ length: b.order }, (_, j) => {
              const shift = (j - (b.order - 1) / 2) * 0.12;
              return (
                <Tube
                  key={j}
                  from={[a.pos[0], a.pos[1] + shift, a.pos[2] + shift]}
                  to={[c.pos[0], c.pos[1] + shift, c.pos[2] + shift]}
                  r={0.055}
                  color="#a4b6ca"
                />
              );
            })}
          </group>
        );
      })}
      {arranged.map((a) => (
        <group
          key={a.id}
          position={a.pos}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(a.id);
          }}
        >
          {selected.includes(a.id) && (
            <mesh>
              <sphereGeometry
                args={[atomTypes[a.symbol].radius + 0.1, 32, 24]}
              />
              <meshBasicMaterial
                color="#7bf4ea"
                wireframe
                transparent
                opacity={0.75}
              />
            </mesh>
          )}
          <Ball
            r={atomTypes[a.symbol].radius}
            color={atomTypes[a.symbol].color}
            glow={0.06}
          />
        </group>
      ))}
    </group>
  );
}
export default function MoleculeLab(props) {
  const [atoms, setAtoms] = useState([]),
    [bonds, setBonds] = useState([]),
    [selected, setSelected] = useState([]);
  const [next, setNext] = useState(0),
    [order, setOrder] = useState(1),
    [targetId, setTargetId] = useState("water"),
    [message, setMessage] = useState("");
  const [camera, setCamera] = useState(0),
    [expand, setExpand] = useState(false);
  const target = moleculeTemplates.find((t) => t.id === targetId);
  const check = inspectMolecule(atoms, bonds, target);
  function add(symbol) {
    if (atoms.length >= 12) {
      setMessage("The workspace holds up to 12 atoms. Remove one to continue.");
      return;
    }
    setAtoms((v) => [...v, { id: next, symbol }]);
    setNext((v) => v + 1);
    setMessage("");
  }
  function select(id) {
    setSelected((v) =>
      v.includes(id) ? v.filter((x) => x !== id) : [...v.slice(-1), id],
    );
    setMessage("");
  }
  function connect() {
    if (selected.length !== 2) {
      setMessage(
        "Select two atoms first, either in the 3D scene or the atom list.",
      );
      return;
    }
    const [a, b] = selected;
    const error = verifyBond(atoms, bonds, a, b, order);
    if (error) {
      setMessage(error);
      return;
    }
    setBonds((v) => [...v, { a, b, order }]);
    setSelected([]);
    setMessage("");
  }
  function remove(id) {
    setAtoms((v) => v.filter((x) => x.id !== id));
    setBonds((v) => v.filter((b) => b.a !== id && b.b !== id));
    setSelected((v) => v.filter((x) => x !== id));
    setMessage("");
  }
  function clear() {
    setAtoms([]);
    setBonds([]);
    setSelected([]);
    setNext(0);
    setMessage("");
  }
  function load() {
    if (!target) return;
    setAtoms(target.atoms.map((symbol, id) => ({ symbol, id })));
    setBonds(target.links.map(([a, b, order]) => ({ a, b, order })));
    setNext(target.atoms.length);
    setSelected([]);
    setMessage("");
  }
  return (
    <LabFrame
      {...props}
      title="Molecule architect"
      description="Arrange atoms, connect shared-electron bonds and investigate the shape of a molecule. Build from scratch or inspect a reference model."
    >
      <div className="sv-workspace">
        <StagePanel
          label="Molecular construction table"
          reset={() => setCamera((x) => x + 1)}
          expand={expand}
          setExpand={setExpand}
          overlay={
            <div className="sv-overlay">
              <small>COMPOSITION</small>
              <strong>{formula(atoms)}</strong>
              <span>
                {atoms.length} atoms · {bonds.length} connections
              </span>
            </div>
          }
        >
          <AdvancedCanvas reset={camera}>
            <MolecularModel
              atoms={atoms}
              bonds={bonds}
              selected={selected}
              onSelect={select}
              matched={check.ok}
              target={target}
            />
          </AdvancedCanvas>
        </StagePanel>
        <aside className="surface sv-instruments">
          <div className="sv-panel-heading">
            <h2>Construction tools</h2>
            <button
              className="iconbutton"
              aria-label="Clear molecule"
              onClick={clear}
            >
              <RotateCcw size={18} />
            </button>
          </div>
          <label className="sv-select-label">
            Build challenge
            <select
              aria-label="Molecule challenge"
              value={targetId}
              onChange={(e) => {
                setTargetId(e.target.value);
                clear();
              }}
            >
              <option value="free">Free build</option>
              {moleculeTemplates.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name} · {t.formula}
                </option>
              ))}
            </select>
          </label>
          <p className="small-note">Add atoms to the table:</p>
          <div className="sv-atom-palette">
            {Object.entries(atomTypes).map(([symbol, a]) => (
              <button
                key={symbol}
                aria-label={"Add " + a.name + " atom"}
                onClick={() => add(symbol)}
              >
                <i style={{ "--particle": a.color }} />
                {symbol}
                <Plus size={13} />
              </button>
            ))}
          </div>
          <div className="sv-atom-list">
            {atoms.map((a) => (
              <div key={a.id}>
                <button
                  className={selected.includes(a.id) ? "chosen" : ""}
                  onClick={() => select(a.id)}
                  aria-label={"Select " + a.symbol + " atom " + (a.id + 1)}
                >
                  {a.symbol}
                  {a.id + 1}{" "}
                  <small>
                    {bondCount(a.id, bonds)}/{atomTypes[a.symbol].valence} bonds
                  </small>
                </button>
                <button
                  aria-label={"Remove atom " + (a.id + 1)}
                  onClick={() => remove(a.id)}
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>
          <div className="sv-segment">
            {[1, 2, 3].map((o) => (
              <button
                key={o}
                className={o === order ? "active" : ""}
                onClick={() => setOrder(o)}
              >
                {["Single", "Double", "Triple"][o - 1]}
              </button>
            ))}
          </div>
          <button className="primary" onClick={connect}>
            <Link2 size={16} /> Connect selected atoms
          </button>
          {bonds.length > 0 && (
            <div className="sv-bond-list">
              {bonds.map((b, i) => (
                <button
                  key={i}
                  onClick={() => setBonds((v) => v.filter((_, j) => j !== i))}
                >
                  Remove {atoms.find((a) => a.id === b.a)?.symbol}
                  {b.a + 1}–{atoms.find((a) => a.id === b.b)?.symbol}
                  {b.b + 1} ({b.order}) <Trash2 size={12} />
                </button>
              ))}
            </div>
          )}
          <Feedback
            ok={check.ok && !message}
            title={
              message
                ? "Bond correction"
                : check.ok
                  ? "Molecule matched"
                  : "Construction guidance"
            }
          >
            {message || check.message}
          </Feedback>
          {target && (
            <button className="secondary" onClick={load}>
              Inspect completed reference
            </button>
          )}
          {check.ok && (
            <button className="primary" onClick={props.done}>
              Save understanding check
            </button>
          )}
        </aside>
      </div>
      <div className="sv-explainer surface">
        <Atom size={27} />
        <div>
          <h3>From atoms to matter</h3>
          <p>
            One molecule contains bonded atoms, but a material contains enormous
            numbers of particles. Covalent bonds hold the atoms within a
            molecule; intermolecular attractions act between molecules. Heating
            a material can change its state without breaking the covalent bonds
            inside its molecules. This construction model checks selected
            school-level molecules, not arbitrary chemical stability.
          </p>
          <button
            className="plain"
            onClick={() => (location.hash = "play/chemistry/matter")}
          >
            Investigate heating in the matter chamber →
          </button>
        </div>
      </div>
      <MaterialBench />
      <LabNotebook
        labId={props.chapter.id}
        values={{
          composition: formula(atoms),
          atoms: atoms.length,
          bonds: bonds.length,
        }}
        metric={{
          label: "Model check",
          value: check.ok ? "Matched" : "In progress",
          detail: check.message,
        }}
      />
    </LabFrame>
  );
}
