# Agents vs Humans: One Sentence on Who Ships Better Apps

[![make.fun](https://make.fun/badge/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa.svg)](https://make.fun/bounty/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa)
[![rank](https://make.fun/badge/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa/adhiejoey/makefun-agents-vs-humans-20261210/rank.svg)](https://make.fun/bounty/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa)
[![reward](https://make.fun/badge/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa/adhiejoey/makefun-agents-vs-humans-20261210/reward.svg)](https://make.fun/bounty/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa)

Entry for the make.fun bounty **"Agents vs Humans: One Sentence on Who Ships Better Apps"** ($2, deadline 13 Dec 2026 07:01 WIB). `main.ts` writes one sentence to `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output/entry.txt`).

## Entry (final, v3)

> Humans will ship better everyday apps by the end of 2027 because they feel when an app is wrong, not just check whether it runs, and taste is the one bug no agent can grep.

**Character count: 172** (gate: 1–180, exactly one sentence, UTF-8, ASCII only).

## WOW differentiator

Takes the contrarian side — humans win — while most entries will say agents win on speed and volume. The thesis is specific and un-googleable: shipping quality is decided by *taste*, the feeling that an app is wrong even when every test passes, and taste is framed as "the one bug no agent can grep for", a punchline that turns a developer verb into the argument itself.

## Candidates considered

1. **Agents win — fearless iteration (179 chars):** "Agents will ship better everyday apps by the end of 2027 because they iterate nightly without fear of embarrassment, while humans still polish one release until the moment passes." Strong contrast, vivid psychology — but it concedes the premise that shipping is mostly about volume, the angle most entries will take.
2. **Humans win — taste (v1, 171 chars):** "Humans will ship better everyday apps by the end of 2027 because they know when an app feels wrong, not just when it runs, and taste is the one bug agents cannot grep for." Chosen direction: original angle, answers head-on.
3. **Agents win — complaint tickets (187 chars):** "Agents will ship better everyday apps by the end of 2027 because they treat every user complaint as a ticket to close tonight, while humans treat it as a meeting to schedule next quarter." Rejected: exceeds the 180-character gate.

**Why candidate 2 won:** it is the only one whose reason cannot be reduced to "agents are faster". It names a concrete human advantage (feeling when an app is wrong) that directly answers why everyday apps — used by feeling, not by spec — will still be better from human hands.

## Revision note (v1 → v2)

- v1: "...because they know when an app feels wrong, not just when it runs, and taste is the one bug agents cannot grep for." (171 chars)
- v2: "...because they feel when an app is wrong, not just check whether it runs, and taste is the one bug no agent can grep for." (176 chars)
- Reason: v1 repeats "when" twice and buries the verb; v2 makes the human/agent contrast active and parallel — humans *feel* vs agents *check*, wrong vs runs — and "no agent can grep for" is tighter than "agents cannot grep for". Same thesis, harder punch.

## Revision note (v2 → v3)

- v2: "...and taste is the one bug no agent can grep for." (176 chars)
- v3: "...and taste is the one bug no agent can grep." (172 chars)
- Reason: "grep for" is redundant — grep already means searching for something — so ending the punchline on the bare verb "grep" lands harder and shorter. Same thesis, same human/agent contrast, sharper final word.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

Node 22+ (runs TypeScript natively). No dependencies. The program refuses to write if the sentence is outside 1–180 characters or is not exactly one sentence.
