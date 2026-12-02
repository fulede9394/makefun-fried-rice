// Golden Garlic-Chilli Fried Rice — make.fun entry emitter.
// Writes the complete recipe text to /output/entry.txt for the sealed scorer.
// Gate: 1-1000 UTF-8 chars, not only whitespace (per kit RULES.txt).
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const recipeConfig = {
  title: "Golden Garlic-Chilli Fried Rice",
  servings: 2,
  maxChars: 1000,
  minChars: 1,
  outputDir: "/output",
  outputFile: "entry.txt",
  body: `GOLDEN GARLIC-CHILLI FRIED RICE (2 servings)
Sauce: 2 tbsp light soy, 1 tbsp oyster sauce, 1 tsp dark soy, 1 tsp sesame oil, 1/2 tsp sugar, pinch white pepper.
Protein: 150g chicken thigh, diced, marinated 10 min in 1 tsp soy and cornflour.
Veg: 80g frozen peas, 1 carrot diced, 3 spring onions.
Egg: 2 eggs, beaten. Aromatics: 4 garlic cloves, 1 tbsp ginger, 1 red chilli, all minced.
Rice: 400g day-old jasmine rice, cold.
1. Wok on max heat 2 min until smoking; 1 tbsp oil, swirl.
2. Chicken 2 min until golden; remove.
3. Egg 30 sec, scramble, remove.
4. Garlic, ginger, chilli 20 sec; veg 1 min.
5. Rice in, toss 2 min on high heat.
6. Sauce around wok edge, toss 1 min; return chicken and egg, toss 30 sec. Serve.
Variations: swap chicken for 150g prawns; or go veggie with 150g mushrooms + extra egg.
Tips: (1) Cold day-old rice only - fresh rice steams and clumps. (2) Keep the wok ripping hot; don't crowd it. (3) Sauce around the edge, not on the rice, so it caramelises, not soaks.`,
};

// The sealed scorer requires 1-1000 UTF-8 chars, not only whitespace.
function validateRecipe(text: string): void {
  if (text.length < recipeConfig.minChars || text.length > recipeConfig.maxChars) {
    throw new Error(
      `recipe must be ${recipeConfig.minChars}-${recipeConfig.maxChars} chars, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("recipe must not be only whitespace");
  }
}

async function emitEntry(): Promise<void> {
  const text = recipeConfig.body;
  validateRecipe(text);
  await mkdir(recipeConfig.outputDir, { recursive: true });
  const target = join(recipeConfig.outputDir, recipeConfig.outputFile);
  await writeFile(target, text, "utf8");
  console.log(`wrote ${text.length} chars to ${target}`);
}

function main(): void {
  emitEntry().catch((err: unknown) => {
    console.error(err);
    process.exit(1);
  });
}

main();
