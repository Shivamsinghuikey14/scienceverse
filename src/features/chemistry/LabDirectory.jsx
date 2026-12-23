import React from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Atom,
  FlaskConical,
  Orbit,
  Thermometer,
  Layers3,
  TestTube2,
  Activity,
} from "lucide-react";
import Scene from "../../components/Scene.jsx";
import "./chemistry.css";
const rooms = [
  {
    id: "atoms",
    title: "Atomic foundry",
    Icon: Atom,
    description:
      "Create an atom particle by particle and solve isotope and ion missions.",
    color: "#7ce7e7",
  },
  {
    id: "periodic",
    title: "Element observatory",
    Icon: Layers3,
    description:
      "Navigate a classroom periodic atlas and compare neutral atomic models.",
    color: "#b2a2ff",
  },
  {
    id: "bonding",
    title: "Molecule architect",
    Icon: Orbit,
    description:
      "Place atoms, form shared-electron bonds, inspect geometry and fix mistakes.",
    color: "#ffb88d",
  },
  {
    id: "matter",
    title: "Matter & energy",
    Icon: Thermometer,
    description:
      "Heat and cool water, analyse pressure, volume and particle attractions.",
    color: "#94d8ff",
  },
  {
    id: "separation",
    title: "Separation bench",
    Icon: TestTube2,
    description:
      "Select a sample, reason about its properties and choose a separation method.",
    color: "#9ae6bb",
  },
  {
    id: "reactions",
    title: "Conservation studio",
    Icon: Activity,
    description:
      "Compare element counts, balance virtual equations and record your evidence.",
    color: "#ffc878",
  },
];
export default function LabDirectory({ back, open }) {
  return (
    <div className="sv-lab studio-directory">
      <header className="sv-labnav">
        <button className="plain" onClick={back}>
          <ArrowLeft size={18} /> Overview
        </button>
        <div className="studio-brand">
          <FlaskConical size={21} /> ScienceVerse
        </div>
        <button
          className="secondary"
          onClick={() => (location.hash = "playgrounds")}
        >
          All STEM labs
        </button>
      </header>
      <div className="studio-hero surface">
        <div>
          <h1>Creation studio</h1>
          <p>
            Explore science by making things, asking questions and testing your
            own predictions. Choose an experiment room to begin.
          </p>
          <button className="primary" onClick={() => open("atoms")}>
            Build an atom <ArrowUpRight size={17} />
          </button>
        </div>
        <div className="studio-hero-model">
          <Scene kind="atom" s={{ p: 8, n: 8, e: 8 }} />
        </div>
      </div>
      <div className="section-header">
        <h2>Choose your laboratory</h2>
      </div>
      <div className="studio-room-grid">
        {rooms.map(({ id, title, Icon, color, description }) => (
          <button
            key={id}
            className="studio-room surface"
            style={{ "--room": color }}
            onClick={() => open(id)}
          >
            <div className="studio-room-art">
              <Icon size={54} strokeWidth={1.3} />
            </div>
            <div>
              <h3>{title}</h3>
              <p>{description}</p>
              <span>
                Launch experiment <ArrowUpRight size={15} />
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
