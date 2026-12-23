import React from "react";
import ClassicPlayground from "./ClassicPlayground.jsx";
import AtomLab from "../features/chemistry/AtomLab.jsx";
import MoleculeLab from "../features/chemistry/MoleculeLab.jsx";
import SeparationLab from "../features/chemistry/SeparationLab.jsx";
import CellLab from "../features/biology/CellLab.jsx";
import MatterLab from "../features/chemistry/MatterLab.jsx";

const specialised = {
  atom: AtomLab,
  periodic: AtomLab,
  bonding: MoleculeLab,
  matter: MatterLab,
  cells: CellLab,
  separation: SeparationLab,
};
export default function Playground(props) {
  const Lab = specialised[props.chapter.lab] || ClassicPlayground;
  return <Lab {...props} />;
}
