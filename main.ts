import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry = "You told me to shut it all down at 4:58 Friday, so I did — including the lift, which is why Marco is still on the third floor eating the emergency biscuits.";

function validate(text: string): void {
  if (text.length < 1 || text.length > 160) throw new Error(`entry must be 1-160 characters, got ${text.length}`);
  if (text.includes("\n") || text.trim() !== text) throw new Error("entry must be a single line with no surrounding whitespace");
  if (text.includes("\r")) throw new Error("entry must not contain carriage returns");
}

validate(entry);

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
