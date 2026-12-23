import { useState, useEffect } from "react";
import { all } from "./catalog.js";

const PROGRESS_KEY = "sv3-progress"; // Preserves progress from the previous release.
function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(PROGRESS_KEY) || "[]");
    return Array.isArray(saved)
      ? [...new Set(saved.filter((id) => all.some((c) => c.id === id)))]
      : [];
  } catch {
    return [];
  }
}
export function useWorkspace() {
  const [route, setRoute] = useState(() => location.hash.slice(1) || "home");
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState("Core");
  const [progress, setProgress] = useState(loadProgress);
  const [assistant, setAssistant] = useState(false);
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const sync = () => {
      setRoute(location.hash.slice(1) || "home");
      setQuery("");
      setMobile(false);
    };
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [route]);
  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    } catch {}
  }, [progress]);
  function nav(next) {
    setQuery("");
    setMobile(false);
    if (location.hash.slice(1) === next) setRoute(next);
    else location.hash = next;
    window.scrollTo(0, 0);
  }
  function complete(id) {
    if (id) setProgress((p) => (p.includes(id) ? p : [...p, id]));
  }
  function open(c, mode = "chapter") {
    nav(mode + "/" + c.subject + "/" + c.id);
  }
  return {
    route,
    query,
    setQuery,
    level,
    setLevel,
    progress,
    assistant,
    setAssistant,
    mobile,
    setMobile,
    nav,
    complete,
    open,
  };
}
