import React from "react";
import { subjects } from "./data/curriculum.js";
import { experiments } from "./data/experiments.js";
import { all } from "./core/catalog.js";
import { useWorkspace } from "./core/useWorkspace.js";
import Assistant from "./components/study/Assistant.jsx";
import Chapter from "./pages/Chapter.jsx";
import Playground from "./pages/Playground.jsx";
import Home from "./pages/Home.jsx";
import Catalog from "./pages/Catalog.jsx";
import Sidebar from "./layout/Sidebar.jsx";
import Topbar from "./layout/Topbar.jsx";
import LabDirectory from "./features/chemistry/LabDirectory.jsx";

export default function App() {
  const w = useWorkspace();
  const [page, sid, cid] = w.route.split("/");
  const subject = subjects.find((s) => s.id === sid);
  const chapter = all.find((c) => c.subject === sid && c.id === cid);
  const showHelp = () => w.setAssistant(true);
  const done = () => w.complete(chapter?.id);
  const results = all.filter((c) =>
    (c.title + " " + c.subjectName + " " + experiments[c.lab].what)
      .toLowerCase()
      .includes(w.query.trim().toLowerCase()),
  );
  return (
    <div className="shell">
      {page === "lab-studio" ? (
        <LabDirectory
          back={() => w.nav("home")}
          open={(id) => w.nav("play/chemistry/" + id)}
        />
      ) : page === "play" && chapter ? (
        <Playground
          key={chapter.id}
          chapter={chapter}
          back={() => w.open(chapter)}
          done={done}
          assistant={showHelp}
        />
      ) : (
        <>
          <Sidebar
            mobile={w.mobile}
            page={page}
            sid={sid}
            nav={w.nav}
            progress={w.progress}
            onHelp={showHelp}
          />
          <main>
            <Topbar {...w} page={page} chapter={chapter} subject={subject} />
            <div className="content">
              {w.query ? (
                <Catalog
                  page={page}
                  subject={subject}
                  query={w.query}
                  results={results}
                  progress={w.progress}
                  open={w.open}
                />
              ) : page === "home" ? (
                <Home nav={w.nav} open={w.open} progress={w.progress} />
              ) : page === "chapter" && chapter ? (
                <Chapter
                  key={chapter.id}
                  chapter={chapter}
                  subject={subject}
                  back={() => w.nav("subject/" + sid)}
                  openLab={() => w.open(chapter, "play")}
                  done={done}
                  completed={w.progress.includes(chapter.id)}
                  level={w.level}
                />
              ) : (
                <Catalog
                  page={page}
                  subject={subject}
                  progress={w.progress}
                  open={w.open}
                />
              )}
            </div>
          </main>
        </>
      )}
      {w.assistant && (
        <Assistant
          key={chapter?.id || "general"}
          chapter={chapter}
          close={() => w.setAssistant(false)}
        />
      )}
    </div>
  );
}
