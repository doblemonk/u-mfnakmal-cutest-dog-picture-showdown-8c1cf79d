// Cutest Dog Picture Showdown — entry program.
// Copies the AI-generated dog portrait (dog.png) to $MAKEFUN_OUTPUT_DIR/entry.png.
// Node 22 stdlib only. Writes only to the output dir, never into the repo.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(root, "dog.png"), join(outDir, "entry.png"));
console.log("wrote " + join(outDir, "entry.png"));
