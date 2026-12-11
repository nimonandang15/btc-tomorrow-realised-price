import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "BTC closes Dec 12 at $45,180 as the $46,000 put wall gives way under the $46,867 realised price, forcing dealer hedging into long liquidations.";

if (entry.length < 1 || entry.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${entry.length}`);
}
if (!entry.trim()) {
  throw new Error("entry must not be only white space");
}
if (!/^\S.*\.$/.test(entry) || entry.slice(0, -1).includes(".")) {
  throw new Error("entry must be exactly one sentence ending in a period");
}
if (!/\$\d{2},\d{3}/.test(entry) || /\b(may|could|might|if)\b/i.test(entry)) {
  throw new Error("entry needs an exact price and zero hedge words");
}

const outputPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, "utf8");
console.log(entry);
console.log(`characters: ${entry.length}`);
