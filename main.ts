import { writeFileSync } from "node:fs";
import { join } from "node:path";

const fortune =
  "Your next outage was scheduled years ago by a comment calling this hack temporary.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

writeFileSync(join(outDir, "entry.txt"), fortune, "utf8");
