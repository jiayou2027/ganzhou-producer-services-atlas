import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dataDir = path.join(root, "outputs", "data");
const checkOnly = process.argv.includes("--check");

const assets = [
  {
    source: path.join(dataDir, "ganzhou-map-data.json"),
    target: path.join(dataDir, "ganzhou-map-data.fallback.js"),
    global: "__ATLAS_MAP_DATA__"
  },
  {
    source: path.join(dataDir, "ganzhou-map.geojson"),
    target: path.join(dataDir, "ganzhou-map-geojson.fallback.js"),
    global: "__ATLAS_MAP_GEOJSON__"
  },
  {
    source: path.join(dataDir, "ai-services-data.json"),
    target: path.join(dataDir, "ai-services-data.fallback.js"),
    global: "__ATLAS_AI_DATA__"
  }
];

for (const asset of assets) {
  const raw = fs.readFileSync(asset.source, "utf8");
  const parsed = JSON.parse(raw);
  const bundled = `/* Auto-generated from ${path.basename(asset.source)} for file:// compatibility. Do not edit by hand. */\nwindow.${asset.global} = ${JSON.stringify(parsed)};\n`;

  if (checkOnly) {
    if (!fs.existsSync(asset.target)) throw new Error(`Missing fallback: ${path.basename(asset.target)}`);
    const existing = fs.readFileSync(asset.target, "utf8");
    if (existing !== bundled) {
      throw new Error(`${path.basename(asset.target)} is out of sync. Run: npm run sync:map`);
    }
    console.log(`ok ${path.basename(asset.target)}`);
  } else {
    fs.writeFileSync(asset.target, bundled, "utf8");
    console.log(`generated ${path.basename(asset.target)} (${Buffer.byteLength(bundled)} bytes)`);
  }
}
