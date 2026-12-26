// The Sock Negotiations — submission for u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89.
// Sock-drawer democracy, and the twenty minutes its verdict cost.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = "I'm late because my socks held a vote, the matching pair lost, and I refused to leave the house under a mismatched government.";

const cap = 160;
if ([...entry].length > cap || entry.includes('\n')) {
  throw new Error(`entry breaks the ${cap}-character cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
