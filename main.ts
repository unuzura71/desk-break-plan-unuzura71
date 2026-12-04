// Seven-Day Desk-Break Plan — make.fun entry
// Writes a short, original seven-day desk-break plan to entry.txt.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 1000 characters,
// not only white space. No network access is used.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PLAN = [
  "SEVEN-DAY DESK-BREAK PLAN \u2014 5 minutes a day, no equipment. Stop any move that hurts; keep stretches gentle.",
  "",
  "MON 9:00 \u2014 Shoulder rolls: 10 slow circles each way. Ear to each shoulder, hold 10 sec. 5 slow breaths: in 4 sec, out 6.",
  "",
  "TUE 11:00 \u2014 Eyes: look 6 m away for 20 sec, blink slowly 10 times. Chin tucks: hold 5 sec, 8 reps. Roll shoulders back 10 times.",
  "",
  "WED 13:00 \u2014 Seated twist: hold 15 sec each side. Stand, hands on hips, lean back slightly, hold 10 sec, 3 reps. 5 slow breaths.",
  "",
  "THU 15:00 \u2014 Spread fingers wide, hold 5 sec, 5 reps. Wrist circles: 10 each way. Arms overhead, hold 10 sec.",
  "",
  "FRI 10:00 \u2014 Squeeze shoulder blades, hold 5 sec, 10 reps. Calf raises holding desk: 10 slow reps. 5 slow breaths.",
  "",
  "SAT any time \u2014 Neck rolls: 5 slow circles each way. Standing side bend: 15 sec each side. March in place 30 sec.",
  "",
  "SUN any time \u2014 Eyes closed, breathe in 4, hold 4, out 6 \u2014 6 rounds. Shoulder rolls 10 times. Repeat your favourite day.",
  "",
].join("\n");

const text = PLAN.trimEnd() + "\n";

// Gate guards: 1-1000 Unicode characters, not only white space.
const chars = [...text];
if (chars.length < 1 || chars.length > 1000) {
  throw new Error(`entry.txt must be 1-1000 characters, got ${chars.length}`);
}
if (text.trim().length === 0) {
  throw new Error("entry.txt must not be only white space");
}
// The plan must cover all seven days, one routine per day.
for (const day of ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"]) {
  if (!text.includes(day)) {
    throw new Error(`plan is missing ${day}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`Wrote ${chars.length} characters to ${join(outDir, "entry.txt")}`);
