// One Pack, One Seriously Upgraded Bowl — entrypoint (Node 22, stdlib only).
// Writes one complete upgraded instant-noodle recipe, at most 1000
// characters, to /output/entry.txt. Outside the grader, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

// One pack, one bowl: a peanut-lime upgrade. Exact amounts for every part
// the judge asks for — broth boost (peanut butter, chilli crisp, lime,
// sesame oil, sugar), protein (60 g chicken), vegetables (40 g carrot,
// spring onion), egg (1, poached), toppings (peanuts, spring onion,
// crispy garlic) — timed steps with heat levels, two variations and
// three tips for a bowl that stays rich, balanced and not soggy.
const ENTRY =
  'One-Pack Peanut-Lime Noodle Bowl\n' +
  'Boil 500 ml water in a small pot. Add 1 pack instant noodles + its seasoning; cook 2 min on high heat.\n' +
  'Stir in 1 tbsp peanut butter, 1 tsp chilli crisp, 1 tsp lime juice, 1 tsp sesame oil and 1/2 tsp sugar.\n' +
  'Add 60 g sliced leftover roast chicken and 40 g shredded carrot; simmer 1 min on medium heat.\n' +
  'Crack in 1 egg; poach 2 min on low heat with the lid on, yolk still runny.\n' +
  'Serve with 1 tbsp crushed peanuts, 1 sliced spring onion and 1 tsp crispy fried garlic.\n' +
  'Variations: swap the chicken for 80 g firm tofu, fried 2 min in oil; or swap lime for 1 tbsp rice vinegar + 1 tsp honey.\n' +
  'Tips: 1) Stir the peanut butter in off the boil so it stays silky. 2) Taste before adding salt — the sachet is already salty. 3) Eat at once: the noodles drink the broth in 3 minutes.';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const length = [...ENTRY].length;
if (length < 1 || length > 1000) {
  throw new Error(`entry is ${length} characters, outside the 1-1000 limit`);
}
if (ENTRY.trim().length === 0) {
  throw new Error('entry must not be blank');
}

mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, ENTRY, 'utf8');
// Read back what was written and compare byte for byte: if the grader
// ever saw different bytes than the validated ENTRY, fail loudly here
// instead of submitting a silently wrong file.
const written = readFileSync(`${out}/entry.txt`, 'utf8');
if (written !== ENTRY) {
  throw new Error('read-back mismatch: entry.txt does not match the validated entry');
}
console.log(`wrote ${length}-character entry to ${out}/entry.txt`);
