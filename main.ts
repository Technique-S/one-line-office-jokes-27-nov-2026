import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { OFFICE_JOKE } from "./office.ts";

const MAX_CHARS = 199;

function validate(text: string): string {
  if (typeof text !== "string") throw new Error("entry must be a string");
  const clean = text.trim();
  if (clean.length < 1 || clean.length > MAX_CHARS) throw new Error("entry length outside the gate");
  if (clean.includes("\n") || clean.includes("\r")) throw new Error("entry must be one line");
  return clean;
}

export function main(): void {
  const text = validate(OFFICE_JOKE);
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, text, "utf8");
  const readBack = readFileSync(target, "utf8");
  if (readBack !== text) throw new Error("write verification failed");
  console.log(`wrote ${text.length} chars to ${target}`);
}

main();
