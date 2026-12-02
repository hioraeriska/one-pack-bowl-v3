import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const title = "Pho-Style Beef Noodles — Serves 1. ";
const broth =
  "Broth: 1 star anise (2g), 1 cinnamon stick (3g), 3 cloves (1g), 10g fish sauce, 5g sugar, 400ml water, 15g lime juice. ";
const protein = "Protein: 100g beef sirloin, sliced paper-thin. ";
const veg = "Veg: 60g bean sprouts, 40g onion, sliced thin. ";
const egg = "Egg: 1, soft-boiled 6 min. ";
const toppings = "Toppings: 10g coriander, 5g Thai basil, 10g hoisin, 5g sriracha. ";
const pack = "1 pack instant noodles. ";
const steps =
  "1. Toast star anise, cinnamon and cloves in a dry pan 1 min until fragrant. 2. Boil 400ml water at 100C with the spices, fish sauce and sugar; simmer 5 min at 95C, then strain. 3. Cook noodles in the broth 3 min. 4. Bowl up, lay raw beef slices on the hot noodles, ladle over the boiling broth to cook them. 5. Top with sprouts, onion, halved egg, herbs, hoisin, sriracha and lime juice. ";
const variations =
  "Variations: swap beef for 100g chicken, poached 3 min; or add 20g meatballs. ";
const tips =
  "Tips: slice beef against the grain, paper-thin, or it stays chewy; the broth must be boiling when it hits the beef; eat at once, herbs wilt in the steam.";

const recipe =
  title + broth + protein + veg + egg + toppings + pack + steps + variations + tips;

function writeEntry(dir: string, text: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), text, "utf8");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeEntry(outDir, recipe);
