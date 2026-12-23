import { lab, range, choice } from "./schema.js";
export const chemistryExperiments = {
  atom: lab(
    "Atomic foundry",
    "atom",
    [
      range("p", "Protons", 0, 20, 0),
      range("n", "Neutrons", 0, 24, 0),
      range("e", "Electrons", 0, 20, 0),
      choice(
        "target",
        "Build a neutral atom",
        ["Hydrogen-1", "Helium-4", "Carbon-12", "Oxygen-16", "Sodium-23"],
        3,
      ),
    ],
    "An atom has a nucleus of protons and neutrons surrounded by electrons.",
    "Proton number defines the element; neutrons affect isotope mass, electrons affect charge.",
    "Add particles in the workbench. Compare atomic number Z, mass number A and charge.",
    "Use the model to interpret chemical symbols, isotopes and ions.",
    "Oxygen-16: Z=8, A=16, 8 electrons when neutral. Shells: 2,6.",
    "If you add a second proton to hydrogen, the element is helium, not a heavier hydrogen isotope. Change neutrons to change isotope.",
    "Which particle determines the element?",
    ["Electron", "Proton", "Neutron"],
    1,
    "The atomic number equals the proton count.",
    (s) => ({
      label: "Atomic number",
      value: s.p,
      detail: "Mass number " + (s.p + s.n) + " · charge " + (s.p - s.e),
    }),
  ),
  matter: lab(
    "Particle chamber",
    "matter",
    [
      choice("state", "State of matter", ["Solid", "Liquid", "Gas"], 0),
      range("temp", "Thermal motion", 0, 100, 30, 1, "%"),
    ],
    "Matter consists of particles arranged differently in solids, liquids and gases.",
    "Attractions and particle motion determine arrangement and mobility.",
    "Change state and motion; compare spacing, arrangement and freedom of movement.",
    "Explain ice melting, water evaporating and condensation.",
    "A solid has particles vibrating about fixed positions; liquid particles can move past each other.",
    "Particles themselves do not expand when heated. Their motion and average spacing change.",
    "Which state has particles far apart?",
    ["Solid", "Liquid", "Gas"],
    2,
    "Gas particles occupy far more space between particles.",
    (s) => ({
      label: "Particle state",
      value: ["Solid", "Liquid", "Gas"][s.state],
      detail: "Illustrative motion " + s.temp + "%",
    }),
  ),
  separation: lab(
    "Separation bench",
    "separation",
    [
      choice(
        "mixture",
        "Sample",
        [
          "Sand + water",
          "Salt solution (recover salt)",
          "Ink dyes",
          "Salt water (recover water)",
        ],
        0,
      ),
      choice(
        "method",
        "Technique",
        ["Filtration", "Evaporation", "Chromatography", "Distillation"],
        0,
      ),
      range("progress", "Virtual process", 0, 100, 0, 1, "%"),
    ],
    "Separate a mixture by differences in physical properties.",
    "Large insoluble particles can be trapped; dissolved substances need other physical separation methods.",
    "Choose a sample and method, then scrub the virtual process to observe the outcome.",
    "Water treatment, mineral recovery and analytical science.",
    "A filter traps sand but not dissolved salt. Recovering water requires condensation after vaporisation.",
    "A filter cannot remove dissolved ions. Choose a process based on whether you want the solvent or solute.",
    "What separates coloured dyes?",
    ["Filtration", "Chromatography", "Evaporation"],
    1,
    "Dyes move different distances because their affinities differ.",
    (s) => ({
      label: "Method match",
      value: s.mixture === s.method ? "Correct" : "Try again",
      detail: [
        "Insoluble solid · particle size",
        "Dissolved solid · solvent removal",
        "Dyes · differential affinity",
        "Solvent · boiling/condensation",
      ][s.mixture],
    }),
  ),
  periodic: lab(
    "Element observatory",
    "atom",
    [
      range("p", "Atomic number", 1, 20, 8),
      range("n", "Neutrons (illustrative)", 0, 24, 8),
    ],
    "Elements are ordered by increasing atomic number.",
    "Similar valence electron arrangements give related chemical behaviour.",
    "Inspect the first 20 elements, their shells and group patterns.",
    "Predict trends and compare elements.",
    "Sodium: 2,8,1; neon: 2,8; chlorine: 2,8,7.",
    "Period is not the number of electrons; it is the number of occupied shells in this simplified model.",
    "Which element has atomic number 8?",
    ["Nitrogen", "Oxygen", "Fluorine"],
    1,
    "Oxygen has eight protons.",
    (s) => ({
      label: "Atomic number",
      value: s.p,
      detail: "Neutral model · " + s.p + " electrons",
    }),
  ),
  bonding: lab(
    "Molecule architect",
    "molecule",
    [
      choice(
        "model",
        "Structure",
        [
          "Water (H₂O)",
          "Carbon dioxide (CO₂)",
          "Methane (CH₄)",
          "Ionic lattice (NaCl)",
        ],
        0,
      ),
      range("spread", "Model separation", 75, 135, 100, 5, "%"),
    ],
    "Atoms form bonds through shared electrons or electrostatic attraction.",
    "Bond arrangement and structure explain material properties.",
    "Rotate each model and compare shape, atom count and lattice arrangement.",
    "Understand water, gases, crystals and materials.",
    "Water is bent; CO₂ is linear; methane is tetrahedral.",
    "Ionic compounds form extended lattices, not isolated NaCl molecules.",
    "Which molecule is linear?",
    ["Water", "Carbon dioxide", "Methane"],
    1,
    "CO₂ has two bonding regions around its central carbon.",
    (s) => ({
      label: "Geometry",
      value: ["Bent", "Linear", "Tetrahedral", "Cubic lattice"][s.model],
      detail: "Schematic ball-and-stick representation",
    }),
  ),
  equations: lab(
    "Conservation studio",
    "reaction",
    [
      range("left", "H₂ molecules", 1, 6, 1),
      range("oxygen", "O₂ molecules", 1, 6, 1),
      range("right", "H₂O molecules", 1, 6, 1),
    ],
    "Balanced equations conserve the number of each element.",
    "Atoms rearrange in reactions; an equation must represent conservation.",
    "Adjust coefficients, then compare the H and O totals on both sides.",
    "Represent chemical reactions and calculate quantities.",
    "2H₂ + O₂ → 2H₂O has four H and two O atoms on each side.",
    "Never change the subscripts in a formula to balance an equation; change coefficients instead.",
    "What coefficient balances H₂O in 2H₂ + O₂ → ?H₂O?",
    ["1", "2", "4"],
    1,
    "Two water molecules contain four H atoms and two O atoms.",
    (s) => ({
      label: "Equation",
      value:
        2 * s.left === 2 * s.right && 2 * s.oxygen === s.right
          ? "Balanced"
          : "Not balanced",
      detail:
        "H: " +
        2 * s.left +
        " / " +
        2 * s.right +
        " · O: " +
        2 * s.oxygen +
        " / " +
        s.right,
    }),
  ),
  rates: lab(
    "Collision chamber",
    "matter",
    [
      range("temp", "Temperature setting", 0, 100, 45, 5, "%"),
      range("concentration", "Relative concentration", 10, 100, 60, 5, "%"),
    ],
    "Reaction rate is change in quantity per unit time.",
    "Higher concentration increases collision frequency; higher temperature increases the fraction of sufficiently energetic collisions.",
    "Compare particle motion and the qualitative collision-rate index.",
    "Explain why rates change in chemical and industrial processes.",
    "More frequent successful collisions increase reaction rate.",
    "Not every collision causes reaction. Activation energy must be reached.",
    "Which factor can increase successful collisions?",
    ["Lower concentration", "Higher temperature", "Larger particles alone"],
    1,
    "More particles can exceed the activation energy at higher temperature.",
    (s) => ({
      label: "Illustrative rate index",
      value: Math.round(s.concentration * (0.25 + s.temp / 100)),
      detail: "Qualitative index only, not a kinetic law",
    }),
  ),
};
