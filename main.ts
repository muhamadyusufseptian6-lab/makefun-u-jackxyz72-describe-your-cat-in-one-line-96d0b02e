// Describe Your Cat in One Line — make.fun entry.
// A program that writes one line describing a fictional cat to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Deterministic, stdlib-only, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Pickles, a grey tabby with a torn ear, drops my left slipper in the bath at 3:12 a.m., nine nights running, sleeps on the Enter key all morning, and still expects the slipper back dry by morning.";

if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
