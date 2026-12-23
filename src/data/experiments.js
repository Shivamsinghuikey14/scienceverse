import { chemistryExperiments } from "./subjects/chemistry.js";
import { physicsExperiments } from "./subjects/physics.js";
import { biologyExperiments } from "./subjects/biology.js";
import { mathsExperiments } from "./subjects/maths.js";
export * from "./subjects/modelHelpers.js";
export const experiments = {
  ...chemistryExperiments,
  ...physicsExperiments,
  ...biologyExperiments,
  ...mathsExperiments,
};
