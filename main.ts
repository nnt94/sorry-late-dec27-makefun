// Sorry I'm Late: the one-line excuse contest — make.fun entry program.
// Gate (kit RULES.txt): /output/entry.txt, UTF-8, one line, 1-160 characters,
// not only white space, no links, no handles, no personal details.
// Judge brief: funniest excuse for a late reply; reads like an excuse a
// person would really send; surprise/fresh angle (never dead phone, lost
// signal, known meme); single breath, nothing padded; lightly plausible;
// screenshot-and-steal quality. A wink of plausibility beats a tall tale.
//
// Candidates considered (crowded motifs avoided: replied telepathically in
// my head, drafted it mentally, notifications off, fell asleep, dead phone):
//  1. Over-edited two words: typed the reply days ago, spent the delay
//     deciding whether "haha yes" sounded too eager. (v1)
//  2. Screenshot evidence: screenshotted the message to reply properly,
//     and it joined thousands of screenshots never opened again. (rev 1)
//  3. Cliffhanger debt: left them on read as a cliffhanger, forgot I owed
//     the sequel.
//  4. Shower rehearsal: rehearsed the reply in the shower, shampoo gave a
//     standing ovation, assumed they had somehow heard it.
//  5. Waiting for news: held the reply until life got more interesting
//     than "same, you?" — still same.
//  6. Focus experiment: phone-in-another-room experiment, failed 214 days
//     running. Specific number, but the setup eats the breath.
//
// Revision 1 reasoning: v1 sits too close to the crowded "drafted it in my
// head" cluster — the delay happens inside the sender's head, where half
// the field already lives. The screenshot mechanism moves the evidence
// outside: a real, checkable act of good intention (screenshotting to
// reply properly) that instantly confesses where good intentions go —
// the folder of thousands of screenshots nobody ever opens. It is lightly
// plausible because it is literally true of most phones, it needs no
// setup, and it quietly mirrors the judge's own "begs to be screenshotted"
// criterion without addressing the judge.
//
// Revision 2 reasoning (final): tighten to one breath. "so I'd reply
// properly, and it joined the" becomes "to reply properly; it's now one
// of" — the semicolon makes the confession land as a verdict instead of a
// narrated event, and "one of 4,000" keeps the specific, believable
// micro-evidence while dropping every spare word. The excuse now reads
// exactly like a text someone would really send: apology, proof of good
// intention, confession, no grovelling, nothing explained at the tail.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Sorry — I screenshotted your message to reply properly; it's now one of 4,000 screenshots I never open.";

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";

function validate(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`gate: length ${text.length} outside 1-160`);
  }
  if (text.trim().length === 0) throw new Error("gate: only white space");
  if (/[\r\n]/.test(text)) throw new Error("gate: not a single line");
  if (/https?:|www\.|@\w/.test(text)) throw new Error("gate: link or handle");
  for (const piece of ["screenshotted your message", "reply properly", "one of 4,000 screenshots I never open"]) {
    if (!text.includes(piece)) throw new Error(`mechanism piece missing: ${piece}`);
  }
}

validate(LINE);
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE + "\n", "utf8");

const back = readFileSync(out, "utf8").replace(/\n$/, "");
validate(back);
if (back !== LINE) throw new Error("read-back mismatch");
console.log(`${back} (${back.length}/160 characters)`);
