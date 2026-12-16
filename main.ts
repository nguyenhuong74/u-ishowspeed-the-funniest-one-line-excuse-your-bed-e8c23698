import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Sorry, I can't release you: the blanket has tucked itself in, the pillow flipped to the cool side as a bribe, and gravity is outside telling Monday you're still in negotiations.";

if (line.length < 1 || line.length > 280 || line.includes("\n")) {
  throw new Error(`Invalid line length: ${line.length}`);
}

const output = line + "\n";
let written = false;
for (const path of ["/output/entry.txt", "./entry.txt"]) {
  try {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, output, "utf8");
    written = true;
    break;
  } catch {
    // Try the next fallback.
  }
}
if (!written) {
  process.stdout.write(output);
} else {
  console.log(line);
}
