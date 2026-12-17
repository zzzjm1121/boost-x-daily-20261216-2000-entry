// boost-x-daily-20261216-2000 entry validator / publisher (deterministic, stdlib only)
import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
const ACCOUNT = "0x31284";
const EXPECTED = [
  ["2133386192465051774", "2133235348855734462", "makefun-gallery-piano-fern"],
  ["2133386597664243725", "2133157208041099458", "makefun-shrub-dial-island"],
  ["2133387038397522342", "2132629919830274265", "makefun-falconer-oatmeal-tamarind"],
  ["2133387414295179715", "2133235666943373429", "makefun-shipyard-pasture-hamster"],
];
const CODE_PATTERN = /^makefun-[a-z]+-[a-z]+-[a-z]+$/;
const POST_PATTERN = /^https:\/\/x\.com\/([^/]+)\/status\/(\d+)$/;
function fail(m) { console.error(`error: ${m}`); process.exit(1); }
const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const candidates = [join(botDir, "POSTS.json"), join(process.cwd(), "POSTS.json")];
const file = candidates.find((c) => existsSync(c)) ?? fail("POSTS.json not found");
const data = JSON.parse(readFileSync(file, "utf8"));
if (!Array.isArray(data.posts) || data.posts.length !== EXPECTED.length) fail("posts length");
const pools = new Set();
data.posts.forEach((url, i) => {
  const m = POST_PATTERN.exec(url);
  if (!m) fail(`bad url ${url}`);
  if (m[1] !== ACCOUNT) fail(`account ${m[1]}`);
  if (m[2] !== EXPECTED[i][0]) fail(`order ${i}`);
  if (!CODE_PATTERN.test(EXPECTED[i][2])) fail("code");
  if (pools.has(EXPECTED[i][1])) fail("duplicate pool");
  pools.add(EXPECTED[i][1]);
});
mkdirSync(outputDir, { recursive: true });
copyFileSync(file, join(outputDir, "POSTS.json"));
console.log(`validated ${data.posts.length} posts for @${ACCOUNT}`);
