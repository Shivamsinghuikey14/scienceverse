import React, { useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  PlayCircle,
  ExternalLink,
  FlaskConical,
} from "lucide-react";
import "./resources.css";

const source = (title, provider, type, url, description) => ({
  title,
  provider,
  type,
  url,
  description,
});
const byLab = {
  atom: [
    source(
      "Building an atom",
      "PhET",
      "Simulation",
      "https://phet.colorado.edu/en/simulations/build-an-atom",
      "Compare atom identity and charge with another learning model.",
    ),
  ],
  periodic: [
    source(
      "Complete periodic table",
      "Royal Society of Chemistry",
      "Reference",
      "https://periodic-table.rsc.org/",
      "Open the authoritative, full element atlas.",
    ),
    source(
      "Periodic table for KS3/4",
      "RSC Education",
      "Video",
      "https://edu.rsc.org/resources/teachers-tv-ks3/4-science-periodic-table/2232.article",
      "A teacher-facing resource covering the organisation of elements.",
    ),
  ],
  matter: [
    source(
      "States of matter",
      "Khan Academy",
      "Video",
      "https://www.youtube.com/watch?v=gBiF-OLUVTY",
      "An animation-based middle-school explanation.",
    ),
    source(
      "States of matter: basics",
      "PhET",
      "Simulation",
      "https://phet.colorado.edu/en/simulations/states-of-matter-basics",
      "Investigate temperature and particle motion.",
    ),
    source(
      "Phase transitions",
      "OpenStax",
      "Reference",
      "https://openstax.org/books/chemistry-2e/pages/10-3-phase-transitions",
      "Deeper reading on heating curves and energy.",
    ),
    source(
      "Gas laws",
      "OpenStax",
      "Reference",
      "https://openstax.org/books/chemistry-2e/pages/9-summary",
      "Compare pressure, amount, temperature and volume.",
    ),
  ],
  bonding: [
    source(
      "Molecule shapes",
      "PhET",
      "Simulation",
      "https://phet.colorado.edu/en/simulations/molecule-shapes",
      "Inspect molecular geometry and bonding regions.",
    ),
  ],
  gravity: [
    source(
      "Solar system animation",
      "NASA Science",
      "Video",
      "https://science.nasa.gov/svs/solar-system-animation/",
      "An original NASA visualisation. The sizes and distances are not to scale.",
    ),
  ],
  cells: [
    source(
      "Introduction to the cell",
      "Khan Academy",
      "Video",
      "https://www.khanacademy.org/science/ap-biology/cell-structure-and-function/cell-structures-and-their-functions/v/introduction-to-the-cell",
      "Explore the basic components of living cells.",
    ),
  ],
  forces: [
    source(
      "Newton’s first law",
      "Khan Academy",
      "Video",
      "https://www.khanacademy.org/science/physics/mechanics/v/newton-s-1st-law-of-motion",
      "Understand motion when the resultant force is zero.",
    ),
  ],
  quadratic: [
    source(
      "Factoring quadratics",
      "Khan Academy",
      "Video",
      "https://www.youtube.com/watch?v=D3a8NnpQ2vU",
      "Connect factor pairs with the coefficients of an expression.",
    ),
    source(
      "Quadratic equations",
      "Maths Is Fun",
      "Reference",
      "https://www.mathsisfun.com/algebra/quadratic-equation.html",
      "Worked algebra examples and standard form.",
    ),
  ],
};
const bySubject = {
  chemistry: source(
    "Chemistry reference",
    "OpenStax",
    "Book",
    "https://openstax.org/details/books/chemistry-2e",
    "Free web textbook; advanced material for extension.",
  ),
  biology: source(
    "Biology reference",
    "OpenStax",
    "Book",
    "https://openstax.org/details/books/biology-2e",
    "Open web textbook for extension and teacher preparation.",
  ),
  physics: source(
    "Physics reference",
    "OpenStax",
    "Book",
    "https://openstax.org/details/books/college-physics-2e",
    "Extended physics reading.",
  ),
  maths: source(
    "Algebra reference",
    "OpenStax",
    "Book",
    "https://openstax.org/details/books/elementary-algebra-2e",
    "Free algebra web textbook.",
  ),
};
export default function Resources({ lab, subject }) {
  const [show, setShow] = useState(false);
  const items = [
    ...(byLab[lab] || []),
    ...(bySubject[subject] ? [bySubject[subject]] : []),
  ];
  return (
    <section className="surface resources">
      <div className="resources-head">
        <div>
          <h2>Explore further</h2>
          <p>
            Optional outside learning resources. The local playground is still
            the main lesson.
          </p>
        </div>
        <button
          className="secondary"
          onClick={() => setShow((v) => !v)}
          aria-expanded={show}
        >
          {show ? "Hide" : "Show"} {items.length} resources{" "}
          <ExternalLink size={15} />
        </button>
      </div>
      {show && (
        <>
          <div className="resource-grid">
            {items.map((item) => (
              <a
                className="resource-card"
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                key={item.url}
              >
                <span className="resource-icon">
                  {item.type === "Video" ? (
                    <PlayCircle size={23} />
                  ) : item.type === "Simulation" ? (
                    <FlaskConical size={22} />
                  ) : (
                    <BookOpen size={22} />
                  )}
                </span>
                <div>
                  <small>
                    {item.provider} · {item.type}
                  </small>
                  <strong>{item.title}</strong>
                  <p>{item.description}</p>
                </div>
                <ArrowUpRight size={17} />
              </a>
            ))}
          </div>
          <p className="small-note">
            External links require internet access and may change. Content is
            hosted by the named provider; ScienceVerse does not copy, cache or
            relicense these videos or textbooks. Teachers can preview links
            before use.
          </p>
        </>
      )}
    </section>
  );
}
