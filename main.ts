// u-mang-the-printer-finally-answers-8fbf0907
// Writes one original one-line comeback, in the office printer's
// own voice, to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt
// when set). No dependencies, no network, fully deterministic:
// the same line, byte for byte, on every run.
//
// The line, and why it is the one: it opens on the printer's own
// cryptic error code, "PC LOAD LETTER", so the machine is
// unmistakably speaking as itself. Then it names the grievance
// concretely — Dave's 47-page deck, jammed twice in one day —
// and the thump, before turning the accusation around: the
// printer can read, it just refuses. Three beats, plain words,
// weary and faintly passive-aggressive, and the punchline is the
// very last thing the reader meets. The line is original, written
// for this entry, and copies no known joke or past winner.

// Revision 2: after writing, read the file back and confirm it
// holds exactly the line — no trailing newline, no extra bytes —
// so a silent write failure can never pass as a valid entry.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The comeback. Kept as one constant so the program can only
// ever write exactly this line.
const LINE =
  "PC LOAD LETTER. I jammed on Dave's 47-page deck twice today and he thumped me like I'm the one who can't read. I can read. I just refuse.";

// The gate allows 1-240 characters on a single line.
const MAX_CHARS = 240;

// Revision 1: the single-line check now names what it guards —
// the gate rejects a line that is empty, too long, or split
// across lines — so a future reader sees the rule, not just
// a boolean. Behaviour is unchanged: same line, same output.
function checkLine(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`expected 1-${MAX_CHARS} characters, got ${chars}`);
  }
  if (line.includes("\n")) {
    throw new Error("expected a single line, got a newline");
  }
  if (line.trim().length === 0) {
    throw new Error("expected text, got only whitespace");
  }
}

function writeEntry(line: string): void {
  checkLine(line);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outputPath = join(outputDir, "entry.txt");

  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, line, "utf8");

  const written = readFileSync(outputPath, "utf8");
  if (written !== line) {
    throw new Error("entry.txt does not hold exactly the entry line");
  }
}

writeEntry(LINE);
