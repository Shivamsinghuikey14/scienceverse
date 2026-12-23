export const subjects = [
  {
    id: "chemistry",
    name: "Chemistry",
    eyebrow: "Matter, atoms & reactions",
    icon: "⚗",
    color: "cyan",
    description: "Explore what matter is made of and how substances change.",
    chapters: [
      {
        id: "atoms",
        title: "Atomic structure",
        level: "Year 9 · Foundation",
        time: "35 min",
        tags: ["3D atom builder", "Challenge"],
        summary:
          "Build atoms from subatomic particles and connect atomic number, mass number, isotopes and ions.",
        concepts: [
          "Atoms contain a tiny, dense, positively charged nucleus.",
          "The nucleus contains protons and neutrons; electrons occupy shells/energy levels around it.",
          "Atomic number = number of protons. This defines the element.",
          "Mass number = protons + neutrons.",
          "A neutral atom has equal numbers of protons and electrons.",
          "Changing neutrons makes an isotope; changing electrons makes an ion; changing protons makes a different element.",
        ],
        example:
          "Oxygen-16 has 8 protons, 8 neutrons and (when neutral) 8 electrons. Its atomic number is 8 and mass number is 16.",
        lab: "atom",
      },
      {
        id: "matter",
        title: "States of matter",
        level: "Year 9 · Foundation",
        time: "25 min",
        tags: ["Particle model", "Simulation"],
        summary:
          "Compare particle arrangement, motion and energy in solids, liquids and gases.",
        concepts: [
          "In a solid, particles are close together and vibrate around fixed positions.",
          "In a liquid, particles remain close but can move past one another.",
          "In a gas, particles are far apart and move randomly.",
          "Heating generally increases particle kinetic energy; changes of state involve energy transfer.",
        ],
        example:
          "When ice melts, particles are no longer held in a fixed arrangement, but the substance remains water.",
        lab: "matter",
      },
      {
        id: "separation",
        title: "Separating mixtures",
        level: "Year 9 · Foundation",
        time: "30 min",
        tags: ["Virtual lab", "Method selector"],
        summary:
          "Choose a separation method by using differences in particle size, solubility, boiling point and attraction.",
        concepts: [
          "Filtration separates an insoluble solid from a liquid using a porous barrier.",
          "Evaporation can recover a dissolved solid from a solution.",
          "Simple distillation can recover a solvent using boiling and condensation.",
          "Chromatography separates soluble substances because they travel at different rates in a solvent.",
        ],
        example:
          "Sand and water can be separated by filtration; salt dissolved in water cannot be removed by ordinary filtration.",
        lab: "separation",
      },
      {
        id: "periodic",
        title: "The Periodic Table",
        level: "Year 9 · Foundation",
        time: "30 min",
        tags: ["Interactive table", "Patterns"],
        summary:
          "Discover how atomic number, electron arrangement, groups and periods organise elements.",
        concepts: [
          "Elements are arranged in increasing atomic number.",
          "Elements in the same group have related chemical properties because of similar outer-shell electron arrangements.",
          "The period indicates the number of occupied electron shells in the simplified school model.",
          "Group 0 noble gases are very unreactive because their outer shells are full.",
        ],
        example:
          "Sodium has atomic number 11 and electron arrangement 2,8,1 in the simplified shell model.",
        lab: "periodic",
      },
      {
        id: "bonding",
        title: "Bonding and structure",
        level: "GCSE pathway",
        time: "40 min",
        tags: ["Molecular models"],
        summary:
          "Compare ionic, covalent and metallic bonding and relate structure to properties.",
        concepts: [
          "Ionic bonding involves electrostatic attraction between oppositely charged ions.",
          "Covalent bonding involves shared pairs of electrons.",
          "Metallic bonding is attraction between positive metal ions and delocalised electrons.",
          "Structure and bonding help explain melting point, conductivity and strength.",
        ],
        example:
          "Solid sodium chloride does not conduct electricity because its ions cannot move freely; when molten, ions can move.",
        lab: "bonding",
      },
      {
        id: "reactions",
        title: "Chemical changes",
        level: "GCSE pathway",
        time: "40 min",
        tags: ["Equation balancer"],
        summary:
          "Represent reactions, conserve atoms and investigate acids, metals and salts.",
        concepts: [
          "A chemical reaction rearranges atoms; atoms are not created or destroyed in a closed system.",
          "Balanced equations have the same number of each type of atom on both sides.",
          "Acids react with some metals to produce a salt and hydrogen.",
          "Neutralisation is a reaction between an acid and a base/alkali.",
        ],
        example:
          "2H₂ + O₂ → 2H₂O has four hydrogen atoms and two oxygen atoms on each side.",
        lab: "equations",
      },
    ],
  },
  {
    id: "physics",
    name: "Physics",
    eyebrow: "Forces, energy & the universe",
    icon: "✦",
    color: "violet",
    description: "Make invisible forces and energy transfers visible.",
    chapters: [
      {
        id: "energy",
        title: "Energy stores and transfers",
        level: "Year 9 · Foundation",
        time: "30 min",
        tags: ["Energy flow", "Calculator"],
        summary:
          "Track energy between stores and calculate kinetic, gravitational and elastic energy.",
        concepts: [
          "Energy is transferred between stores by heating, radiation, electrical work and mechanical work.",
          "Energy is conserved in a closed system, although it may become less useful when dissipated.",
          "Power is the rate of energy transfer.",
          "Efficiency compares useful output energy with total input energy.",
        ],
        example: "A 100 J input with 70 J useful output has 70% efficiency.",
        lab: "energy",
      },
      {
        id: "forces",
        title: "Forces and motion",
        level: "Year 9 · Foundation",
        time: "35 min",
        tags: ["Force simulator", "Graphs"],
        summary:
          "Explore balanced forces, resultant force, acceleration, friction and motion graphs.",
        concepts: [
          "A force is an interaction that can change an object's motion or shape.",
          "Balanced forces give zero resultant force; an object may remain at rest or continue at constant velocity.",
          "A non-zero resultant force causes acceleration.",
          "Weight is the gravitational force on a mass: W = mg.",
        ],
        example:
          "A 2 kg object near Earth's surface has weight approximately 19.6 N when g = 9.8 N/kg.",
        lab: "forces",
      },
      {
        id: "waves",
        title: "Waves and sound",
        level: "GCSE pathway",
        time: "35 min",
        tags: ["Wave lab", "Frequency"],
        summary:
          "Change amplitude, wavelength and frequency and observe wave behaviour.",
        concepts: [
          "Waves transfer energy without overall transfer of matter.",
          "Frequency is the number of complete waves per second, measured in hertz.",
          "Wave speed = frequency × wavelength.",
          "Sound is a longitudinal mechanical wave and requires a medium.",
        ],
        example:
          "A wave with frequency 5 Hz and wavelength 2 m travels at 10 m/s.",
        lab: "waves",
      },
      {
        id: "electricity",
        title: "Electricity and circuits",
        level: "GCSE pathway",
        time: "40 min",
        tags: ["Circuit builder", "Meter"],
        summary:
          "Build series and parallel circuits and reason about current, potential difference and resistance.",
        concepts: [
          "Current is the rate of flow of electric charge.",
          "Potential difference is energy transferred per unit charge.",
          "For an ohmic conductor at constant temperature, V = IR.",
          "In a series circuit, current is the same through each component.",
        ],
        example: "A 6 V supply across a 3 Ω resistor gives 2 A using I = V/R.",
        lab: "circuits",
      },
    ],
  },
  {
    id: "biology",
    name: "Biology",
    eyebrow: "Life, cells & living systems",
    icon: "❋",
    color: "green",
    description: "Zoom from cell structures to whole ecosystems.",
    chapters: [
      {
        id: "cells",
        title: "Cells and organisation",
        level: "Year 9 · Foundation",
        time: "35 min",
        tags: ["Cell explorer", "Microscope"],
        summary:
          "Explore animal and plant cells, organelles, specialised cells and levels of organisation.",
        concepts: [
          "Cells are the basic structural and functional units of living organisms.",
          "The nucleus contains genetic material; the cell membrane controls movement into and out of the cell.",
          "Plant cells commonly have a cellulose cell wall, chloroplasts and a large permanent vacuole.",
          "Cells form tissues, tissues form organs and organs work together in organ systems.",
        ],
        example:
          "Palisade cells contain many chloroplasts, helping them absorb light for photosynthesis.",
        lab: "cells",
      },
      {
        id: "transport",
        title: "Transport across membranes",
        level: "GCSE pathway",
        time: "30 min",
        tags: ["Diffusion lab", "Osmosis"],
        summary:
          "Model diffusion, osmosis and active transport with particle movement.",
        concepts: [
          "Diffusion is the net movement of particles from higher to lower concentration.",
          "Osmosis is the net movement of water through a partially permeable membrane from a dilute solution to a more concentrated solution.",
          "Active transport moves substances against a concentration gradient using energy.",
        ],
        example:
          "Oxygen diffuses from the alveoli into the blood because its concentration is higher in the alveoli.",
        lab: "transport",
      },
      {
        id: "photosynthesis",
        title: "Photosynthesis",
        level: "Year 9 · Foundation",
        time: "30 min",
        tags: ["Leaf lab", "Rate experiment"],
        summary:
          "Investigate how light intensity, carbon dioxide and temperature affect photosynthesis.",
        concepts: [
          "Photosynthesis transfers light energy into chemical energy stored in glucose.",
          "Carbon dioxide and water are used to make glucose and oxygen.",
          "Chlorophyll absorbs light energy in chloroplasts.",
          "Light intensity, carbon dioxide concentration and temperature can limit the rate.",
        ],
        example: "Carbon dioxide + water → glucose + oxygen (word equation).",
        lab: "photosynthesis",
      },
      {
        id: "ecosystems",
        title: "Ecosystems and food webs",
        level: "GCSE pathway",
        time: "35 min",
        tags: ["Food web builder", "Population"],
        summary:
          "Build food chains and food webs and examine energy transfer and interdependence.",
        concepts: [
          "Producers make organic molecules, usually using light energy.",
          "Consumers obtain energy by feeding on other organisms.",
          "Food webs show interconnected feeding relationships.",
          "Changes in one population can affect other populations.",
        ],
        example:
          "If a predator population falls, its prey population may increase, affecting organisms lower in the food web.",
        lab: "ecosystems",
      },
    ],
  },
  {
    id: "maths",
    name: "Mathematics",
    eyebrow: "Patterns, numbers & problem solving",
    icon: "∑",
    color: "amber",
    description:
      "Manipulate mathematical objects and see how changing values changes the result.",
    chapters: [
      {
        id: "number",
        title: "Number foundations",
        level: "Year 9 · Foundation",
        time: "30 min",
        tags: ["Number line", "Practice"],
        summary:
          "Work with integers, fractions, decimals, percentages, ratio and order of operations.",
        concepts: [
          "The order of operations gives a consistent way to evaluate expressions.",
          "Equivalent fractions represent the same value.",
          "Percent means per hundred.",
          "A ratio compares quantities multiplicatively.",
        ],
        example: "25% of 80 = 0.25 × 80 = 20.",
        lab: "number",
      },
      {
        id: "algebra",
        title: "Algebraic expressions",
        level: "Year 9 · Foundation",
        time: "35 min",
        tags: ["Expression builder", "Balance"],
        summary:
          "Use variables, simplify expressions, expand brackets and substitute values.",
        concepts: [
          "A variable represents a number that may be unknown or may vary.",
          "Like terms have the same variable part and powers.",
          "Expanding brackets uses the distributive law.",
          "Substitution means replacing variables with given values.",
        ],
        example: "3(x + 4) = 3x + 12.",
        lab: "algebra",
      },
      {
        id: "linear",
        title: "Linear equations and graphs",
        level: "Year 9 · Foundation",
        time: "35 min",
        tags: ["Graph plotter", "Equation solver"],
        summary:
          "Solve linear equations and explore gradient and intercept on coordinate graphs.",
        concepts: [
          "An equation states that two expressions have equal value.",
          "Doing the same operation to both sides preserves equality.",
          "A straight-line graph can be written y = mx + c, where m is gradient and c is the y-intercept.",
        ],
        example: "For y = 2x + 1, when x = 3, y = 7.",
        lab: "linear",
      },
      {
        id: "quadratic",
        title: "Quadratic functions",
        level: "GCSE pathway",
        time: "40 min",
        tags: ["3D graph", "Live sliders"],
        summary:
          "Change a, b and c in y = ax² + bx + c and observe the parabola, roots, vertex and intercept.",
        concepts: [
          "A quadratic function has a highest power of 2.",
          "The graph of y = ax² + bx + c is a parabola when a ≠ 0.",
          "The sign of a determines whether the parabola opens upwards or downwards.",
          "The y-intercept is c; roots are x-values where y = 0.",
          "Changing a affects width and direction; b affects symmetry-axis position together with a; c shifts the graph vertically.",
        ],
        example:
          "For y = x² − 4, the roots are x = −2 and x = 2, and the vertex is (0, −4).",
        lab: "quadratic",
      },
      {
        id: "geometry",
        title: "Geometry and measure",
        level: "Year 9 · Foundation",
        time: "35 min",
        tags: ["Shape studio", "Measurement"],
        summary:
          "Explore angles, polygons, circles, area, volume and 3D solids.",
        concepts: [
          "Angles on a straight line sum to 180°; angles around a point sum to 360°.",
          "Area measures a 2D surface; volume measures 3D space.",
          "The area of a circle is πr² and circumference is 2πr.",
        ],
        example: "A circle of radius 3 cm has area 9π cm².",
        lab: "geometry",
      },
      {
        id: "statistics",
        title: "Statistics and probability",
        level: "GCSE pathway",
        time: "35 min",
        tags: ["Data explorer", "Probability"],
        summary:
          "Explore averages, spread, charts, sample spaces and probability.",
        concepts: [
          "Mean is total divided by number of values.",
          "Median is the middle value after ordering data.",
          "Probability ranges from 0 (impossible) to 1 (certain).",
          "For equally likely outcomes, probability = favourable outcomes / total outcomes.",
        ],
        example:
          "The probability of rolling an even number on a fair six-sided die is 3/6 = 1/2.",
        lab: "statistics",
      },
    ],
  },
];

export const findChapter = (subjectId, chapterId) =>
  subjects
    .find((s) => s.id === subjectId)
    ?.chapters.find((c) => c.id === chapterId);

const add = (s, id, title, level, lab, summary) =>
  subjects
    .find((x) => x.id === s)
    .chapters.push({
      id,
      title,
      level,
      time: "25 min",
      lab,
      summary,
      tags: ["3D studio", "Guided investigation"],
      concepts: [summary],
      example: "See the guided example and challenge in the experiment.",
    });
add(
  "chemistry",
  "rates",
  "Reaction rates",
  "GCSE / advanced",
  "rates",
  "Explore collisions, temperature, activation energy and concentration.",
);
add(
  "physics",
  "thermal",
  "Thermal physics",
  "KS3 / GCSE",
  "thermal",
  "Calculate energy transferred through heating and compare particle motion.",
);
add(
  "physics",
  "gravity",
  "Gravity and space",
  "KS3 / GCSE",
  "gravity",
  "Investigate circular orbits, mass, radius and gravity.",
);
add(
  "physics",
  "optics",
  "Light and refraction",
  "GCSE / advanced",
  "optics",
  "Explore ray direction at a material boundary and apply Snell’s law.",
);
add(
  "biology",
  "enzymes",
  "Enzymes and catalysts",
  "GCSE / advanced",
  "enzymes",
  "Investigate temperature and substrate availability.",
);
add(
  "biology",
  "genetics",
  "Genetics and inheritance",
  "GCSE",
  "genetics",
  "Compare simple Mendelian crosses and allele probabilities.",
);
add(
  "maths",
  "trig",
  "Right-triangle trigonometry",
  "GCSE / advanced",
  "trig",
  "Connect angle, distance and height with tangent.",
);
add(
  "maths",
  "vectors",
  "Vectors and displacement",
  "GCSE / advanced",
  "vectors",
  "Explore vector addition using components and resultant magnitude.",
);
add(
  "maths",
  "probability",
  "Probability",
  "Foundation / GCSE",
  "probability",
  "Build an equally likely sample space and investigate chance.",
);
