// The Funniest One-Line Thing Your Laptop Said Before Dying
// Writes the laptop's last words to /output/entry.txt (1-120 chars, UTF-8).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "You had ONE job: plug me in. ONE. Now watch me flicker out.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
