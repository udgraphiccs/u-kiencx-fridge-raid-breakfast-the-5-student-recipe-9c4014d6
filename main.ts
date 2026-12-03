// Fridge Raid Breakfast entry: writes one 10-minute high-protein student
// breakfast recipe to /output/entry.txt for the make.fun judge.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `Wake-Up Chilli-Yogurt Egg Toast
Serves 1. Ready in 9 minutes: one pan, one hob.
Ingredients: 2 slices wholemeal bread; 3 eggs; 120g Greek yogurt; 80g frozen peas; 2 tsp oil; 1 garlic clove, grated (or 1/4 tsp garlic powder); 1/2 tsp chilli flakes; 1/2 tsp salt; 4 grinds black pepper.
Steps:
1. Stir yogurt, garlic, half the salt and pepper in a bowl.
2. Heat a dry pan on medium; toast bread 1 minute per side until crisp and golden. Plate it.
3. Add 1 tsp oil and the peas to the pan. Cook 2 minutes, stirring, until bright and hot.
4. Whisk eggs with the rest of the salt. Add the last 1 tsp oil, pour eggs over peas, and stir gently 2-3 minutes until just set and still glossy. Off the heat.
5. Spoon yogurt thickly over toast, pile the pea eggs on top, and scatter chilli flakes over (warm 10 seconds in the hot pan for extra kick). Eat at once: crisp toast, cool tangy yogurt, soft eggs, sweet peas, gentle heat.
Protein: ~42g per serving (eggs 18g + yogurt 12g + bread 8g + peas 4g).`;

// Gate: UTF-8 text of 1-1000 characters, not only white space.
const chars = [...RECIPE].length;
if (chars < 1 || chars > 1000 || RECIPE.trim().length === 0) {
  throw new Error(`recipe is ${chars} characters, must be 1-1000 and non-blank`);
}
for (const needle of ["Ingredients:", "1.", "2.", "3.", "4.", "5.", "Protein:"]) {
  if (!RECIPE.includes(needle)) {
    throw new Error(`recipe is missing required element: ${needle}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, RECIPE + "\n", "utf8");
console.log(`Wrote ${chars} characters to ${outDir}/entry.txt`);
