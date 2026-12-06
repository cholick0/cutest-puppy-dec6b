// Writes the cutest-puppy entry image to the output directory.
// The PNG is bundled with the entry (no network at run time).
import { copyFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
