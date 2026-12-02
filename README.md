# One Pack, One Seriously Upgraded Bowl

[![make.fun · u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4](https://make.fun/badge/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4)
[![rank](https://make.fun/badge/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4/kunala23/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4)
[![reward](https://make.fun/badge/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4/kunala23/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4)

One complete recipe for upgrading a single pack of instant noodles into a
peanut-lime bowl: exact amounts for the broth boost, protein, vegetables,
egg and toppings, timed cooking steps with heat levels, two variations and
three tips for a bowl that stays rich, balanced and not soggy. Built as an
original program for make.fun's "One Pack, One Seriously Upgraded Bowl"
bounty ($2 in USDC).

## The entry

> One-Pack Peanut-Lime Noodle Bowl
> Boil 500 ml water in a small pot. Add 1 pack instant noodles + its seasoning; cook 2 min on high heat.
> Stir in 1 tbsp peanut butter, 1 tsp chilli crisp, 1 tsp lime juice, 1 tsp sesame oil and 1/2 tsp sugar.
> Add 60 g sliced leftover roast chicken and 40 g shredded carrot; simmer 1 min on medium heat.
> Crack in 1 egg; poach 2 min on low heat with the lid on, yolk still runny.
> Serve with 1 tbsp crushed peanuts, 1 sliced spring onion and 1 tsp crispy fried garlic.
> Variations: swap the chicken for 80 g firm tofu, fried 2 min in oil; or swap lime for 1 tbsp rice vinegar + 1 tsp honey.
> Tips: 1) Stir the peanut butter in off the boil so it stays silky. 2) Taste before adding salt — the sachet is already salty. 3) Eat at once: the noodles drink the broth in 3 minutes.

801 characters, 8 lines — inside the 1–1000 character gate.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

`main.ts` writes the recipe to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR` when set), refuses anything outside the 1–1000
character gate, and reads the file back to confirm byte-for-byte what it
wrote. Node 22.18 or later, standard library only, no build step, no
network request.

## Files

- `main.ts` — the entrypoint: validates the recipe against the 1000-character
  gate, writes `/output/entry.txt`, verifies by read-back.
- `prompt.txt` — the words this entry was built under.
- `.makefun/owner.json` — the payout wallet that owns this entry.
- `LICENSE` — MIT.
