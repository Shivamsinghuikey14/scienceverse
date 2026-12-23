import React, { useState } from "react";
import { Target, CheckCircle2, RotateCcw } from "lucide-react";
import "./mission.css";

const numeric = (v) =>
  typeof v === "number"
    ? v
    : typeof v === "string" && /^-?\d/.test(v)
      ? Number.parseFloat(v)
      : NaN;
const readable = (c, v) =>
  c.options ? c.options[v] : v + " " + (c.unit || "");
export default function InvestigationMission({ exp, values, onChange }) {
  const [baseline, setBaseline] = useState(() => ({ ...values }));
  const [variable, setVariable] = useState(exp.controls[0].key);
  const [prediction, setPrediction] = useState("");
  const [checked, setChecked] = useState(false);
  const control = exp.controls.find((c) => c.key === variable);
  const start = baseline[variable],
    end = values[variable];
  const before = exp.measure(baseline),
    after = exp.measure(values);
  const a = numeric(before.value),
    b = numeric(after.value);
  const isNumeric = Number.isFinite(a) && Number.isFinite(b);
  const actual = isNumeric
    ? b > a
      ? "increase"
      : b < a
        ? "decrease"
        : "same"
    : String(before.value) === String(after.value)
      ? "same"
      : "different";
  const changed = exp.controls.filter((c) => baseline[c.key] !== values[c.key]);
  function reset() {
    setBaseline({ ...values });
    setPrediction("");
    setChecked(false);
  }
  const message =
    changed.length === 0
      ? "Change the selected setting using the experiment controls. No variable has changed yet."
      : changed.length !== 1 || changed[0].key !== variable
        ? "This is not a controlled comparison. Restore other settings or capture a new baseline."
        : !prediction
          ? "Make a prediction before checking."
          : prediction === actual
            ? "Your prediction matches the observed model result. Explain the relationship in your notebook."
            : "The model result differs from your prediction. Compare the measured values and read the chapter explanation; revise your prediction or investigate again.";
  const pass =
    checked &&
    changed.length === 1 &&
    changed[0].key === variable &&
    prediction === actual;
  return (
    <section className="surface investigation-mission">
      <div className="investigation-heading">
        <div>
          <Target size={22} />
          <h2>Controlled investigation</h2>
        </div>
        <button className="secondary" onClick={reset}>
          <RotateCcw size={15} /> Capture baseline
        </button>
      </div>
      <p>
        Keep every other variable constant. Choose one setting, predict its
        effect and change it in the model above.
      </p>
      <div className="investigation-grid">
        <label>
          Independent variable
          <select
            aria-label="Choose investigation variable"
            value={variable}
            onChange={(e) => {
              setVariable(e.target.value);
              reset();
            }}
          >
            {exp.controls.map((c) => (
              <option key={c.key} value={c.key}>
                {c.label}
              </option>
            ))}
          </select>
        </label>
        <div className="investigation-reading">
          <small>Baseline</small>
          <strong>{before.value}</strong>
          <span>
            {control.label}: {readable(control, start)}
          </span>
        </div>
        <div className="investigation-reading">
          <small>Current</small>
          <strong>{after.value}</strong>
          <span>
            {control.label}: {readable(control, end)}
          </span>
        </div>
      </div>
      <div className="investigation-prediction">
        <b>My predicted result:</b>
        {(isNumeric
          ? [
              ["increase", "Increase"],
              ["decrease", "Decrease"],
              ["same", "No change"],
            ]
          : [
              ["different", "Different result"],
              ["same", "Same result"],
            ]
        ).map(([id, label]) => (
          <button
            className={prediction === id ? "active" : ""}
            key={id}
            onClick={() => {
              setPrediction(id);
              setChecked(false);
            }}
          >
            {label}
          </button>
        ))}
        <button className="primary" onClick={() => setChecked(true)}>
          Check investigation
        </button>
        <button
          className="plain"
          onClick={() => {
            onChange({ ...baseline });
            setChecked(false);
          }}
        >
          Restore baseline controls
        </button>
      </div>
      {checked && (
        <div role="status" className={"feedback " + (pass ? "good" : "warn")}>
          <b>
            {pass && <CheckCircle2 size={16} />}{" "}
            {pass ? "Prediction supported" : "Review your investigation"}
          </b>
          <p>{message}</p>
        </div>
      )}
    </section>
  );
}
