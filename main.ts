import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const opening = "You force-pushed to main at 4:58 on a Friday,";
const middle = " and the only message in the deploy channel since then is";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const closing = " Sarah typing 'wait'.";
const sentence = [opening, middle, closing].join("");

writeFileSync(join(outDir, "entry.txt"), sentence + "\n");
