#!/usr/bin/env node
/**
 * Build the CLI before npm packs a git install.
 *
 * `npm install -g github:xusnitdinov/uzbekify` clones the repo, runs
 * this script (sources are present), then packs `dist/`. The packed
 * tarball has no TypeScript sources, and `npm install -g` runs
 * `prepare` again there, so this exits 0 when there is nothing to compile.
 */
import { execSync } from "node:child_process";
import fs from "node:fs";

const hasSources =
  fs.existsSync("tsconfig.json") && fs.existsSync("skills/uzbekify/src/cli.ts");

if (!hasSources) {
  process.exit(0);
}

execSync("npm run build", { stdio: "inherit" });
