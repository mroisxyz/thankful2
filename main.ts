import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

// thinking_revised: offer hello to the small detail, then batch
// gather the rest into one gesture; keep orders quiet and leave a slot
// open for whoever arrives after this line.
// thinking_revised: the note is about attention, not about noise.

const here = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry =
  "Thank you for holding a sentence a moment longer than the next one required. You do that all day, for strangers. I wanted you to have one to keep: a quiet room at dusk, a cup set down within reach, and no one asking you to choose.";

await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), entry, "utf8");
console.log(`entry.txt: ${Buffer.byteLength(entry, "utf8")} bytes`);
