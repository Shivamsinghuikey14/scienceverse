import React, { useState } from "react";
import { ScanEye, Target, CheckCircle2, ArrowRight } from "lucide-react";
import LabFrame, {
  StagePanel,
  Feedback,
  Value,
} from "../chemistry/LabFrame.jsx";
import AdvancedCanvas from "../chemistry/AdvancedCanvas.jsx";
import CellModel from "./CellModel.jsx";
import { structures, cellFact, cellQuestions } from "./cellFacts.js";
import LabNotebook from "../notebook/LabNotebook.jsx";
import "./cells.css";

export default function CellLab(props) {
  const [type, setType] = useState(0),
    [focus, setFocus] = useState(1),
    [quiz, setQuiz] = useState(false),
    [question, setQuestion] = useState(0),
    [answer, setAnswer] = useState(null),
    [camera, setCamera] = useState(0),
    [expand, setExpand] = useState(false);
  const info = cellFact(focus),
    mission = cellQuestions[question];
  const present = !info.plant || type === 1;
  function choose(id) {
    setFocus(id);
    if (quiz) setAnswer(id);
  }
  function changeType(t) {
    setType(t);
    setFocus(0);
    setAnswer(null);
  }
  function start() {
    setQuiz(true);
    setQuestion(0);
    setAnswer(null);
    setFocus(0);
  }
  function next() {
    if (question === cellQuestions.length - 1) {
      setQuiz(false);
      props.done?.();
      return;
    }
    setQuestion((q) => q + 1);
    setAnswer(null);
    setFocus(0);
  }
  return (
    <LabFrame
      {...props}
      title="Cell explorer"
      description="Rotate a cutaway of a living cell, select its organelles and connect each structure to its function."
    >
      <div className="sv-workspace">
        <StagePanel
          label="Interactive microscopy model"
          reset={() => setCamera((v) => v + 1)}
          expand={expand}
          setExpand={setExpand}
          caption="Schematic cell cross-section · structures exaggerated for clarity"
          overlay={
            <div className="sv-overlay">
              <small>CELL TYPE</small>
              <strong className="sv-phase-title">
                {type ? "Plant" : "Animal"} cell
              </strong>
              <span>Click a visible structure</span>
            </div>
          }
        >
          <AdvancedCanvas
            reset={camera}
            camera={[0.25, 1.9, 8.6]}
            floor={false}
          >
            <CellModel s={{ type, focus }} onPick={choose} />
          </AdvancedCanvas>
        </StagePanel>
        <aside className="surface sv-instruments cell-tools">
          <div className="sv-panel-heading">
            <h2>Explore the cell</h2>
            <ScanEye size={24} />
          </div>
          <div className="sv-mode-tabs">
            <button
              className={!type ? "active" : ""}
              onClick={() => changeType(0)}
            >
              Animal
            </button>
            <button
              className={type ? "active" : ""}
              onClick={() => changeType(1)}
            >
              Plant
            </button>
          </div>
          <div className="cell-parts">
            {structures.slice(1).map((o) => (
              <button
                key={o.id}
                className={focus === o.id ? "active" : ""}
                onClick={() => choose(o.id)}
              >
                <i style={{ background: o.color }} />
                {o.name}
                {o.plant && type === 0 && <small>Plant only</small>}
              </button>
            ))}
          </div>
          {quiz ? (
            <section className="cell-quiz">
              <h3>
                <Target size={17} /> Identify the organelle · {question + 1}/
                {cellQuestions.length}
              </h3>
              <p>{mission.prompt}</p>
              {mission.plant && !type && (
                <p>Switch to the plant cell to find it.</p>
              )}
              {answer !== null && (
                <Feedback
                  ok={
                    answer === mission.answer && (!mission.plant || type === 1)
                  }
                  title={
                    answer === mission.answer && (!mission.plant || type === 1)
                      ? "Correct structure"
                      : "Look again"
                  }
                >
                  {answer === mission.answer && (!mission.plant || type === 1)
                    ? mission.reason
                    : "That structure has a different role, or is not present in this cell. " +
                      cellFact(mission.answer).hint}
                </Feedback>
              )}
              {answer === mission.answer && (!mission.plant || type === 1) && (
                <button className="primary" onClick={next}>
                  {question === cellQuestions.length - 1
                    ? "Finish"
                    : "Next challenge"}{" "}
                  <ArrowRight size={16} />
                </button>
              )}
              <button className="plain" onClick={() => setQuiz(false)}>
                Exit identification challenge
              </button>
            </section>
          ) : (
            <>
              <Value
                label="Selected structure"
                value={info.name}
                detail={
                  present
                    ? info.what
                    : "Not present in this typical animal cell."
                }
              />
              <div className="cell-reason">
                <h3>Why this structure matters</h3>
                <p>
                  {present
                    ? info.why
                    : "Animal cells do not contain this plant-specific structure. Switch cell type to inspect it."}
                </p>
                <h3>Where you see it</h3>
                <p>{info.where}</p>
                <h3>How to recognise it</h3>
                <p>{info.hint}</p>
              </div>
              <button className="primary" onClick={start}>
                <Target size={17} /> Identify organelles challenge
              </button>
            </>
          )}
        </aside>
      </div>
      <LabNotebook
        labId={props.chapter.id}
        values={{ cell: type ? "Plant" : "Animal", selected: info.name }}
        metric={{
          label: "Structure",
          value: info.name,
          detail: present ? info.why : "Absent from this cell type",
        }}
      />
    </LabFrame>
  );
}
