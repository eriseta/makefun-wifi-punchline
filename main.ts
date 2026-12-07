// Entry for the make.fun bounty "The Wi-Fi Password Is a Punchline" (u-anhtan7d123-the-wi-fi-password-is-a-punchline-0dad0050).
// Writes the entry text to /output/entry.txt (outside the grader,
// MAKEFUN_OUTPUT_DIR stands in for /output). Node 22+, standard library only.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });

const text = "MyTherapistKnowsWhyIKeepChangingIt";

writeFileSync(join(out, 'entry.txt'), text, 'utf8');
