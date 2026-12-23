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

const todoLabel = "TODO-待核实";
const verifiedLabel = "已核验（官方公开资料）";
const masterPath = path.join(siteDir, "data", "county-master.json");
assert.ok(fs.existsSync(masterPath), "Missing canonical master: outputs/data/county-master.json");
const master = JSON.parse(fs.readFileSync(masterPath, "utf8"));
assert.equal(master.meta.singleSourceOfTruth, "outputs/data/county-master.json");
assert.equal(master.meta.todoLabel, todoLabel);
assert.equal(master.meta.disclaimer, "免责声明：仅供研究参考，以官方发布为准。");
assert.ok(master.meta.updatedAt, "Master data must expose updatedAt");
assert.ok(master.dataGovernance?.sources?.length >= 3, "Master data must register its sources");
const sourceIds = new Set(master.dataGovernance.sources.map((source) => source.id));
const categoryIds = ["rd", "testing", "logistics", "supplyChain", "finance", "software", "consulting", "hr", "brand", "green", "legal"];
assert.deepEqual(master.serviceCategories.map((category) => category.id), categoryIds, "Service category taxonomy must contain the 11 approved categories");
const categoryUsage = Object.fromEntries(categoryIds.map((id) => [id, 0]));
const priorityUsage = { A: 0, B: 0, C: 0 };
assert.ok(Array.isArray(master.externalSolutions) && master.externalSolutions.length >= 20, "Master must include an external product/solution library");
const solutionIds = new Set(master.externalSolutions.map((solution) => solution.id));
assert.equal(solutionIds.size, master.externalSolutions.length, "External solution ids must be unique");
const solutionUsage = Object.fromEntries(master.externalSolutions.map((solution) => [solution.id, 0]));
for (const solution of master.externalSolutions) {
  assert.ok(categoryIds.includes(solution.categoryId), `External solution ${solution.id} has unknown category`);
  for (const field of ["name", "shortName", "productForm", "providerProfile", "gannanFit", "deliveryModel", "evidenceStatus"]) {
    assert.ok(solution[field], `External solution ${solution.id} is missing ${field}`);
  }
  assert.ok(solution.localizationNeeds?.length >= 2, `External solution ${solution.id} needs localization gaps`);
  assert.ok(solution.requirements?.length >= 2, `External solution ${solution.id} needs deployment requirements`);
}
let mappedOpportunityCount = 0;
for (const county of master.counties) {
  for (const field of ["leadIndustry", "characteristicIndustries", "parks", "representativeEntities", "keyMetrics", "sources", "narrativeEvidence"]) {
    assert.ok(county[field] && (!Array.isArray(county[field]) || county[field].length > 0), `${county.id} is missing master field ${field}`);
  }
  assert.ok([todoLabel, verifiedLabel].includes(county.parks[0].verificationStatus), `${county.id} park status must be TODO or verified`);
  assert.ok([todoLabel, verifiedLabel].includes(county.representativeEntities[0].verificationStatus), `${county.id} entity status must be TODO or verified`);
  const metricIds = county.keyMetrics.map((metric) => metric.id);
  assert.deepEqual(metricIds, ["gdp", "industrialAddedValue", "aboveScaleIndustrialGrowth", "scale", "industrialStructure", "enterpriseCount", "parkCount"], `${county.id} key metric schema is incomplete`);
  for (const metric of county.keyMetrics) {
    assert.ok(sourceIds.has(metric.sourceId), `${county.id} / ${metric.id} references unknown source ${metric.sourceId}`);
    assert.ok(metric.periodYear && metric.scope && metric.verificationStatus, `${county.id} / ${metric.id} needs periodYear, scope and verificationStatus`);
    assert.ok([todoLabel, verifiedLabel].includes(metric.verificationStatus), `${county.id} / ${metric.id} has invalid verificationStatus`);
    if (metric.verificationStatus === todoLabel) {
      if (metric.value === null) assert.equal(metric.display, todoLabel, `${county.id} / ${metric.id} missing values must display TODO-待核实`);
      else assert.ok(metric.sourceId === "supplied-material" && metric.note.includes(todoLabel), `${county.id} / ${metric.id} numeric value needs supplied-material trace and TODO clarification`);
    } else {
      assert.ok(metric.sourceId.startsWith("official-"), `${county.id} / ${metric.id} verified metric must reference an official source`);
      assert.match(metric.sourceUrl || "", /^https?:\/\//, `${county.id} / ${metric.id} verified metric needs official URL`);
      assert.match(metric.periodYear, /^20\d{2}年$/, `${county.id} / ${metric.id} verified metric needs a period year`);
      assert.ok(metric.value !== null && metric.value !== undefined, `${county.id} / ${metric.id} verified metric needs a value`);
      assert.ok(metric.scope && metric.scope !== todoLabel && metric.note && !metric.note.startsWith(todoLabel), `${county.id} / ${metric.id} verified metric needs scope and note`);
    }
  }
  assert.equal(county.narrativeEvidence.verificationStatus, todoLabel, `${county.id} narrative numbers need TODO status`);
  for (const opportunity of county.opportunities) {
    assert.ok(categoryUsage[opportunity.primaryServiceCategory] !== undefined, `${opportunity.id} is missing a valid primary service category`);
    assert.ok(opportunity.serviceCategories.includes(opportunity.primaryServiceCategory), `${opportunity.id} primary category must be included in serviceCategories`);
    assert.ok(opportunity.serviceCategories.length >= 1 && opportunity.serviceCategories.length <= 4, `${opportunity.id} should have 1–4 service categories`);
    for (const category of opportunity.serviceCategories) {
      assert.ok(categoryUsage[category] !== undefined, `${opportunity.id} references unknown service category ${category}`);
      categoryUsage[category] += 1;
    }
    assert.ok(["A", "B", "C"].includes(opportunity.priority), `${opportunity.id} has invalid recalibrated priority`);
    assert.ok(opportunity.priorityRationale, `${opportunity.id} needs priority rationale`);
    assert.ok(opportunity.solutionIds?.length >= 1 && opportunity.solutionIds.length <= 3, `${opportunity.id} must match 1–3 external solutions`);
    assert.equal(opportunity.primarySolutionId, opportunity.solutionIds[0], `${opportunity.id} primary solution must be first in solutionIds`);
    for (const id of opportunity.solutionIds) {
      assert.ok(solutionIds.has(id), `${opportunity.id} references unknown external solution ${id}`);
      solutionUsage[id] += 1;
    }
    mappedOpportunityCount += 1;
    priorityUsage[opportunity.priority] += 1;
  }
}
for (const [id, count] of Object.entries(solutionUsage)) assert.ok(count > 0, `External solution ${id} is not matched to any Ganzhou opportunity`);
assert.equal(mappedOpportunityCount, 60, "All 60 opportunities must be matched to external products/solutions");
for (const [category, count] of Object.entries(categoryUsage)) assert.ok(count > 0, `No opportunity is tagged with service category ${category}`);
assert.ok(priorityUsage.A < priorityUsage.B && priorityUsage.A <= 20 && priorityUsage.C >= 10, `Priority distribution is not discriminating enough: ${JSON.stringify(priorityUsage)}`);

const indexHtml = fs.readFileSync(path.join(siteDir, "index.html"), "utf8");
for (const asset of ["styles.css", "data.js", "app.js"]) {
  assert.ok(indexHtml.includes(`./${asset}`), `index.html must reference ./${asset}`);
  assert.ok(fs.existsSync(path.join(siteDir, asset)), `Missing site asset: ${asset}`);
}
assert.ok(!/<script[^>]+src=["']https?:/i.test(indexHtml), "The site must not depend on remote scripts");
assert.ok(!/<link[^>]+href=["']https?:[^"']+\.css/i.test(indexHtml), "The site must not depend on remote stylesheets");
for (const seoSignal of [
  'rel="canonical"', 'property="og:title"', 'property="og:image"', 'name="twitter:card"',
  'application/ld+json', 'name="data-updated"', 'id="globalDataDisclosure"'
]) assert.ok(indexHtml.includes(seoSignal), `index.html is missing SEO/disclosure signal: ${seoSignal}`);
for (const staticFile of ["robots.txt", "sitemap.xml", "assets/og-cover.png"]) {
  assert.ok(fs.existsSync(path.join(siteDir, staticFile)), `Missing static SEO asset: ${staticFile}`);
}
const mapDataPath = path.join(siteDir, "data", "ganzhou-map-data.json");
const mapGeoPath = path.join(siteDir, "data", "ganzhou-map.geojson");
const echartsPath = path.join(siteDir, "vendor", "echarts.min.js");
for (const file of [mapDataPath, mapGeoPath, echartsPath]) {
  assert.ok(fs.existsSync(file), `Missing industry-map asset: ${path.relative(siteDir, file)}`);
}

const mapData = JSON.parse(fs.readFileSync(mapDataPath, "utf8"));
const mapGeo = JSON.parse(fs.readFileSync(mapGeoPath, "utf8"));
assert.ok(mapData.meta.geojson?.projection?.includes("TODO-待核实") || !/GCJ-02/.test(mapData.meta.geojson?.projection || ""), "Map projection must not claim an unverified coordinate reference system");
const echartsSource = fs.readFileSync(echartsPath, "utf8");
assert.ok(echartsSource.length > 500_000, "ECharts bundle looks incomplete");
assert.ok(echartsSource.includes("Apache Software Foundation"), "ECharts license header is missing");
assert.equal(mapGeo.type, "FeatureCollection", "GeoJSON must be a FeatureCollection");
assert.equal(mapGeo.features.length, 18, "Standard Ganzhou GeoJSON must contain 18 administrative units");
assert.equal(mapData.counties.length, 20, "Industry map must contain 20 observation units");
assert.equal(mapData.counties.filter((county) => county.geometryMode === "boundary").length, 18, "Industry map must use 18 boundaries");
assert.equal(mapData.counties.filter((county) => county.geometryMode === "point").length, 2, "Industry map must use 2 point overlays");

const expectedMapNames = new Set([
  "章贡区", "南康区", "赣县区", "信丰县", "大余县", "上犹县", "崇义县", "安远县",
  "龙南市", "全南县", "定南县", "宁都县", "于都县", "兴国县", "会昌县", "寻乌县",
  "石城县", "瑞金市", "蓉江新区", "赣州经开区"
]);
const mapCountyNames = new Set(mapData.counties.map((county) => county.name));
assert.equal(mapCountyNames.size, 20, "Industry map county names must be unique");
for (const name of expectedMapNames) assert.ok(mapCountyNames.has(name), `Industry map is missing ${name}`);

const allowedMapFilters = new Set(mapData.industryFilters.map((filter) => filter.id));
const allowedMapClusters = new Set(mapData.clusterGroups.map((group) => group.id));
const allowedTracks = new Set(mapData.serviceTracks.map((track) => track.id));
assert.equal(mapData.clusterGroups.length, 4, "Industry map must expose four existing industry clusters");
assert.deepEqual(
  mapData.clusterGroups.map((group) => group.name),
  ["传统产业集群", "电子信息与装备制造", "稀金新材料与生物医药", "特色产业与共性需求"],
  "Industry map cluster names or order do not match the existing four-cluster taxonomy"
);
const mapCountyIds = new Set();
for (const county of mapData.counties) {
  assert.ok(!mapCountyIds.has(county.id), `Duplicate industry-map county id: ${county.id}`);
  mapCountyIds.add(county.id);
  for (const field of [
    "name", "leadIndustry", "industryStatus", "fifteenthFive", "summary", "role",
    "representativeEntitiesNote", "chainLinks", "serviceOpportunities", "metrics", "structureSample"
  ]) {
    assert.ok(county[field] !== undefined && county[field] !== "", `${county.id} is missing map field ${field}`);
  }
  assert.ok(allowedMapClusters.has(county.group), `${county.id} references an unknown industry cluster ${county.group}`);
  assert.ok(county.industryIds.length > 0, `${county.id} must map to at least one industry filter`);
  for (const filterId of county.industryIds) assert.ok(allowedMapFilters.has(filterId), `${county.id} has unknown filter ${filterId}`);
  assert.equal(county.serviceOpportunities.length, 3, `${county.id} must expose 3 service opportunities on the map`);
  for (const opportunity of county.serviceOpportunities) {
    assert.ok(allowedTracks.has(opportunity.track), `${opportunity.id} has an invalid map service track`);
    assert.ok(["A", "B", "C"].includes(opportunity.priority), `${opportunity.id} has an invalid map priority`);
    for (const field of ["name", "headline", "payer", "offer", "validation"]) {
      assert.ok(opportunity[field], `${opportunity.id} is missing map opportunity field ${field}`);
    }
  }
  assert.equal(county.geometryMode, county.name === "蓉江新区" || county.name === "赣州经开区" ? "point" : "boundary");
  assert.ok(Array.isArray(county.coordinates) && county.coordinates.length === 2, `${county.id} needs coordinates`);
  if (county.geometryMode === "point") {
    assert.equal(county.mapFeatureName, null, `${county.id} must not claim a standard GeoJSON boundary`);
    assert.ok(county.coordinateNote.includes("示意"), `${county.id} point overlay must be marked as indicative`);
  } else {
    assert.ok(county.adcode && county.mapFeatureName, `${county.id} is missing boundary metadata`);
  }
  assert.equal(county.structureSample.status, "示例数据", `${county.id} industry structure must be marked as sample data`);
  assert.equal(county.structureSample.items.reduce((sum, item) => sum + item.value, 0), 100, `${county.id} sample structure must sum to 100`);
  for (const metricKey of ["scale", "enterprise"]) {
    const metric = county.metrics[metricKey];
    assert.ok(metric && metric.label && metric.display && metric.status, `${county.id} has an incomplete ${metricKey} metric`);
    assert.ok([todoLabel, verifiedLabel].includes(metric.verificationStatus), `${county.id} / ${metricKey} has invalid verification status`);
    if (metric.value === null) assert.equal(metric.status, todoLabel, `${county.id} missing ${metricKey} must be marked TODO-待核实`);
    if (metric.verificationStatus === verifiedLabel) {
      assert.match(metric.sourceUrl || "", /^https?:\/\//, `${county.id} / ${metricKey} verified map metric needs official URL`);
      assert.match(metric.periodYear, /^20\d{2}年$/, `${county.id} / ${metricKey} verified map metric needs period year`);
    }
  }
}

const geoFeatureNames = new Set(mapGeo.features.map((feature) => feature.properties.name));
const boundaryFeatureNames = new Set(mapData.counties.filter((county) => county.geometryMode === "boundary").map((county) => county.mapFeatureName));
assert.deepEqual([...boundaryFeatureNames].sort(), [...geoFeatureNames].sort(), "Map boundary data and GeoJSON feature names must match exactly");
for (const functionalZone of ["蓉江新区", "赣州经开区"]) {
  assert.ok(!geoFeatureNames.has(functionalZone), `${functionalZone} must not be fabricated as a GeoJSON boundary`);
}

const aiDataPath = path.join(siteDir, "data", "ai-services-data.json");
assert.ok(fs.existsSync(aiDataPath), "Missing AI+生产性服务 JSON");
const aiData = JSON.parse(fs.readFileSync(aiDataPath, "utf8"));
const expectedAiIds = ["vision", "process", "scheduling", "maintenance", "supply-chain", "infrastructure"];
assert.equal(aiData.pages.length, 6, "AI+生产性服务 must contain exactly 6 secondary pages");
assert.deepEqual(aiData.pages.map((page) => page.id), expectedAiIds, "AI secondary page ids or order are incorrect");
const aiCountyIds = new Set(mapData.counties.map((county) => county.id));
let aiUseCaseCount = 0;
let aiOfferCount = 0;
let aiQuoteCount = 0;
for (const page of aiData.pages) {
  for (const field of ["index", "navTitle", "shortTitle", "kicker", "title", "thesis", "anchors"]) {
    assert.ok(page[field] && (!Array.isArray(page[field]) || page[field].length > 0), `${page.id} is missing ${field}`);
  }
  assert.ok(page.what && page.where && page.offers && page.policy, `${page.id} must have four independent content blocks`);
  assert.ok(page.what.lead && page.what.scopeIn && page.what.scopeOut, `${page.id} what block is incomplete`);
  assert.ok(page.what.deliverables.length >= 4, `${page.id} must list at least 4 deliverables`);
  assert.ok(page.where.cases.length >= 4, `${page.id} must list at least 4 specific county/platform use cases`);
  for (const item of page.where.cases) {
    assert.ok(aiCountyIds.has(item.countyId), `${page.id} use case references unknown county id ${item.countyId}`);
    for (const field of ["countyName", "group", "industry", "title", "scenario", "existingBase", "status", "sceneList"]) {
      assert.ok(item[field] && (!Array.isArray(item[field]) || item[field].length > 0), `${page.id} use case is missing ${field}`);
    }
    assert.ok(item.sceneList.length >= 3, `${page.id} / ${item.countyName} needs a concrete scene list`);
    assert.ok(/待核验|待访谈|场景清单|待补充|平台场景/.test(item.status), `${page.id} / ${item.countyName} must label verification status`);
    aiUseCaseCount += 1;
  }
  assert.ok(page.offers.items.length >= 3, `${page.id} must list at least 3 service provider opportunities`);
  for (const offer of page.offers.items) {
    for (const field of ["priority", "name", "productForm", "payer", "payLogic", "entry", "moat", "kpi"]) {
      assert.ok(offer[field], `${page.id} offer is missing ${field}`);
    }
    assert.ok(["A", "B", "C"].includes(offer.priority), `${page.id} offer has invalid priority`);
    assert.ok(offer.payLogic.length >= 18, `${page.id} offer pay logic is too generic`);
    aiOfferCount += 1;
  }
  assert.ok(page.policy.quotes.length >= 2, `${page.id} must include policy quotes`);
  for (const quote of page.policy.quotes) {
    assert.ok(quote.source && quote.quote && quote.status, `${page.id} policy quote must keep source and verification status`);
    if (quote.status.includes("已核验")) {
      assert.match(quote.url || "", /^https?:\/\//, `${page.id} verified quote needs an official URL`);
      assert.ok(quote.publishedAt, `${page.id} verified quote needs a publication date`);
    } else {
      assert.ok(quote.status.includes("待核对"), `${page.id} unverified quote must retain TODO wording`);
    }
    aiQuoteCount += 1;
  }
  assert.ok(page.policy.translations.length >= 2, `${page.id} must translate policy into business implications`);
  assert.ok(page.policy.boundary && page.policy.boundary.length > 20, `${page.id} must state policy boundary`);
  assert.ok(!JSON.stringify(page).includes("赋能千行百业"), `${page.id} contains generic AI copy`);
}

const summary = {
  observationUnits: data.counties.length,
  groups: Object.fromEntries(Object.entries(data.groups).map(([id, group]) => [id, group.counties.length])),
  opportunities: opportunityIds.size,
  matrixNodes: matrixIds.size,
  industryMap: {
    observationUnits: mapData.counties.length,
    geojsonBoundaries: mapGeo.features.length,
    pointOverlays: mapData.counties.filter((county) => county.geometryMode === "point").length,
    industryFilters: mapData.industryFilters.length,
    industryClusters: Object.fromEntries(mapData.clusterGroups.map((group) => [group.id, mapData.counties.filter((county) => county.group === group.id).length])),
    serviceOpportunities: mapData.counties.reduce((sum, county) => sum + county.serviceOpportunities.length, 0),
    echartsBytes: Buffer.byteLength(echartsSource)
  },
  aiProducerServices: {
    pages: aiData.pages.length,
    pageIds: aiData.pages.map((page) => page.id),
    useCases: aiUseCaseCount,
    serviceOffers: aiOfferCount,
    policyQuotes: aiQuoteCount
  },
  masterData: {
    sourceOfTruth: "outputs/data/county-master.json",
    updatedAt: master.meta.updatedAt,
    keyMetricsPerCounty: 7,
    verifiedMetricSlots: master.counties.reduce((sum, county) => sum + county.keyMetrics.filter((metric) => metric.verificationStatus === verifiedLabel).length, 0),
    todoMetricSlots: master.counties.reduce((sum, county) => sum + county.keyMetrics.filter((metric) => metric.verificationStatus === todoLabel).length, 0),
    officialSources: master.dataGovernance.sources.filter((source) => source.id.startsWith("official-")).length,
    externalSolutions: master.externalSolutions.length,
    mappedOpportunities: mappedOpportunityCount,
    serviceCategories: categoryUsage,
    priorityDistribution: priorityUsage
  },
  status: "ok"
};

console.log(JSON.stringify(summary, null, 2));
