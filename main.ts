import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PLAN =
  "Day 1: have your agent list 200 local businesses — dentists, plumbers, cafes — whose websites are broken or five years out of date, with the owner's email. Day 2: the agent writes each one a short email offering a fresh one-page site for $250, fixed price, delivered in 48 hours. Cost to start: $0 — a free site builder, free email, and the agent on a free plan. Expect about 10 replies and 4 yeses; the other 190 are just no. Days 3–6: the agent builds each site from the business's photos and price list, you check it once, then send a payment link. Days 6–7: four payments of $250 land by bank transfer — $1,000, with no card fees. First step today: pick your town and let the agent find the first 50 broken sites.";

function isCleanText(text: string): boolean {
  const points = Array.from(text);
  if (points.length < 1 || points.length > 900) {
    return false;
  }
  if (text.trim().length === 0) {
    return false;
  }
  for (const ch of text) {
    const n = ch.codePointAt(0) as number;
    if ((n < 32 && n !== 10) || n === 127) {
      return false;
    }
  }
  return true;
}

function main(): void {
  const raw = process.env.MAKEFUN_OUTPUT_DIR;
  const outDir =
    raw !== undefined && raw.startsWith("/") ? raw : "/tmp/makefun-output";
  if (!isCleanText(PLAN)) {
    throw new Error("plan fails length or control-character validation");
  }
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, PLAN, "utf8");
  chmodSync(target, 0o644);
}

main();
