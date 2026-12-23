import React, { useState } from "react";
import AdvancedCanvas from "../chemistry/AdvancedCanvas.jsx";
import { Cube } from "../../components/three/primitives.jsx";
import { CheckCircle2, Calculator } from "lucide-react";
import "./maths.css";

export function factorCheck(b, c, m, n) {
  return { sum: m + n, product: m * n, correct: m + n === b && m * n === c };
}
// Positive-factor area model. Signed factors are handled algebraically below;
// lengths never become negative, and the visual is explicitly an absolute area.
function TileLayout({ m, n }) {
  const a = Math.max(0.3, Math.abs(m) * 0.38),
    b = Math.max(0.3, Math.abs(n) * 0.38),
    s = 1.3;
  return (
    <group position={[-(s + a) / 3, 0, -(s + b) / 3]}>
      <Cube at={[0, 0.04, 0]} size={[s, 0.16, s]} color="#67c4e3" />
      {m !== 0 && (
        <Cube
          at={[(s + a) / 2, 0.04, 0]}
          size={[a, 0.16, s]}
          color={m > 0 ? "#a58aff" : "#d58172"}
        />
      )}
      {n !== 0 && (
        <Cube
          at={[0, 0.04, (s + b) / 2]}
          size={[s, 0.16, b]}
          color={n > 0 ? "#a58aff" : "#d58172"}
        />
      )}
      {m !== 0 && n !== 0 && (
        <Cube
          at={[(s + a) / 2, 0.04, (s + b) / 2]}
          size={[a, 0.16, b]}
          color={m * n > 0 ? "#68d4a3" : "#e5a473"}
        />
      )}
    </group>
  );
}
export default function FactorWorkshop({ s }) {
  const [m, setM] = useState(-2),
    [n, setN] = useState(-3);
  const check = factorCheck(s.b, s.c, m, n);
  if (s.a !== 1)
    return (
      <section className="surface factor-workshop">
        <h2>Factor construction workshop</h2>
        <p>
          Set a = 1 above to practice factoring monic integer quadratics using
          two signed numbers. For other a values, use the general formula
          solver.
        </p>
      </section>
    );
  return (
    <section className="surface factor-workshop">
      <div className="subheading">
        <Calculator size={22} />
        <h2>Build the factors</h2>
      </div>
      <p>
        For x² + bx + c, build (x + m)(x + n). Match both the coefficient of x
        and the constant term.
      </p>
      <div className="factor-grid">
        <div className="factor-3d">
          <AdvancedCanvas camera={[3, 5, 5]}>
            <TileLayout m={m} n={n} />
          </AdvancedCanvas>
        </div>
        <div className="factor-inputs">
          <label>
            First signed number m
            <input
              aria-label="First factor number"
              type="number"
              min="-20"
              max="20"
              value={m}
              onChange={(e) =>
                setM(
                  Math.max(
                    -20,
                    Math.min(20, Math.trunc(Number(e.target.value) || 0)),
                  ),
                )
              }
            />
          </label>
          <label>
            Second signed number n
            <input
              aria-label="Second factor number"
              type="number"
              min="-20"
              max="20"
              value={n}
              onChange={(e) =>
                setN(
                  Math.max(
                    -20,
                    Math.min(20, Math.trunc(Number(e.target.value) || 0)),
                  ),
                )
              }
            />
          </label>
          <div className="factor-expansion">
            (x + ({m}))(x + ({n})) = x² + ({check.sum})x + ({check.product})
          </div>
          <div className={"feedback " + (check.correct ? "good" : "warn")}>
            <b>
              {check.correct ? <CheckCircle2 size={16} /> : null}
              {check.correct
                ? "Correct factorisation"
                : "Check both conditions"}
            </b>
            <p>
              Sum m + n = {check.sum}; target b = {s.b}. Product mn ={" "}
              {check.product}; target c = {s.c}.{" "}
              {check.correct
                ? "The solutions are x = " + -m + " or x = " + -n + "."
                : "Adjust the signed numbers. Some quadratics have no integer factor pair."}
            </p>
          </div>
          <p className="small-note">
            Tiles show absolute dimensions and signed terms by colour; negative
            algebraic terms are not negative physical lengths. Widths are
            schematic.
          </p>
        </div>
      </div>
    </section>
  );
}
