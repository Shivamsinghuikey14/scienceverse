import React, { useEffect, useState } from "react";
import {
  ClipboardList,
  Download,
  Plus,
  Trash2,
  Table2,
  Activity,
} from "lucide-react";
import "./notebook.css";

function restore(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || "{}");
  } catch {
    return {};
  }
}
function csvCell(v) {
  return (
    '"' +
    String(v ?? "")
      .replace(/"/g, '""')
      .replace(/^[=+\-@]/, (m) => "'" + m) +
    '"'
  );
}
function downloadCsv(labId, rows, prediction, conclusion) {
  const keys = [...new Set(rows.flatMap((r) => Object.keys(r.values)))];
  const body = [
    ["Experiment", labId],
    ["Prediction", prediction],
    ["Conclusion", conclusion],
    ["Trial", ...keys, "Measured quantity", "Result", "Observation"],
    ...rows.map((r, i) => [
      i + 1,
      ...keys.map((k) => r.values[k]),
      r.metric.label,
      r.metric.value,
      r.metric.detail,
    ]),
  ]
    .map((row) => row.map(csvCell).join(","))
    .join("\n");
  const url = URL.createObjectURL(
    new Blob([body], { type: "text/csv;charset=utf-8" }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = "scienceverse-" + labId + "-notebook.csv";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export default function LabNotebook({
  labId,
  values,
  metric,
  controls,
  measure,
}) {
  const storageKey = "sv4-notebook-" + labId;
  const initial = restore(storageKey);
  const [rows, setRows] = useState(
      Array.isArray(initial.rows) ? initial.rows : [],
    ),
    [prediction, setPrediction] = useState(initial.prediction || ""),
    [conclusion, setConclusion] = useState(initial.conclusion || "");
  const numeric = controls?.filter((c) => !c.options) || [];
  const [variable, setVariable] = useState(numeric[0]?.key || "");
  useEffect(() => {
    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify({ rows, prediction, conclusion }),
      );
    } catch {}
  }, [rows, prediction, conclusion, storageKey]);
  function record() {
    setRows((r) => [
      ...r.slice(-49),
      { values: { ...values }, metric: { ...metric } },
    ]);
  }
  function sweep() {
    const control = numeric.find((c) => c.key === variable);
    if (!control || !measure) return;
    const generated = Array.from({ length: 5 }, (_, i) => {
      const raw = control.min + ((control.max - control.min) * i) / 4;
      const v = Math.min(
        control.max,
        +(
          control.min +
          Math.round((raw - control.min) / control.step) * control.step
        ).toFixed(4),
      );
      const trial = { ...values, [control.key]: v };
      return { values: trial, metric: measure(trial) };
    });
    setRows((r) => [...r.slice(-45), ...generated]);
  }
  const keys = [...new Set(rows.flatMap((r) => Object.keys(r.values)))];
  return (
    <section className="surface notebook">
      <div className="notebook-heading">
        <div>
          <ClipboardList size={24} />
          <div>
            <h2>Experiment notebook</h2>
            <p>Predict, collect evidence, and explain your result.</p>
          </div>
        </div>
        <button
          className="secondary"
          onClick={() => downloadCsv(labId, rows, prediction, conclusion)}
        >
          <Download size={16} /> Export lab report
        </button>
      </div>
      <div className="notebook-writing">
        <label>
          My prediction
          <textarea
            value={prediction}
            onChange={(e) => setPrediction(e.target.value)}
            placeholder="If I change one variable, I predict…"
            rows={2}
          />
        </label>
        <label>
          My conclusion
          <textarea
            value={conclusion}
            onChange={(e) => setConclusion(e.target.value)}
            placeholder="My observations support or challenge my prediction because…"
            rows={2}
          />
        </label>
      </div>
      <div className="notebook-actions">
        <button className="primary" onClick={record}>
          <Plus size={16} /> Record this measurement
        </button>
        {numeric.length > 0 && measure && (
          <div className="sweep-controls">
            <select
              aria-label="Sweep one variable"
              value={variable}
              onChange={(e) => setVariable(e.target.value)}
            >
              {numeric.map((c) => (
                <option key={c.key} value={c.key}>
                  {c.label}
                </option>
              ))}
            </select>
            <button className="secondary" onClick={sweep}>
              <Activity size={15} /> Calculate 5 trials
            </button>
          </div>
        )}
        <button
          className="plain"
          disabled={!rows.length}
          onClick={() => setRows([])}
        >
          <Trash2 size={15} /> Clear trials
        </button>
      </div>
      {!rows.length ? (
        <div className="notebook-empty">
          <Table2 size={20} />
          <p>
            Record a measurement to compare different settings. The calculated
            sweep holds other controls constant; it samples the mathematical
            model rather than running five animations.
          </p>
        </div>
      ) : (
        <div className="notebook-table">
          <table>
            <thead>
              <tr>
                <th>Trial</th>
                {keys.map((k) => (
                  <th key={k}>
                    {controls?.find((c) => c.key === k)?.label || k}
                  </th>
                ))}
                <th>{metric.label}</th>
                <th>Observation</th>
                <th>Remove</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i}>
                  <td>{i + 1}</td>
                  {keys.map((k) => (
                    <td key={k}>
                      {controls?.find((c) => c.key === k)?.options?.[
                        r.values[k]
                      ] ?? String(r.values[k] ?? "—")}
                    </td>
                  ))}
                  <td>{r.metric.value}</td>
                  <td>{r.metric.detail}</td>
                  <td>
                    <button
                      title="Remove trial"
                      aria-label={"Remove trial " + (i + 1)}
                      onClick={() =>
                        setRows((v) => v.filter((_, j) => i !== j))
                      }
                    >
                      <Trash2 size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <small>
        Saved on this browser; export a CSV artefact to keep or discuss with a
        teacher.
      </small>
    </section>
  );
}
