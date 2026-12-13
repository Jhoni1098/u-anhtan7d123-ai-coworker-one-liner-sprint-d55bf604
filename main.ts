// Candidate one-liners about working with an AI coworker:
// 1. "My AI coworker got promoted for doing my work, then asked me to prompt its acceptance speech."
// 2. "My AI coworker never steals my lunch; it just confidently describes eating a photo of it."
// 3. "My AI coworker took credit in the meeting, then cited a source that was also itself."
// 4. "HR warned my AI coworker for hallucinating, so now it invents company policy more apologetically."
// 5. "We split the work fairly: my AI coworker writes the report, and I write the apology for the report."
// 6. "My AI coworker finishes in seconds, giving me all afternoon to apologize for what it finished."
//
// Chosen direction: candidate 5/6 territory — the speed/apology split is
// instantly recognisable office life, and the joke is about the working
// relationship, not a generic "AI is confident" gag.
// Revision after running the draft: "We split the work fairly" was setup
// that outstayed its welcome, so it went. Merging in candidate 6's speed
// contrast ("in seconds") and ending on "at human speed" gives the line a
// second, fresher punch instead of repeating "report" — shorter and sharper.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "My AI coworker writes the report in seconds; I write the apology for it at human speed.";

const MIN_CHARS = 1;
const MAX_CHARS = 120;

function validate(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Entry must be a single line with no newline characters.");
  }
  if (line.trim() !== line || line.length === 0) {
    throw new Error("Entry must not be empty or padded with whitespace.");
  }
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(
      `Entry must be ${MIN_CHARS}-${MAX_CHARS} characters; got ${line.length}.`,
    );
  }
}

function main(): void {
  validate(LINE);

  const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, LINE, "utf8");

  const readBack = readFileSync(outputPath, "utf8");
  if (readBack !== LINE) {
    throw new Error("Read-back verification failed: file contents differ.");
  }
  validate(readBack);

  console.log(LINE);
  console.log(`chars: ${LINE.length}`);
  console.log(`written: ${outputPath}`);
}

main();
