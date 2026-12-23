// School-level models: virtual representations, not physical experiment recipes.
import { elements, symbols, shellCounts } from "../../data/experiments.js";

const groups = [
  1, 18, 1, 2, 13, 14, 15, 16, 17, 18, 1, 2, 13, 14, 15, 16, 17, 18, 1, 2,
];
const commonMass = [
  1, 4, 7, 9, 11, 12, 14, 16, 19, 20, 23, 24, 27, 28, 31, 32, 35, 40, 39, 40,
];
export const classroomElements = groups.map((group, index) => {
  const z = index + 1;
  return {
    z,
    name: elements[z],
    symbol: symbols[z],
    group,
    period: z <= 2 ? 1 : z <= 10 ? 2 : z <= 18 ? 3 : 4,
    mass: commonMass[index],
  };
});
export const atomByNumber = (z) => classroomElements[z - 1];
export const missions = [
  { name: "Hydrogen atom", p: 1, n: 0, e: 1 },
  { name: "Helium atom", p: 2, n: 2, e: 2 },
  { name: "Carbon atom", p: 6, n: 6, e: 6 },
  { name: "Oxygen atom", p: 8, n: 8, e: 8 },
  { name: "Oxygen isotope (18)", p: 8, n: 10, e: 8 },
  { name: "Sodium ion (+1)", p: 11, n: 12, e: 10 },
  { name: "Chloride ion (−1)", p: 17, n: 18, e: 18 },
  { name: "Calcium ion (+2)", p: 20, n: 20, e: 18 },
];
export function inspectAtom(s, target) {
  const element = atomByNumber(s.p);
  const charge = s.p - s.e;
  const shell = s.e <= 20 ? shellCounts(s.e) : null;
  const mass = s.p + s.n;
  let title = "Explore freely",
    detail =
      "Protons determine identity. Neutrons alter mass and electrons alter electric charge.";
  let success = false;
  if (!element) {
    title = "No element";
    detail =
      "An element needs a proton count greater than zero. Add a proton to the virtual nucleus.";
  } else if (target) {
    if (s.p !== target.p) {
      title = "Different element";
      detail =
        "Your model is " +
        element.name +
        ". The target requires " +
        target.p +
        " protons. " +
        (s.p > target.p ? "Remove " : "Add ") +
        Math.abs(s.p - target.p) +
        " in the model.";
    } else if (s.n !== target.n) {
      title = "Different isotope";
      detail =
        "The element is correct, but its mass number is " +
        mass +
        ". Match the target neutron count " +
        target.n +
        ".";
    } else if (s.e !== target.e) {
      title = "Different charge";
      detail =
        "The element and isotope match. The target requires " +
        target.e +
        " electrons. The net charge is protons minus electrons.";
    } else {
      title = "Mission complete";
      detail =
        "Identity, mass number and charge all match. Explain what happens if you change one particle.";
      success = true;
    }
  }
  return { element, charge, shell, mass, title, detail, success };
}

// Approximate heating curve for pure water at standard atmospheric pressure.
// The independent variable is specific energy above ice at -30 °C, in kJ/kg.
export const HEAT = {
  ice: 63,
  fusion: 334,
  liquid: 418,
  vapor: 2257,
  steam: 60,
};
export const phaseStops = [0, 63, 397, 815, 3072, 3132];
export function waterPhase(q) {
  q = Math.min(3132, Math.max(0, q));
  if (q < 63)
    return {
      temperature: -30 + q / 2.1,
      phase: "Solid ice",
      solid: 1,
      liquid: 0,
      gas: 0,
      latent: false,
    };
  if (q < 397) {
    const f = (q - 63) / 334;
    return {
      temperature: 0,
      phase: "Melting",
      solid: 1 - f,
      liquid: f,
      gas: 0,
      latent: true,
    };
  }
  if (q < 815)
    return {
      temperature: (q - 397) / 4.18,
      phase: "Liquid water",
      solid: 0,
      liquid: 1,
      gas: 0,
      latent: false,
    };
  if (q < 3072) {
    const f = (q - 815) / 2257;
    return {
      temperature: 100,
      phase: "Boiling",
      solid: 0,
      liquid: 1 - f,
      gas: f,
      latent: true,
    };
  }
  return {
    temperature: 100 + (q - 3072) / 2,
    phase: "Water vapour",
    solid: 0,
    liquid: 0,
    gas: 1,
    latent: false,
  };
}
export function idealGas({ kelvin, volume, moles }) {
  return {
    pressure: (moles * 8.314462618 * kelvin) / volume,
    kinetic: 1.5 * 8.314462618 * kelvin,
  };
}
// Normalised attraction/repulsion teaching model: dimensionless Lennard-Jones curve.
export function interaction(distance, strength) {
  const r = Math.max(0.8, distance),
    a = 1 / r;
  return {
    energy: 4 * strength * (a ** 12 - a ** 6),
    force: ((24 * strength) / r) * (2 * a ** 12 - a ** 6),
  };
}

export const atomTypes = {
  H: { color: "#f1f6ff", radius: 0.22, valence: 1, name: "Hydrogen" },
  O: { color: "#ff7169", radius: 0.34, valence: 2, name: "Oxygen" },
  C: { color: "#526780", radius: 0.36, valence: 4, name: "Carbon" },
  N: { color: "#6689ff", radius: 0.33, valence: 3, name: "Nitrogen" },
};
export const moleculeTemplates = [
  {
    id: "water",
    name: "Water",
    formula: "H₂O",
    atoms: ["O", "H", "H"],
    links: [
      [0, 1, 1],
      [0, 2, 1],
    ],
    positions: [
      [0, 0, 0],
      [-0.78, 0.6, 0],
      [0.78, 0.6, 0],
    ],
    reason:
      "Two O–H bonds and two lone pairs result in a bent molecule (approximately 104.5°).",
  },
  {
    id: "oxygen",
    name: "Oxygen",
    formula: "O₂",
    atoms: ["O", "O"],
    links: [[0, 1, 2]],
    positions: [
      [-0.6, 0, 0],
      [0.6, 0, 0],
    ],
    reason: "Two oxygen atoms share two pairs of electrons.",
  },
  {
    id: "nitrogen",
    name: "Nitrogen",
    formula: "N₂",
    atoms: ["N", "N"],
    links: [[0, 1, 3]],
    positions: [
      [-0.6, 0, 0],
      [0.6, 0, 0],
    ],
    reason: "Two nitrogen atoms share three pairs of electrons.",
  },
  {
    id: "carbon-dioxide",
    name: "Carbon dioxide",
    formula: "CO₂",
    atoms: ["C", "O", "O"],
    links: [
      [0, 1, 2],
      [0, 2, 2],
    ],
    positions: [
      [0, 0, 0],
      [-1.15, 0, 0],
      [1.15, 0, 0],
    ],
    reason:
      "Two double bonds point in opposite directions, giving a linear geometry.",
  },
];
export function bondCount(id, bonds) {
  return bonds
    .filter((b) => b.a === id || b.b === id)
    .reduce((sum, b) => sum + b.order, 0);
}
export function verifyBond(atoms, bonds, a, b, order) {
  const from = atoms.find((t) => t.id === a),
    to = atoms.find((t) => t.id === b);
  if (!from || !to || a === b) return "Select two different atoms.";
  if (
    bonds.some(
      (link) =>
        (link.a === a && link.b === b) || (link.a === b && link.b === a),
    )
  )
    return "A bond already exists. Remove it before changing its order.";
  if (![1, 2, 3].includes(order))
    return "Choose a single, double or triple bond.";
  if (
    bondCount(a, bonds) + order > atomTypes[from.symbol].valence ||
    bondCount(b, bonds) + order > atomTypes[to.symbol].valence
  )
    return "This would exceed the usual bonding capacity of an atom in this simple model. Try a lower bond order or a different pair.";
  return "";
}
export function formula(atoms) {
  const count = {};
  atoms.forEach((a) => (count[a.symbol] = (count[a.symbol] || 0) + 1));
  const keys = Object.keys(count).sort((a, b) =>
    count.C
      ? a === "C"
        ? -1
        : b === "C"
          ? 1
          : a === "H"
            ? -1
            : b === "H"
              ? 1
              : a.localeCompare(b)
      : a.localeCompare(b),
  );
  const sub = "₀₁₂₃₄₅₆₇₈₉";
  return (
    keys
      .map(
        (k) =>
          k +
          (count[k] > 1
            ? String(count[k])
                .split("")
                .map((n) => sub[Number(n)])
                .join("")
            : ""),
      )
      .join("") || "Empty"
  );
}
export function inspectMolecule(atoms, bonds, target) {
  if (!atoms.length)
    return {
      ok: false,
      message: "Add an atom from the palette to start your model.",
    };
  if (!target)
    return {
      ok: false,
      message:
        "Free build: check each atom’s bonding capacity. A valid bond count alone is not proof of chemical stability.",
    };
  const need = target.atoms.reduce((o, s) => ((o[s] = (o[s] || 0) + 1), o), {});
  const actual = atoms.reduce(
    (o, a) => ((o[a.symbol] = (o[a.symbol] || 0) + 1), o),
    {},
  );
  if (Object.keys({ ...need, ...actual }).some((k) => need[k] !== actual[k]))
    return {
      ok: false,
      message:
        "Atom composition differs from " +
        target.formula +
        ". Compare the required symbols and counts.",
    };
  if (atoms.some((a) => bondCount(a.id, bonds) !== atomTypes[a.symbol].valence))
    return {
      ok: false,
      message:
        "Correct atom counts. Some atoms still have incomplete bonding capacities. Add the appropriate bonds.",
    };
  // Check connectivity and bond types against the target up to permutation of identical atoms.
  const typeSignature = (items, links) =>
    links
      .map(
        (l) =>
          [
            items.find((a) => a.id === l.a).symbol,
            items.find((a) => a.id === l.b).symbol,
          ]
            .sort()
            .join("-") +
          ":" +
          l.order,
      )
      .sort()
      .join(",");
  const targetAtoms = target.atoms.map((symbol, id) => ({ symbol, id }));
  const targetBonds = target.links.map(([a, b, order]) => ({ a, b, order }));
  if (typeSignature(atoms, bonds) !== typeSignature(targetAtoms, targetBonds))
    return {
      ok: false,
      message:
        "The atom counts match, but the bonding pattern differs from this molecule.",
    };
  return { ok: true, message: target.reason };
}
