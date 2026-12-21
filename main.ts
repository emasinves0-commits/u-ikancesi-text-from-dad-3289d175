// Text From Dad — one short reply a dad fires back at his kid.
// The joke is built from three beats a real dad text would carry:
// a blunt report of what he did, a named stranger, and a consequence
// the kid now has to live with. No signature, no setup, no second line.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 160;

// Beat one: dad did something with the kid's phone life, unasked.
// Beat two: the stranger gets a name, because dad remembers names.
// Beat three: the damage is already done and somehow the kid's problem.
const beats: string[] = [
  "I answered your spam call.",
  "A man named Greg now thinks you're buying a timeshare in Florida.",
];

// Dad types plain ASCII on a real phone: no smart quotes, no emoji,
// no exclamation mark doing the joke's job for it.
function assertDadTypography(line: string): void {
  for (const ch of line) {
    if (ch.charCodeAt(0) > 127) {
      throw new Error(`non-ASCII character ${JSON.stringify(ch)} is not dad typing`);
    }
  }
  if (line.includes("!")) {
    throw new Error("dad does not exclaim; the consequence speaks for itself");
  }
}

function composeReply(parts: string[]): string {
  const line = parts.join(" ").trim();
  assertDadTypography(line);
  if (line.length === 0) {
    throw new Error("dad had nothing to say, which has never happened");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(`reply is ${line.length} chars, over the ${MAX_CHARS} cap`);
  }
  if (line.includes("\n")) {
    throw new Error("a dad text is one line; the rest is a phone call");
  }
  return line;
}

function main(): void {
  const reply = composeReply(beats);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, reply + "\n", "utf8");
}

main();
