import * as fs from "node:fs";
import * as path from "node:path";

const bits: string[] = [
  "You force-",
  "pushed to main at ",
  "4:58 on a Friday, and the ",
  "only message in the deploy ",
  "channel since then is ",
  "Sarah typing 'wait'.",
];

const outRoot = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outRoot, { recursive: true });

const line = bits.join("");
fs.writeFileSync(path.join(outRoot, "entry.txt"), line + "\n");
