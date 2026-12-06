// Writes the cutest-puppy entry image to the output directory.
// The PNG is bundled with the entry (no network at run time).
import { copyFileSync, readFileSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const src = join(here, "entry.png");

// Gate self-check: whole PNG, 1024x1024, at most 1 MiB.
const bytes = readFileSync(src);
if (bytes.length > 1024 * 1024) throw new Error("entry.png exceeds 1 MiB");
const sig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
for (let i = 0; i < sig.length; i++) {
  if (bytes[i] !== sig[i]) throw new Error("entry.png is not a PNG");
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`entry.png is ${width}x${height}, gate wants 1024x1024`);
}
if (statSync(src).size !== bytes.length) throw new Error("short read");

copyFileSync(src, join(outDir, "entry.png"));
