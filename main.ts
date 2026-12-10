// Agents vs Humans: One Sentence on Who Ships Better Apps
// make.fun bounty u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa
//
// v1 (171 chars):
// "Humans will ship better everyday apps by the end of 2027 because they know
//  when an app feels wrong, not just when it runs, and taste is the one bug
//  agents cannot grep for."
//
// v2 (176 chars):
// "Humans will ship better everyday apps by the end of 2027 because they feel
//  when an app is wrong, not just check whether it runs, and taste is the one
//  bug no agent can grep for."
//
// v3 revision reason: "grep for" is redundant — grep already means searching
// for something — so ending the punchline on the bare verb "grep" lands
// harder and shorter ("the one bug no agent can grep", 172 chars). Same
// thesis, same human/agent contrast, sharper final word.

import * as fs from "node:fs";
import * as path from "node:path";

const SENTENCE =
  "Humans will ship better everyday apps by the end of 2027 because they feel when an app is wrong, not just check whether it runs, and taste is the one bug no agent can grep.";

// Gate guard: UTF-8, 1-180 chars, exactly one sentence (one terminal period,
// no other sentence-ending punctuation inside).
function isOneSentence(text: string): boolean {
  const trimmed = text.trim();
  if (trimmed.length < 1 || trimmed.length > 180) return false;
  if (/[.!?].*[.!?]/.test(trimmed)) return false;
  if (!/[.!?]$/.test(trimmed)) return false;
  return true;
}

if (!isOneSentence(SENTENCE)) {
  console.error(
    `Entry failed gate: length=${SENTENCE.length}, oneSentence=${isOneSentence(SENTENCE)}`,
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), SENTENCE, "utf8");
