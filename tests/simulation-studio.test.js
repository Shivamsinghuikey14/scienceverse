import test from "node:test";
import assert from "node:assert/strict";
import { atomChecks } from "../src/features/chemistry/atomCoach.js";
import { circuitAnalysis } from "../src/features/physics/circuitModel.js";
import { separationReadout } from "../src/features/chemistry/separationModel.js";
import { cellQuestions, cellFact } from "../src/features/biology/cellFacts.js";
import { liveReadout } from "../src/components/lab/liveReadouts.js";

test("atom coaching distinguishes element identity, isotope and charge", () => {
  const target = { p: 1, n: 0, e: 1 };
  const mismatch = atomChecks({ p: 2, n: 0, e: 1 }, target);
  assert.match(mismatch[0].what, /Helium rather than Hydrogen/);
  assert.match(mismatch[0].fix, /Remove 1 proton/);
  assert.equal(mismatch[0].ok, false);
  const isotope = atomChecks({ p: 1, n: 1, e: 1 }, target);
  assert.deepEqual(
    isotope.map((x) => x.ok),
    [true, false, true],
  );
  assert.deepEqual(
    atomChecks({ p: 1, n: 0, e: 0 }, target).map((x) => x.ok),
    [true, true, false],
  );
  assert(atomChecks(target, target).every((c) => c.ok));
});
test("identical circuit elements conserve power and branch current", () => {
  const series = circuitAnalysis({ voltage: 6, resistance: 3, topology: 1 });
  assert.equal(series.current, 1);
  assert.equal(series.lampVoltage, 3);
  assert.equal(series.lampPower, 3);
  assert.equal(series.lampPower * 2, series.totalPower);
  const parallel = circuitAnalysis({ voltage: 6, resistance: 3, topology: 2 });
  assert.equal(parallel.current, 4);
  assert.equal(parallel.branchCurrent, 2);
  assert.equal(parallel.lampPower * 2, parallel.totalPower);
  const open = circuitAnalysis({ voltage: 6, resistance: 3, topology: 3 });
  assert.equal(open.current, 0);
  assert.equal(open.totalPower, 0);
});
test("separation requires a technique that matches the investigation goal", () => {
  const wrong = separationReadout(0, 3, 100);
  assert.equal(wrong.correct, false);
  assert.equal(wrong.fraction, 0);
  assert.equal(separationReadout(0, 0, 55).fraction, 0.55);
  assert.equal(separationReadout(3, 3, 150).title, "Separation complete");
  assert.match(separationReadout(2, 2, 100).why, /stationary paper/);
});
test("cell quiz references real selectable structures", () => {
  assert.equal(cellQuestions.length, 6);
  for (const q of cellQuestions) assert.equal(cellFact(q.answer).id, q.answer);
  assert.match(cellFact(3).name, /Chloroplast/);
});
test("live numeric feedback changes with the student's equation or data", () => {
  assert.match(
    liveReadout("algebra", { a: 3, b: 4, x: 3, rhs: 10 }).why,
    /13, not 10/,
  );
  assert.match(
    liveReadout("algebra", { a: 3, b: 4, x: 2, rhs: 10 }).why,
    /equal/,
  );
  assert.match(
    liveReadout("probability", { part: 7, whole: 5 }).correction,
    /between 0 and 1/,
  );
  assert.equal(
    liveReadout("statistics", { a: 3, b: 7, c: 9, d: 5 }).values[1][1],
    6,
  );
  assert.equal(
    liveReadout("geometry", { shape: 0, w: 3, h: 2, d: 4 }).values[0][1],
    "24 m³",
  );
  assert.deepEqual(liveReadout("genetics", { parent1: 1, parent2: 1 }).values, [
    ["AA", "25%"],
    ["Aa", "50%"],
    ["aa", "25%"],
  ]);
});
