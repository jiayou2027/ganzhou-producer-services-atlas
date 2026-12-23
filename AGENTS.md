# Codex Repository Guide

## Purpose

This repository publishes a static, offline-capable industrial research atlas for Ganzhou's 20 county-level observation units. The deployable website lives in `outputs/`.

## Ground Rules

- Keep the site dependency-free: plain HTML, CSS, and JavaScript. Do not add a framework or build step unless the task explicitly requires it.
- `outputs/data/county-master.json` is the single source of truth for county facts, metrics, evidence, parks, entities, opportunities, service categories, and priorities. Generate `outputs/data.js` and `outputs/data/ganzhou-map-data.json` with `npm run sync:data`; never hand-edit generated outputs.
- Treat `outputs/index.html`, `outputs/styles.css`, `outputs/data.js`, and `outputs/app.js` as the production site.
- Preserve hash routing (`#/county/<id>`) so the site works on GitHub Pages and from the local filesystem.
- The investor map “赣南地图” lives at `#/map` and `#/map/<county-id>`; preserve its four-cluster coloring, ECharts + GeoJSON linkage, and breadcrumb reset.
- “AI+生产性服务” is a dropdown with six secondary routes `#/ai/<id>`; each JSON page must keep four independently editable blocks: `what`, `where`, `offers`, `policy`.
- Keep AI content specific to county + process + payer + payment logic. Do not add generic “AI赋能千行百业” copy, fabricated deployments, or invented policy clauses. After editing `outputs/data/ai-services-data.json`, run `npm run sync:data`.
- Standard GeoJSON contains 18 administrative units. Never invent polygon boundaries for 蓉江新区 or 赣州经开区; keep them as clickable point overlays.
- Keep `outputs/data/ganzhou-map-data.json` and `outputs/data/ganzhou-map.geojson` as the canonical map inputs. After editing either, run `npm run sync:map` so `file://` fallbacks stay identical.
- Do not blur evidence labels:
  - `材料口径` and `规划目标`: supplied material, not independently verified.
  - `方向初筛`: directional industry screening, with no unverified numeric claims.
  - `编辑研判`: service opportunities, coordinates, priorities, and validation steps.
- Do not invent enterprise counts, revenue, policy targets, or source citations. If new facts are added, include a verifiable source and access date.
- Every numeric key metric must carry `sourceId`, `sourceTitle`, `periodYear`, `scope`, and `verificationStatus`; unverified facts use the literal `TODO-待核实`.
- Verified metrics must reference a registered `official-*` source with an official URL, publication date, period year, and no fabricated/estimated value. Mixed-year comparisons (e.g. 2024 vs 2025 bulletins) must be disclosed in the UI and notes.
- Opportunities must carry `serviceCategories`, `primaryServiceCategory`, `priority`, and `priorityRationale`. Keep the 11-category taxonomy synchronized with `master.serviceCategories`.
- Every opportunity must match 1–3 product/solution types from `master.externalSolutions` via `solutionIds` and `primarySolutionId`. Do not assume external providers already have Ganzhou sales or delivery teams; show the local business-development, adaptation, integration, and delivery gaps explicitly.
- External solutions are product-type/provider-profile hypotheses, not endorsements of named vendors. Add a vendor only after verifying its identity, product, case, pricing basis, and delivery capability.
- Keep the 20-unit convention explicit: 18 administrative counties/districts plus Ganzhou Economic and Technological Development Zone and Rongjiang New Area.
- Preserve responsive behavior at desktop and mobile widths and keep interactive controls keyboard accessible.

## Change Workflow

1. Edit data in `outputs/data.js` and rendering/interactions in `outputs/app.js`.
2. Run `npm run validate` (or `npm.cmd run validate` in restricted PowerShell environments).
3. For UI or routing changes, also run a real-browser check at 1440px and 390px widths. Map changes must verify all 20 click targets, hover tooltips, filters, three linked charts, breadcrumb reset, and both `http://` and `file://`.
4. Update `README.md` or `outputs/README.md` when structure, deployment, or data conventions change.

## Deployment

- `.github/workflows/pages.yml` validates the site and uploads `outputs/` as the GitHub Pages artifact.
- `work/` is local-only and ignored by Git.
