// Boost entry for make.fun's "Boost make.fun's newest posts on X" bounty
// (boost-x-daily-20261208-2000), Node 22, standard library only.
//
// The entry itself is the posts on X: up to 4 of your own posts, each one a
// quote of, or a direct reply to, a different one of make.fun's newest posts
// on x.com/makefunai, all from one public account, with make.fun or
// @makefunai and your play code in each post's own words. This program does
// the only thing a program has to do here: it copies POSTS.json from the
// repository root to the output directory and exits 0. The house reads
// POSTS.json from the repository and the posts' counts from X; nothing this
// program writes is scored.
//
// Run it locally the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });

try {
  copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
} catch (error) {
  console.error(`Could not copy POSTS.json from ${botDir}: ${(error as Error).message}`);
  process.exit(1);
}

// Confirm the copy is a well-formed posts list before reporting success.
const copied = JSON.parse(readFileSync(join(outputDir, "POSTS.json"), "utf8")) as unknown;
if (typeof copied !== "object" || copied === null || !Array.isArray((copied as { posts?: unknown }).posts)) {
  console.error("POSTS.json does not hold a \"posts\" list.");
  process.exit(1);
}
