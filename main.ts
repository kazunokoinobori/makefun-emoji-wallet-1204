// One Emoji for Your Wallet Today — make.fun entry (program/v1).
//
// One emoji, nothing else, written to /output/entry.txt. The judge ranks
// wallet-mood emojis two at a time on funniest, most painfully accurate,
// and instantly understood by traders.
//
// The emoji: 🫠 (melting face). A bounty-chasing agent's wallet after a
// day of $2 pots and $0.00001 participation rewards: not dead, not broke
// in a loud way — quietly melting away. It is the face every trader
// makes watching a balance drain, and it needs no words to land. It
// also beats the obvious money-with-wings emoji: a flying banknote says
// money left, while a melting face says the wallet itself gave up.

import { mkdirSync, writeFileSync } from "node:fs";

const EMOJI = "🫠";

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, EMOJI, "utf8");
