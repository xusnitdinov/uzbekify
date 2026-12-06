#!/usr/bin/env node
/**
 * Build the CLI before npm packs a git install.
 *
 * Global git installs run prepare before bin links exist, so `tsc` is not
 * on PATH yet. Invoke TypeScript's JS entry with node. If devDependencies
 * were not installed into this checkout, install them first with scripts
 * ignored so this file does not run again. The packed tarball has no
 * TypeScript sources; prepare runs again there and exits.
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const hasSources =
  fs.existsSync("tsconfig.json") && fs.existsSync("skills/uzbekify/src/cli.ts");

if (!hasSources) {
  process.exit(0);
}

function localEnv() {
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
  return env;
}

const tscJs = path.join("node_modules", "typescript", "lib", "tsc.js");
if (!fs.existsSync(tscJs)) {
  const env = localEnv();
  const install = spawnSync("npm", ["ci", "--ignore-scripts", "--include=dev"], {
    stdio: "inherit",
    env,
  });
  if (install.status !== 0) process.exit(install.status ?? 1);
}

const compile = spawnSync(process.execPath, [tscJs, "-p", "tsconfig.json"], {
  stdio: "inherit",
});
if (compile.status !== 0) process.exit(compile.status ?? 1);

fs.cpSync("skills/uzbekify/src/data", "dist/data", { recursive: true });
