import React from "react";
import { GraduationCap } from "lucide-react";
import { subjects } from "../data/curriculum.js";
import { all, accents } from "../core/catalog.js";
import MiniArt from "../components/study/MiniArt.jsx";
import ChapterCards from "../components/study/ChapterCards.jsx";

export default function Catalog({
  page,
  subject,
  query,
  results,
  progress,
  open,
}) {
  const cards = (chapters, mode = "chapter") => (
    <ChapterCards
      chapters={chapters}
      mode={mode}
      progress={progress}
      onOpen={open}
    />
  );
  if (query)
    return (
      <>
        <div className="heading">
          <h1>Search the library</h1>
          <p>
            {results.length} matching topics for “{query}”
          </p>
        </div>
        {cards(results)}
      </>
    );
  if (page === "subject" && subject)
    return (
      <>
        <div
          className="book-banner surface"
          style={{ "--accent": accents[subject.id] }}
        >
          <div>
            <span className="eyebrow">Subject book</span>
            <h1>{subject.name}</h1>
            <p>{subject.description}</p>
            <span className="book-count">
              {subject.chapters.length} interactive chapters
            </span>
          </div>
          <MiniArt subject={subject.id} />
        </div>
        <div className="section-header">
          <h2>Chapter library</h2>
          <span className="muted">
            Learn the concepts, then launch a playground.
          </span>
        </div>
        {cards(all.filter((c) => c.subject === subject.id))}
      </>
    );
  if (page === "progress")
    return (
      <>
        <div className="heading">
          <h1>Learning progress</h1>
          <p>Personal progress stored only in this browser.</p>
        </div>
        <div className="surface progress-show">
          <GraduationCap size={48} />
          <h2>
            {progress.length} of {all.length} chapter checks passed
          </h2>
          <div className="progress-track">
            <i style={{ width: (100 * progress.length) / all.length + "%" }} />
          </div>
        </div>
        {cards(all.filter((c) => progress.includes(c.id)))}
      </>
    );
  return (
    <>
      <div className="heading">
        <h1>
          {page === "playgrounds" ? "Choose your playground" : "Encyclopaedia"}
        </h1>
        <p>
          {all.length} authored chapters with 3D experiments and guided checks.
          Foundation through introductory advanced concepts.
        </p>
      </div>
      {subjects.map((s) => (
        <section key={s.id}>
          <div className="section-header">
            <h2>{s.name}</h2>
            <span>{s.chapters.length} chapters</span>
          </div>
          {cards(
            all.filter((c) => c.subject === s.id),
            page === "playgrounds" ? "play" : "chapter",
          )}
        </section>
      ))}
    </>
  );
}
