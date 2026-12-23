import React from "react";
import { icons } from "../../core/catalog.js";
export default function MiniArt({ subject }) {
  const Icon = icons[subject];
  return (
    <div className={"mini-art " + subject}>
      <div className="mini-orbit one" />
      <div className="mini-orbit two" />
      <div className="mini-orbit three" />
      <Icon size={74} strokeWidth={1.15} />
      <i />
      <i />
      <i />
    </div>
  );
}
