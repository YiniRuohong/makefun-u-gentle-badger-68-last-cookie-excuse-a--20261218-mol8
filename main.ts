import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { SENTENCE } from "./sentence.ts";
import { pluralize, report } from "./log.ts";

export function validate(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length < 1 || trimmed.length > 199) {
    throw new Error(`expected 1-199 characters, got ${trimmed.length}`);
  }
  return trimmed;
}

export function assertSentence(text: string): void {
  assert.ok(text === text.trimEnd(), "sentence must not end with whitespace");
  assert.ok(text.length >= 1 && text.length <= 199, `sentence must be 1-199 characters, got ${text.length}`);
}

function main(): void {
  const outputPath = resolve(process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt");
  assertSentence(SENTENCE);
  const text = validate(SENTENCE);
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, text + "\n", "utf8");
  console.log(report("file", `wrote ${outputPath}`));
  console.log(report("length", pluralize(text.length, "character")));
}

const invoked = process.argv[1] ? resolve(process.argv[1]) : "";
if (invoked === fileURLToPath(import.meta.url)) {
  main();
}