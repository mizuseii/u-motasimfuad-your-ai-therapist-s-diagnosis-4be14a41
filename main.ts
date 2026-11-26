// Your AI Therapist's Diagnosis: the therapist's file, not a slogan.
// Idea: the AI therapist reads the patient's own file back — 214 phone
// checks a day, 213 just to confirm the time already known — and deadpans
// a prescription for a watch with no numbers. The turn lands at the end.
// Fresh vs the field (50 titles sampled): saturated clusters avoided —
// "Diagnosis: chronic X" (people-pleasing, tab-hoarding, overthinking,
// prompt dependency), Monday syndrome, teacher's-pet syndrome; no
// phone-check-count diagnosis in the field. Clinical voice, specific
// numbers, one sentence.
// Verified 2026-11-26: entry is exactly 161 characters, one sentence,
// one trailing period, no trailing newline. Gate guard below enforces
// the 1–200 char, single-sentence rule at runtime so a bad edit can
// never ship an invalid entry: it throws unless the line is one
// sentence of 1–200 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Your file says you check your phone 214 times a day, and 213 of those are just to confirm the time you already knew, so I am prescribing a watch with no numbers.";

if (line.length < 1 || line.length > 200) throw new Error("entry must be 1-200 chars");
if (line !== line.trim()) throw new Error("entry must not have leading/trailing whitespace");
if (line.trim().split(/[.!?]+/).filter(Boolean).length !== 1) throw new Error("entry must be one sentence");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`Wrote ${line.length} characters to /output/entry.txt`);
