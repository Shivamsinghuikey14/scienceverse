export const structures = [
  {
    id: 0,
    name: "Whole cell",
    color: "#80d8c8",
    plant: false,
    what: "A cell is a living system made of specialised structures.",
    why: "Organelles work together to maintain the cell and carry out life processes.",
    where: "Every animal or plant is made of cells.",
    hint: "Select an organelle in the model to inspect its structure and function.",
  },
  {
    id: 1,
    name: "Nucleus",
    color: "#b3a0ff",
    plant: false,
    what: "Contains most of the cell's DNA.",
    why: "DNA carries information used to make proteins and regulate cell activities.",
    where:
      "Typical plant and animal cells have a nucleus; mature mammalian red blood cells do not.",
    hint: "Look for the large purple body with a smaller nucleolus inside.",
  },
  {
    id: 2,
    name: "Mitochondria",
    color: "#ffae81",
    plant: false,
    what: "Organelles involved in aerobic respiration.",
    why: "Their folded inner membranes provide surface area for ATP-producing processes. ATP transfers energy for cellular work.",
    where:
      "Muscle cells typically contain many mitochondria because contraction needs energy.",
    hint: "Look for the orange elongated bodies with folded interior lines.",
  },
  {
    id: 3,
    name: "Chloroplasts",
    color: "#67e6a1",
    plant: true,
    what: "Contain chlorophyll and carry out photosynthesis.",
    why: "Chlorophyll absorbs light. Photosynthesis uses light energy to build sugars from carbon dioxide and water.",
    where: "Leaf cells commonly contain chloroplasts; many root cells do not.",
    hint: "Switch to the plant cell and find the green oval structures.",
  },
  {
    id: 4,
    name: "Cell membrane",
    color: "#76cbe7",
    plant: false,
    what: "A flexible, selectively permeable boundary.",
    why: "Its structure controls exchange of substances between the cell and its surroundings.",
    where: "Found in both plant and animal cells.",
    hint: "Select the turquoise outline of the cell.",
  },
  {
    id: 5,
    name: "Ribosomes",
    color: "#ffe099",
    plant: false,
    what: "Small structures where proteins are made.",
    why: "They use information carried by messenger RNA to assemble amino acids.",
    where:
      "Present in both plant and animal cells, free in cytoplasm or attached to rough endoplasmic reticulum.",
    hint: "Look for the small golden dots.",
  },
  {
    id: 6,
    name: "Cell wall",
    color: "#6fc96e",
    plant: true,
    what: "A rigid outer layer made mainly of cellulose in plants.",
    why: "It supports the cell and helps resist the pressure of water entering it.",
    where:
      "Plant cells have a wall outside the cell membrane; animal cells do not.",
    hint: "Inspect the green outer frame of the plant cell.",
  },
  {
    id: 7,
    name: "Vacuole",
    color: "#72b8ff",
    plant: true,
    what: "A large fluid-filled compartment in many mature plant cells.",
    why: "Cell sap helps maintain turgor pressure, which keeps plant tissue firm.",
    where: "A wilted plant may have lost turgor as water leaves its cells.",
    hint: "Select the large pale-blue internal structure.",
  },
  {
    id: 8,
    name: "Cytoplasm",
    color: "#83c7d0",
    plant: false,
    what: "The gel-like region inside the membrane, excluding the nucleus at this level.",
    why: "Many enzyme-controlled reactions happen here, and organelles are suspended within it.",
    where: "Plant and animal cells have cytoplasm.",
    hint: "Inspect the space around organelles.",
  },
];
export const cellFact = (id) =>
  structures.find((f) => f.id === id) || structures[0];
export const cellQuestions = [
  {
    prompt: "Find the structure that contains most DNA.",
    answer: 1,
    reason:
      "The nucleus contains most genetic material in a typical eukaryotic cell.",
  },
  {
    prompt: "Find the organelle active in aerobic respiration.",
    answer: 2,
    reason:
      "Mitochondria are involved in aerobic respiration and ATP production.",
  },
  {
    prompt: "Find the structure that assembles proteins.",
    answer: 5,
    reason: "Ribosomes assemble amino acids into proteins.",
  },
  {
    prompt: "Find the selectively permeable outer boundary.",
    answer: 4,
    reason:
      "The cell membrane regulates the movement of substances into and out of the cell.",
  },
  {
    prompt: "Find the structure responsible for photosynthesis.",
    answer: 3,
    plant: true,
    reason:
      "Chloroplasts contain photosynthetic pigments and carry out photosynthesis.",
  },
  {
    prompt: "Find the rigid support outside the plant cell membrane.",
    answer: 6,
    plant: true,
    reason: "The cellulose cell wall supports plant cells.",
  },
];
