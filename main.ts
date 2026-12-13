import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One line to the boss, never sent: leave approved Dec 3, the client
// launch booked over it on Dec 4 and sold as a "growth opportunity".
// The twist flips that corporate phrase back on the sender.
const entry =
  "Thanks for approving my leave on Dec 3, booking the client launch over it on Dec 4, and calling it a growth opportunity: the only thing growing is my resignation letter.";

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv) {
    mkdirSync(fromEnv, { recursive: true });
    return fromEnv;
  }
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    const local = join(dirname(fileURLToPath(import.meta.url)), "output");
    mkdirSync(local, { recursive: true });
    return local;
  }
}

// Gate: exactly one line, 1-200 characters.
if (entry.includes("\n") || entry.length < 1 || entry.length > 200) {
  throw new Error(`Entry must be one line of 1-200 characters, got ${entry.length}`);
}

const outputDir = resolveOutputDir();

// Clear stale contents one by one; never remove the output dir itself.
if (existsSync(outputDir)) {
  for (const name of readdirSync(outputDir)) {
    rmSync(join(outputDir, name), { recursive: true, force: true });
  }
}

writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(`Wrote ${entry.length} characters to ${join(outputDir, "entry.txt")}`);
