import React, { useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  FlaskConical,
  Pause,
  Play,
  RotateCcw,
  Maximize2,
  Sparkles,
  MousePointer2,
  BookOpen,
} from "lucide-react";
import Quiz from "../../components/study/Quiz.jsx";
import Resources from "../resources/Resources.jsx";
import { experiments } from "../../data/experiments.js";
import "./chemistry.css";

export function StagePanel({
  children,
  label,
  caption,
  paused,
  setPaused,
  reset,
  expand,
  setExpand,
  overlay,
}) {
  return (
    <section className={"sv-stage surface " + (expand ? "stage-expanded" : "")}>
      <header className="stage-head">
        <span>
          <i /> {label}
        </span>
        <div className="stage-tools">
          {setPaused && (
            <button
              aria-label={paused ? "Resume animation" : "Pause animation"}
              title={paused ? "Resume" : "Pause"}
              onClick={() => setPaused(!paused)}
            >
              {paused ? <Play size={17} /> : <Pause size={17} />}
            </button>
          )}
          <button aria-label="Reset orbit camera" onClick={reset}>
            <RotateCcw size={17} />
          </button>
          <button
            aria-label="Toggle expanded view"
            onClick={() => setExpand(!expand)}
          >
            <Maximize2 size={17} />
          </button>
        </div>
      </header>
      <div className="sv-canvas">
        {children}
        {overlay}
      </div>
      <footer>
        <MousePointer2 size={14} /> Drag to orbit · scroll to zoom{" "}
        <span>
          {caption || "Illustrative microscopic model · not to scale"}
        </span>
      </footer>
    </section>
  );
}
export function Value({ label, value, detail }) {
  return (
    <div className="sv-value">
      <small>{label}</small>
      <strong>{value}</strong>
      {detail && <span>{detail}</span>}
    </div>
  );
}
export function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  unit = "",
  onChange,
}) {
  return (
    <label className="sv-slider">
      <span>
        {label}
        <output>
          {typeof value === "number" ? Number(value.toFixed(2)) : value} {unit}
        </output>
      </span>
      <input
        aria-label={label}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(+e.target.value)}
      />
      <div>
        <small>
          {min} {unit}
        </small>
        <small>
          {max} {unit}
        </small>
      </div>
    </label>
  );
}
export function Feedback({ ok, title, children }) {
  return (
    <div role="status" className={"sv-feedback " + (ok ? "ok" : "note")}>
      <strong>{title}</strong>
      <p>{children}</p>
    </div>
  );
}
export default function LabFrame({
  chapter,
  back,
  done,
  assistant,
  title,
  description,
  children,
}) {
  const exp = experiments[chapter.lab];
  return (
    <div className="sv-lab">
      <header className="sv-labnav">
        <button className="plain" onClick={back}>
          <ArrowLeft size={18} /> Chapter
        </button>
        <button
          className="studio-brand"
          onClick={() => (location.hash = "lab-studio")}
        >
          <FlaskConical size={20} /> Creation studio
        </button>
        <button className="secondary compact" onClick={assistant}>
          <Sparkles size={16} /> Study help
        </button>
      </header>
      <div className="sv-labtitle">
        <div>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
        <button
          className="plain"
          onClick={() => (location.hash = "playgrounds")}
        >
          All labs <ArrowUpRight size={16} />
        </button>
      </div>
      {children}
      <div className="lab-bottom">
        <section className="surface insight">
          <div className="subheading">
            <BookOpen size={18} />
            <h3>Concept library</h3>
          </div>
          <h4>What?</h4>
          <p>{exp.what}</p>
          <h4>Why?</h4>
          <p>{exp.why}</p>
          <h4>How?</h4>
          <p>{exp.how}</p>
          <h4>When?</h4>
          <p>{exp.when}</p>
          <h4>Correction</h4>
          <p>{exp.issue}</p>
        </section>
        <Quiz exp={exp} onComplete={done} />
      </div>
      <Resources lab={chapter.lab} subject={chapter.subject} />
    </div>
  );
}
