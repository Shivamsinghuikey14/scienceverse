import React from "react";
import { ArrowUpRight } from "lucide-react";
import { icons, accents } from "../../core/catalog.js";
import { experiments } from "../../data/experiments.js";
export default function ChapterCards({
  chapters,
  mode = "chapter",
  onOpen,
  progress,
}) {
  return (
    <div className="chapter-grid">
      {chapters.map((c) => (
        <button
          className="chapter-card surface"
          key={c.id}
          style={{ "--accent": accents[c.subject] }}
          onClick={() => onOpen(c, mode)}
        >
          <div className="chapter-card-top">
            <span className="chapter-icon">
              {React.createElement(icons[c.subject], { size: 23 })}
            </span>
            <span className="tag">
              {progress.includes(c.id) ? "Check passed" : "Interactive"}
            </span>
          </div>
          <h3>{c.title}</h3>
          <p>{experiments[c.lab].what}</p>
          <div className="chapter-foot">
            <small>
              {c.subjectName} · {c.level.replace("Year 9 · ", "KS3 / ")}
            </small>
            <ArrowUpRight size={18} />
          </div>
        </button>
      ))}
    </div>
  );
}
