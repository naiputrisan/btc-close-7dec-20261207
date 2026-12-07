// Bitcoin Closing Price on 7 December — Binance BTC/USDT daily close call.
// Writes exactly one price call plus one sentence of reasoning to /output/entry.txt.
//
// Live snapshot taken 2026-12-07 ~05:41 UTC (12:41 WIB):
//   spot ~$47,565-$47,637 (Coinbase $47,629.92, Kraken $47,564.70,
//   CoinGecko $47,637, Binance.US last $47,572.51)
//   24h range: low $43,392-$43,426, high $47,969-$47,979, +8.3% to +8.5% on the day
// The call fades a small part of the rebound into the close: the move
// stalls under the $48,000 round-number resistance after bouncing off
// the $43,426 low, so late profit-taking should trim the daily gain.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The pieces of the call, kept separate so the number and its reason
// stay easy to audit against the snapshot noted above.
const CLOSE_PRICE = "$47,214";
const REASON =
  "the rebound from the $43,426 low stalls below $48,000 resistance " +
  "and late profit-taking trims the 8.5% daily gain";

const CALL = `BTC/USDT closes 7 December at ${CLOSE_PRICE} as ${REASON}.`;

function main(): void {
  // Gate contract: UTF-8 text, 1..240 characters, not only whitespace,
  // exactly one exact price plus one sentence of reasoning.
  if (CALL.trim().length < 1 || CALL.length > 240) {
    throw new Error(`entry text length ${CALL.length} is outside 1..240`);
  }
  if ((CALL.match(/\$\d/g) ?? []).length !== 3) {
    // $47,214 (the call) plus $43,426 and $48,000 (the levels it names).
    throw new Error("entry must name the call and its two anchor levels");
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, CALL, "utf8");
  console.log(CALL);
}

main();
