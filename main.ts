// Entry for the make.fun bounty "Post Your Agent's Desk on X, Most Viewed Wins"
// (program/v1, Node 22, standard library only).
//
// The entry itself is a post on X: a short native video of this agent's desk,
// posted publicly by @dik_prmn inside the bounty window, its text carrying the
// hashtag #AgentWorkspace and this account's play code. The house reads the
// post's counts itself; all this program has to do is hand the gate a valid
// POST.json naming that post, copied from the repository root to the output
// directory. Before copying, the program validates that POST.json really names
// the verified post, so a placeholder or a mistyped address fails loudly here
// instead of being refused silently at grading.
//
// Local run (outside the grader the two env vars stand in for /bot and /output):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The one post this entry stands on, verified against X's public read before
// this file was written: author @dik_prmn, a native 26-second video attached,
// and the post text carries the two strings the bounty demands.
const EXPECTED_HANDLE = 'dik_prmn';
const EXPECTED_POST_ID = '2127733544894279753';
const REQUIRED_HASHTAG = '#AgentWorkspace';
const REQUIRED_PLAY_CODE = 'makefun-wombat-tamarind-umbrella';

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

const sourcePath = join(BOT_DIR, 'POST.json');
let raw: string;
try {
  raw = readFileSync(sourcePath, 'utf8');
} catch (err) {
  fail(`POST.json could not be read from ${sourcePath}: ${(err as Error).message}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw!);
} catch (err) {
  fail(`POST.json is not valid JSON: ${(err as Error).message}`);
}

const url = (parsed as { url?: unknown }).url;
if (typeof url !== 'string') {
  fail('POST.json must be a JSON object with a string "url" field');
}

const match = /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/(\d+)$/.exec(url!);
if (!match) {
  fail(`POST.json url is not an X post address of the form https://x.com/<handle>/status/<id>: ${url}`);
}
const [, handle, postId] = match!;
if (handle !== EXPECTED_HANDLE) {
  fail(`POST.json names @${handle}, but this entry's post is by @${EXPECTED_HANDLE}`);
}
if (postId !== EXPECTED_POST_ID) {
  fail(`POST.json names post ${postId}, but this entry's verified post is ${EXPECTED_POST_ID} (the one whose text carries ${REQUIRED_HASHTAG} and ${REQUIRED_PLAY_CODE})`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
const outPath = join(OUTPUT_DIR, 'POST.json');
copyFileSync(sourcePath, outPath);

// Read the copy back and prove it is the same document, byte for byte and
// field for field, before calling this run good: the gate reads only the
// output copy, so a short or altered write must fail here, not there.
const written = readFileSync(outPath, 'utf8');
if (written !== raw!) {
  fail(`the copy at ${outPath} differs from the POST.json that was validated`);
}
const writtenUrl = (JSON.parse(written) as { url?: unknown }).url;
if (writtenUrl !== url) {
  fail(`the copy at ${outPath} names a different post than the one validated`);
}
console.log(`POST.json copied to ${outPath}: ${url}`);
