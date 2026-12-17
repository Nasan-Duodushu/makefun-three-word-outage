// Three-Word Production Outage Alert, with parenthetical reason.
// Angle: a euphemism doing heavy lifting — "napping" — and a reason
// that blames one tiny calendar event for choosing violence.

import { mkdirSync, writeFileSync } from "node:fs";

const alertWords: [string, string, string] = ["Production", "is", "napping"];
const reason = "the database saw one (1) leap second, panicked, and chose violence";
const alert = `${alertWords.join(" ")} (${reason})`;

if (alertWords.length !== 3) throw new Error("must be three words");
if (alert.length > 140) throw new Error(`too long: ${alert.length}`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", alert, "utf8");
console.log(alert.length, alert);
