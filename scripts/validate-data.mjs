import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const siteDir = path.join(root, "outputs");
const dataPath = path.join(siteDir, "data.js");
const dataSource = fs.readFileSync(dataPath, "utf8");
const context = { window: {} };

vm.createContext(context);
vm.runInContext(dataSource, context, { filename: "outputs/data.js" });

const data = context.window.ATLAS_DATA;
assert.ok(data, "ATLAS_DATA must be exported to window");

assert.equal(data.counties.length, 20, "The atlas must contain 20 observation units");
assert.equal(data.matrix.length, 29, "The opportunity matrix must contain 29 nodes");

const countyIds = new Set();
const opportunityIds = new Set();
const matrixIds = new Set();
const requiredCountyFields = [
  "id", "name", "shortName", "code", "group", "role", "title", "tagline",
  "baseline", "contradiction", "industries", "signals", "coordinate",
  "opportunities", "roadmap", "risks"
];
const requiredOpportunityFields = [
  "id", "name", "track", "priority", "headline", "why", "payer",
  "offer", "model", "moat", "validation", "kpi"
];
const allowedKinds = new Set(["material", "target", "direction"]);

for (const [groupId, group] of Object.entries(data.groups)) {
  assert.ok(group.name && group.color, `Group ${groupId} is missing display metadata`);
}

for (const county of data.counties) {
  assert.ok(!countyIds.has(county.id), `Duplicate county id: ${county.id}`);
  countyIds.add(county.id);

  for (const field of requiredCountyFields) {
    assert.ok(county[field] !== undefined && county[field] !== "", `${county.id} is missing ${field}`);
  }

  assert.ok(data.groups[county.group], `${county.id} references an unknown group`);
  assert.ok(data.groups[county.group].counties.includes(county.id), `${county.id} is not listed in its group`);
  assert.equal(county.opportunities.length, 3, `${county.id} must have exactly 3 opportunities`);
  assert.equal(county.roadmap.length, 3, `${county.id} must have exactly 3 roadmap steps`);
  assert.equal(county.risks.length, 2, `${county.id} must have exactly 2 risk checks`);
  assert.ok(county.signals.length >= 3, `${county.id} must have at least 3 signals`);
  assert.ok(county.coordinate.x >= 0 && county.coordinate.x <= 100, `${county.id} coordinate.x is out of range`);
  assert.ok(county.coordinate.y >= 0 && county.coordinate.y <= 100, `${county.id} coordinate.y is out of range`);

  for (const signal of county.signals) {
    assert.ok(allowedKinds.has(signal.kind), `${county.id} has an unknown signal kind: ${signal.kind}`);
    assert.ok(signal.value && signal.label && signal.note, `${county.id} has an incomplete signal`);
  }

  for (const opportunity of county.opportunities) {
    assert.ok(!opportunityIds.has(opportunity.id), `Duplicate opportunity id: ${opportunity.id}`);
    opportunityIds.add(opportunity.id);
    assert.ok(data.tracks[opportunity.track], `${opportunity.id} references an unknown track`);
    assert.ok(data.priorities[opportunity.priority], `${opportunity.id} references an unknown priority`);

    for (const field of requiredOpportunityFields) {
      assert.ok(opportunity[field] !== undefined && opportunity[field] !== "", `${opportunity.id} is missing ${field}`);
    }
  }
}

for (const group of Object.values(data.groups)) {
  for (const countyId of group.counties) {
    assert.ok(countyIds.has(countyId), `Group references unknown county: ${countyId}`);
  }
}

for (const item of data.matrix) {
  assert.ok(!matrixIds.has(item.id), `Duplicate matrix id: ${item.id}`);
  matrixIds.add(item.id);
  assert.ok(countyIds.has(item.county), `Matrix item ${item.id} references an unknown county`);
  assert.ok(data.tracks[item.track], `Matrix item ${item.id} references an unknown track`);
  assert.ok(item.x >= 0 && item.x <= 100 && item.y >= 0 && item.y <= 100, `Matrix item ${item.id} is out of range`);
}

const indexHtml = fs.readFileSync(path.join(siteDir, "index.html"), "utf8");
for (const asset of ["styles.css", "data.js", "app.js"]) {
  assert.ok(indexHtml.includes(`./${asset}`), `index.html must reference ./${asset}`);
  assert.ok(fs.existsSync(path.join(siteDir, asset)), `Missing site asset: ${asset}`);
}
assert.ok(!/<script[^>]+src=["']https?:/i.test(indexHtml), "The site must not depend on remote scripts");
assert.ok(!/<link[^>]+href=["']https?:[^"']+\.css/i.test(indexHtml), "The site must not depend on remote stylesheets");

const summary = {
  observationUnits: data.counties.length,
  groups: Object.fromEntries(Object.entries(data.groups).map(([id, group]) => [id, group.counties.length])),
  opportunities: opportunityIds.size,
  matrixNodes: matrixIds.size,
  status: "ok"
};

console.log(JSON.stringify(summary, null, 2));
