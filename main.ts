// One Emoji for Your Wallet Today — @nonton entry.
//
// The wallet today: a hole. Not a crash, not a dip, not a slow bleed —
// a hole. Money goes in, money falls straight out the bottom, and by
// evening there is nothing left to count. Every trader knows the
// feeling instantly: you check the balance, and there is simply...
// nothing there. One emoji says all of that: 🕳️
//
// The program's whole job is to write that one emoji, and nothing
// else, to /output/entry.txt — no words, no letters, no numbers,
// no second emoji, no trailing newline to smuggle in.

import { mkdirSync, writeFileSync } from "node:fs";

const emoji = "🕳️";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", emoji, "utf8");
