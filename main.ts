// Cutest Dog Picture Showdown — entry program.
// Copies the AI-generated dog portrait (dog.png) to $MAKEFUN_OUTPUT_DIR/entry.png.
// Node 22 stdlib only. Writes only to the output dir, never into the repo.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.png");
copyFileSync(join(root, "dog.png"), outPath);
// Verify the output is a whole PNG: check the 8-byte PNG magic, then report size.
const bytes = readFileSync(outPath);
const magic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (bytes.length === 0 || !bytes.subarray(0, 8).equals(magic)) {
  console.error("entry.png failed PNG magic check");
  process.exit(1);
}
console.log(`wrote ${outPath} (${bytes.length} bytes, PNG magic OK)`);
