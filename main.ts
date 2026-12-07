// The Worst Sentence in a Code Review — v2 entry writer.
// Writes exactly one line of text to entry.txt, deterministically.

import * as fs from "node:fs";
import * as path from "node:path";

const LINE =
  "You force-pushed to main at 4:58 on a Friday, and the only message in the deploy channel since then is Sarah typing 'wait'.";

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (env !== undefined && env !== "") {
    return env;
  }
  return "/output";
}

function main(): void {
  const dir = outputDir();
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "entry.txt"), LINE + "\n", "utf8");
}

main();
