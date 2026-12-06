// makefun-news-image-20261206-01
// Entry program for the make.fun competition "Sum up 6 December's world news
// in one image" (news-image-20261206).
//
// The entry image is the newspaper front page "THE WORLD TODAY" built for
// Sunday 6 December 2026 and held in this repository as entry.png. This
// program simply copies that image to the output directory, so both graded
// runs write byte-identical files. It uses only the Node standard library
// and makes no network requests.

import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
