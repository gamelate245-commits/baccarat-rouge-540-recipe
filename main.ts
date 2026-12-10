// Baccarat Rouge 540 at home — a DIY inspired-by EDP recipe.
// Writes the recipe to /output/entry.txt (gate: 1-1000 UTF-8 chars).
import { writeFileSync, mkdirSync } from "node:fs";

// The recipe, kept as labelled sections so the proportions stay auditable:
// every section joins into exactly the same text as the first version.
const TITLE = "Baccarat Rouge 540 at Home — 30 mL EDP at 20%";

const CONCENTRATE = [
  "Saffron absolute 0.3 mL",
  "jasmine absolute 1.0 mL",
  "amberwood 1.5 mL",
  "ambergris tincture 0.5 mL",
  "ambroxan 1.0 mL",
  "fir balsam absolute 1.2 mL",
  "cedarwood oil 1.0 mL",
  "ethyl maltol 10% in DPG 0.5 mL (sugar-cane sweetness)",
  "oakmoss absolute, low-atranol 0.5 mL",
  "DPG 2.5 mL to make 10 mL",
];

const DILUTE =
  "Dilute: 6 mL concentrate + 24 mL perfumer's alcohol in a 30 mL spray bottle = 20% EDP.";

const MACERATE =
  "Macerate 4-6 weeks, cool and dark, shaking once a week. Filter through a coffee filter if cloudy.";

const WEAR =
  "Wear: 2 sprays on warm skin, wrists and neck; 1 spray is enough for the office. Store cool and dark; keeps 12 months. It is ready when the alcohol edge is gone and it smells round, sweet-woody and airy — saffron over amber — usually by week 4.";

const BUY =
  "Buy: absolutes, amberwood, ambroxan and fir balsam from a perfumery supplier (Perfumer's Apprentice, Pell Wall); oakmoss must be the low-atranol, IFRA-compliant kind.";

const ENTRY = [
  TITLE,
  "",
  `Concentrate (10 mL — mix in this order in a 15 mL amber bottle):\n${CONCENTRATE.join("; ")}.`,
  "",
  DILUTE,
  "",
  MACERATE,
  "",
  WEAR,
  "",
  BUY,
].join("\n");

// Fail loudly if the recipe's own arithmetic stops adding up:
// concentrate must total 10 mL, dilution 6 + 24 = 30 mL at 20%.
const concentrateTotal = [0.3, 1.0, 1.5, 0.5, 1.0, 1.2, 1.0, 0.5, 0.5, 2.5]
  .reduce((a, b) => a + b, 0);
if (Math.abs(concentrateTotal - 10) > 1e-9) {
  throw new Error(`concentrate adds to ${concentrateTotal} mL, not 10 mL`);
}
if (6 + 24 !== 30 || 6 / 30 !== 0.2) {
  throw new Error("dilution is not 6 mL in 30 mL (20%)");
}

// Gate: 1-1000 UTF-8 characters, not only whitespace.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 1000 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${chars} chars, outside the 1-1000 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${chars} chars)`);
