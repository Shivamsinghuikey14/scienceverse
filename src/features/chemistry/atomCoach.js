import { atomByNumber } from "./chemistryModel.js";

const signed = (n) => (n > 0 ? "+" + n : String(n));
const adjustment = (current, expected, word) =>
  current === expected
    ? "Already correct."
    : (current < expected ? "Add " : "Remove ") +
      Math.abs(current - expected) +
      " " +
      word +
      (Math.abs(current - expected) === 1 ? "" : "s") +
      " in the model.";

export const particleFacts = {
  p: {
    name: "Proton",
    color: "#ff8882",
    what: "A positively charged particle in the nucleus.",
    why: "Atomic number Z is the proton count. A different Z means a different element.",
    when: "Chemical reactions change electron arrangements, not the proton number.",
    fix: "Change protons only when your target element changes.",
  },
  n: {
    name: "Neutron",
    color: "#b4c7db",
    what: "An uncharged particle in the nucleus.",
    why: "Mass number A = protons + neutrons. Changing neutrons changes the isotope but not elemental identity.",
    when: "Carbon-12 and carbon-13 are naturally occurring isotopes of carbon.",
    fix: "Use A − Z to find the neutron count. This model does not predict nuclear stability.",
  },
  e: {
    name: "Electron",
    color: "#67e7f2",
    what: "A negatively charged particle represented in the shell model.",
    why: "Net charge = protons − electrons. Outer electrons help explain bonding.",
    when: "Ions have unequal proton and electron counts; neutral atoms have equal counts.",
    fix: "Keep the proton count fixed while adjusting electrons to get the target charge. Shell rings are a schematic, not literal paths.",
  },
};
export function atomChecks(s, target) {
  if (!target) return [];
  const element = atomByNumber(s.p);
  return [
    {
      key: "p",
      title: "Element identity",
      ok: s.p === target.p,
      actual: element?.name || "No element",
      expected: atomByNumber(target.p)?.name,
      what:
        s.p === target.p
          ? "The proton count matches."
          : element
            ? "You have " +
              s.p +
              " protons, so this is " +
              element.name +
              " rather than " +
              atomByNumber(target.p)?.name +
              "."
            : "The nucleus has no defining proton count yet.",
      why: particleFacts.p.why,
      when: particleFacts.p.when,
      fix: adjustment(s.p, target.p, "proton"),
    },
    {
      key: "n",
      title: "Isotope / mass number",
      ok: s.n === target.n && s.p === target.p,
      actual: "A = " + (s.p + s.n),
      expected: "A = " + (target.p + target.n),
      what:
        s.p !== target.p
          ? "Set the correct element before naming its isotope. You can still compare neutron counts."
          : s.n === target.n
            ? "The isotope target matches."
            : "You have the right element but a different mass number.",
      why: particleFacts.n.why,
      when: particleFacts.n.when,
      fix:
        "Required neutrons = " +
        (target.p + target.n) +
        " − " +
        target.p +
        " = " +
        target.n +
        ". " +
        adjustment(s.n, target.n, "neutron"),
    },
    {
      key: "e",
      title: "Electrical charge",
      ok: s.p - s.e === target.p - target.e && s.p === target.p,
      actual: signed(s.p - s.e),
      expected: signed(target.p - target.e),
      what:
        "Your model has charge " +
        signed(s.p - s.e) +
        "; the target is " +
        signed(target.p - target.e) +
        ".",
      why: particleFacts.e.why,
      when: particleFacts.e.when,
      fix:
        "After matching the proton count, use electrons = Z − charge = " +
        target.e +
        ". " +
        adjustment(s.e, target.e, "electron"),
    },
  ];
}
