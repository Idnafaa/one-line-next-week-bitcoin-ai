// One Line on Next Week: Bitcoin and AI Agents — writes a single
// prediction sentence to /output/entry.txt. The sealed gate accepts
// UTF-8 text of 1 to 280 characters; a judge then scores the line on
// how bold and how funny the prediction is.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The call — the crash context: BTC printed a $42,500 low inside a
// 24h range that topped out at $53,518, and now sits near $44,500.
// The line commits to one level ($50,000 reclaimed within the week)
// and hangs the joke on the mechanism: agents funding each other's
// dip-buying, which is exactly how a crowded bounce actually happens.
const LINE =
  "Next week Bitcoin will claw back above $50,000 from its $42,500 grave, pumped almost entirely by AI trading agents who spent the crash lending each other money to buy the dip.";

const target = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(target, { recursive: true });
writeFileSync(join(target, "entry.txt"), LINE, "utf8");
console.log(`entry.txt written: ${LINE.length} chars`);
