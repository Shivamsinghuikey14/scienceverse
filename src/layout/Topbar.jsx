import React from "react";
import { Menu, ChevronRight, Search, X, GraduationCap } from "lucide-react";
export default function Topbar({
  mobile,
  setMobile,
  chapter,
  subject,
  page,
  query,
  setQuery,
  level,
  setLevel,
  nav,
}) {
  return (
    <header className="topbar">
      <button
        className="mobile-toggle iconbutton"
        aria-label="Open navigation"
        onClick={() => setMobile(!mobile)}
      >
        <Menu />
      </button>
      <span className="breadcrumb">
        Workspace <ChevronRight size={15} />{" "}
        <b>
          {chapter?.title ||
            subject?.name ||
            {
              home: "Overview",
              library: "Encyclopaedia",
              playgrounds: "Playgrounds",
              progress: "Progress",
            }[page] ||
            "Overview"}
        </b>
      </span>
      <div className="top-actions">
        <div className="search">
          <Search size={18} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search all concepts…"
            aria-label="Search all concepts"
          />
          {query && (
            <button onClick={() => setQuery("")} aria-label="Clear search">
              <X size={17} />
            </button>
          )}
        </div>
        <select
          aria-label="Learning approach"
          value={level}
          onChange={(e) => setLevel(e.target.value)}
        >
          <option>Foundation</option>
          <option>Core</option>
          <option>Stretch</option>
        </select>
        <button
          className="avatar"
          onClick={() => nav("progress")}
          aria-label="Learning progress"
        >
          <GraduationCap size={21} />
        </button>
      </div>
    </header>
  );
}
