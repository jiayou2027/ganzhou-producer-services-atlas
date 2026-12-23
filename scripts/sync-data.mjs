import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const masterPath = path.join(root, "outputs", "data", "county-master.json");
const dataJsPath = path.join(root, "outputs", "data.js");
const mapJsonPath = path.join(root, "outputs", "data", "ganzhou-map-data.json");
const checkOnly = process.argv.includes("--check");
const master = JSON.parse(fs.readFileSync(masterPath, "utf8"));

const atlas = {
  schemaVersion: master.schemaVersion,
  meta: master.meta,
  dataGovernance: master.dataGovernance,
  serviceCategories: master.serviceCategories,
  externalSolutions: master.externalSolutions,
  industryFilters: master.mapAtlas.industryFilters,
  groups: master.groups,
  tracks: master.tracks,
  priorities: master.priorities,
  policy: master.policy,
  gaps: master.gaps,
  methodology: master.methodology,
  matrix: master.matrix,
  counties: master.counties.map(({ map, ...county }) => ({
    ...county,
    mapIndustryIds: map.industryIds,
    mapGeometryMode: map.geometryMode,
    mapCoordinates: map.coordinates
  }))
};

const dataJs = `/* AUTO-GENERATED from outputs/data/county-master.json. Do not edit directly. Run: npm run sync:data */\nwindow.ATLAS_DATA = ${JSON.stringify(atlas, null, 2)};\n`;

function mapMetric(metric) {
  const visualStatus = metric.value === null
    ? master.dataGovernance.todoLabel
    : metric.originStatus || "材料口径";
  return {
    id: metric.id,
    label: metric.label,
    display: metric.display,
    value: metric.value,
    unit: metric.unit,
    scope: metric.scope,
    status: visualStatus,
    note: metric.note,
    periodYear: metric.periodYear,
    sourceId: metric.sourceId,
    sourceTitle: metric.sourceTitle,
    sourcePublisher: metric.sourcePublisher,
    sourceUrl: metric.sourceUrl,
    sourcePublishedAt: metric.sourcePublishedAt,
    sourceAccessedAt: metric.sourceAccessedAt,
    verificationStatus: metric.verificationStatus
  };
}

const mapAtlas = master.mapAtlas;
const mapData = {
  meta: mapAtlas.meta,
  industryFilters: mapAtlas.industryFilters,
  clusterGroups: mapAtlas.clusterGroups,
  cityOverview: mapAtlas.cityOverview,
  serviceTracks: mapAtlas.serviceTracks,
  priorities: mapAtlas.priorities,
  counties: master.counties.map((county) => {
    const { map, keyMetrics, ...identity } = county;
    const scale = mapMetric(keyMetrics.find((metric) => metric.id === map.keyMetricIds.scale));
    const enterprise = mapMetric(keyMetrics.find((metric) => metric.id === map.keyMetricIds.enterprise));
    return {
      ...map,
      group: county.group,
      groupName: mapAtlas.clusterGroups.find((group) => group.id === county.group)?.name || map.groupName,
      id: county.id,
      name: county.name,
      shortName: county.shortName,
      role: county.role,
      representativeEnterprises: county.representativeEntities
        .filter((entity) => entity.name !== master.dataGovernance.todoLabel)
        .map((entity) => entity.name),
      representativeEntitiesNote: `${master.dataGovernance.todoLabel}：${county.representativeEntitiesNote}`,
      representativeEntities: county.representativeEntities,
      serviceOpportunities: county.opportunities.map((opportunity) => ({
        id: opportunity.id,
        name: opportunity.name,
        track: opportunity.track,
        trackName: mapAtlas.serviceTracks.find((track) => track.id === opportunity.track)?.name || opportunity.track,
        priority: opportunity.priority,
        headline: opportunity.headline,
        why: opportunity.why,
        payer: opportunity.payer,
        offer: opportunity.offer,
        model: opportunity.model,
        validation: opportunity.validation,
        serviceCategories: opportunity.serviceCategories,
        primaryServiceCategory: opportunity.primaryServiceCategory,
        solutionIds: opportunity.solutionIds,
        primarySolutionId: opportunity.primarySolutionId
      })),
      metrics: {
        scale,
        enterprise,
        signals: county.signals.map((signal) => ({
          ...signal,
          verificationStatus: signal.kind === "direction" ? "方向初筛 · TODO-待核实" : master.dataGovernance.todoLabel,
          note: signal.kind === "direction" ? signal.note : `${signal.note} · ${master.dataGovernance.todoLabel}`
        }))
      },
      todoLabel: master.dataGovernance.todoLabel
    };
  })
};

const mapJson = JSON.stringify(mapData, null, 2) + "\n";

if (checkOnly) {
  const currentData = fs.readFileSync(dataJsPath, "utf8");
  const currentMap = fs.readFileSync(mapJsonPath, "utf8");
  if (currentData !== dataJs) throw new Error("outputs/data.js is out of sync. Run: npm run sync:data");
  if (currentMap !== mapJson) throw new Error("outputs/data/ganzhou-map-data.json is out of sync. Run: npm run sync:data");
  console.log(`ok outputs/data.js (${Buffer.byteLength(dataJs)} bytes)`);
  console.log(`ok outputs/data/ganzhou-map-data.json (${Buffer.byteLength(mapJson)} bytes)`);
} else {
  fs.writeFileSync(dataJsPath, dataJs, "utf8");
  fs.writeFileSync(mapJsonPath, mapJson, "utf8");
  console.log(`generated outputs/data.js (${Buffer.byteLength(dataJs)} bytes)`);
  console.log(`generated outputs/data/ganzhou-map-data.json (${Buffer.byteLength(mapJson)} bytes)`);
}
