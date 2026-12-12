// restart-required-reentry-20261212 — make.fun re-entry:
// "Restart Required to Update: The Honest One-Line Popup"
//
// The first entry confessed that the emergency was a font change while
// 40 unsaved tabs hung in the balance. This re-entry deliberately moves
// to a different mini-scene: snooze debt collected in public, during a
// client presentation, with slide 12 as the casualty. No tabs, no form,
// no font — a materially different joke, not a rewording.
//
// Method (RL one-liner template): 24 candidates from 5 families, each
// scored 1-5 on five axes (wit, painful realism, comedic timing, vivid
// specificity, economy). The top five play a pairwise tournament; the
// winner is compressed three ways and the shortest version whose
// punchline survives intact is shipped. Target 75-110 characters: a
// concrete anchor (47 snoozes, slide 12), the popup acting in first
// person, and a deadpan twist in the final clause.
//
// No network, no randomness, no input: the same line on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

type Family =
  | "audience" // the restart arrives in front of witnesses
  | "snooze-debt" // every postponed reminder comes due at once
  | "countdown" // a timer nobody agreed to
  | "feature-theft" // the update takes more than it gives
  | "progress-lie"; // percentages that mean nothing

interface Candidate {
  family: Family;
  line: string;
  wit: number;
  realism: number;
  timing: number;
  specificity: number;
  economy: number;
}

const CANDIDATES: Candidate[] = [
  // Audience: embarrassment is the payload.
  { family: "audience", wit: 5, realism: 5, timing: 5, specificity: 5, economy: 4,
    line: "Restart required. You snoozed me 47 times, so I chose your client presentation. Say goodbye to slide 12." },
  { family: "audience", wit: 5, realism: 5, timing: 5, specificity: 4, economy: 4,
    line: "Restart required. We waited for you to share your screen. Your client can read this. 'Later' was decorative." },
  { family: "audience", wit: 5, realism: 4, timing: 5, specificity: 5, economy: 4,
    line: "Restart required. Yes, your client sees this. 'Later' was decorative. Restarting in 10. Nice quarterly chart." },
  { family: "audience", wit: 4, realism: 5, timing: 4, specificity: 4, economy: 4,
    line: "Restart required. Your boss just joined the call, so naturally this is the moment we picked." },
  { family: "audience", wit: 4, realism: 4, timing: 4, specificity: 3, economy: 5,
    line: "Restart required. Consider this popup part of the presentation now." },

  // Snooze-debt: postponement has compound interest.
  { family: "snooze-debt", wit: 5, realism: 5, timing: 4, specificity: 5, economy: 5,
    line: "Restart required. 47 snoozes bought you this: your client presentation, minus slide 12." },
  { family: "snooze-debt", wit: 5, realism: 4, timing: 4, specificity: 4, economy: 4,
    line: "Restart required in 10 seconds. You postponed me 47 times, so I brought your whole team as witnesses." },
  { family: "snooze-debt", wit: 4, realism: 5, timing: 3, specificity: 4, economy: 4,
    line: "Restart required. 'Remind me tomorrow' has been said 47 times. Tomorrow is cancelled." },
  { family: "snooze-debt", wit: 4, realism: 4, timing: 4, specificity: 3, economy: 4,
    line: "Restart required. You treated 'later' like a savings account. Withdrawal is today, with fees." },
  { family: "snooze-debt", wit: 4, realism: 4, timing: 3, specificity: 5, economy: 3,
    line: "Restart required. Snoozed since March, ignored through two deadlines, and now emotionally unavailable to wait." },

  // Countdown: the timer is the threat and the joke.
  { family: "countdown", wit: 4, realism: 5, timing: 5, specificity: 4, economy: 4,
    line: "Restart required in 60 seconds. That is exactly enough time to watch it happen, not prevent it." },
  { family: "countdown", wit: 4, realism: 4, timing: 5, specificity: 3, economy: 5,
    line: "Restarting in 10, 9, 8 — this countdown was the negotiation." },
  { family: "countdown", wit: 4, realism: 5, timing: 4, specificity: 4, economy: 3,
    line: "Restart required. You have 5 minutes, minus the 4 minutes this popup spent hiding behind your meeting." },
  { family: "countdown", wit: 3, realism: 5, timing: 4, specificity: 3, economy: 4,
    line: "Restart required. The 10-minute warning was 9 minutes ago. We assumed you were savoring it." },
  { family: "countdown", wit: 4, realism: 3, timing: 4, specificity: 4, economy: 4,
    line: "Restart required in 30 seconds. Panic is a supported input method." },

  // Feature-theft: the update's real changelog.
  { family: "feature-theft", wit: 5, realism: 4, timing: 3, specificity: 4, economy: 4,
    line: "Restart required. This update removes the button you use daily and adds a subscription to find it." },
  { family: "feature-theft", wit: 4, realism: 5, timing: 3, specificity: 4, economy: 4,
    line: "Restart required to install updates. Changelog: new ads, same bug from 2023, your settings reset." },
  { family: "feature-theft", wit: 4, realism: 4, timing: 3, specificity: 3, economy: 5,
    line: "Restart required. We moved everything you memorized. Muscle memory is deprecated." },
  { family: "feature-theft", wit: 4, realism: 4, timing: 4, specificity: 4, economy: 3,
    line: "Restart required. The update is mandatory, the release notes are 'improvements', and your workflow is collateral." },
  { family: "feature-theft", wit: 3, realism: 4, timing: 3, specificity: 4, economy: 4,
    line: "Restart required. Version 12.4.1 fixes a crash by crashing earlier, where you can see it coming." },

  // Progress-lie: percentages as fiction.
  { family: "progress-lie", wit: 4, realism: 5, timing: 3, specificity: 4, economy: 4,
    line: "Restart required. After this, '30% complete' will hold for two hours, then jump to done during lunch." },
  { family: "progress-lie", wit: 4, realism: 4, timing: 3, specificity: 3, economy: 5,
    line: "Restart required. Estimated time: 4 minutes, in the same units as 'your call is important to us'." },
  { family: "progress-lie", wit: 3, realism: 5, timing: 3, specificity: 4, economy: 3,
    line: "Restart required. Do not turn off your computer, a sentence that has never once described a choice you had." },
  { family: "progress-lie", wit: 4, realism: 4, timing: 4, specificity: 4, economy: 3,
    line: "Restart required. We will restart, update, restart again, and call the second one a surprise." },
];

function total(c: Candidate): number {
  return c.wit + c.realism + c.timing + c.specificity + c.economy;
}

// Top five by total score; ties break toward wit, then timing — the
// judge's own order of importance.
const TOP_FIVE: Candidate[] = [...CANDIDATES]
  .sort((a, b) => total(b) - total(a) || b.wit - a.wit || b.timing - a.timing)
  .slice(0, 5);

// Pairwise tournament among the top five. Each pairing is decided on
// the judge's criteria in order: wit first, then realism, timing,
// specificity, economy. The first axis that differs decides.
const AXES = ["wit", "realism", "timing", "specificity", "economy"] as const;

function beats(a: Candidate, b: Candidate): boolean {
  for (const axis of AXES) {
    if (a[axis] !== b[axis]) return a[axis] > b[axis];
  }
  return a.line.length < b.line.length;
}

function tournamentWins(c: Candidate): number {
  return TOP_FIVE.filter((other) => other !== c && beats(c, other)).length;
}

const WINNER: Candidate = [...TOP_FIVE].sort(
  (a, b) => tournamentWins(b) - tournamentWins(a) || total(b) - total(a),
)[0];

// Three compressions of the winner. The long version spells out the
// update; the short version drops the popup's voice and the scene's
// cause, so the middle one ships: shortest with the punchline intact.
const COMPRESSIONS: string[] = [
  "Restart required to install updates. You snoozed me 47 times, so I chose your client presentation. Say goodbye to slide 12.",
  "Restart required. You snoozed me 47 times, so I chose your client presentation. Say goodbye to slide 12.",
  "Restart required. 47 snoozes bought you this: your client presentation, minus slide 12.",
];

const ENTRY: string = COMPRESSIONS[1];

function validate(line: string): void {
  if (line.length < 1 || line.length > 199) {
    throw new Error(`entry length ${line.length} outside gate 1-199`);
  }
  if (line.includes("\n") || line.trim().length === 0) {
    throw new Error("entry must be one non-blank line");
  }
  if (WINNER.line !== ENTRY) {
    throw new Error("shipped line is not the tournament winner");
  }
  // RL target band: long enough for cause, scene and twist; short
  // enough to land in a single read before the countdown does.
  if (ENTRY.length < 75 || ENTRY.length > 110) {
    throw new Error(`entry length ${ENTRY.length} outside target 75-110`);
  }
  if (CANDIDATES.length < 20) {
    throw new Error("candidate pool below the RL floor of 20");
  }
  const families = new Set(CANDIDATES.map((c) => c.family));
  if (families.size < 4) {
    throw new Error("candidate pool spans fewer than 4 families");
  }
}

function main(): void {
  validate(ENTRY);
  const outPath = process.argv[2] ?? "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, ENTRY, "utf8");
}

main();
