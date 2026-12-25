import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Simmer chicken stock, ginger and shiitake 20 minutes, season with soy, mirin and sesame oil, cook noodles 3 minutes, top with jammy egg and chilli crisp, and whisk peanut butter into broth for silk.";
if (line.length > 199) {
  throw new Error(`line is ${line.length} characters, gate is 200 with newline`);
}
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n");
