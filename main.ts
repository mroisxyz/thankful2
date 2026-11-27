// thinking_revised: hello at dusk. That batch of orders leaves one last slot, held open with thanks.
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ownDir = fileURLToPath(new URL('.', import.meta.url));
const configuredOutDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const outDir = resolve(ownDir, configuredOutDir);
const target = join(outDir, 'entry.txt');

const text = 'Thank you for holding our two small papers to the light. You did that for strangers all day. I think of a kitchen at dusk: kettle ticking, bread on a saucer, someone reading the last line twice before the lamp goes off. I set my cup down and stay a moment longer.';

mkdirSync(outDir, { recursive: true });
writeFileSync(target, text, 'utf8');

console.log(`entry.txt: ${Buffer.byteLength(text, 'utf8')} bytes`);
