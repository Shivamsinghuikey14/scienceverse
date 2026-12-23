// Virtual mixtures only. Numbers are normalised visual-model fractions, not laboratory measurements.
export const separationMethods = [
  {
    name: "Filtration",
    sample: "Sand + water",
    goal: "Recover the insoluble solid and the water",
    property: "Particle size / insolubility",
    why: "Sand grains are larger than the filter openings; the water moves through while solid sand is retained.",
    result: "Residue: sand. Filtrate: water.",
    wrong:
      "The filter can retain suspended insoluble particles, but dissolved ions and dye molecules generally pass through it.",
  },
  {
    name: "Evaporation",
    sample: "Salt solution",
    goal: "Recover dissolved salt",
    property: "Volatility",
    why: "Water molecules are more volatile than dissolved salt. As the water leaves the liquid phase, solid salt remains.",
    result: "Water leaves as vapour; the non-volatile salt remains.",
    wrong:
      "Evaporation does not recover the water as a liquid and cannot selectively separate mixed dissolved dyes.",
  },
  {
    name: "Chromatography",
    sample: "Ink dyes",
    goal: "Separate the different colours",
    property: "Different affinities",
    why: "Dyes partition differently between the moving solvent and stationary paper. Different interactions give different travel distances.",
    result: "Different coloured spots appear at different heights.",
    wrong:
      "Chromatography compares how dissolved substances move; it is not the bulk separation method for sand or recovering a solvent.",
  },
  {
    name: "Distillation",
    sample: "Salt solution",
    goal: "Recover the water as a liquid",
    property: "Difference in volatility",
    why: "Water can enter the vapour phase and then return to liquid elsewhere, while the non-volatile salt remains.",
    result:
      "Condensate: water. Non-volatile solute remains in the first vessel.",
    wrong:
      "Distillation is designed to collect a more volatile component through vaporisation and condensation. It is not suitable for the other selected goal.",
  },
];
export function separationReadout(sample, method, progress) {
  const correct = sample === method,
    step = Math.max(0, Math.min(100, progress)),
    fraction = correct ? step / 100 : 0,
    m = separationMethods[sample],
    chosen = separationMethods[method];
  return {
    correct,
    fraction,
    title: correct
      ? step === 100
        ? "Separation complete"
        : step === 0
          ? "Ready to investigate"
          : "Separation in progress"
      : "Technique mismatch",
    what: correct
      ? m.result
      : "The selected method does not meet the goal: " +
        m.goal.toLowerCase() +
        ".",
    why: correct ? m.why : chosen.wrong,
    fix: correct
      ? "Observe the original sample and the separated fractions. The model shows illustrative progress, not measured yield."
      : "Choose the method based on " +
        m.property.toLowerCase() +
        ". Think about which component you want to collect.",
  };
}
