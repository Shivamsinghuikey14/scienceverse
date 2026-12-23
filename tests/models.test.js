import test from "node:test";
import assert from "node:assert/strict";
import { subjects } from "../src/data/curriculum.js";
import {
  experiments,
  getInitial,
  atomFeedback,
  quadratic,
  shellCounts,
} from "../src/data/experiments.js";
test("Every authored chapter resolves to a structured experiment and check", () => {
  let ids = new Set();
  for (const subject of subjects)
    for (const chapter of subject.chapters) {
      assert(!ids.has(chapter.id));
      ids.add(chapter.id);
      const e = experiments[chapter.lab];
      assert(e);
      for (const k of [
        "title",
        "what",
        "why",
        "how",
        "when",
        "example",
        "issue",
        "question",
        "reason",
      ])
        assert(e[k].length > 4);
      assert(e.answers[e.correct]);
      assert(e.controls.length);
      assert(e.measure(getInitial(e)).value !== undefined);
    }
  assert.equal(ids.size, 29);
});
test("Atom: hydrogen with two protons is helium, not hydrogen", () => {
  let result = atomFeedback({ p: 2, n: 0, e: 1, target: 0 });
  assert.equal(result[0], "Different element");
  assert.match(result[1], /Helium/);
});
test("Oxygen shells and isotope/ion distinction", () => {
  assert.deepEqual(shellCounts(8), [2, 6]);
  assert.deepEqual(shellCounts(20), [2, 8, 8, 2]);
  assert.equal(
    atomFeedback({ p: 8, n: 8, e: 8, target: 3 })[0],
    "Target achieved",
  );
  assert.equal(
    atomFeedback({ p: 8, n: 9, e: 8, target: 3 })[0],
    "Different mass number",
  );
  assert.equal(
    atomFeedback({ p: 8, n: 8, e: 9, target: 3 })[0],
    "Ion, not neutral",
  );
});
test("Quadratic roots, substitution, repeated and no real roots", () => {
  assert.deepEqual(quadratic(1, -5, 6, 2).roots, [2, 3]);
  assert.equal(quadratic(1, -5, 6, 2).y, 0);
  assert.deepEqual(quadratic(1, -2, 1, 0).roots, [1]);
  assert.deepEqual(quadratic(1, 0, 1, 0).roots, []);
  assert.equal(quadratic(0, 2, -4, 2).type, "linear");
  assert.deepEqual(quadratic(0, 2, -4, 2).roots, [2]);
  assert.equal(quadratic(0, 0, 5, 2).type, "constant");
});
test("Physical calculations and separation method", () => {
  assert.equal(
    experiments.forces.measure({ mass: 2, force: 12, friction: 4 }).value,
    "4.00 m/s²",
  );
  assert.equal(
    experiments.circuits.measure({ voltage: 6, resistance: 3, topology: 2 })
      .value,
    "4.00 A",
  );
  assert.equal(
    experiments.circuits.measure({ voltage: 6, resistance: 3, topology: 3 })
      .value,
    "0.00 A",
  );
  assert.equal(
    experiments.separation.measure({ mixture: 0, method: 1 }).value,
    "Try again",
  );
});
test("All control extrema produce a readable measurement", () => {
  for (const e of Object.values(experiments)) {
    for (const c of e.controls) {
      const values = c.options ? [0, c.options.length - 1] : [c.min, c.max];
      for (const value of values) {
        const s = { ...getInitial(e), [c.key]: value };
        const m = e.measure(s);
        assert(
          m && m.value !== undefined && !String(m.value).includes("NaN"),
          e.title,
        );
      }
    }
  }
});
