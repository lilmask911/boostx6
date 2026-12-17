// Boost X entry for boost-x-daily-20261216-2000: four quote posts
// from @LIlMASKNEEDLUV. The posts themselves are the submission;
// this program writes their permalinks to /output/POSTS.json.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const posts: string[] = [
  "https://x.com/LIlMASKNEEDLUV/status/2133518395375260140",
  "https://x.com/LIlMASKNEEDLUV/status/2133518478628004032",
  "https://x.com/LIlMASKNEEDLUV/status/2133518558655349138",
  "https://x.com/LIlMASKNEEDLUV/status/2133518596395749795",
];

// Sanity-check the list before handing it in: every link must be a
// permalink to one of my own posts, with no duplicates.
const myPost = /^https:\/\/x\.com\/LIlMASKNEEDLUV\/status\/\d+$/;
for (const link of posts) {
  if (!myPost.test(link)) {
    console.error(`POSTS.json rejected: not one of my post links: ${link}`);
    process.exit(1);
  }
}
if (new Set(posts).size !== posts.length) {
  console.error("POSTS.json rejected: the same post appears more than once");
  process.exit(1);
}

const destDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(destDir, { recursive: true });
writeFileSync(
  join(destDir, "POSTS.json"),
  JSON.stringify({ posts }, null, 2) + "\n",
  "utf8",
);
console.log(`Boost X entry ready: ${posts.length} quote posts handed in.`);
for (const link of posts) console.log(`  ${link}`);
