import React from "react";
import { Calculator } from "lucide-react";
import { quadratic } from "../../data/experiments.js";
import { neat } from "../../core/catalog.js";
export default function QuadraticDetails({ s }) {
  let r = quadratic(s.a, s.b, s.c, s.x),
    poly = `${s.a}x² + (${s.b})x + (${s.c}) = 0`;
  return (
    <div className="solver surface">
      <div className="subheading">
        <Calculator size={21} />
        <h3>Step-by-step equation solver</h3>
      </div>
      <div className="formula">{poly}</div>
      {r.type !== "quadratic" ? (
        <div className="feedback warn">
          <b>This is {r.type}, not quadratic.</b>
          <p>
            Set a to a non-zero number to use the quadratic formula.{" "}
            {r.type === "linear"
              ? "Linear solution x = " + neat(r.roots[0])
              : s.c === 0
                ? "Every real x satisfies the zero equation."
                : "No x satisfies a non-zero constant equation."}
          </p>
        </div>
      ) : (
        <>
          <div className="solve-grid">
            <div>
              <small>01 · Discriminant</small>
              <b>D = b² − 4ac</b>
              <p>
                ({s.b})² − 4({s.a})({s.c}) = {neat(r.d)}
              </p>
            </div>
            <div>
              <small>02 · Substitute</small>
              <b>x = (−b ± √D) / 2a</b>
              <p>
                {r.d < 0
                  ? "D is negative: no real roots."
                  : `x = (${-s.b} ± √${r.d}) / ${2 * s.a}`}
              </p>
            </div>
            <div>
              <small>03 · Roots</small>
              <b>
                {r.roots.length
                  ? r.roots.map(neat).join(" and ")
                  : "No real roots"}
              </b>
              <p>
                {r.d === 0
                  ? "Repeated root: touches x-axis."
                  : r.d > 0
                    ? "Two crossings of the x-axis."
                    : "Does not cross the x-axis."}
              </p>
            </div>
            <div>
              <small>04 · Factor form</small>
              <b>
                {r.roots.length
                  ? `${s.a}(x − (${neat(r.roots[0])}))(x − (${neat(r.roots.at(-1))})) = 0`
                  : "No real linear factors"}
              </b>
              <p>
                {r.roots.every(Number.isInteger) && r.roots.length
                  ? "Exact integer roots."
                  : "Displayed numeric roots are rounded when needed."}
              </p>
            </div>
          </div>
          <div className="feedback good">
            <b>Check x = {s.x}</b>
            <p>
              {s.a}×({s.x})² + ({s.b})×({s.x}) + ({s.c}) = {neat(r.y)}.{" "}
              {Math.abs(r.y) < 1e-8
                ? "This is a root."
                : "Not zero, so this is not a root."}
            </p>
          </div>
        </>
      )}
      {r.type === "quadratic" &&
        r.roots.length > 0 &&
        r.roots.every(Number.isInteger) && (
          <div className="factor-reason">
            <b>Why factorisation works:</b> multiply the factors to recover the
            original expression. Each factor becomes zero at its corresponding
            root. A product is zero only when at least one factor is zero.
          </div>
        )}
      <p className="muted">
        Cyan curve · violet real roots · green turning point · gold substitution
        point. The curve lies in the xy plane of a rotatable 3D scene. Vertical
        units are compressed by a factor of 3.
      </p>
    </div>
  );
}
