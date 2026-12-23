import React, { useState } from "react";
import { CheckCircle2, AlertCircle, ChevronDown } from "lucide-react";
import { atomChecks, particleFacts } from "./atomCoach.js";
import "./coach.css";
export function ParticleInspector({ selected, onSelect }) {
  const f = particleFacts[selected || "p"];
  return (
    <section className="particle-inspector">
      <div className="coach-controls">
        {Object.entries(particleFacts).map(([k, v]) => (
          <button
            key={k}
            className={selected === k ? "active" : ""}
            onClick={() => onSelect(k)}
          >
            <i style={{ background: v.color }} />
            {v.name}
          </button>
        ))}
      </div>
      <h3>{f.name}</h3>
      <p>{f.what}</p>
      <dl>
        <dt>Why it matters</dt>
        <dd>{f.why}</dd>
        <dt>Where it appears</dt>
        <dd>{f.when}</dd>
      </dl>
    </section>
  );
}
export default function AtomCoach({ s, target }) {
  const checks = atomChecks(s, target);
  const [expanded, setExpanded] = useState(null);
  if (!checks.length) return null;
  return (
    <section className="coach-panel">
      <header>
        <h3>Construction diagnosis</h3>
        <span>{checks.filter((c) => c.ok).length}/3 correct</span>
      </header>
      {checks.map((c) => (
        <article
          key={c.key}
          className={"coach-check " + (c.ok ? "passed" : "needs-work")}
        >
          <button
            className="coach-summary"
            aria-expanded={expanded === c.key}
            onClick={() => setExpanded((v) => (v === c.key ? null : c.key))}
          >
            {c.ok ? <CheckCircle2 size={19} /> : <AlertCircle size={19} />}
            <div>
              <strong>{c.title}</strong>
              <span>
                {c.actual} → {c.expected}
              </span>
            </div>
            <ChevronDown size={16} />
          </button>
          {(!c.ok || expanded === c.key) && (
            <div className="coach-body">
              <p>{c.what}</p>
              <dl>
                <dt>Why</dt>
                <dd>{c.why}</dd>
                <dt>Correction</dt>
                <dd>{c.fix}</dd>
                {expanded === c.key && (
                  <>
                    <dt>When / application</dt>
                    <dd>{c.when}</dd>
                  </>
                )}
              </dl>
            </div>
          )}
        </article>
      ))}
    </section>
  );
}
