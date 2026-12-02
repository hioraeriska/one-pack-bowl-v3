import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe =
  "Pho-Style Beef Noodles — Serves 1. Broth: 1 star anise (2g), 1 cinnamon stick (3g), 3 cloves (1g), 10g fish sauce, 5g sugar, 400ml water, 15g lime juice. Protein: 100g beef sirloin, sliced paper-thin. Veg: 60g bean sprouts, 40g onion, sliced thin. Egg: 1, soft-boiled 6 min. Toppings: 10g coriander, 5g Thai basil, 10g hoisin, 5g sriracha. 1 pack instant noodles. 1. Toast star anise, cinnamon and cloves in a dry pan 1 min until fragrant. 2. Boil 400ml water at 100C with the spices, fish sauce and sugar; simmer 5 min at 95C, then strain. 3. Cook noodles in the broth 3 min. 4. Bowl up, lay raw beef slices on the hot noodles, ladle over the boiling broth to cook them. 5. Top with sprouts, onion, halved egg, herbs, hoisin, sriracha and lime juice. Variations: swap beef for 100g chicken, poached 3 min; or add 20g meatballs. Tips: slice beef against the grain, paper-thin, or it stays chewy; the broth must be boiling when it hits the beef; eat at once, herbs wilt in the steam.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
