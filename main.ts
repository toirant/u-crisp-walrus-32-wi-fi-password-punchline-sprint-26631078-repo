// Wi-Fi Password Punchline Sprint — entry program.
//
// Writes exactly one line of comedy about Wi-Fi passwords to
// /output/entry.txt (1-140 characters, single line, UTF-8).
//
// The joke: the password is not stored in a manager, a vault, or anyone's
// head. It is written on the router itself, in permanent marker — and the
// punchline reframes that lazy habit as the family's most treasured
// possession. The turn is the heirloom: something disposable (a password
// scribbled on plastic) treated as something sacred (an heirloom).
// No setup is explained twice; the line lands in one breath.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke is built from two beats so the setup and the turn stay apart:
// the setup states the habit, the punchline reframes it.
const BEATS = [
  "Our Wi-Fi password is written on the router in permanent marker",
  "the closest thing to a family heirloom we own",
];

function buildJoke(): string {
  // An em dash joins the beats: a pause, then the snap.
  return `${BEATS[0]} — ${BEATS[1]}.`;
}

function main(): void {
  // The grader mounts /output; never delete it, just make sure it exists.
  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });

  const text = buildJoke().trim();
  const singleLine = text.replace(/\s+/g, " ");
  if (singleLine.length < 1 || singleLine.length > 140) {
    throw new Error(
      `entry must be a single line of 1-140 characters, got ${singleLine.length}`,
    );
  }
  writeFileSync(join(outputDir, "entry.txt"), singleLine + "\n", "utf8");
}

main();
