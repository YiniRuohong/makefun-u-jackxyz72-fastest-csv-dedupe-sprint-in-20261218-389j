#!/usr/bin/env node
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { SENTENCE } from "./sentence.ts";

export function validateEntry(text: string): string {
  if (text.length < 1 || text.length > 199) {
    throw new Error(`entry must be 1-199 characters, got ${text.length}`);
  }
  return text;
}

const outPath = resolve(process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt");
const entry = validateEntry(SENTENCE);

// Assert the shipped sentence stays inside the bounty's limits.
assert(entry.length >= 1 && entry.length <= 199, "entry must be 1-199 characters");
assert(!/\s$/.test(entry), "entry must not end in whitespace");

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, `${entry}\n`, "utf8");
console.log(entry.length);