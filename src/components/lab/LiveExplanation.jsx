import React from "react";
import { circuitAnalysis } from "../../features/physics/circuitModel.js";
import { quadratic } from "../../data/experiments.js";
import "../../features/physics/physics.css";
import { liveReadout } from "./liveReadouts.js";
const f = (n) => (Number.isFinite(n) ? Number(n.toFixed(3)) : "∞");
const row = (k, v) => (
  <div key={k}>
    <small>{k}</small>
    <strong>{v}</strong>
  </div>
);
function Explain({ title, formula, values, why, correction, application }) {
  return (
    <div className="live-explanation">
      <h3>{title}</h3>
      {formula && <div className="formula-live">{formula}</div>}
      {values && (
        <div className="calculation-grid">
          {values.map(([k, v]) => row(k, v))}
        </div>
      )}
      <dl>
        <dt>Why this result happens</dt>
        <dd>{why}</dd>
        <dt>How to check or correct it</dt>
        <dd>{correction}</dd>
        <dt>Real-world connection</dt>
        <dd>{application}</dd>
      </dl>
    </div>
  );
}
export default function LiveExplanation({ lab, s, exp }) {
  if (lab === "circuits") {
    const m = circuitAnalysis(s);
    return (
      <Explain
        title="Follow the current"
        formula={
          m.open
            ? "Open path → I = 0 A"
            : m.series
              ? "Rtotal = " +
                s.resistance +
                " + " +
                s.resistance +
                " = " +
                f(m.equivalent) +
                " Ω"
              : m.parallel
                ? "Rtotal = R ÷ 2 = " + f(m.equivalent) + " Ω"
                : "I = V / R = " + s.voltage + " / " + s.resistance
        }
        values={[
          ["Total current", f(m.current) + " A"],
          ["Per lamp", f(m.branchCurrent) + " A"],
          ["Lamp voltage", f(m.lampVoltage) + " V"],
          ["Lamp power", f(m.lampPower) + " W"],
        ]}
        why={
          m.open
            ? "An incomplete path prevents sustained current."
            : m.series
              ? "The same current flows through both resistors; identical resistors each have half the supply voltage."
              : m.parallel
                ? "Each branch connects across the full supply. The branch currents add at the supply."
                : "The ideal resistor limits the current according to Ohm's law."
        }
        correction="Brightness represents ideal power P = IV, not simply voltage. Dots illustrate conventional current direction, not individual electron speeds."
        application="Independent lighting branches use parallel connections so each branch can receive the same potential difference."
      />
    );
  }
  if (lab === "waves") {
    const speed = s.frequency * s.wavelength;
    return (
      <Explain
        title="Read the travelling wave"
        formula={
          "v = fλ = " +
          s.frequency +
          " × " +
          s.wavelength +
          " = " +
          f(speed) +
          " m/s"
        }
        values={[
          ["Period", f(1 / s.frequency) + " s"],
          ["Amplitude", s.amplitude + " m"],
        ]}
        why={
          s.waveType === 1
            ? "Particles oscillate parallel to the travel direction, forming compressions and rarefactions."
            : "Particles oscillate perpendicular to the travel direction. The highlighted particle vibrates around a fixed equilibrium point."
        }
        correction="Changing amplitude does not change v = fλ. In this virtual model frequency and wavelength are independent controls. In a fixed medium, their product is constrained by wave speed."
        application={
          s.waveType === 1
            ? "Sound in air is longitudinal."
            : "A wave on a stretched string is transverse."
        }
      />
    );
  }
  if (lab === "forces") {
    const net = s.force - s.friction,
      a = net / s.mass;
    return (
      <Explain
        title="Resolve the forces"
        formula={
          "Fnet = " +
          s.force +
          " − " +
          s.friction +
          " = " +
          net +
          " N; a = " +
          net +
          " / " +
          s.mass +
          " = " +
          f(a) +
          " m/s²"
        }
        values={[
          ["Resultant", net + " N"],
          ["Acceleration", f(a) + " m/s²"],
        ]}
        why={
          net === 0
            ? "Equal and opposite forces give zero acceleration. A cart already moving would keep constant velocity. This animation starts from rest."
            : net > 0
              ? "The net force points right, so the cart accelerates right."
              : "The applied opposing force is larger, so net acceleration points left in this ideal two-force model."
        }
        correction="Mass affects acceleration but does not change the resultant force. Opposing force is a specified external force here, not a static-friction law."
        application="The same principle explains acceleration of a trolley or vehicle."
      />
    );
  }
  if (lab === "quadratic") {
    const r = quadratic(s.a, s.b, s.c, s.x);
    return (
      <Explain
        title="Interpret the graph"
        formula={
          "f(" +
          s.x +
          ") = " +
          s.a +
          "(" +
          s.x +
          ")² + (" +
          s.b +
          ")(" +
          s.x +
          ") + (" +
          s.c +
          ") = " +
          f(r.y)
        }
        values={[
          ["Discriminant", r.d === null ? "Not quadratic" : f(r.d)],
          [
            "Roots",
            r.roots.length
              ? r.roots.map(f).join(" & ")
              : s.a === 0 && s.b === 0 && s.c === 0
                ? "Every x"
                : "None",
          ],
        ]}
        why={
          r.type !== "quadratic"
            ? "When a = 0 the quadratic term vanishes."
            : r.d < 0
              ? "A negative discriminant means no real square root; the parabola misses the x-axis."
              : r.d === 0
                ? "The curve touches the x-axis at its repeated root."
                : "A positive discriminant gives two distinct real x-intercepts."
        }
        correction="A root must give f(x)=0. Use the substitution point to test your answer, then verify factors in the workshop."
        application="An ideal projectile’s vertical height is quadratic in time."
      />
    );
  }
  const readout = liveReadout(lab, s);
  if (readout) return <Explain application={exp.when} {...readout} />;
  return (
    <Explain
      title="Understand the measurement"
      why={exp.why}
      correction={exp.issue}
      application={exp.when}
    />
  );
}
