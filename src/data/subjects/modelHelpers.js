export const getInitial = (e) =>
  Object.fromEntries(e.controls.map((c) => [c.key, c.initial]));
export const elements = [
  "",
  "Hydrogen",
  "Helium",
  "Lithium",
  "Beryllium",
  "Boron",
  "Carbon",
  "Nitrogen",
  "Oxygen",
  "Fluorine",
  "Neon",
  "Sodium",
  "Magnesium",
  "Aluminium",
  "Silicon",
  "Phosphorus",
  "Sulfur",
  "Chlorine",
  "Argon",
  "Potassium",
  "Calcium",
];
export const symbols = [
  "",
  "H",
  "He",
  "Li",
  "Be",
  "B",
  "C",
  "N",
  "O",
  "F",
  "Ne",
  "Na",
  "Mg",
  "Al",
  "Si",
  "P",
  "S",
  "Cl",
  "Ar",
  "K",
  "Ca",
];
export const shellCounts = (e) =>
  [
    Math.min(2, e),
    Math.min(8, Math.max(0, e - 2)),
    Math.min(8, Math.max(0, e - 10)),
    Math.max(0, e - 18),
  ].filter(Boolean);
export function atomFeedback(s) {
  const t = [
      [1, 0],
      [2, 2],
      [6, 6],
      [8, 8],
      [11, 12],
    ][s.target ?? 3],
    p = s.p,
    n = s.n,
    e = s.e ?? p;
  if (p === 0)
    return [
      "No element yet",
      "Add a proton to create a nucleus. Element identity starts with atomic number 1.",
    ];
  if (p !== t[0])
    return [
      "Different element",
      "You built " +
        elements[p] +
        ". " +
        elements[t[0]] +
        " needs " +
        t[0] +
        " protons. " +
        (p > t[0] ? "Remove " : "Add ") +
        Math.abs(p - t[0]) +
        " proton(s).",
    ];
  if (n !== t[1])
    return [
      "Different mass number",
      "The proton count is correct. This nucleus has mass number " +
        (p + n) +
        "; the target is " +
        (t[0] + t[1]) +
        ". Adjust neutrons. The model does not predict nuclear stability.",
    ];
  if (e !== p)
    return [
      "Ion, not neutral",
      "The charge is " +
        (p - e) +
        ". A neutral atom needs " +
        p +
        " electrons. Adjust electrons without changing protons.",
    ];
  return [
    "Target achieved",
    "Correct proton, neutron and electron counts. Now change only neutrons or electrons to investigate identity and charge.",
  ];
}
export function quadratic(a, b, c, x) {
  const y = a * x * x + b * x + c;
  if (a === 0)
    return {
      type: b === 0 ? "constant" : "linear",
      y,
      roots: b !== 0 ? [-c / b] : [],
      d: null,
      vertex: null,
    };
  const d = b * b - 4 * a * c;
  const roots =
    d < 0
      ? []
      : d === 0
        ? [-b / (2 * a)]
        : [(-b - Math.sqrt(d)) / (2 * a), (-b + Math.sqrt(d)) / (2 * a)].sort(
            (u, v) => u - v,
          );
  const vx = -b / (2 * a);
  return {
    type: "quadratic",
    y,
    d,
    roots,
    vertex: [vx, a * vx * vx + b * vx + c],
  };
}
