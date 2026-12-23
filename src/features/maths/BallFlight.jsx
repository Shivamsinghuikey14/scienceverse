import React, { useState } from "react";
import { Orbit } from "lucide-react";
import Scene from "../../components/Scene.jsx";
import { neat } from "../../core/catalog.js";
export default function BallFlight() {
  const [s, setS] = useState({ height: 1.8, speed: 6 });
  let time = (s.speed + Math.sqrt(s.speed * s.speed + 19.62 * s.height)) / 9.81,
    peak = s.height + (s.speed * s.speed) / (2 * 9.81);
  return (
    <div className="surface flight">
      <div className="subheading">
        <Orbit size={21} />
        <h3>Real-world model: basketball flight</h3>
      </div>
      <p>
        In an ideal model without air resistance, vertical height is h(t) = h₀ +
        v₀t − 4.905t². The positive root is the time when the ball returns to
        floor level. The horizontal path is shown schematically.
      </p>
      <div className="flight-grid">
        <div className="flight-scene">
          <Scene kind="projectile" s={s} />
        </div>
        <div>
          <label className="control">
            <div>
              <b>Release height</b>
              <output>{s.height} m</output>
            </div>
            <input
              type="range"
              min=".5"
              max="2.5"
              step=".1"
              value={s.height}
              onChange={(e) => setS((v) => ({ ...v, height: +e.target.value }))}
            />
          </label>
          <label className="control">
            <div>
              <b>Initial vertical speed</b>
              <output>{s.speed} m/s</output>
            </div>
            <input
              type="range"
              min="2"
              max="8"
              step=".5"
              value={s.speed}
              onChange={(e) => setS((v) => ({ ...v, speed: +e.target.value }))}
            />
          </label>
          <div className="metric">
            <small>Time to floor</small>
            <strong>{neat(time)} s</strong>
            <p>Maximum height: {neat(peak)} m</p>
          </div>
          <div className="feedback good">
            <b>Verify the answer</b>
            <p>
              {s.height} + {s.speed} × {neat(time)} − 4.905 × {neat(time)}² ≈ 0
              m. The negative-time root is outside the modelled flight.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
