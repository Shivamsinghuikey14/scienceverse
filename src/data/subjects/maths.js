import { lab, range, choice } from "./schema.js";
export const mathsExperiments = {
  number: lab(
    "Number blocks",
    "blocks",
    [
      range("whole", "Whole quantity", 1, 20, 12),
      range("part", "Selected quantity", 0, 20, 3),
    ],
    "Fractions describe parts of a whole; percentages express hundredths.",
    "Equivalent forms name the same proportion.",
    "Select a portion of a group and compare fraction, decimal and percentage.",
    "Measurements, proportions and everyday calculations.",
    "3 of 12 = 3/12 = 1/4 = 25%.",
    "A part cannot exceed the chosen whole in this particular model.",
    "What is 3/12 as a percentage?",
    ["12%", "25%", "30%"],
    1,
    "3÷12×100 = 25%.",
    (s) => ({
      label: "Selected proportion",
      value:
        s.part <= s.whole
          ? ((100 * s.part) / s.whole).toFixed(1) + "%"
          : "Outside whole",
      detail: s.part + " of " + s.whole,
    }),
  ),
  algebra: lab(
    "Algebra balance",
    "balance",
    [
      range("a", "Coefficient a", 1, 8, 3),
      range("b", "Constant b", -10, 10, 4),
      range("x", "Try x", -5, 10, 2),
      range("rhs", "Target value", -20, 60, 10),
    ],
    "Variables stand for numbers, and equations express equality.",
    "Equivalent operations preserve equality.",
    "Change x in ax+b and compare both sides of the balance.",
    "Solve linear equations and check substitutions.",
    "3x+4=10; subtract 4 then divide by 3, giving x=2.",
    "An operation applied to one side must also be applied to the other.",
    "Solve 3x+4=10.",
    ["x=2", "x=6", "x=14"],
    0,
    "Subtract 4, then divide 6 by 3.",
    (s) => ({
      label: "Left side",
      value: s.a * s.x + s.b,
      detail:
        "Right side " +
        s.rhs +
        " · " +
        (s.a * s.x + s.b === s.rhs ? "Balanced" : "Not equal"),
    }),
  ),
  linear: lab(
    "Coordinate studio",
    "graph",
    [
      range("m", "Gradient", -4, 4, 2, 0.5),
      range("c", "Intercept", -5, 5, 1, 0.5),
      range("x", "Test x", -5, 5, 3, 0.5),
    ],
    "A linear function has a constant rate of change.",
    "Gradient measures change in y for every unit change in x.",
    "Slide gradient and intercept; substitute x into y=mx+c.",
    "Model constant-rate relationships.",
    "y=2x+1; when x=3, y=7.",
    "Intercept is not gradient; it is the value when x=0.",
    "What is y when x=3 and y=2x+1?",
    ["5", "6", "7"],
    2,
    "2×3+1=7.",
    (s) => ({
      label: "y-value",
      value: s.m * s.x + s.c,
      detail: "y = " + s.m + "x + (" + s.c + ")",
    }),
  ),
  quadratic: lab(
    "Quadratic arena",
    "quadratic",
    [
      range("a", "a · curvature", -4, 4, 1, 1),
      range("b", "b · linear term", -12, 12, -5, 1),
      range("c", "c · constant", -12, 12, 6, 1),
      range("x", "Check x", -8, 8, 2, 0.5),
    ],
    "A quadratic expression has highest power two when a≠0.",
    "Roots are the x-values at which the expression equals zero.",
    "Change coefficients; compare curve, factor form, discriminant and substitution.",
    "Model idealised trajectories, area problems and optimisation.",
    "x²−5x+6=(x−2)(x−3), so x=2 or 3.",
    "If a=0, the expression is linear or constant, not quadratic. Do not divide by zero.",
    "What are the roots of x²−5x+6=0?",
    ["2 and 3", "−2 and −3", "5 and 6"],
    0,
    "The product of (x−2) and (x−3) is zero at 2 or 3.",
    (s) => ({
      label: "Substitution",
      value: s.a * s.x * s.x + s.b * s.x + s.c,
      detail:
        "At x = " +
        s.x +
        " · " +
        (s.a * s.x * s.x + s.b * s.x + s.c === 0
          ? "Root verified"
          : "Not a root"),
    }),
  ),
  geometry: lab(
    "Architect's workshop",
    "geometry",
    [
      range("w", "Width", 1, 6, 3, 0.5, "m"),
      range("h", "Height", 1, 6, 2, 0.5, "m"),
      range("d", "Depth", 1, 6, 4, 0.5, "m"),
      choice("shape", "Solid", ["Cuboid", "Cylinder"], 0),
    ],
    "Volume measures three-dimensional space; surface area measures exposed faces.",
    "A cuboid comprises rectangular layers; a cylinder consists of circular layers.",
    "Rotate the model and change dimensions; compare volume and surface area.",
    "Architecture, packaging and engineering.",
    "A cuboid 3×2×4 m has volume 24 m³.",
    "Square units measure area; cubic units measure volume.",
    "Volume of a 3×2×4 cuboid?",
    ["9 m³", "24 m³", "24 m²"],
    1,
    "Multiply all three lengths.",
    (s) => ({
      label: "Volume",
      value:
        (s.shape === 0
          ? s.w * s.h * s.d
          : Math.PI * (s.w / 2) ** 2 * s.h
        ).toFixed(2) + " m³",
      detail: "Cylinder width = diameter; depth unused for cylinder",
    }),
  ),
  statistics: lab(
    "Data landscape",
    "bars",
    [
      range("a", "Group A", 0, 12, 3),
      range("b", "Group B", 0, 12, 7),
      range("c", "Group C", 0, 12, 9),
      range("d", "Group D", 0, 12, 5),
    ],
    "Statistics summarise data using centre and spread.",
    "The mean shares a total equally; the median is the middle of sorted data.",
    "Move four bars and compare average, median and range.",
    "Compare measurements and interpret datasets.",
    "3,7,9,5: mean=6 and median=6.",
    "The mean may be strongly affected by unusually large values.",
    "Mean of 3,7,9,5?",
    ["5", "6", "7"],
    1,
    "24/4=6.",
    (s) => ({
      label: "Mean",
      value: ((s.a + s.b + s.c + s.d) / 4).toFixed(2),
      detail:
        "Range " +
        (Math.max(s.a, s.b, s.c, s.d) - Math.min(s.a, s.b, s.c, s.d)),
    }),
  ),
  trig: lab(
    "Surveyor's triangle",
    "triangle",
    [
      range("angle", "Elevation angle", 10, 75, 35, 1, "°"),
      range("base", "Horizontal distance", 1, 10, 5, 0.5, "m"),
    ],
    "Trigonometric ratios relate angles and side lengths in right triangles.",
    "Tan θ = opposite/adjacent, so a known angle and distance determine height.",
    "Change angle or horizontal distance; rotate the 3D triangle.",
    "Surveying, architecture and navigation.",
    "At 45° and 5 m horizontal distance, height=5 m.",
    "Use degrees when the problem specifies degrees, not radians.",
    "tan θ equals which ratio?",
    ["Adjacent/opposite", "Opposite/adjacent", "Opposite/hypotenuse"],
    1,
    "Tangent is opposite divided by adjacent.",
    (s) => ({
      label: "Height",
      value: (s.base * Math.tan((s.angle * Math.PI) / 180)).toFixed(2) + " m",
      detail: "Ideal right triangle",
    }),
  ),
  vectors: lab(
    "Vector navigator",
    "vectors",
    [
      range("x", "Vector A · x", -4, 4, 3),
      range("y", "Vector A · y", -4, 4, 1),
      range("u", "Vector B · x", -4, 4, 1),
      range("v", "Vector B · y", -4, 4, 2),
    ],
    "Vectors have magnitude and direction.",
    "Componentwise addition produces the resultant displacement.",
    "Adjust both vectors and compare their sum in space.",
    "Forces, navigation and coordinate geometry.",
    "(3,1)+(1,2)=(4,3), length=5.",
    "Vector magnitudes generally cannot simply be added.",
    "What is (3,1)+(1,2)?",
    ["(4,3)", "(3,2)", "(2,−1)"],
    0,
    "Add corresponding components.",
    (s) => ({
      label: "Resultant",
      value: "(" + (s.x + s.u) + ", " + (s.y + s.v) + ")",
      detail: "Magnitude " + Math.hypot(s.x + s.u, s.y + s.v).toFixed(2),
    }),
  ),
  probability: lab(
    "Probability sampling",
    "blocks",
    [
      range("whole", "Equally likely outcomes", 1, 20, 12),
      range("part", "Favourable outcomes", 0, 20, 3),
    ],
    "Probability quantifies uncertainty on a scale from zero to one.",
    "For equally likely outcomes, favourable outcomes divided by all outcomes gives probability.",
    "Choose counts and compare the coloured sample space.",
    "Predict frequencies in repeated random experiments.",
    "3 favourable outcomes of 12 gives 1/4.",
    "This formula assumes equally likely outcomes; a probability cannot exceed one.",
    "What is P for 3 out of 12?",
    ["1/4", "3", "4"],
    0,
    "3/12 simplifies to 1/4.",
    (s) => ({
      label: "Probability",
      value: s.part <= s.whole ? (s.part / s.whole).toFixed(3) : "Invalid",
      detail: "Favourable / total; equally likely outcomes",
    }),
  ),
};
