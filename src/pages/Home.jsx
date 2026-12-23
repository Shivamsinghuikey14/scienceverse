import React from "react";
import {
  Gamepad2,
  ArrowUpRight,
  Layers3,
  Target,
  FlaskConical,
  ChevronRight,
} from "lucide-react";
import { subjects } from "../data/curriculum.js";
import { all, accents, category } from "../core/catalog.js";
import MiniArt from "../components/study/MiniArt.jsx";
import Scene from "../components/Scene.jsx";
import ChapterCards from "../components/study/ChapterCards.jsx";
const hero = all.find((c) => c.id === "atoms");
const featured = [
  "atoms",
  "matter",
  "bonding",
  "quadratic",
  "forces",
  "cells",
].map((id) => all.find((c) => c.id === id));
export default function Home({ nav, open, progress }) {
  return (
    <>
      <div className="welcome-row">
        <div>
          <span className="eyebrow">YOUR LEARNING UNIVERSE</span>
          <h1>Explore something extraordinary.</h1>
          <p>
            Choose a subject, discover a concept, then step inside its
            simulation.
          </p>
        </div>
        <button className="secondary" onClick={() => nav("playgrounds")}>
          <Gamepad2 size={18} /> All playgrounds
        </button>
      </div>
      <section className="home-hero surface">
        <div className="hero-text">
          <span className="hero-tag">
            <span className="live-light" /> BUILD & INVESTIGATE
          </span>
          <h2>
            Build the
            <br />
            <em>invisible.</em>
          </h2>
          <p>
            Build a model atom, change its charge and isotope, then connect the
            microscopic picture to the periodic table.
          </p>
          <button className="primary" onClick={() => open(hero, "play")}>
            Enter Atomic Foundry <ArrowUpRight size={18} />
          </button>
          <div className="hero-links">
            <span>
              <Layers3 size={16} /> Rotatable 3D model
            </span>
            <span>
              <Target size={16} /> Instant feedback
            </span>
          </div>
        </div>
        <div className="hero-scene">
          <Scene kind="atom" s={{ p: 8, n: 8, e: 8 }} />
          <div className="hero-element">
            <b>O</b>
            <span>Oxygen · 8</span>
            <small>Electron shells 2,6</small>
          </div>
        </div>
      </section>
      <div className="studio-launch surface">
        <div>
          <FlaskConical size={29} />
          <h2>Creation studio</h2>
          <p>
            Build atoms and molecules, explore the element atlas, heat matter
            and investigate pressure.
          </p>
        </div>
        <button className="primary" onClick={() => nav("lab-studio")}>
          Open digital lab <ArrowUpRight size={17} />
        </button>
      </div>
      <div className="section-header">
        <div>
          <h2>Explore subject worlds</h2>
          <p>Four books, each with its own chapter library</p>
        </div>
        <button className="plain" onClick={() => nav("library")}>
          View encyclopaedia <ChevronRight size={16} />
        </button>
      </div>
      <div className="subject-grid">
        {subjects.map((s) => (
          <button
            key={s.id}
            style={{ "--accent": accents[s.id] }}
            className="subject-card surface"
            onClick={() => nav("subject/" + s.id)}
          >
            <MiniArt subject={s.id} />
            <div>
              <small>{category[s.id]}</small>
              <h3>{s.name}</h3>
              <div className="subject-foot">
                <span>{s.chapters.length} chapters</span>
                <ArrowUpRight size={19} />
              </div>
            </div>
          </button>
        ))}
      </div>
      <div className="section-header">
        <div>
          <h2>Featured simulation rooms</h2>
          <p>Explore a model, test a prediction and explain the result.</p>
        </div>
      </div>
      <ChapterCards
        chapters={featured}
        mode="play"
        onOpen={open}
        progress={progress}
      />
    </>
  );
}
