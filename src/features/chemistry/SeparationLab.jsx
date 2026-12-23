import React, { useState, useEffect } from "react";
import { Play, Pause, RotateCcw, FlaskConical } from "lucide-react";
import AdvancedCanvas from "./AdvancedCanvas.jsx";
import LabFrame, { StagePanel, Feedback, Slider, Value } from "./LabFrame.jsx";
import SeparationModel from "./SeparationModel.jsx";
import { separationMethods, separationReadout } from "./separationModel.js";
import LabNotebook from "../notebook/LabNotebook.jsx";
import "./separation.css";

export default function SeparationLab(props) {
  const [sample, setSample] = useState(0),
    [method, setMethod] = useState(0),
    [progress, setProgress] = useState(0),
    [running, setRunning] = useState(false),
    [paused, setPaused] = useState(false),
    [camera, setCamera] = useState(0),
    [expand, setExpand] = useState(false);
  const read = separationReadout(sample, method, progress);
  useEffect(() => {
    if (!running || paused || !read.correct || progress >= 100) return;
    const timer = setInterval(
      () => setProgress((p) => Math.min(100, p + 1)),
      100,
    );
    return () => clearInterval(timer);
  }, [running, paused, read.correct, progress >= 100]);
  function choose(k, v) {
    (k === "sample" ? setSample : setMethod)(v);
    setProgress(0);
    setRunning(false);
  }
  const info = separationMethods[sample];
  return (
    <LabFrame
      {...props}
      title="Separation techniques lab"
      description="Choose a mixture and a recovery goal. Select an apparatus, run its virtual process and follow the components through the model."
    >
      <div className="sv-workspace">
        <StagePanel
          label={separationMethods[method].name + " apparatus"}
          reset={() => setCamera((v) => v + 1)}
          expand={expand}
          setExpand={setExpand}
          paused={paused}
          setPaused={setPaused}
          caption="Virtual illustrative apparatus · progress is not measured yield"
          overlay={
            <div className="sv-overlay">
              <small>SIMULATED PROGRESS</small>
              <strong>{read.correct ? progress : 0}%</strong>
              <span>{read.title}</span>
            </div>
          }
        >
          <AdvancedCanvas reset={camera} camera={[3.4, 2.4, 9.4]} animated>
            <SeparationModel
              sample={sample}
              method={method}
              progress={progress}
              paused={paused}
            />
          </AdvancedCanvas>
        </StagePanel>
        <aside className="surface sv-instruments">
          <div className="sv-panel-heading">
            <h2>Choose your experiment</h2>
            <FlaskConical size={22} />
          </div>
          <label className="sv-select-label">
            Sample and recovery goal
            <select
              aria-label="Separation sample"
              value={sample}
              onChange={(e) => choose("sample", +e.target.value)}
            >
              {separationMethods.map((m, i) => (
                <option key={i} value={i}>
                  {m.sample} — {m.goal}
                </option>
              ))}
            </select>
          </label>
          <div className="separation-methods">
            {separationMethods.map((m, i) => (
              <button
                key={i}
                className={method === i ? "active" : ""}
                onClick={() => choose("method", i)}
              >
                {m.name}
              </button>
            ))}
          </div>
          <Value
            label="Key physical property"
            value={info.property}
            detail={info.goal}
          />
          <Feedback ok={read.correct} title={read.title}>
            {read.what}
          </Feedback>
          <div className="separation-reason">
            <h3>Why</h3>
            <p>{read.why}</p>
            <h3>How to correct or investigate</h3>
            <p>{read.fix}</p>
          </div>
          {read.correct && (
            <>
              <Slider
                label="Virtual process"
                value={progress}
                min={0}
                max={100}
                unit="%"
                onChange={(v) => {
                  setProgress(v);
                  setRunning(false);
                }}
              />
              <div className="separation-actions">
                <button
                  className="primary"
                  onClick={() => {
                    if (progress === 100) setProgress(0);
                    setPaused(false);
                    setRunning((v) => (progress >= 100 ? true : !v));
                  }}
                >
                  {running && progress < 100 ? (
                    <>
                      <Pause size={16} /> Hold
                    </>
                  ) : (
                    <>
                      <Play size={16} /> Run simulation
                    </>
                  )}
                </button>
                <button
                  className="secondary"
                  onClick={() => {
                    setProgress(0);
                    setRunning(false);
                  }}
                >
                  <RotateCcw size={15} /> Reset
                </button>
              </div>
            </>
          )}
        </aside>
      </div>
      {sample === 2 && read.correct && (
        <section className="surface chromatography-data">
          <h2>Track the dye spots</h2>
          <p>
            Relative model Rf = distance travelled by a spot ÷ distance
            travelled by the solvent front.
          </p>
          <div className="sv-values">
            {[
              ["Pink", 0.86],
              ["Yellow", 0.58],
              ["Blue", 0.31],
            ].map(([name, rf]) => (
              <Value
                key={name}
                label={name}
                value={progress ? rf : "—"}
                detail={progress ? "Model ratio" : "Advance the solvent front"}
              />
            ))}
          </div>
        </section>
      )}
      <LabNotebook
        labId={props.chapter.id}
        values={{
          sample: info.sample,
          method: separationMethods[method].name,
          progress: read.correct ? progress : 0,
        }}
        metric={{
          label: "Technique",
          value: read.correct ? "Matched" : "Mismatch",
          detail: read.why,
        }}
      />
    </LabFrame>
  );
}
