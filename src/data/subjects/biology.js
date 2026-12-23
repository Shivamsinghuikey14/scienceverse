import { lab, range, choice } from "./schema.js";
export const biologyExperiments = {
  cells: lab(
    "Cell discovery",
    "cell",
    [
      choice("type", "Cell type", ["Animal", "Plant"], 0),
      choice(
        "focus",
        "Inspect",
        [
          "Whole cell",
          "Nucleus",
          "Mitochondria",
          "Chloroplasts",
          "Cell membrane",
        ],
        0,
      ),
    ],
    "Cells are the basic functional units of life.",
    "Organelles perform specialised roles; membranes regulate exchanges.",
    "Rotate the cutaway model and inspect organelles.",
    "Explain cells, tissues, organs and organ systems.",
    "Plant cells have a cellulose wall, chloroplasts in photosynthetic cells, and a large vacuole.",
    "Not every plant cell contains chloroplasts; roots usually do not receive light.",
    "Where is most genetic material in a typical animal cell?",
    ["Cell membrane", "Nucleus", "Mitochondrion"],
    1,
    "The nucleus contains most of the DNA.",
    (s) => ({
      label: "Selected structure",
      value: [
        "Whole cell",
        "Nucleus",
        "Mitochondria",
        "Chloroplasts",
        "Cell membrane",
      ][s.focus],
      detail:
        s.type === 0 && s.focus === 3
          ? "Animal cells lack chloroplasts."
          : "Illustrative cutaway",
    }),
  ),
  transport: lab(
    "Membrane explorer",
    "membrane",
    [
      range("left", "Concentration on left", 0, 100, 80, 5, "%"),
      range("right", "Concentration on right", 0, 100, 20, 5, "%"),
      range("time", "Elapsed model time", 0, 100, 0, 1, "%"),
    ],
    "Diffusion is net movement down a concentration gradient.",
    "Random motion produces a net transfer from higher to lower concentration.",
    "Change the gradient and advance time to observe particles approach equilibrium.",
    "Gas exchange, solute movement and cell physiology.",
    "Oxygen diffuses into blood from alveoli when its concentration is higher there.",
    "Particles move both ways; net movement is towards lower concentration.",
    "At equal concentrations, particles…",
    ["Stop", "Move both ways with no net transfer", "Move only left"],
    1,
    "Random motion continues at dynamic equilibrium.",
    (s) => ({
      label: "Net direction",
      value:
        s.left === s.right
          ? "Balanced"
          : s.left > s.right
            ? "Left → right"
            : "Right → left",
      detail:
        "Concentration difference " +
        Math.abs(s.left - s.right) +
        " percentage points",
    }),
  ),
  photosynthesis: lab(
    "Light and leaf lab",
    "leaf",
    [
      range("light", "Light intensity", 0, 100, 70, 5, "%"),
      range("co2", "CO₂ availability", 0, 100, 55, 5, "%"),
      range("temp", "Temperature", 0, 50, 25, 1, "°C"),
    ],
    "Photosynthesis uses light energy to make glucose from water and carbon dioxide.",
    "The rate is limited by the scarcest requirement and enzyme activity.",
    "Vary light, carbon dioxide and temperature in a simplified rate model.",
    "Understand plant growth and greenhouse conditions.",
    "CO₂ + water → glucose + oxygen (in light).",
    "More light cannot increase rate indefinitely when another factor is limiting.",
    "What supplies the energy for photosynthesis?",
    ["Oxygen", "Light", "Carbon dioxide"],
    1,
    "Chlorophyll absorbs light energy.",
    (s) => ({
      label: "Model rate",
      value:
        Math.round(
          Math.min(
            s.light,
            s.co2,
            Math.max(0, 100 - Math.abs(s.temp - 25) * 4),
          ),
        ) + "%",
      detail: "Illustrative limiting-factor model, not measured data",
    }),
  ),
  ecosystems: lab(
    "Ecosystem balance",
    "ecosystem",
    [
      range("producer", "Producer abundance", 1, 10, 8),
      range("consumer", "Herbivore abundance", 1, 10, 5),
      range("predator", "Predator abundance", 0, 10, 2),
    ],
    "Food webs link organisms through feeding relationships.",
    "Populations depend on food, resources and environmental conditions.",
    "Adjust relative abundance to see the trophic tiers; discuss consequences.",
    "Explain ecological interdependence and conservation.",
    "A decline in predators may allow prey numbers to rise, depending on other factors.",
    "Food chains are not exact predictions of population size.",
    "Which organism starts most food chains?",
    ["Producer", "Predator", "Decomposer"],
    0,
    "Producers make organic matter using energy, often from sunlight.",
    (s) => ({
      label: "Trophic levels",
      value: s.producer + " / " + s.consumer + " / " + s.predator,
      detail: "Illustrative abundance, not a population forecast",
    }),
  ),
  enzymes: lab(
    "Enzyme studio",
    "enzyme",
    [
      range("temp", "Temperature", 0, 70, 35, 1, "°C"),
      range("substrate", "Relative substrate", 0, 100, 60, 5, "%"),
    ],
    "Enzymes are biological catalysts.",
    "Active-site shape and substrate availability affect rate; high temperature can disrupt structure.",
    "Explore an illustrative rate curve and molecule representation.",
    "Digestion and biological reactions.",
    "Enzymes may work faster as temperature rises until structural disruption reduces activity.",
    "There is no universal optimum temperature for all enzymes.",
    "What happens when an enzyme loses its active-site shape?",
    [
      "Its activity may decrease",
      "It always speeds up",
      "It becomes a carbohydrate",
    ],
    0,
    "Substrates may no longer fit.",
    (s) => ({
      label: "Illustrative activity",
      value:
        Math.round(s.substrate * Math.exp(-(((s.temp - 37) / 19) ** 2))) + "%",
      detail: "Toy model centred on 37°C; enzyme-dependent",
    }),
  ),
  genetics: lab(
    "Inheritance explorer",
    "genes",
    [
      choice("parent1", "Parent 1 genotype", ["AA", "Aa", "aa"], 1),
      choice("parent2", "Parent 2 genotype", ["AA", "Aa", "aa"], 1),
    ],
    "Alleles are different versions of a gene.",
    "Offspring inherit one allele from each parent at a diploid locus.",
    "Compare the four equally likely gamete pairings for a simple model.",
    "Explain Mendelian inheritance of a single gene.",
    "Aa × Aa gives AA, Aa, Aa, aa in a simplified Punnett square.",
    "Dominant does not mean more common or better.",
    "Aa × Aa: chance of aa?",
    ["0%", "25%", "50%"],
    1,
    "One of four equally probable combinations is aa.",
    (s) => {
      let a = ["AA", "Aa", "aa"][s.parent1],
        b = ["AA", "Aa", "aa"][s.parent2];
      return {
        label: "Probability of aa",
        value:
          [a[0] + b[0], a[0] + b[1], a[1] + b[0], a[1] + b[1]].filter(
            (x) => x === "aa",
          ).length *
            25 +
          "%",
        detail: "Assumes equal gamete probabilities; single gene",
      };
    },
  ),
};
