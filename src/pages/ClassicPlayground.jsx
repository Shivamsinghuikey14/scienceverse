import React, { useState } from "react";
import {
  Atom,
  ArrowLeft,
  Play,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
  Maximize2,
  Pause,
  Sparkles,
  SlidersHorizontal,
  Target,
  BrainCircuit,
  Compass,
} from "lucide-react";
import { accents } from "../core/catalog.js";
import {
  experiments,
  getInitial,
  atomFeedback,
  elements,
  symbols,
  shellCounts,
} from "../data/experiments.js";
import Scene from "../components/Scene.jsx";
import Quiz from "../components/study/Quiz.jsx";
import QuadraticDetails from "../features/maths/QuadraticDetails.jsx";
import BallFlight from "../features/maths/BallFlight.jsx";
import FactorWorkshop from "../features/maths/FactorWorkshop.jsx";
import LiveExplanation from "../components/lab/LiveExplanation.jsx";
import InvestigationMission from "../components/lab/InvestigationMission.jsx";
import LabNotebook from "../features/notebook/LabNotebook.jsx";
import Resources from "../features/resources/Resources.jsx";
export default function ClassicPlayground({ chapter, back, done, assistant }) {
  const exp = experiments[chapter.lab];
  const [s, setS] = useState(() => getInitial(exp)),
    [paused, setPaused] = useState(false),
    [camera, setCamera] = useState(0),
    [full, setFull] = useState(false),
    [tab, setTab] = useState("experiment");
  const metric = exp.measure(s);
  const isAtom = chapter.lab === "atom";
  let feedback = isAtom
    ? atomFeedback(s)
    : chapter.lab === "separation"
      ? [
          s.mixture === s.method ? "Correct technique" : "Technique mismatch",
          s.mixture === s.method
            ? exp.measure(s).detail +
              " — advance the simulation to observe separation."
            : "This method does not match the required physical property. " +
              exp.issue,
        ]
      : chapter.lab === "quadratic"
        ? [
            s.a === 0 ? "Not a quadratic" : "Substitution check",
            s.a === 0
              ? "Set a to a non-zero value."
              : Math.abs(metric.value) < 1e-9
                ? "The selected x is a solution because the expression equals zero."
                : "The result is not zero, so this x is not a solution. Try a root from the solver.",
          ]
        : chapter.lab === "equations"
          ? [
              metric.value,
              metric.detail +
                ". " +
                (metric.value === "Balanced"
                  ? "Both element counts match."
                  : "Change the coefficients, not the chemical formula."),
            ]
          : chapter.lab === "number" || chapter.lab === "probability"
            ? [
                s.part <= s.whole ? "Valid sample space" : "Outside the whole",
                s.part <= s.whole
                  ? "The coloured blocks represent the selected portion."
                  : "Reduce the selected quantity to at most the total.",
              ]
            : ["Observe and explain", metric.detail + ". " + exp.why];
  const good = isAtom
    ? feedback[0] === "Target achieved"
    : chapter.lab === "separation"
      ? s.mixture === s.method
      : chapter.lab === "quadratic"
        ? s.a !== 0 && Math.abs(metric.value) < 1e-9
        : chapter.lab === "equations"
          ? metric.value === "Balanced"
          : !["Outside the whole"].includes(feedback[0]);
  const reset = () => {
    setS(getInitial(exp));
    setCamera((v) => v + 1);
    setPaused(false);
  };
  return (
    <div
      className={"play-page " + (full ? "focus-mode" : "")}
      style={{ "--accent": accents[chapter.subject] }}
    >
      <div className="play-toolbar">
        <button className="plain" onClick={back}>
          <ArrowLeft size={18} /> Back to chapter
        </button>
        <div className="play-identity">
          <span className="live-light" /> {exp.title}
          <small>{chapter.subjectName}</small>
        </div>
        <button className="secondary compact" onClick={assistant}>
          <Sparkles size={16} /> Study help
        </button>
      </div>
      <div className="play-title">
        <div>
          <span className="eyebrow">INTERACTIVE PLAYGROUND</span>
          <h1>{exp.title}</h1>
          <p>{exp.how}</p>
        </div>
        <div className="mode-switch">
          <button
            className={tab === "experiment" ? "active" : ""}
            onClick={() => setTab("experiment")}
          >
            Experiment
          </button>
          <button
            className={tab === "challenge" ? "active" : ""}
            onClick={() => setTab("challenge")}
          >
            Challenge
          </button>
        </div>
      </div>
      <div className="lab-grid">
        <section className="viewport surface">
          <div className="viewport-bar">
            <div>
              <span className="live-light" /> <b>Interactive 3D model</b>
            </div>
            <div className="viewport-actions">
              <button
                title={paused ? "Resume animation" : "Pause animation"}
                aria-label={paused ? "Resume animation" : "Pause animation"}
                onClick={() => setPaused((p) => !p)}
              >
                {paused ? <Play size={18} /> : <Pause size={18} />}
              </button>
              <button
                title="Reset camera"
                aria-label="Reset camera"
                onClick={() => setCamera((v) => v + 1)}
              >
                <RotateCcw size={18} />
              </button>
              <button
                title="Toggle larger view"
                aria-label="Toggle larger view"
                onClick={() => setFull((v) => !v)}
              >
                <Maximize2 size={18} />
              </button>
            </div>
          </div>
          <div className="scene-wrap">
            <Scene
              kind={exp.scene}
              s={chapter.lab === "rates" ? { ...s, state: 2 } : s}
              paused={paused}
              reset={camera}
            />
            <div className="scene-overlay">
              <span>
                <Compass size={15} /> Drag to orbit
              </span>
              <span>Scroll to zoom</span>
            </div>
            {isAtom && (
              <div className="scene-label">
                <span>ELEMENT</span>
                <strong>{symbols[s.p] || "—"}</strong>
                <small>{elements[s.p] || "Empty nucleus"}</small>
              </div>
            )}
          </div>
          <div className="viewport-caption">
            <span>
              <i style={{ background: "var(--accent)" }} /> Educational model,
              not a scale replica
            </span>
            {isAtom && (
              <span>
                Proton <i style={{ background: "#f87171" }} /> Neutron{" "}
                <i style={{ background: "#9aaec9" }} /> Electron{" "}
                <i style={{ background: "#60eafa" }} />
              </span>
            )}
          </div>
        </section>
        <aside className="controls surface">
          <div className="subheading">
            <SlidersHorizontal size={20} />
            <h3>Experiment controls</h3>
            <button
              className="iconbutton"
              aria-label="Reset experiment"
              onClick={reset}
            >
              <RotateCcw size={18} />
            </button>
          </div>
          {exp.controls.map((c) => (
            <label className="control" key={c.key}>
              <div>
                <b>{c.label}</b>
                {!c.options && (
                  <output>
                    {s[c.key]} {c.unit}
                  </output>
                )}
              </div>
              {c.options ? (
                <select
                  value={s[c.key]}
                  onChange={(e) =>
                    setS((v) => ({ ...v, [c.key]: +e.target.value }))
                  }
                >
                  {c.options.map((o, i) => (
                    <option key={o} value={i}>
                      {o}
                    </option>
                  ))}
                </select>
              ) : (
                <div className="range-row">
                  <button
                    aria-label={"Decrease " + c.label}
                    onClick={(e) => {
                      e.preventDefault();
                      setS((v) => ({
                        ...v,
                        [c.key]: Math.max(
                          c.min,
                          Number((v[c.key] - c.step).toFixed(3)),
                        ),
                      }));
                    }}
                  >
                    −
                  </button>
                  <input
                    aria-label={c.label}
                    type="range"
                    min={c.min}
                    max={c.max}
                    step={c.step}
                    value={s[c.key]}
                    onChange={(e) =>
                      setS((v) => ({ ...v, [c.key]: +e.target.value }))
                    }
                  />
                  <button
                    aria-label={"Increase " + c.label}
                    onClick={(e) => {
                      e.preventDefault();
                      setS((v) => ({
                        ...v,
                        [c.key]: Math.min(
                          c.max,
                          Number((v[c.key] + c.step).toFixed(3)),
                        ),
                      }));
                    }}
                  >
                    +
                  </button>
                </div>
              )}
            </label>
          ))}
          <div className="metric">
            <small>{metric.label}</small>
            <strong>{metric.value}</strong>
            <p>{metric.detail}</p>
          </div>
          {isAtom && (
            <div className="shell-readout">
              Electron shells: <b>{shellCounts(s.e).join(", ") || "empty"}</b>
              <br />
              Mass number: <b>{s.p + s.n}</b> · Charge: <b>{s.p - s.e}</b>
            </div>
          )}
          <div className={"feedback " + (good ? "good" : "warn")}>
            <b>
              {good ? <CheckCircle2 size={17} /> : <AlertCircle size={17} />}{" "}
              {feedback[0]}
            </b>
            <p>{feedback[1]}</p>
          </div>
          <LiveExplanation lab={chapter.lab} s={s} exp={exp} />
        </aside>
      </div>
      {chapter.lab === "periodic" && (
        <div className="surface element-table">
          <div className="subheading">
            <Atom size={19} />
            <h3>First 20 elements · select to inspect</h3>
          </div>
          <div className="element-grid">
            {elements.slice(1).map((name, index) => (
              <button
                className={s.p === index + 1 ? "selected" : ""}
                key={name}
                onClick={() =>
                  setS((v) => ({
                    ...v,
                    p: index + 1,
                    n: [
                      0, 2, 4, 5, 6, 6, 7, 8, 10, 10, 12, 12, 14, 14, 16, 16,
                      18, 22, 20, 20,
                    ][index],
                  }))
                }
              >
                <small>{index + 1}</small>
                <b>{symbols[index + 1]}</b>
                <span>{name}</span>
              </button>
            ))}
          </div>
          <p>
            Neutral electron arrangement: {shellCounts(s.p).join(", ")} ·
            simplified first-20-element model.
          </p>
        </div>
      )}
      {chapter.lab === "quadratic" && (
        <>
          <QuadraticDetails s={s} />
          <FactorWorkshop s={s} />
          <BallFlight />
        </>
      )}
      {tab === "challenge" && (
        <div className="surface challenge-banner">
          <Target size={24} />
          <div>
            <h3>Mission: test your prediction</h3>
            <p>
              {exp.question} Make a prediction, use the model, then choose your
              answer below. Explain why your result follows the rule.
            </p>
          </div>
        </div>
      )}
      <InvestigationMission exp={exp} values={s} onChange={setS} />
      <LabNotebook
        labId={chapter.id}
        values={s}
        metric={metric}
        controls={exp.controls}
        measure={exp.measure}
      />
      <Resources lab={chapter.lab} subject={chapter.subject} />
      <div className="lab-bottom">
        <div className="surface insight">
          <div className="subheading">
            <BrainCircuit size={20} />
            <h3>Reasoning notebook</h3>
          </div>
          <h4>What are you observing?</h4>
          <p>{exp.what}</p>
          <h4>Why does it happen?</h4>
          <p>{exp.why}</p>
          <h4>Common issue & correction</h4>
          <p>{exp.issue}</p>
          <h4>Real-world connection</h4>
          <p>{exp.when}</p>
        </div>
        <Quiz key={tab} exp={exp} onComplete={done} />
      </div>
    </div>
  );
}
