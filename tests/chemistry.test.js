import test from "node:test";
import assert from "node:assert/strict";
import {
  classroomElements,
  inspectAtom,
  missions,
  waterPhase,
  phaseStops,
  idealGas,
  interaction,
  moleculeTemplates,
  inspectMolecule,
  verifyBond,
  formula,
} from "../src/features/chemistry/chemistryModel.js";

test("First 20 classroom elements have unique identities and consistent period/group", () => {
  assert.equal(classroomElements.length, 20);
  assert.equal(new Set(classroomElements.map((e) => e.z)).size, 20);
  assert.equal(classroomElements[7].name, "Oxygen");
  assert.equal(classroomElements[19].group, 2);
});
test("Atom missions diagnose identity, isotope and charge independently", () => {
  assert.equal(
    inspectAtom({ p: 2, n: 0, e: 1 }, missions[0]).title,
    "Different element",
  );
  assert.equal(
    inspectAtom({ p: 8, n: 8, e: 8 }, missions[4]).title,
    "Different isotope",
  );
  assert.equal(
    inspectAtom({ p: 11, n: 12, e: 11 }, missions[5]).title,
    "Different charge",
  );
  for (const mission of missions)
    assert.equal(inspectAtom(mission, mission).success, true);
});
test("Heating curve conserves phase fractions and has correct constant-temperature plateaus", () => {
  assert.equal(waterPhase(0).temperature, -30);
  assert.equal(waterPhase(230).temperature, 0);
  assert.equal(waterPhase(1943).temperature, 100);
  assert.equal(waterPhase(3132).temperature, 130);
  assert.equal(waterPhase(397).temperature, 0);
  assert.equal(waterPhase(815).temperature, 100);
  for (let q = 0; q <= 3132; q += 17) {
    const s = waterPhase(q);
    assert(Math.abs(s.solid + s.liquid + s.gas - 1) < 1e-9);
    assert(s.temperature >= -30 && s.temperature <= 130);
  }
  assert.equal(phaseStops.at(-1), 3132);
});
test("Ideal-gas pressure follows Boyle and absolute-temperature scaling", () => {
  const base = idealGas({ volume: 24, kelvin: 300, moles: 1 }).pressure;
  assert(
    Math.abs(
      idealGas({ volume: 12, kelvin: 300, moles: 1 }).pressure / base - 2,
    ) < 1e-10,
  );
  assert(
    Math.abs(
      idealGas({ volume: 24, kelvin: 600, moles: 1 }).pressure / base - 2,
    ) < 1e-10,
  );
});
test("Repulsive and attractive pair force changes at the potential minimum", () => {
  assert(interaction(0.9, 1).force > 0);
  assert(interaction(1.5, 1).force < 0);
  assert(Math.abs(interaction(2 ** (1 / 6), 1).force) < 1e-10);
});
test("Molecule builder rejects excess valency and duplicate bonds, accepts reference structures", () => {
  for (const t of moleculeTemplates) {
    const atoms = t.atoms.map((symbol, id) => ({ symbol, id }));
    const bonds = t.links.map(([a, b, order]) => ({ a, b, order }));
    assert.equal(inspectMolecule(atoms, bonds, t).ok, true);
    assert.equal(formula(atoms), t.formula);
  }
  const atoms = [
    { symbol: "O", id: 0 },
    { symbol: "H", id: 1 },
    { symbol: "H", id: 2 },
  ];
  assert.match(verifyBond(atoms, [], 0, 1, 2), /exceed/);
  assert.equal(verifyBond(atoms, [], 0, 1, 1), "");
  assert.match(
    verifyBond(atoms, [{ a: 0, b: 1, order: 1 }], 0, 1, 1),
    /already/,
  );
  assert.equal(
    inspectMolecule(atoms, [{ a: 0, b: 1, order: 1 }], moleculeTemplates[0]).ok,
    false,
  );
});
