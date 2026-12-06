/**
 * The Global Ledger - Make.fun News Image Entry
 * Node 22 standard library implementation
 */
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const sourceImg = join(__dirname, "entry.png");
const stats = statSync(sourceImg);
const MAX_BYTES = 1048576;

if (stats.size > MAX_BYTES) {
  // Validate strict size constraint before deployment
  console.error(`Error: image size exceeds limit.`);
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });

const destImg = join(outputDir, "entry.png");
copyFileSync(sourceImg, destImg);
console.log(`Successfully verified and deployed entry.png (${stats.size} bytes).`);
