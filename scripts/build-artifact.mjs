#!/usr/bin/env node
/**
 * Builds a deterministic sample release bundle into dist/artifact/.
 * Produces identical bytes on Linux, macOS, and Windows (UTF-8 LF, fixed metadata).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.resolve(REPO_ROOT, process.argv[2] || "dist/artifact");

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

const widgetSrc = fs
  .readFileSync(path.join(REPO_ROOT, "src", "widget.mjs"), "utf8")
  .replace(/\r\n/g, "\n");
fs.writeFileSync(path.join(outDir, "widget.mjs"), Buffer.from(widgetSrc, "utf8"));

const metadata = {
  package: "demo-calc-widget",
  version: "1.0.0",
  runtime: "node>=22",
  deterministic_build: true,
};
fs.writeFileSync(
  path.join(outDir, "build-metadata.json"),
  Buffer.from(`${JSON.stringify(metadata, null, 2)}\n`, "utf8"),
);

console.log(`Built deterministic sample artifact at ${outDir}`);
