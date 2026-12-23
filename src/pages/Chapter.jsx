import React from "react";
import {
  ArrowLeft,
  Play,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
} from "lucide-react";
import { accents } from "../core/catalog.js";
import { experiments } from "../data/experiments.js";
import MiniArt from "../components/study/MiniArt.jsx";
import Quiz from "../components/study/Quiz.jsx";
import Resources from "../features/resources/Resources.jsx";
export default function Chapter({
  chapter,
  subject,
  openLab,
  back,
  done,
  completed,
  level,
}) {
  const exp = experiments[chapter.lab];
  return (
    <>
      <button className="plain back" onClick={back}>
        <ArrowLeft size={17} /> {subject.name} library
      </button>
      <div
        className="lesson-hero surface"
        style={{ "--accent": accents[subject.id] }}
      >
        <div>
          <span className="eyebrow">
            {subject.name} / {chapter.level.replace("Year 9 · ", "")}
          </span>
          <h1>{chapter.title}</h1>
          <p>{exp.what}</p>
          <button className="primary" onClick={openLab}>
            <Play size={17} fill="currentColor" /> Enter playground{" "}
            <ArrowUpRight size={17} />
          </button>
        </div>
        <MiniArt subject={subject.id} />
      </div>
      <div className="lesson-columns">
        <article className="surface chapter-content">
          <div className="subheading">
            <BookOpen size={21} />
            <h3>Explore the concept</h3>
          </div>
          {[
            ["What is it?", exp.what],
            ["Why does it happen?", exp.why],
            ["How does it work?", exp.how],
            ["When is it used?", exp.when],
          ].map(([h, t]) => (
            <section key={h}>
              <h2>{h}</h2>
              <p>{t}</p>
            </section>
          ))}
          <section>
            <h2>Core principles</h2>
            {chapter.concepts
              .filter((x) => x !== chapter.summary)
              .map((c, i) => (
                <p className="principle" key={i}>
                  <CheckCircle2 size={16} />
                  {c}
                </p>
              ))}
          </section>
          <section className="example">
            <span className="eyebrow">WORKED EXAMPLE</span>
            <h2>Apply the rule</h2>
            <p>{exp.example}</p>
          </section>
          <section className="mistake">
            <h2>Issue, reason & correction</h2>
            <p>{exp.issue}</p>
          </section>
          {level === "Stretch" && (
            <section>
              <h2>Stretch investigation</h2>
              <p>
                Change one variable at a time in the playground. Record three
                observations, explain the relationship, and state a limitation
                of the model.
              </p>
            </section>
          )}
          <Resources lab={chapter.lab} subject={chapter.subject} />
        </article>
        <aside className="lesson-side">
          <div className="surface launch-card">
            <span className="live-light" /> <b>Ready to investigate?</b>
            <MiniArt subject={subject.id} />
            <h3>{exp.title}</h3>
            <p>{exp.how}</p>
            <button className="primary" onClick={openLab}>
              Launch simulator <ArrowUpRight size={17} />
            </button>
          </div>
          <Quiz exp={exp} onComplete={done} />
          {completed && (
            <div className="feedback good">
              <CheckCircle2 size={17} /> Chapter check passed
            </div>
          )}
        </aside>
      </div>
    </>
  );
}
