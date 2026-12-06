#!/usr/bin/env node
/**
 * Build the CLI before npm packs a git install.
 *
 * `npm install -g github:...` runs this with a global prefix and without
 * the package's devDependencies on PATH, so `tsc` is missing. When the
 * TypeScript sources are here and typescript is not installed yet, install
 * them into this checkout (scripts ignored, so this does not recurse), then
 * build. The packed tarball has no sources, and npm runs prepare again
 * after install, so that second run exits immediately.
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const hasSources =
  fs.existsSync("tsconfig.json") && fs.existsSync("skills/uzbekify/src/cli.ts");

if (!hasSources) {
  process.exit(0);
}

const env = { ...process.env };
for (const key of Object.keys(env)) {
  const lower = key.toLowerCase();
  if (
    lower === "npm_config_global" ||
    lower === "npm_config_prefix" ||
    lower === "npm_config_production" ||
    lower === "npm_config_omit" ||
    lower === "npm_config_only"
  ) {
    delete env[key];
  }
}
if (env.NODE_ENV === "production") delete env.NODE_ENV;

function run(args) {
  const result = spawnSync("npm", args, { stdio: "inherit", env });
  if (result.status !== 0) process.exit(result.status ?? 1);
}

const tscPkg = path.join("node_modules", "typescript", "package.json");
if (!fs.existsSync(tscPkg)) {
  run(["ci", "--ignore-scripts", "--include=dev"]);
}

run(["run", "build"]);
