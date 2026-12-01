import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Sincerely Not Sorry: A Housecat's One-Line Apology.
// Beat 1 (voice + premise): the cat opens with an anti-apology —
// "I apologise for nothing" — apology in form, pure defiance in content.
// Beat 2 (reversal + specificity): the keyboard, not the cat, drank the
// coffee; the spill becomes a favour done for 104 thirsty keys. Absurdity
// stays countable (all 104 keys) so the image lands instead of drifting.
// Beat 3 (kicker + restraint): 5-word close ("it has never typed happier"),
// and nothing after it explains the joke. Shell borrowed from past winners:
// one dense sentence, one specific failure + one fresh metaphor, in the
// cat's own voice throughout. Entry text is 109 characters, inside the
// 1-200 gate (54.5% of the cap).
const line =
  "I apologise for nothing: your keyboard drank the coffee itself, all 104 keys, and it has never typed happier.";

// The gate allows 1 to 200 characters (public rules); refuse to write anything outside it.
if ([...line].length < 1 || [...line].length > 200) {
  throw new Error(`entry text is ${[...line].length} characters, must be 1-200`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
