import { FlaskConical, Orbit, Dna, Calculator } from "lucide-react";
import { subjects } from "../data/curriculum.js";
export const icons = {
  chemistry: FlaskConical,
  physics: Orbit,
  biology: Dna,
  maths: Calculator,
};
export const accents = {
  chemistry: "#5ce8ea",
  physics: "#ac9aff",
  biology: "#68e6a6",
  maths: "#ffc77a",
};
export const category = {
  chemistry: "Matter & reactions",
  physics: "Motion & universe",
  biology: "Life & systems",
  maths: "Patterns & logic",
};
export const all = subjects.flatMap((s) =>
  s.chapters.map((c) => ({ ...c, subject: s.id, subjectName: s.name })),
);
export const neat = (n) =>
  Number.isFinite(n) ? Number(n.toFixed(3)).toString() : "—";
