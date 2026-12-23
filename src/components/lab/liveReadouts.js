// Live teaching readouts for the numeric and comparative chapter labs.
// All calculations use the current control values, not a fixed example.
const f = (n) => Number(n.toFixed(3));

export function liveReadout(lab, s) {
  switch (lab) {
    case "energy": {
      const total = s.mass * 9.81 * s.height,
        useful = (total * s.eff) / 100;
      return {
        title: "Track the energy stores",
        formula:
          "E = mgh = " +
          s.mass +
          " × 9.81 × " +
          s.height +
          " = " +
          f(total) +
          " J",
        values: [
          ["Useful transfer", f(useful) + " J"],
          ["Other transfers", f(total - useful) + " J"],
        ],
        why: "Raising the mass increases its gravitational potential energy. The efficiency setting controls the fraction counted as useful.",
        correction:
          "Useful plus other transferred energy equals the original energy; energy is not destroyed.",
      };
    }
    case "thermal":
      return {
        title: "Calculate the heat transfer",
        formula:
          "Q = mcΔT = " +
          s.mass +
          " × 4200 × " +
          s.delta +
          " = " +
          f((s.mass * 4200 * s.delta) / 1000) +
          " kJ",
        why: "More mass requires proportionally more energy for the same temperature rise.",
        correction:
          "The calculation assumes liquid water, no phase change, and no heat losses. The particle motion setting is illustrative and independent of this calculation.",
      };
    case "gravity":
      return {
        title: "Explain the circular orbit",
        formula:
          "v = √(M/r) = √(" +
          s.mass +
          "/" +
          s.radius +
          ") = " +
          f(Math.sqrt(s.mass / s.radius)),
        values: [
          [
            "Relative period",
            f((2 * Math.PI * s.radius) / Math.sqrt(s.mass / s.radius)),
          ],
        ],
        why: "Gravity supplies inward acceleration. Raising the mass increases the required speed; a larger radius reduces it.",
        correction:
          "These are relative units with G=1, not real planet measurements. An orbit is not a region without gravity.",
      };
    case "optics": {
      const angle =
        (Math.asin(Math.sin((s.angle * Math.PI) / 180) / s.index) * 180) /
        Math.PI;
      return {
        title: "Follow the refracted ray",
        formula:
          "sin r = sin(" +
          s.angle +
          "°) / " +
          s.index +
          " → r = " +
          f(angle) +
          "°",
        values: [
          ["Incident angle", s.angle + "°"],
          ["Reflected angle", s.angle + "°"],
        ],
        why:
          s.index === 1
            ? "Both media have the same refractive index, so the direction does not change."
            : s.angle === 0
              ? "At normal incidence the speed changes but the direction does not."
              : "The higher refractive index corresponds to lower light speed; the ray bends towards the normal.",
        correction:
          "Measure both angles from the normal, not the surface. The model assumes air has refractive index 1.",
      };
    }
    case "number":
    case "probability": {
      const valid = s.part <= s.whole;
      return {
        title:
          lab === "probability"
            ? "Count equally likely outcomes"
            : "Compare equivalent proportions",
        formula: valid
          ? s.part +
            " ÷ " +
            s.whole +
            " = " +
            f(s.part / s.whole) +
            " = " +
            f((s.part / s.whole) * 100) +
            "%"
          : s.part + " > " + s.whole + " · outside the model",
        why: valid
          ? "The denominator counts the whole; the numerator counts the selected outcomes or parts."
          : "The number selected cannot exceed the available total in this model.",
        correction: valid
          ? "Divide by the whole first, then multiply by 100 for a percentage."
          : "Reduce the selected amount or increase the whole. A probability must be between 0 and 1.",
      };
    }
    case "algebra": {
      const left = s.a * s.x + s.b,
        target = (s.rhs - s.b) / s.a;
      return {
        title: "Balance both sides",
        formula:
          s.a +
          "x + (" +
          s.b +
          ") = " +
          s.rhs +
          " → " +
          s.a +
          "x = " +
          (s.rhs - s.b) +
          " → x = " +
          f(target),
        values: [
          ["Your substitution", left],
          ["Right side", s.rhs],
          ["Difference", left - s.rhs],
        ],
        why:
          left === s.rhs
            ? "Both sides are equal, so the value satisfies the equation."
            : "Your value gives " +
              left +
              ", not " +
              s.rhs +
              ". Solve by subtracting the constant from both sides, then dividing both sides by the coefficient.",
        correction:
          "Check x = " +
          f(target) +
          " using the original equation. The integer-step model may not land on a fractional solution; the calculated solution can be fractional.",
      };
    }
    case "linear":
      return {
        title: "Read the straight line",
        formula:
          "y = " +
          s.m +
          " × " +
          s.x +
          " + (" +
          s.c +
          ") = " +
          f(s.m * s.x + s.c),
        values: [
          ["y intercept", s.c],
          ["Change per unit x", s.m],
        ],
        why:
          s.m === 0
            ? "A zero gradient gives a horizontal line."
            : s.m > 0
              ? "Each increase of one in x raises y by " + s.m + "."
              : "Each increase of one in x lowers y by " + Math.abs(s.m) + ".",
        correction:
          "Gradient is rise divided by run. The intercept is the y-value at x = 0.",
      };
    case "geometry": {
      const cylinder = s.shape === 1,
        r = s.w / 2,
        volume = cylinder ? Math.PI * r * r * s.h : s.w * s.h * s.d,
        area = cylinder
          ? 2 * Math.PI * r * (r + s.h)
          : 2 * (s.w * s.h + s.w * s.d + s.h * s.d);
      return {
        title: "Measure the solid",
        formula: cylinder
          ? "V = πr²h = π × " + r + "² × " + s.h
          : "V = width × height × depth = " + s.w + " × " + s.h + " × " + s.d,
        values: [
          ["Volume", f(volume) + " m³"],
          ["Surface area", f(area) + " m²"],
        ],
        why: cylinder
          ? "Each horizontal cross-section is a circle. Volume is its area times height."
          : "Each rectangular layer has the same area. Multiplying by height gives volume.",
        correction: cylinder
          ? "Use radius = diameter ÷ 2. For surface area include both circular ends and the curved surface."
          : "Surface area includes all six faces. Volume uses cubic units; area uses square units.",
      };
    }
    case "statistics": {
      const a = [s.a, s.b, s.c, s.d].sort((a, b) => a - b);
      return {
        title: "Summarise the data",
        formula:
          "Mean = (" +
          [s.a, s.b, s.c, s.d].join(" + ") +
          ") ÷ 4 = " +
          f(a.reduce((v, n) => v + n, 0) / 4),
        values: [
          ["Sorted data", a.join(", ")],
          ["Median", f((a[1] + a[2]) / 2)],
          ["Range", a[3] - a[0]],
        ],
        why: "The mean distributes the total equally. With four values the median is the average of the two central sorted values.",
        correction:
          "Sort before finding the median. The range uses the largest minus the smallest value, not their average.",
      };
    }
    case "trig": {
      const h = s.base * Math.tan((s.angle * Math.PI) / 180);
      return {
        title: "Solve the right triangle",
        formula: "h = " + s.base + " × tan(" + s.angle + "°) = " + f(h) + " m",
        values: [
          ["Opposite", f(h) + " m"],
          ["Hypotenuse", f(Math.hypot(s.base, h)) + " m"],
        ],
        why: "Tangent connects the opposite side to the adjacent side, so the known horizontal distance and elevation determine height.",
        correction:
          "Use the angle in degrees and multiply by the adjacent side; do not use sine unless you know the hypotenuse.",
      };
    }
    case "vectors":
      return {
        title: "Combine displacements",
        formula:
          "(" +
          s.x +
          ", " +
          s.y +
          ") + (" +
          s.u +
          ", " +
          s.v +
          ") = (" +
          (s.x + s.u) +
          ", " +
          (s.y + s.v) +
          ")",
        values: [["Resultant magnitude", f(Math.hypot(s.x + s.u, s.y + s.v))]],
        why: "Add horizontal components together, then vertical components. The resultant connects the starting point to the endpoint.",
        correction:
          "Magnitudes do not normally add directly. Use Pythagoras on the resultant components.",
      };
    case "photosynthesis": {
      const score = Math.max(0, 100 - Math.abs(s.temp - 25) * 4),
        vals = [s.light, s.co2, score],
        min = Math.min(...vals),
        names = ["Light", "Carbon dioxide", "Temperature factor"].filter(
          (_, i) => vals[i] === min,
        );
      return {
        title: "Find the limiting factor",
        formula: "Model rate = min(" + vals.join(", ") + ") = " + f(min) + "%",
        values: [["Limiting factor", names.join(" & ")]],
        why: "Increasing one requirement helps only if it is limiting. Here the lowest simplified factor sets the model rate.",
        correction:
          "The temperature factor and rate are teaching approximations, not measured plant data. Change one variable at a time.",
      };
    }
    case "enzymes":
      return {
        title: "Connect temperature and activity",
        values: [
          ["Model optimum", "37°C"],
          [
            "Activity",
            Math.round(s.substrate * Math.exp(-(((s.temp - 37) / 19) ** 2))) +
              "%",
          ],
        ],
        why:
          s.temp < 37
            ? "The toy curve increases towards its illustrative optimum. In real enzymes, temperature can affect collision and binding rates."
            : s.temp > 37
              ? "The toy curve decreases above its optimum, illustrating how excessive temperature may disrupt enzyme structure."
              : "The model is at its chosen optimum; available substrate still influences the result.",
        correction:
          "Not all enzymes have the same optimum. This curve is not a prediction for an actual enzyme.",
      };
    case "genetics": {
      const a = ["AA", "Aa", "aa"][s.parent1],
        b = ["AA", "Aa", "aa"][s.parent2],
        outcomes = [a[0] + b[0], a[0] + b[1], a[1] + b[0], a[1] + b[1]].map(
          (x) => (x === "aA" ? "Aa" : x),
        );
      return {
        title: "Read the allele combinations",
        formula: a + " × " + b + " → " + outcomes.join(", "),
        values: ["AA", "Aa", "aa"].map((g) => [
          g,
          outcomes.filter((x) => x === g).length * 25 + "%",
        ]),
        why: "The simplified model gives each parent two equally likely allele slots; each pair is one of four possible combinations.",
        correction:
          "A probability describes a chance for each independent offspring, not guaranteed ratios in a family. Dominance is not frequency or superiority.",
      };
    }
    default:
      return null;
  }
}
