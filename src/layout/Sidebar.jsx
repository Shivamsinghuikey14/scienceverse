import React from "react";
import {
  Atom,
  LayoutGrid,
  Gamepad2,
  FlaskConical,
  LibraryBig,
  GraduationCap,
  Sparkles,
  ChevronRight,
} from "lucide-react";
import { subjects } from "../data/curriculum.js";
import { all, accents, icons } from "../core/catalog.js";
export default function Sidebar({ mobile, page, sid, nav, progress, onHelp }) {
  return (
    <aside className={"sidebar " + (mobile ? "mobile-open" : "")}>
      <button className="brand" onClick={() => nav("home")}>
        <span className="mark">
          <Atom size={27} />
        </span>
        <div>
          <b>
            Science<span>Verse</span>
          </b>
          <small>STEM DISCOVERY STUDIO</small>
        </div>
      </button>
      <div className="nav-group">
        <span>WORKSPACE</span>
        {[
          ["home", LayoutGrid, "Overview"],
          ["playgrounds", Gamepad2, "Playgrounds"],
          ["lab-studio", FlaskConical, "Creation studio"],
          ["library", LibraryBig, "Encyclopaedia"],
          ["progress", GraduationCap, "Learning progress"],
        ].map(([r, I, label]) => (
          <button
            className={page === r ? "selected" : ""}
            key={r}
            onClick={() => nav(r)}
          >
            <I size={19} />
            {label}
          </button>
        ))}
      </div>
      <div className="nav-group">
        <span>SUBJECT BOOKS</span>
        {subjects.map((s) => (
          <button
            key={s.id}
            className={sid === s.id ? "selected" : ""}
            onClick={() => nav("subject/" + s.id)}
          >
            <i style={{ color: accents[s.id] }}>
              {React.createElement(icons[s.id], { size: 19 })}
            </i>
            {s.name}
            <small>{s.chapters.length}</small>
          </button>
        ))}
      </div>
      <div className="sidebar-footer">
        <div className="progress-mini">
          <b>Learning progress</b>
          <div className="progress-track">
            <i
              style={{
                width: (100 * progress.length) / all.length + "%",
              }}
            />
          </div>
          <small>
            {progress.length} / {all.length} chapter checks passed
          </small>
        </div>
        <button className="assistant-launch" onClick={onHelp}>
          <Sparkles size={19} />
          <div>
            <b>Study assistant</b>
            <small>Ask the local library</small>
          </div>
          <ChevronRight size={16} />
        </button>
      </div>
    </aside>
  );
}
