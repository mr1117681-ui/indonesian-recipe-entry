import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Perfect Dish: Soto Ayam Lamongan — one concrete Indonesian recipe
// for a home cook. Writes the recipe text to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR when the harness sets it).
const recipe = `SOTO AYAM LAMONGAN — the 5 AM stall in Lamongan

Serves 4. Clear golden broth, lemongrass, fried garlic.

You need: 1 kampung chicken (1.2 kg), 2 L water, 3 lemongrass (bruised), 4 kaffir lime leaves, 2 cm galangal, 5 garlic cloves, 6 shallots, 3 cm turmeric, 2 cm ginger, 1 tsp coriander, 1 tsp salt, 2 tbsp oil. To serve: 200 g rice vermicelli, 2 boiled eggs, 100 g bean sprouts, 2 spring onions, 4 tbsp koya (shrimp crackers), fried shallots, lime, sambal.

1. Simmer chicken with lemongrass, lime leaves and galangal 45 minutes, low heat, until the meat slips off the bone; shred.
2. Grind garlic, shallots, turmeric, ginger, coriander; fry in oil 3 minutes until golden and fragrant. Stir in with salt; simmer 10 minutes. Salty, bright, faintly sweet.
3. Soak vermicelli in hot water 5 minutes; drain.
4. Ladle broth over vermicelli, chicken, egg and sprouts. Top with koya, fried shallots, spring onion; squeeze lime. Eat steaming with sambal — the koya melts in, turning the broth silky.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
