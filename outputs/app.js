(function () {
  "use strict";

  const DATA = window.ATLAS_DATA;
  const app = document.getElementById("app");
  const searchDialog = document.getElementById("searchDialog");
  const compareDialog = document.getElementById("compareDialog");
  const globalSearch = document.getElementById("globalSearch");
  const searchResults = document.getElementById("searchResults");
  const compareDock = document.getElementById("compareDock");
  const toastEl = document.getElementById("toast");

  if (!DATA || !app) return;

  const countyMap = new Map(DATA.counties.map((county) => [county.id, county]));
  const groupMap = DATA.groups;
  const trackMap = DATA.tracks;
  const serviceCategoryMap = new Map((DATA.serviceCategories || []).map((category) => [category.id, category]));
  const solutionMap = new Map((DATA.externalSolutions || []).map((solution) => [solution.id, solution]));

  const matrixOppMap = {
    m01: "nk-01", m02: "nk-02", m03: "nk-03",
    m04: "yd-01", m05: "yd-02", m06: "rj-01",
    m07: "ln-01", m08: "ln-03", m09: "xf-01",
    m10: "xf-02", m11: "xw-01", m12: "xw-03",
    m13: "jk-01", m14: "jk-02", m15: "rjx-01",
    m16: "gx-01", m17: "gx-02", m18: "zg-01",
    m19: "zg-02", m20: "dy-01", m21: "sy-01",
    m22: "cy-01", m23: "ay-01", m24: "qn-01",
    m25: "dn-02", m26: "xg-01", m27: "nd-01",
    m28: "hc-01", m29: "sc-01"
  };

  const state = {
    route: "home",
    pendingOpp: null,
    pendingSection: null,
    map: {
      data: null,
      geo: null,
      selectedId: null,
      filter: "all",
      metricMode: "scale",
      loading: false,
      loadPromise: null,
      mapChart: null,
      charts: {},
      resizeTimer: null
    },
    ai: {
      data: null,
      loading: false,
      loadPromise: null
    },
    solutions: { category: "all", query: "" },
    explorer: { county: "all", group: "all", industry: "all", serviceCategory: "all", track: "all", query: "" },
    matrix: { track: "all", selected: "m07" },
    compare: loadCompare(),
    search: { query: "", active: 0, items: [] },
    toastTimer: null
  };

  /* Lucide-style outline icons, vendored inline so the atlas works offline. */
  const ICON_PATHS = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowLeft: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    arrowUpRight: '<path d="M7 17 17 7M8 7h9v9"/>',
    chevronRight: '<path d="m9 18 6-6-6-6"/>',
    chevronLeft: '<path d="m15 18-6-6 6-6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    alert: '<path d="M10.3 3.7 2.6 17a2 2 0 0 0 1.7 3h15.4a2 2 0 0 0 1.7-3L13.7 3.7a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/>',
    lightbulb: '<path d="M9 18h6M10 22h4M8.5 15.5A7 7 0 1 1 15.5 15.5c-.9.8-1.5 1.5-1.5 2.5h-4c0-1-.6-1.7-1.5-2.5Z"/>',
    map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6ZM9 3v15M15 6v15"/>',
    layers: '<path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 17l9 5 9-5"/>',
    factory: '<path d="M3 21V9l6 3V9l6 3V4h6v17H3Z"/><path d="M7 17h2M12 17h2M17 17h1"/>',
    scan: '<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10M9 8h6M9 16h6"/>',
    sparkles: '<path d="m12 3-1.2 3.3L7.5 7.5l3.3 1.2L12 12l1.2-3.3 3.3-1.2-3.3-1.2L12 3ZM5 15l-.8 2.2L2 18l2.2.8L5 21l.8-2.2L8 18l-2.2-.8L5 15ZM19 13l-.7 1.8-1.8.7 1.8.7L19 18l.7-1.8 1.8-.7-1.8-.7L19 13Z"/>',
    flask: '<path d="M9 3h6M10 3v6l-5.5 9.5A2 2 0 0 0 6.2 22h11.6a2 2 0 0 0 1.7-3.5L14 9V3"/><path d="M8 15h8"/>',
    network: '<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="3" y="16" width="6" height="5" rx="1"/><rect x="15" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M6 16v-2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m16 8-2.5 5.5L8 16l2.5-5.5L16 8Z"/>',
    bars: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    building: '<path d="M4 21V5l8-3 8 3v16M9 21v-4h6v4M8 8h.01M12 8h.01M16 8h.01M8 12h.01M12 12h.01M16 12h.01"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
    ruler: '<path d="m3 17 14-14 4 4L7 21l-4-4ZM8 12l2 2M11 9l2 2M14 6l2 2"/>',
    refresh: '<path d="M20 7h-5V2M4 17h5v5"/><path d="M5.5 8A8 8 0 0 1 20 7M4 17a8 8 0 0 0 14.5-1"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>'
  };

  function icon(name, extraClass) {
    const key = ICON_PATHS[name] ? name : "info";
    return `<span class="icon ${extraClass || ""}" aria-hidden="true"><svg viewBox="0 0 24 24">${ICON_PATHS[key]}</svg></span>`;
  }

  function hydrateStaticIcons(root) {
    (root || document).querySelectorAll("[data-icon]").forEach((el) => {
      el.innerHTML = `<svg viewBox="0 0 24 24">${ICON_PATHS[el.dataset.icon] || ICON_PATHS.info}</svg>`;
    });
  }

  function esc(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function kindLabel(kind) {
    if (kind === "material") return "材料口径";
    if (kind === "target") return "规划目标";
    return "方向初筛";
  }

  function trackTag(trackId) {
    const track = trackMap[trackId];
    return `<span class="track-tag" style="color:${track.color};background:${track.soft}">${icon(track.icon)}${esc(track.name)}</span>`;
  }

  function kindTag(kind) {
    return `<span class="kind-tag ${esc(kind)}">${kindLabel(kind)}</span>`;
  }

  function priorityLabel(priority) {
    return DATA.priorities[priority]?.label || "机会研判";
  }

  function serviceCategoryTag(categoryId, primary) {
    const category = serviceCategoryMap.get(categoryId);
    if (!category) return "";
    const style = primary
      ? `color:#fff;background:${category.color};border-color:${category.color}`
      : `color:${category.color};background:${category.soft || "#f3f5ef"};border-color:${category.color}33`;
    return `<span class="service-category-tag ${primary ? "is-primary" : ""}" style="${style}">${esc(category.name)}</span>`;
  }

  function syncGlobalDisclosure() {
    const bar = document.getElementById("globalDataDisclosure");
    const updatedAt = DATA.meta?.updatedAt || "TODO-待核实";
    const disclaimer = DATA.meta?.disclaimer || "免责声明：仅供研究参考，以官方发布为准。";
    const metricSlots = DATA.counties.flatMap((county) => county.keyMetrics || []);
    const verifiedSlots = metricSlots.filter((metric) => metric.verificationStatus === "已核验（官方公开资料）").length;
    const todoSlots = metricSlots.length - verifiedSlots;
    if (bar) {
      bar.innerHTML = `<div class="data-disclosure-inner">
        <span><strong>数据更新时间</strong> ${esc(updatedAt)}</span>
        <span><strong>官方来源核验</strong> 关键指标 ${verifiedSlots} / ${metricSlots.length} 项</span>
        <span><strong>TODO-待核实</strong> 剩余 ${todoSlots} 项</span>
        <span>${esc(disclaimer)}</span>
      </div>`;
    }
    const footer = document.getElementById("footerMeta");
    if (footer) {
      footer.innerHTML = `<span>数据更新时间：${esc(updatedAt)}</span><span>官方来源已核验 ${verifiedSlots}/${metricSlots.length} 项关键指标 · 剩余 ${todoSlots} 项 TODO-待核实 · ${esc(disclaimer)}</span>`;
    }
  }

  function loadCompare() {
    try {
      const stored = JSON.parse(sessionStorage.getItem("gz-atlas-compare") || "[]");
      return Array.isArray(stored) ? stored.filter((id) => countyMap.has(id)).slice(0, 3) : [];
    } catch (error) {
      return [];
    }
  }

  function saveCompare() {
    try {
      sessionStorage.setItem("gz-atlas-compare", JSON.stringify(state.compare));
    } catch (error) {
      // Session storage may be unavailable on file:// or private mode; comparison still works in memory.
    }
  }

  function showToast(message) {
    if (!toastEl) return;
    window.clearTimeout(state.toastTimer);
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    toastEl.style.bottom = state.compare.length ? "84px" : "26px";
    state.toastTimer = window.setTimeout(() => toastEl.classList.remove("is-visible"), 2400);
  }

  function scrollToId(id, behavior) {
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: behavior || "smooth", block: "start" });
  }

  function navigateHomeSection(id) {
    closeMobileNav();
    if (state.route !== "home") {
      state.pendingSection = id;
      if (location.hash === "#/" || location.hash === "") {
        renderHome();
        window.setTimeout(() => {
          scrollToId(id, "auto");
          state.pendingSection = null;
        }, 30);
      } else {
        location.hash = "#/";
      }
      return;
    }
    history.replaceState(null, "", `#${id}`);
    scrollToId(id, "smooth");
  }

  function setActiveNav(key) {
    document.querySelectorAll("[data-nav]").forEach((link) => {
      link.classList.toggle("is-active", link.dataset.nav === key);
    });
  }

  function closeMobileNav() {
    const nav = document.getElementById("mobileNav");
    const btn = document.getElementById("mobileMenuBtn");
    if (!nav || !btn) return;
    nav.hidden = true;
    btn.setAttribute("aria-expanded", "false");
  }

  /* -----------------------------------------------------------------------
   * HOME
   * --------------------------------------------------------------------- */

  function homeTemplate() {
    const meta = DATA.meta;
    return `
      <section class="hero" aria-labelledby="heroTitle">
        <div class="hero-inner">
          <div class="hero-grid">
            <div class="hero-copy reveal">
              <div class="hero-kicker"><span class="pulse"></span> GANZHOU PRODUCER SERVICES ATLAS · 20 区县产业底盘</div>
              <h1 id="heroTitle">
                <span class="revenue-line"><b>${meta.revenueBase}</b><span class="unit">亿</span><span class="arrow">→</span><b>${meta.revenueTarget}</b><span class="unit">亿</span></span>
                <span class="headline-accent">服务的机会，<br>长在工厂之外。</span>
              </h1>
              <p class="hero-lead">赣州 20 个区县的制造企业，正在同时经历<strong>数字化改造、品牌化跃升、链条化补短。</strong>外地服务商与科研机构有产品，却未必有本地商务销售和交付；图谱先甄选外部产品/方案，再匹配区县场景、付费方与落地伙伴。</p>
              <div class="hero-actions">
                <button class="btn btn-primary" type="button" data-home-section="county-explorer">查询区县机会 ${icon("arrowRight")}</button>
                <button class="btn btn-ghost-light" type="button" data-home-section="opportunity-matrix">打开机会矩阵 ${icon("compass")}</button>
                <a class="btn btn-ghost-light" href="#/solutions">外源方案库 ${icon("layers")}</a>
              </div>
              <div class="hero-kpis" aria-label="三个核心数字">
                <div class="hero-kpi">
                  <strong>${meta.revenueBase}亿 <span style="color:var(--mint);font-weight:500">→</span> ${meta.revenueTarget}亿</strong>
                  <span>赣州“十五五”规上工业营收目标</span>
                </div>
                <div class="hero-kpi">
                  <strong>6<small>个</small></strong>
                  <span>千亿产业集群：有色稀金、电子、家居、纺织、新能源、装备</span>
                </div>
                <div class="hero-kpi">
                  <strong>20<small>个</small></strong>
                  <span>县（市、区）观察单元，至少 10 个形成或冲击 200 亿级集群</span>
                </div>
              </div>
            </div>

            <div class="coordinate-card reveal reveal-delay-1" aria-labelledby="coordinateTitle">
              <div class="coordinate-head">
                <div>
                  <span class="eyebrow">OPPORTUNITY COORDINATES</span>
                  <h2 id="coordinateTitle">20 区县机会坐标</h2>
                </div>
                <p>横轴：标准化复制潜力<br>纵轴：专业壁垒与客单价潜力</p>
              </div>
              <div class="coordinate-chart-wrap" id="coordinateWrap">
                <div class="coord-tooltip" id="coordTooltip" role="tooltip"></div>
              </div>
              <div class="coordinate-legend" aria-label="区县分组图例">
                ${Object.entries(groupMap).map(([id, group]) => `<span><i style="background:${group.color}"></i>${esc(group.name)}</span>`).join("")}
              </div>
            </div>
          </div>

          <div class="cluster-strip reveal reveal-delay-2">
            <span class="cluster-strip-title">六大千亿产业集群</span>
            <div class="cluster-list">
              <span>有色金属和新材料</span><span>电子信息</span><span>现代家居</span><span>纺织服装</span><span>新能源</span><span>装备制造</span>
            </div>
            <span class="cluster-strip-note">我们不建工厂，我们服务建工厂的人。</span>
          </div>
        </div>
      </section>

      <section class="section policy-section" id="strategy-anchor" aria-labelledby="policyTitle">
        <div class="section-inner">
          <div class="section-head">
            <div>
              <span class="eyebrow">01 · STRATEGY ANCHOR</span>
              <h2 id="policyTitle">先回答“为什么是现在”</h2>
            </div>
            <p>需求并非从零创造。规划目标、载体建设与已完成的第一轮数字化，共同划出了一条已经存在的增长曲线；服务商要做的是找到卡位。</p>
          </div>

          <div class="policy-lead">
            <blockquote>政策不是背景板，<br>而是<em>第一批预算科目</em>。</blockquote>
            <p>${esc(DATA.policy.intro)}</p>
          </div>

          <div class="policy-targets" aria-label="赣州市生产性服务业量化目标">
            ${DATA.policy.targets.map((target) => `
              <div class="policy-target">
                <div class="policy-target-value">${esc(target.value)}<small>${esc(target.unit)}</small></div>
                <h3>${esc(target.label)}</h3>
                <p>${esc(target.note)}</p>
              </div>`).join("")}
          </div>

          <div class="policy-levers">
            <div class="subsection-title">
              <h3>从政策语言，翻译成付费场景</h3>
              <span>三个最值得下注的方向</span>
            </div>
            <div class="levers-grid">
              ${DATA.policy.levers.map((lever) => `
                <article class="lever-card">
                  <div class="lever-top">
                    <span class="lever-icon">${icon(lever.icon)}</span>
                    <span class="lever-no">${esc(lever.no)} / 03</span>
                  </div>
                  <h4>${esc(lever.title)}</h4>
                  <span class="lever-tag">${esc(lever.tag)}</span>
                  <p>${esc(lever.body)}</p>
                  <div class="lever-implication">${esc(lever.implication)}</div>
                </article>`).join("")}
            </div>
            <div class="source-note">${icon("info")}<span>${esc(DATA.policy.note)}</span></div>
          </div>
        </div>
      </section>

      <section class="section gaps-section" id="demand-gaps" aria-labelledby="gapsTitle">
        <div class="section-inner">
          <div class="section-head">
            <div>
              <span class="eyebrow">02 · DEMAND DIAGNOSIS</span>
              <h2 id="gapsTitle">四道缺口，决定谁愿意持续付费</h2>
            </div>
            <p>不是所有“生产性服务”都同样值得投入。我们把区县底盘还原为订单、效率、信任、工艺四类缺口，再用它筛选机会。</p>
          </div>
          <div class="gaps-grid">
            ${DATA.gaps.map((gap) => `
              <article class="gap-card">
                <div class="gap-head"><span class="gap-no">${esc(gap.no)}</span><span class="gap-code">${esc(gap.code)}</span></div>
                <h3>${esc(gap.name)}</h3>
                <h4>${esc(gap.short)}</h4>
                <p>${esc(gap.desc)}</p>
                <div class="gap-services">${gap.services.map((item) => `<span>${esc(item)}</span>`).join("")}</div>
              </article>`).join("")}
          </div>
          <div class="gap-conclusion">
            <p>下一轮增量，未必来自再建一个园区，而来自提高存量资产的<em>利用率、周转率和溢价率</em>。</p>
            <button class="text-btn" type="button" data-home-section="county-explorer" style="color:var(--teal);font-size:13px;font-weight:700">用四道缺口看 20 个区县 ${icon("arrowRight")}</button>
          </div>
        </div>
      </section>

      <section class="section explorer-section" id="county-explorer" aria-labelledby="explorerTitle">
        <div class="section-inner">
          <div class="section-head">
            <div>
              <span class="eyebrow">03 · COUNTY EXPLORER</span>
              <h2 id="explorerTitle">20 张区县产业名片，一张可查询的服务地图</h2>
            </div>
            <p>按服务逻辑分组，而不是按行政区罗列。先选产业组，再按服务方向或关键词筛选；点击任一区县进入独立图谱页。</p>
          </div>
          <div class="group-tabs" id="groupTabs" role="tablist" aria-label="区县产业分组"></div>
          <div class="explorer-toolbar">
            <div class="local-search" id="localSearchWrap">
              ${icon("search")}
              <label class="sr-only" for="localSearch">筛选区县、产业或服务机会</label>
              <input id="localSearch" type="search" placeholder="在 20 个区县中搜索：PCB、共享、检测、品牌…" autocomplete="off">
              <button class="clear-local" type="button" aria-label="清空本地搜索">${icon("x")}</button>
            </div>
            <div class="track-filters" id="trackFilters" role="group" aria-label="按服务方向筛选"></div>
          </div>
          <div class="explorer-structured-filters" aria-label="按区县、产业和生产性服务类型筛选">
            <label><span>区县</span><select id="explorerCountyFilter" aria-label="按区县筛选">
              <option value="all">全部 20 个观察单元</option>
              ${DATA.counties.map((county) => `<option value="${county.id}" ${state.explorer.county === county.id ? "selected" : ""}>${esc(county.name)}</option>`).join("")}
            </select></label>
            <label><span>产业</span><select id="explorerIndustryFilter" aria-label="按产业筛选">
              <option value="all">全部产业方向</option>
              ${(DATA.industryFilters || []).map((industry) => `<option value="${industry.id}" ${state.explorer.industry === industry.id ? "selected" : ""}>${esc(industry.name)}</option>`).join("")}
            </select></label>
            <label><span>生产性服务类型</span><select id="explorerServiceFilter" aria-label="按生产性服务类型筛选">
              <option value="all">全部 11 类服务</option>
              ${(DATA.serviceCategories || []).map((category) => `<option value="${category.id}" ${state.explorer.serviceCategory === category.id ? "selected" : ""}>${esc(category.name)}</option>`).join("")}
            </select></label>
            <button class="text-btn explorer-reset-btn" type="button" data-reset-explorer>${icon("refresh")}重置全部筛选</button>
          </div>
          <div class="explorer-result-meta">
            <span id="explorerCount"></span>
            <span>点击卡片进入独立图谱 · 可勾选最多 3 个区县横向对比</span>
          </div>
          <div class="county-grid" id="countyGrid"></div>
        </div>
      </section>

      <section class="section matrix-section" id="opportunity-matrix" aria-labelledby="matrixTitle">
        <div class="section-inner">
          <div class="section-head">
            <div>
              <span class="eyebrow">04 · SERVICE OPPORTUNITY MATRIX</span>
              <h2 id="matrixTitle">服务机会矩阵：哪些值得深耕，哪些适合放大</h2>
            </div>
            <p>横轴看复制能力，纵轴看专业壁垒与客单价潜力。每个机会都匹配具体的外源产品/解决方案、赣州适用场景与本地商务销售/交付缺位；点击气泡查看详情。</p>
          </div>
          <div class="matrix-toolbar">
            <div class="track-filters" id="matrixFilters" role="group" aria-label="按服务方向筛选矩阵"></div>
            <span class="matrix-toolbar-note">气泡越大，代表综合机会显著度越高（编辑研判）</span>
          </div>
          <div class="matrix-shell">
            <div class="matrix-chart-side">
              <div class="matrix-chart-head">
                <h3>机会坐标分布</h3>
                <span>同向气泡可点击切换 · 标签密集时仅显示重点气泡名称</span>
              </div>
              <div class="matrix-svg-wrap" id="matrixChartWrap"></div>
              <div class="matrix-legend" aria-label="服务方向图例">
                ${Object.entries(trackMap).map(([id, track]) => `<span><i style="background:${track.color}"></i>${esc(track.name)}</span>`).join("")}
              </div>
            </div>
            <aside class="matrix-detail" id="matrixDetail" aria-live="polite"></aside>
          </div>
          <div class="matrix-selected-list" id="matrixSelectedList" aria-label="矩阵机会快捷列表"></div>
        </div>
      </section>

      <section class="section method-section" id="methodology" aria-labelledby="methodTitle">
        <div class="section-inner">
          <div class="section-head">
            <div>
              <span class="eyebrow">05 · METHODOLOGY & SOURCES</span>
              <h2 id="methodTitle">我们如何判断一个机会值不值得做</h2>
            </div>
            <p>图谱不是招商手册，也不是统计年鉴。它把已给材料、产业方向初筛与编辑研判分层呈现，方便继续访谈、核验和迭代。</p>
          </div>
          <div class="method-lead">
            ${icon("compass")}
            <p>${esc(DATA.methodology.thesis)}</p>
          </div>
          <div class="method-grid">
            <div class="method-block">
              <h3>四条筛选标准</h3>
              <div class="standards-list">
                ${DATA.methodology.standards.map((item, index) => `
                  <div class="standard-item">
                    <strong>${icon("check")} ${index + 1}. ${esc(item.title)}</strong>
                    <p>${esc(item.desc)}</p>
                  </div>`).join("")}
              </div>
            </div>
            <div class="method-block">
              <h3>三类证据标签</h3>
              <div class="evidence-list">
                ${DATA.methodology.evidence.map((item) => `
                  <div class="evidence-item">
                    <span class="kind-tag ${item.style}">${esc(item.label)}</span>
                    <p>${esc(item.desc)}</p>
                  </div>`).join("")}
              </div>
            </div>
          </div>
          <div class="source-note" style="margin-top:18px;color:var(--ink-3)">${icon("map")}<span><strong>观察单元口径：</strong>${esc(DATA.methodology.scope)}</span></div>
          <div class="method-disclaimer">${icon("alert")}<span><strong>使用边界：</strong>${esc(DATA.methodology.scores)} 网页为研究演示版，量化口径来自委托材料，尚未独立核验原始文件；其余区县仅做产业方向初筛，不写未经核验的营收、企业数量等数字。</span></div>
        </div>
      </section>
    `;
  }

  function renderHome() {
    disposeMapCharts();
    state.route = "home";
    document.title = "赣州制造服务机会图谱｜20 区县制造业底盘与生产性服务机会";
    setActiveNav("overview");
    app.innerHTML = homeTemplate();
    hydrateStaticIcons(app);
    renderCoordinateChart();
    renderGroupTabs();
    renderTrackFilters("trackFilters", "home");
    renderTrackFilters("matrixFilters", "matrix");
    renderCountyExplorer();
    renderMatrix();
    syncCompareUI();
    if (state.pendingSection) {
      const target = state.pendingSection;
      state.pendingSection = null;
      window.setTimeout(() => scrollToId(target, "auto"), 30);
    }
  }

  function coordinatePosition(county) {
    const left = 48;
    const top = 28;
    const width = 604;
    const height = 350;
    return {
      px: left + (county.coordinate.x / 100) * width,
      py: top + ((100 - county.coordinate.y) / 100) * height
    };
  }

  function renderCoordinateChart() {
    const wrap = document.getElementById("coordinateWrap");
    if (!wrap) return;
    const W = 680;
    const H = 430;
    const left = 48;
    const top = 28;
    const right = 28;
    const bottom = 52;
    const plotW = W - left - right;
    const plotH = H - top - bottom;
    const midX = left + plotW / 2;
    const midY = top + plotH / 2;
    const labelPos = {
      nankang: [-13, 3, "end"], yudu: [-13, 3, "end"], ruijin: [-12, -11, "end"],
      longnan: [14, 4, "start"], xinfeng: [14, -5, "start"], xunwu: [-13, 3, "end"],
      jingkai: [-13, 3, "end"], rongjiang: [13, 11, "start"], ganxian: [0, -19, "middle"],
      zhanggong: [-14, 4, "end"], dayu: [0, 23, "middle"], shangyou: [14, -3, "start"],
      chongyi: [-13, 12, "end"], anyuan: [14, 3, "start"], quannan: [-13, -10, "end"],
      dingnan: [14, 3, "start"], xingguo: [14, -1, "start"], ningdu: [-13, 12, "end"],
      huichang: [-14, 4, "end"], shicheng: [14, 13, "start"]
    };

    const svg = `
      <svg class="coordinate-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="20 个区县的机会坐标散点图，按四种产业分组着色">
        <defs>
          <clipPath id="coordPlotClip"><rect x="${left}" y="${top}" width="${plotW}" height="${plotH}" rx="4"/></clipPath>
        </defs>
        <rect x="${left}" y="${top}" width="${plotW}" height="${plotH}" rx="4" fill="#eef2ed"/>
        <g clip-path="url(#coordPlotClip)">
          <rect x="${left}" y="${top}" width="${plotW / 2}" height="${plotH / 2}" fill="#f7f9f6"/>
          <rect x="${midX}" y="${midY}" width="${plotW / 2}" height="${plotH / 2}" fill="#f7f9f6"/>
          ${[25, 50, 75].map((v) => `<line class="coord-grid-line" x1="${left + plotW * v / 100}" y1="${top}" x2="${left + plotW * v / 100}" y2="${top + plotH}"/>`).join("")}
          ${[25, 50, 75].map((v) => `<line class="coord-grid-line" x1="${left}" y1="${top + plotH * v / 100}" x2="${left + plotW}" y2="${top + plotH * v / 100}"/>`).join("")}
        </g>
        <line class="coord-axis" x1="${left}" y1="${top + plotH}" x2="${left + plotW}" y2="${top + plotH}"/>
        <line class="coord-axis" x1="${left}" y1="${top}" x2="${left}" y2="${top + plotH}"/>
        <text class="coord-quadrant-label" x="${left + 11}" y="${top + 20}">专业深耕</text>
        <text class="coord-quadrant-label" x="${left + plotW - 11}" y="${top + 20}" text-anchor="end">垂直基础设施</text>
        <text class="coord-quadrant-label" x="${left + 11}" y="${top + plotH - 12}">区域配套</text>
        <text class="coord-quadrant-label" x="${left + plotW - 11}" y="${top + plotH - 12}" text-anchor="end">规模运营</text>
        <text class="coord-axis-label" x="${left + plotW / 2}" y="${H - 12}" text-anchor="middle">标准化复制潜力 →</text>
        <text class="coord-axis-label" x="${16}" y="${top + plotH / 2}" text-anchor="middle" transform="rotate(-90 16 ${top + plotH / 2})">专业壁垒 / 客单价潜力 →</text>
        ${DATA.counties.map((county) => {
          const { px, py } = coordinatePosition(county);
          const group = groupMap[county.group];
          const radius = county.coordinate.size * 0.57;
          const [dx, dy, anchor] = labelPos[county.id] || [0, -18, "middle"];
          return `
            <g>
              <circle class="coord-dot" data-county="${county.id}" tabindex="0" role="button" aria-label="${esc(county.name)}：${esc(county.role)}，点击查看区县图谱" cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${radius.toFixed(1)}" fill="${group.color}" fill-opacity="0.88"/>
              <text class="coord-dot-label" x="${(px + dx).toFixed(1)}" y="${(py + dy).toFixed(1)}" text-anchor="${anchor}">${esc(county.shortName)}</text>
            </g>`;
        }).join("")}
      </svg>`;
    wrap.insertAdjacentHTML("afterbegin", svg);
  }

  function showCoordinateTooltip(countyId) {
    const tooltip = document.getElementById("coordTooltip");
    const wrap = document.getElementById("coordinateWrap");
    const county = countyMap.get(countyId);
    if (!tooltip || !wrap || !county) return;
    const group = groupMap[county.group];
    const { px, py } = coordinatePosition(county);
    tooltip.innerHTML = `
      <strong>${esc(county.name)} <small>${esc(county.code)}</small></strong>
      <p>${esc(county.role)} · ${esc(county.title)}<br>${esc(county.tagline)}</p>
      <span class="tooltip-cta">查看区县图谱 ${icon("arrowUpRight")}</span>`;
    const leftPct = Math.min(80, Math.max(18, (px / 680) * 100));
    const topPct = Math.max(23, (py / 430) * 100);
    tooltip.style.left = `${leftPct}%`;
    tooltip.style.top = `${topPct}%`;
    tooltip.classList.add("is-visible");
  }

  function hideCoordinateTooltip() {
    document.getElementById("coordTooltip")?.classList.remove("is-visible");
  }

  function renderGroupTabs() {
    const host = document.getElementById("groupTabs");
    if (!host) return;
    const groups = [
      { id: "all", name: "全部区县", code: "ALL", color: "#12211d", thesis: "20 个观察单元，一张服务地图。", count: DATA.counties.length },
      ...Object.entries(groupMap).map(([id, group]) => ({ id, ...group, count: group.counties.length }))
    ];
    host.innerHTML = groups.map((group) => `
      <button class="group-tab ${state.explorer.group === group.id ? "is-active" : ""}" type="button" role="tab" aria-selected="${state.explorer.group === group.id}" data-group="${group.id}" style="--group-color:${group.color};--group-ink:${group.ink || group.color}">
        <span class="group-tab-top"><span class="group-tab-code">${esc(group.code)}</span><span class="group-tab-count">${group.count}</span></span>
        <strong>${esc(group.name)}</strong>
        <small>${esc(group.thesis)}</small>
      </button>`).join("");
  }

  function renderTrackFilters(hostId, scope) {
    const host = document.getElementById(hostId);
    if (!host) return;
    const active = scope === "matrix" ? state.matrix.track : state.explorer.track;
    const attr = scope === "matrix" ? "data-matrix-track" : "data-home-track";
    host.innerHTML = `
      <button class="filter-chip ${active === "all" ? "is-active" : ""}" type="button" ${attr}="all">全部方向</button>
      ${Object.entries(trackMap).map(([id, track]) => `
        <button class="filter-chip ${active === id ? "is-active" : ""}" type="button" ${attr}="${id}" style="--chip-color:${track.color}"><i></i>${esc(track.short)}</button>`).join("")}`;
  }

  function filteredCounties() {
    const { county: countyId, group, industry, serviceCategory, track, query } = state.explorer;
    const q = query.trim().toLowerCase();
    return DATA.counties.filter((county) => {
      if (countyId !== "all" && county.id !== countyId) return false;
      if (group !== "all" && county.group !== group) return false;
      if (industry !== "all" && !(county.mapIndustryIds || []).includes(industry)) return false;
      if (serviceCategory !== "all" && !county.opportunities.some((opp) => opp.serviceCategories?.includes(serviceCategory))) return false;
      if (track !== "all" && !county.opportunities.some((opp) => opp.track === track)) return false;
      if (!q) return true;
      const haystack = [
        county.name, county.shortName, county.title, county.role, county.tagline,
        county.baseline, county.contradiction, ...county.industries,
        ...county.signals.flatMap((signal) => [signal.value, signal.label, signal.note]),
        ...county.opportunities.flatMap((opp) => [
          opp.name, opp.headline, opp.why, opp.payer, opp.offer, trackMap[opp.track].name,
          ...(opp.serviceCategories || []).map((id) => serviceCategoryMap.get(id)?.name || id)
        ])
      ].join(" ").toLowerCase();
      return q.split(/\s+/).every((term) => haystack.includes(term));
    });
  }

  function compareButtonInner(countyId) {
    const selected = state.compare.includes(countyId);
    return `${icon(selected ? "check" : "plus")}<span>${selected ? "已加入对比" : "加入对比"}</span>`;
  }

  function countyCardTemplate(county) {
    const group = groupMap[county.group];
    const selected = state.compare.includes(county.id);
    return `
      <article class="county-card" style="--group-color:${group.color};--group-soft:${group.soft};--group-ink:${group.ink}">
        <div class="county-card-top">
          <span class="county-code"><i></i>${esc(county.code)} · ${esc(group.short)}</span>
          <button class="compare-toggle ${selected ? "is-selected" : ""}" type="button" data-compare-id="${county.id}" aria-pressed="${selected}" aria-label="${selected ? "从对比中移除" : "加入对比"}${esc(county.name)}">${compareButtonInner(county.id)}</button>
        </div>
        <div class="county-card-body">
          <div class="county-card-title-row">
            <h3>${esc(county.name)}</h3>
            <span class="county-role">${esc(county.role)}</span>
          </div>
          <div class="county-industry-line">${esc(county.title)}</div>
          <p class="county-tagline">${esc(county.tagline)}</p>
          <div class="county-service-tags">
            ${[...new Set(county.opportunities.map((opp) => opp.primaryServiceCategory))].map((categoryId) => serviceCategoryTag(categoryId, true)).join("")}
          </div>
          <div class="county-signals">
            ${county.signals.slice(0, 2).map((signal) => `
              <div class="county-signal">
                <strong>${esc(signal.value)}</strong>
                <span>${esc(signal.label)} · ${signal.kind === "direction" ? "方向初筛" : "TODO-待核实"}</span>
              </div>`).join("")}
          </div>
          <div class="county-card-opps">
            <div class="county-card-opps-label">核心服务机会</div>
            <ul>
              ${county.opportunities.slice(0, 2).map((opp) => `<li><i style="--track-color:${trackMap[opp.track].color}"></i><span>${esc(opp.name)} <small>${esc(serviceCategoryMap.get(opp.primaryServiceCategory)?.short || "")} · ${esc(solutionMap.get(opp.primarySolutionId)?.shortName || "")}</small></span></li>`).join("")}
            </ul>
          </div>
        </div>
        <div class="county-card-foot">
          <span class="group-name">${esc(group.name)}</span>
          <a href="#/county/${county.id}">进入区县图谱 ${icon("arrowRight")}</a>
        </div>
      </article>`;
  }

  function renderCountyExplorer() {
    const grid = document.getElementById("countyGrid");
    const count = document.getElementById("explorerCount");
    const wrap = document.getElementById("localSearchWrap");
    const localInput = document.getElementById("localSearch");
    if (!grid || !count) return;
    document.querySelectorAll("#groupTabs .group-tab").forEach((tab) => {
      const active = tab.dataset.group === state.explorer.group;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll("#trackFilters .filter-chip").forEach((chip) => {
      chip.classList.toggle("is-active", chip.dataset.homeTrack === state.explorer.track);
    });
    if (wrap) wrap.classList.toggle("has-value", Boolean(state.explorer.query));
    if (localInput && localInput.value !== state.explorer.query) localInput.value = state.explorer.query;
    const setSelect = (id, value) => {
      const select = document.getElementById(id);
      if (select && select.value !== value) select.value = value;
    };
    setSelect("explorerCountyFilter", state.explorer.county);
    setSelect("explorerIndustryFilter", state.explorer.industry);
    setSelect("explorerServiceFilter", state.explorer.serviceCategory);

    const list = filteredCounties();
    const activeGroup = state.explorer.group === "all" ? null : groupMap[state.explorer.group];
    const filterParts = [];
    if (state.explorer.county !== "all") filterParts.push(countyMap.get(state.explorer.county)?.name || state.explorer.county);
    if (activeGroup) filterParts.push(activeGroup.name);
    if (state.explorer.industry !== "all") filterParts.push(DATA.industryFilters?.find((item) => item.id === state.explorer.industry)?.name || state.explorer.industry);
    if (state.explorer.serviceCategory !== "all") filterParts.push(serviceCategoryMap.get(state.explorer.serviceCategory)?.name || state.explorer.serviceCategory);
    if (state.explorer.track !== "all") filterParts.push(trackMap[state.explorer.track].name);
    if (state.explorer.query.trim()) filterParts.push(`“${state.explorer.query.trim()}”`);
    count.innerHTML = `显示 <strong>${list.length}</strong> / ${DATA.counties.length} 个区县${filterParts.length ? ` · ${esc(filterParts.join(" × "))}` : " · 全部分组"}`;

    if (!list.length) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1">
          ${icon("search")}
          <h3>没有找到匹配的区县或机会</h3>
          <p>试试更短的关键词，或清空区县、产业、服务类型与分组筛选。</p>
          <button class="btn btn-dark btn-sm" type="button" data-reset-explorer>重置筛选</button>
        </div>`;
      return;
    }
    grid.innerHTML = list.map(countyCardTemplate).join("");
  }

  function renderMatrixFilters() {
    const host = document.getElementById("matrixFilters");
    if (!host) return;
    host.querySelectorAll(".filter-chip").forEach((chip) => {
      chip.classList.toggle("is-active", chip.dataset.matrixTrack === state.matrix.track);
    });
  }

  function matrixPosition(item) {
    const left = 58;
    const top = 28;
    const width = 710;
    const height = 474;
    return {
      px: left + (item.x / 100) * width,
      py: top + ((100 - item.y) / 100) * height
    };
  }

  function matrixLabelOffsets(item) {
    const map = {
      m01: [0, 24, "middle"], m03: [0, -22, "middle"], m04: [0, -23, "middle"],
      m07: [16, 4, "start"], m09: [-14, -13, "end"], m10: [-14, 4, "end"],
      m11: [-14, 4, "end"], m13: [15, 4, "start"], m15: [-13, 13, "end"],
      m16: [0, -21, "middle"], m17: [-14, 4, "end"], m18: [0, -20, "middle"],
      m19: [15, 4, "start"], m20: [-14, 4, "end"], m23: [0, 23, "middle"]
    };
    return map[item.id] || [0, 21, "middle"];
  }

  function renderMatrix() {
    renderMatrixFilters();
    const wrap = document.getElementById("matrixChartWrap");
    const detail = document.getElementById("matrixDetail");
    const list = document.getElementById("matrixSelectedList");
    if (!wrap || !detail || !list) return;

    const W = 800;
    const H = 566;
    const left = 58;
    const top = 28;
    const right = 32;
    const bottom = 64;
    const plotW = W - left - right;
    const plotH = H - top - bottom;
    const midX = left + plotW / 2;
    const midY = top + plotH / 2;
    const activeTrack = state.matrix.track;
    const items = DATA.matrix;
    const selected = items.find((item) => item.id === state.matrix.selected) || items[0];

    wrap.innerHTML = `
      <svg class="matrix-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="生产性服务机会矩阵，共 ${items.length} 个机会气泡">
        <rect class="matrix-quadrant-bg" x="${left}" y="${top}" width="${plotW / 2}" height="${plotH / 2}"/>
        <rect class="matrix-quadrant-bg alt" x="${midX}" y="${top}" width="${plotW / 2}" height="${plotH / 2}"/>
        <rect class="matrix-quadrant-bg alt" x="${left}" y="${midY}" width="${plotW / 2}" height="${plotH / 2}"/>
        <rect class="matrix-quadrant-bg" x="${midX}" y="${midY}" width="${plotW / 2}" height="${plotH / 2}"/>
        <line class="matrix-midline" x1="${midX}" y1="${top}" x2="${midX}" y2="${top + plotH}"/>
        <line class="matrix-midline" x1="${left}" y1="${midY}" x2="${left + plotW}" y2="${midY}"/>
        <rect x="${left}" y="${top}" width="${plotW}" height="${plotH}" fill="none" stroke="#c5d0c9"/>

        <text class="matrix-quadrant-title" x="${left + 14}" y="${top + 23}">专业深耕</text>
        <text class="matrix-quadrant-desc" x="${left + 14}" y="${top + 40}">壁垒高 · 需专家与资质</text>
        <text class="matrix-quadrant-title" x="${left + plotW - 14}" y="${top + 23}" text-anchor="end">垂直基础设施</text>
        <text class="matrix-quadrant-desc" x="${left + plotW - 14}" y="${top + 40}" text-anchor="end">壁垒高 · 可跨县复制</text>
        <text class="matrix-quadrant-title" x="${left + 14}" y="${top + plotH - 31}">区域配套</text>
        <text class="matrix-quadrant-desc" x="${left + 14}" y="${top + plotH - 14}">重关系 · 重本地交付</text>
        <text class="matrix-quadrant-title" x="${left + plotW - 14}" y="${top + plotH - 31}" text-anchor="end">规模运营</text>
        <text class="matrix-quadrant-desc" x="${left + plotW - 14}" y="${top + plotH - 14}" text-anchor="end">标准化 · 靠规模摊薄</text>

        ${[25, 50, 75].map((v) => `<line x1="${left + plotW * v / 100}" y1="${top}" x2="${left + plotW * v / 100}" y2="${top + plotH}" stroke="#cfd8d2" stroke-width="1" stroke-dasharray="2 6" opacity="${v === 50 ? 0 : 0.6}"/>`).join("")}
        ${[25, 50, 75].map((v) => `<line x1="${left}" y1="${top + plotH * v / 100}" x2="${left + plotW}" y2="${top + plotH * v / 100}" stroke="#cfd8d2" stroke-width="1" stroke-dasharray="2 6" opacity="${v === 50 ? 0 : 0.6}"/>`).join("")}

        <text class="matrix-axis-label" x="${left + plotW / 2}" y="${H - 15}" text-anchor="middle">标准化复制潜力 →</text>
        <text class="matrix-axis-label" x="17" y="${top + plotH / 2}" text-anchor="middle" transform="rotate(-90 17 ${top + plotH / 2})">专业壁垒 / 客单价潜力 →</text>
        <text class="matrix-axis-note" x="${left}" y="${top + plotH + 22}">弱</text>
        <text class="matrix-axis-note" x="${left + plotW}" y="${top + plotH + 22}" text-anchor="end">强</text>

        ${items.map((item) => {
          const track = trackMap[item.track];
          const { px, py } = matrixPosition(item);
          const radius = item.r * 0.68;
          const dim = activeTrack !== "all" && item.track !== activeTrack;
          const isActive = item.id === selected.id;
          const showLabel = !dim && (item.r >= 18 || isActive);
          const [dx, dy, anchor] = matrixLabelOffsets(item);
          return `
            <g>
              <circle class="matrix-bubble ${dim ? "is-dimmed" : ""} ${isActive ? "is-active" : ""}" data-matrix-id="${item.id}" tabindex="${dim ? "-1" : "0"}" role="button" aria-label="${esc(item.countyName)}：${esc(item.name)}，${esc(track.name)}" cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${radius.toFixed(1)}" fill="${track.color}" fill-opacity="0.76" stroke="${track.color}"/>
              ${showLabel ? `<text class="matrix-bubble-label" x="${(px + dx).toFixed(1)}" y="${(py + dy).toFixed(1)}" text-anchor="${anchor}">${esc(item.short)}</text>` : ""}
            </g>`;
        }).join("")}
      </svg>`;

    renderMatrixDetail(selected);
    const quickItems = activeTrack === "all"
      ? [...items].sort((a, b) => b.r - a.r).slice(0, 8)
      : items.filter((item) => item.track === activeTrack);
    list.innerHTML = quickItems.map((item) => {
      const track = trackMap[item.track];
      return `<button class="matrix-selected-item ${item.id === selected.id ? "is-active" : ""}" type="button" data-matrix-id="${item.id}" style="--track-color:${track.color}"><i></i><span>${esc(item.countyName)} · ${esc(item.short)}</span></button>`;
    }).join("");
  }

  function renderMatrixDetail(item) {
    const detail = document.getElementById("matrixDetail");
    if (!detail || !item) return;
    const county = countyMap.get(item.county);
    const track = trackMap[item.track];
    const oppId = matrixOppMap[item.id];
    const opp = county.opportunities.find((entry) => entry.id === oppId) || county.opportunities.find((entry) => entry.track === item.track) || county.opportunities[0];
    const primarySolution = solutionMap.get(opp.primarySolutionId);
    const visibleItems = state.matrix.track === "all" ? DATA.matrix : DATA.matrix.filter((entry) => entry.track === state.matrix.track);
    const currentIndex = Math.max(0, visibleItems.findIndex((entry) => entry.id === item.id));
    detail.innerHTML = `
      <div class="matrix-detail-top">
        <span class="eyebrow">SELECTED OPPORTUNITY</span>
        <span class="matrix-detail-priority">${esc(priorityLabel(opp.priority))} · ${esc(item.track === opp.track ? track.short : track.short)}</span>
      </div>
      <h3>${esc(item.name)}</h3>
      <div class="matrix-detail-county">${esc(county.name)} · ${esc(county.role)}</div>
      <p>${esc(opp.why)}</p>
      <dl class="matrix-detail-metrics">
        <div class="matrix-detail-metric"><dt>外源方案</dt><dd>${esc(primarySolution?.name || "待匹配")}</dd></div>
        <div class="matrix-detail-metric"><dt>本地化缺口</dt><dd>${esc((primarySolution?.localizationNeeds || []).join("；"))}</dd></div>
        <div class="matrix-detail-metric"><dt>谁会付费</dt><dd>${esc(opp.payer)}</dd></div>
        <div class="matrix-detail-metric"><dt>赣州试点</dt><dd>${esc(opp.offer)}</dd></div>
        <div class="matrix-detail-metric"><dt>90 天验证</dt><dd>${esc(opp.validation)}</dd></div>
      </dl>
      <a class="matrix-detail-link" href="#/county/${county.id}">打开 ${esc(county.name)} 完整图谱 ${icon("arrowUpRight")}</a>
      <div class="matrix-detail-nav">
        <button type="button" data-matrix-step="-1" aria-label="上一个机会">${icon("chevronLeft")}</button>
        <button type="button" data-matrix-step="1" aria-label="下一个机会">${icon("chevronRight")}</button>
        <span>${String(currentIndex + 1).padStart(2, "0")} / ${String(visibleItems.length).padStart(2, "0")} · 当前筛选</span>
      </div>`;
  }

  function selectMatrixItem(id) {
    const item = DATA.matrix.find((entry) => entry.id === id);
    if (!item) return;
    state.matrix.selected = id;
    renderMatrix();
  }

  /* -----------------------------------------------------------------------
   * COUNTY DETAIL
   * --------------------------------------------------------------------- */

  function findRelated(county) {
    const sameGroup = groupMap[county.group].counties
      .filter((id) => id !== county.id)
      .map((id) => ({ county: countyMap.get(id), reason: "同属一个产业组，客户与交付网络可共享" }));
    const dominantTrack = county.opportunities[0].track;
    const sameTrack = DATA.counties
      .filter((entry) => entry.id !== county.id && !sameGroup.some((related) => related.county.id === entry.id) && entry.opportunities.some((opp) => opp.track === dominantTrack))
      .map((entry) => ({ county: entry, reason: `同样聚焦${trackMap[dominantTrack].name}，能力模块可复用` }));
    return [...sameGroup, ...sameTrack].slice(0, 4);
  }

  function countyTemplate(county) {
    const group = groupMap[county.group];
    const related = findRelated(county);
    const style = `--group-color:${group.color};--group-soft:${group.soft};--group-ink:${group.ink}`;
    return `
      <div class="county-page" style="${style}">
        <section class="county-hero">
          <div class="county-hero-inner">
            <div class="county-hero-copy reveal">
              <nav class="breadcrumb" aria-label="面包屑导航">
                <a href="#/">全市图谱</a><span class="sep">/</span>
                <button type="button" class="text-btn" data-home-section="county-explorer" style="padding:0;font-size:11px">区县查询</button><span class="sep">/</span>
                <span>${esc(county.name)}</span>
              </nav>
              <div class="county-hero-meta" style="margin-top:24px">
                <span class="county-hero-code">${esc(county.code)} · ${esc(group.code)}组 ${esc(group.short)}</span>
                <span class="county-hero-role">${esc(county.role)}</span>
              </div>
              <h1>${esc(county.name)}</h1>
              <div class="county-hero-title">${esc(county.title)}</div>
              <p class="county-hero-thesis">${esc(county.tagline)}</p>
              <div class="county-industry-tags">
                ${county.industries.map((industry) => `<span class="tag">${esc(industry)}</span>`).join("")}
              </div>
              <div class="county-hero-actions">
                <button class="btn btn-dark" type="button" data-home-section="opportunity-matrix">在机会矩阵中查看 ${icon("compass")}</button>
                <button class="compare-toggle ${state.compare.includes(county.id) ? "is-selected" : ""}" type="button" data-compare-id="${county.id}" aria-pressed="${state.compare.includes(county.id)}" style="height:46px;padding:0 14px;border-color:var(--line);background:${state.compare.includes(county.id) ? "var(--ink)" : "rgba(255,255,255,.6)"}">${compareButtonInner(county.id)}</button>
              </div>
            </div>
            <aside class="county-signal-panel reveal reveal-delay-1" aria-label="${esc(county.name)}关键底盘信号">
              <div class="signal-panel-head"><span>先看底盘 / KEY SIGNALS</span><span>${county.signals.some((signal) => signal.kind === "material") ? "含材料口径 · 待核验原文" : "方向初筛 · 不含未核验统计"}</span></div>
              <div class="signal-list">
                ${county.signals.map((signal) => `
                  <div class="signal-row">
                    <div class="signal-value">${esc(signal.value)}</div>
                    <div class="signal-desc">
                      <strong>${esc(signal.label)} ${kindTag(signal.kind)}</strong>
                      <span>${esc(signal.note)}</span>
                    </div>
                  </div>`).join("")}
              </div>
              <div class="county-coordinate-row">
                <div class="coordinate-mini"><span>机会坐标</span><span class="coordinate-mini-values"><span>复制 ${county.coordinate.x}</span><span>壁垒 ${county.coordinate.y}</span></span></div>
                <span class="coordinate-mini-note">编辑研判 · 非统计排名</span>
              </div>
            </aside>
          </div>
        </section>

        <div class="county-main">
          <section class="county-logic" aria-label="产业底盘到机会的判断链">
            <div class="logic-block">
              <div class="logic-label">${icon("factory")} 01 · 产业底盘</div>
              <h2>${esc(county.title)}</h2>
              <p>${esc(county.baseline)}</p>
            </div>
            <div class="logic-block">
              <div class="logic-label">${icon("target")} 02 · 结构矛盾</div>
              <h2>为什么这里会长出服务机会</h2>
              <p>${esc(county.contradiction)}</p>
            </div>
          </section>

          <section class="county-section county-evidence-section" aria-labelledby="countyEvidenceTitle">
            <div class="county-section-head">
              <div>
                <span class="eyebrow">EVIDENCE & DATA CALIBER</span>
                <h2 id="countyEvidenceTitle">关键数据与证据状态</h2>
              </div>
              <p>数字与官方口径尚未完成原文核验，统一保留 ${esc(DATA.meta.todoLabel || "TODO-待核实")}；不以编辑研判替代官方统计。</p>
            </div>
            <div class="county-metric-grid">
              ${county.keyMetrics.map((metric) => `
                <article class="county-metric-card ${metric.verificationStatus === (DATA.meta.todoLabel || "TODO-待核实") ? "is-missing" : "is-verified"}">
                  <div class="county-metric-head"><span>${esc(metric.label)}</span><em>${esc(metric.verificationStatus)}</em></div>
                  <strong>${esc(metric.display)}</strong>
                  <dl>
                    <div><dt>统计年份</dt><dd>${esc(metric.periodYear)}</dd></div>
                    <div><dt>统计口径</dt><dd>${esc(metric.scope)}</dd></div>
                    <div><dt>来源</dt><dd>${esc(metric.sourceTitle)}</dd></div>
                  </dl>
                  <p>${esc(metric.note)}</p>
                </article>`).join("")}
            </div>
            <div class="county-evidence-extra">
              <div><span>主导与特色产业</span><p>${esc(county.leadIndustry || county.title)} · ${(county.characteristicIndustries || county.industries).map(esc).join(" / ")}</p></div>
              <div><span>特色产业园区</span><p class="is-todo">${esc(county.parks?.[0]?.name || DATA.meta.todoLabel || "TODO-待核实")}</p><small>${esc(county.parks?.[0]?.note || "待官方园区名录核验")}</small></div>
              <div><span>代表企业 / 项目 / 平台</span><p class="${county.representativeEntities?.[0]?.name === (DATA.meta.todoLabel || "TODO-待核实") ? "is-todo" : ""}">${(county.representativeEntities || []).map((entity) => esc(entity.name)).join("、")}</p><small>${esc(county.representativeEntitiesNote || "")}</small></div>
            </div>
            <div class="county-evidence-foot">${icon("shield")}<span><strong>数据更新时间：</strong>${esc(DATA.meta.updatedAt)} · <strong>证据说明：</strong>${esc(county.narrativeEvidence?.note || "")} · ${esc(DATA.meta.disclaimer)}</span></div>
          </section>

          <section class="county-section" id="county-opportunities" aria-labelledby="countyOppTitle">
            <div class="county-section-head">
              <div>
                <span class="eyebrow">SERVICE OPPORTUNITIES</span>
                <h2 id="countyOppTitle">${esc(county.shortName)}的 3 个外源方案落地机会</h2>
              </div>
              <p>每一项先匹配外部产品/解决方案，再拆赣州适用场景、付费方、本地商务销售与交付缺位、合作方式和 90 天验证动作。</p>
            </div>
            <div class="opp-list">
              ${county.opportunities.map((opp, index) => {
                const track = trackMap[opp.track];
                const primarySolution = solutionMap.get(opp.primarySolutionId);
                const auxiliarySolutions = (opp.solutionIds || []).slice(1).map((id) => solutionMap.get(id)).filter(Boolean);
                return `
                  <article class="opp-card" id="opp-${esc(opp.id)}" style="--track-color:${track.color};--track-soft:${track.soft}">
                    <div class="opp-rail">
                      <span class="opp-rail-no">${String(index + 1).padStart(2, "0")}</span>
                      <span class="opp-rail-line"></span>
                      <span class="opp-rail-track">${icon(track.icon)}</span>
                    </div>
                    <div class="opp-body">
                      <div class="opp-top">
                        <div class="opp-tags">
                          ${trackTag(opp.track)}
                          <span class="priority-tag"><b>${esc(opp.priority)}</b>${esc(priorityLabel(opp.priority))}</span>
                          ${(opp.serviceCategories || []).map((categoryId, categoryIndex) => serviceCategoryTag(categoryId, categoryIndex === 0)).join("")}
                        </div>
                        <span class="opp-top-note">${esc(opp.priorityRationale || DATA.priorities[opp.priority].desc)}</span>
                      </div>
                      <h3>${esc(opp.name)}</h3>
                      <p class="opp-headline">${esc(opp.headline)}</p>
                      <p class="opp-why">${esc(opp.why)}</p>
                      <div class="opp-solution-match">
                        <div class="opp-solution-head">
                          <span>${icon("layers")}外源产品 / 方案匹配</span>
                          <a href="#/solutions">查看外源方案库 ${icon("arrowUpRight")}</a>
                        </div>
                        <h4>${esc(primarySolution?.name || "待匹配外源方案")}</h4>
                        <p class="opp-solution-product">${esc(primarySolution?.productForm || "")}</p>
                        <div class="opp-solution-grid">
                          <div><span>外部供给画像</span><p>${esc(primarySolution?.providerProfile || "")}</p></div>
                          <div><span>赣州适配场景</span><p>${esc(primarySolution?.gannanFit || "")}</p></div>
                          <div><span>本地商务销售 / 交付缺位</span><p>${(primarySolution?.localizationNeeds || []).map(esc).join("；")}</p></div>
                          <div><span>合作落地方式</span><p>${esc(primarySolution?.deliveryModel || "")}</p></div>
                        </div>
                        ${auxiliarySolutions.length ? `<div class="opp-solution-aux"><span>可组合方案</span>${auxiliarySolutions.map((solution) => `<a href="#/solutions">${esc(solution.shortName)}</a>`).join("")}</div>` : ""}
                      </div>
                      <dl class="opp-spec-grid">
                        <div class="opp-spec"><dt>谁会付费 · PAYER</dt><dd>${esc(opp.payer)}</dd></div>
                        <div class="opp-spec"><dt>赣州首单 / 试点 · PILOT</dt><dd>${esc(opp.offer)}</dd></div>
                        <div class="opp-spec"><dt>收益模型 · MODEL</dt><dd>${esc(opp.model)}</dd></div>
                        <div class="opp-spec"><dt>本地交付壁垒 · MOAT</dt><dd>${esc(opp.moat)}</dd></div>
                      </dl>
                      <div class="opp-validation">
                        <div class="validation-item">${icon("clock")}<div><strong>90 天验证动作</strong><p>${esc(opp.validation)}</p></div></div>
                        <div class="validation-item">${icon("bars")}<div><strong>关键验证指标</strong><p>${esc(opp.kpi)}</p></div></div>
                      </div>
                    </div>
                  </article>`;
              }).join("")}
            </div>
          </section>

          <section class="county-section" aria-labelledby="roadmapTitle">
            <div class="county-section-head">
              <div>
                <span class="eyebrow">FROM FIRST ORDER TO NETWORK</span>
                <h2 id="roadmapTitle">落地路线：先拿首单，再做标准品，最后跨县复制</h2>
              </div>
              <p>对高壁垒赛道，第一阶段可以更慢；对平台型赛道，首单与续费验证必须先于重资产投入。</p>
            </div>
            <div class="roadmap-grid">
              ${county.roadmap.map((step, index) => `
                <article class="roadmap-step" style="--step-i:${index}">
                  <div class="roadmap-period">${esc(step.period)}</div>
                  <h3>${esc(step.title)}</h3>
                  <p>${esc(step.text)}</p>
                </article>`).join("")}
            </div>
          </section>

          <section class="county-section" aria-labelledby="riskTitle">
            <div class="county-section-head">
              <div>
                <span class="eyebrow">RISKS & PRECONDITIONS</span>
                <h2 id="riskTitle">两个先决问题，决定机会能否变成生意</h2>
              </div>
            </div>
            <div class="risk-grid">
              ${county.risks.map((risk, index) => `
                <div class="risk-item">${icon("alert")}<div><strong>前置校验 0${index + 1}</strong><p>${esc(risk)}</p></div></div>`).join("")}
            </div>
          </section>

          <section class="related-section" aria-labelledby="relatedTitle">
            <div class="county-section-head">
              <div>
                <span class="eyebrow">CONTINUE EXPLORING</span>
                <h2 id="relatedTitle">相邻机会：从单县能力到跨县网络</h2>
              </div>
              <p>相邻区县不是简单推荐，而是共享客户、标准品、专家或交付网络的潜在复制对象。</p>
            </div>
            <div class="related-grid">
              ${related.map(({ county: item, reason }) => {
                const relGroup = groupMap[item.group];
                return `
                  <a class="related-card" href="#/county/${item.id}" style="--related-color:${relGroup.color};--related-ink:${relGroup.ink}">
                    <div class="related-card-top"><span class="related-card-code">${esc(item.code)}</span>${icon("arrowUpRight")}</div>
                    <strong>${esc(item.name)}</strong>
                    <span>${esc(item.title)}</span>
                    <p>${esc(reason)}</p>
                  </a>`;
              }).join("")}
            </div>
            <div class="county-source-bar">${icon("info")}<span><strong>${esc(county.name)}资料口径：</strong>数据更新时间 ${esc(DATA.meta.updatedAt)}。产业方向与部分量化数字来自委托材料，年份、原文与统计口径统一标记 ${esc(DATA.meta.todoLabel)}；服务机会、优先级、90 天动作与风险为编辑研判。${esc(DATA.meta.disclaimer)}</span></div>
          </section>
        </div>
      </div>`;
  }

  function renderCounty(countyId) {
    const county = countyMap.get(countyId);
    if (!county) {
      location.hash = "#/";
      return;
    }
    disposeMapCharts();
    state.route = "county";
    document.title = `${county.name}｜${county.title}｜赣州制造服务机会图谱`;
    setActiveNav("counties");
    app.innerHTML = countyTemplate(county);
    hydrateStaticIcons(app);
    syncCompareUI();
    window.scrollTo({ top: 0, behavior: "auto" });
    if (state.pendingOpp) {
      const oppId = state.pendingOpp;
      state.pendingOpp = null;
      window.setTimeout(() => {
        const target = document.getElementById(`opp-${oppId}`);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "center" });
          target.classList.add("is-highlighted");
          window.setTimeout(() => target.classList.remove("is-highlighted"), 2300);
        }
      }, 80);
    }
  }

  /* -----------------------------------------------------------------------
   * SEARCH
   * --------------------------------------------------------------------- */

  const searchEntries = buildSearchIndex();

  function buildSearchIndex() {
    const featuredCounties = new Set(["nankang", "longnan", "xinfeng", "ganxian", "zhanggong", "dayu", "shicheng"]);
    const featuredOpps = new Set(["nk-01", "ln-01", "gx-01", "zg-01", "yd-01"]);
    const entries = [];
    DATA.counties.forEach((county) => {
      const group = groupMap[county.group];
      entries.push({
        type: "区县",
        typeKey: "county",
        title: county.name,
        subtitle: `${county.title} · ${county.tagline}`,
        meta: group.short,
        color: group.color,
        soft: group.soft,
        icon: "factory",
        target: `#/county/${county.id}`,
        featured: featuredCounties.has(county.id),
        haystack: [county.name, county.shortName, county.code, county.title, county.role, county.tagline, county.baseline, county.contradiction, ...county.industries, group.name, ...county.opportunities.flatMap((opp) => [opp.name, opp.why, opp.payer, opp.offer])].join(" ").toLowerCase()
      });
      entries.push({
        type: "产业方向",
        typeKey: "industry",
        title: `${county.title}`,
        subtitle: `${county.name} · ${county.industries.join(" / ")}`,
        meta: "进入区县图谱",
        color: group.color,
        soft: group.soft,
        icon: "layers",
        target: `#/county/${county.id}`,
        featured: false,
        haystack: [county.name, county.title, ...county.industries, county.baseline].join(" ").toLowerCase()
      });
      county.opportunities.forEach((opp) => {
        const track = trackMap[opp.track];
        entries.push({
          type: "服务机会",
          typeKey: "opportunity",
          title: opp.name,
          subtitle: `${county.name} · ${opp.headline}`,
          meta: `${serviceCategoryMap.get(opp.primaryServiceCategory)?.short || track.short} · ${opp.priority}`,
          color: track.color,
          soft: track.soft,
          icon: track.icon,
          target: `#/county/${county.id}`,
          oppId: opp.id,
          featured: featuredOpps.has(opp.id),
          haystack: [
            opp.name, opp.headline, opp.why, opp.payer, opp.offer, opp.model, opp.moat, county.name, county.title, track.name,
            priorityLabel(opp.priority), ...(opp.serviceCategories || []).map((id) => serviceCategoryMap.get(id)?.name || id),
            ...(opp.solutionIds || []).flatMap((id) => {
              const solution = solutionMap.get(id);
              return solution ? [solution.name, solution.productForm, solution.providerProfile, solution.gannanFit] : [];
            }),
            ...county.industries
          ].join(" ").toLowerCase()
        });
      });
    });
    (DATA.externalSolutions || []).forEach((solution) => {
      const category = serviceCategoryMap.get(solution.categoryId);
      entries.push({
        type: "外源方案",
        typeKey: "solution",
        title: solution.name,
        subtitle: solution.productForm,
        meta: category?.short || "方案",
        color: category?.color || "#15877a",
        soft: "#e9f5f1",
        icon: "layers",
        target: "#/solutions",
        solutionId: solution.id,
        featured: false,
        haystack: [solution.name, solution.shortName, solution.productForm, solution.providerProfile, solution.gannanFit, ...solution.localizationNeeds, solution.deliveryModel, ...solution.requirements, category?.name].join(" ").toLowerCase()
      });
    });
    return entries;
  }

  function getSearchItems(query) {
    const q = query.trim().toLowerCase();
    if (!q) {
      return searchEntries
        .filter((entry) => entry.featured)
        .sort((a, b) => {
          const order = { county: 0, solution: 1, opportunity: 2, industry: 3 };
          return order[a.typeKey] - order[b.typeKey];
        })
        .slice(0, 12);
    }
    const terms = q.split(/\s+/);
    return searchEntries
      .filter((entry) => terms.every((term) => entry.haystack.includes(term)))
      .map((entry) => {
        const title = entry.title.toLowerCase();
        let score = 20;
        if (title === q) score += 100;
        else if (title.startsWith(q)) score += 70;
        else if (title.includes(q)) score += 45;
        if (entry.typeKey === "opportunity") score += 8;
        if (entry.typeKey === "solution") score += 7;
        if (entry.typeKey === "county") score += 5;
        return { entry, score };
      })
      .sort((a, b) => b.score - a.score || a.entry.title.length - b.entry.title.length)
      .slice(0, 18)
      .map((item) => item.entry);
  }

  function renderSearchResults() {
    if (!searchResults) return;
    const items = getSearchItems(state.search.query);
    state.search.items = items;
    if (!items.length) {
      searchResults.innerHTML = `<div class="search-empty">没有找到“${esc(state.search.query)}”。试试：PCB、共享设计、检测、中试、品牌、食品。</div>`;
      return;
    }
    if (state.search.active >= items.length) state.search.active = 0;
    const groups = state.search.query.trim()
      ? [{ key: "result", label: `找到 ${items.length} 条结果` }]
      : [
          { key: "county", label: "区县入口" },
          { key: "opportunity", label: "热门服务机会" }
        ];
    let indexCounter = 0;
    searchResults.innerHTML = groups.map((group) => {
      const groupItems = group.key === "result" ? items : items.filter((entry) => entry.typeKey === group.key);
      if (!groupItems.length) return "";
      return `<div class="search-group-label">${esc(group.label)}</div>${groupItems.map((entry) => {
        const itemIndex = indexCounter++;
        return `
          <button class="search-result ${itemIndex === state.search.active ? "is-active" : ""}" type="button" data-search-index="${itemIndex}" style="--result-color:${entry.color};--result-soft:${entry.soft}">
            <span class="search-result-icon">${icon(entry.icon)}</span>
            <span class="search-result-main"><strong>${esc(entry.title)}</strong><small>${esc(entry.type)} · ${esc(entry.subtitle)}</small></span>
            <span class="search-result-meta">${esc(entry.meta)}</span>
          </button>`;
      }).join("")}`;
    }).join("");
  }

  function openSearch(prefill) {
    if (!searchDialog || searchDialog.open) return;
    closeMobileNav();
    state.search.query = prefill || "";
    state.search.active = 0;
    globalSearch.value = state.search.query;
    renderSearchResults();
    searchDialog.showModal();
    document.body.classList.add("dialog-open");
    window.setTimeout(() => globalSearch.focus(), 20);
  }

  function closeDialog(dialog) {
    if (dialog && dialog.open) dialog.close();
  }

  function openSearchEntry(index) {
    const entry = state.search.items[index];
    if (!entry) return;
    closeDialog(searchDialog);
    if (entry.oppId) state.pendingOpp = entry.oppId;
    const targetHash = entry.target;
    if (location.hash === targetHash) {
      if (state.route === "county") {
        renderCounty(targetHash.split("/").pop());
      }
    } else {
      location.hash = targetHash;
    }
  }

  /* -----------------------------------------------------------------------
   * COMPARE
   * --------------------------------------------------------------------- */

  function toggleCompare(countyId) {
    if (!countyMap.has(countyId)) return;
    const index = state.compare.indexOf(countyId);
    if (index >= 0) {
      state.compare.splice(index, 1);
      showToast(`已从对比中移除 ${countyMap.get(countyId).name}`);
    } else {
      if (state.compare.length >= 3) {
        showToast("最多选择 3 个区县，请先移除一个");
        return;
      }
      state.compare.push(countyId);
      showToast(`已加入 ${countyMap.get(countyId).name}，可继续选择 ${2 - Math.max(0, state.compare.length - 1)} 个`);
    }
    saveCompare();
    syncCompareUI();
  }

  function syncCompareUI() {
    document.querySelectorAll("[data-compare-id]").forEach((button) => {
      const id = button.dataset.compareId;
      const selected = state.compare.includes(id);
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", String(selected));
      button.innerHTML = compareButtonInner(id);
      if (state.route === "county") {
        button.style.background = selected ? "var(--ink)" : "rgba(255,255,255,.6)";
        button.style.color = selected ? "#fff" : "";
      }
    });
    if (!compareDock) return;
    const count = state.compare.length;
    compareDock.hidden = count === 0 || document.body.classList.contains("dialog-open");
    const countEl = document.getElementById("compareCount");
    if (countEl) countEl.textContent = String(count);
    const chips = document.getElementById("compareChips");
    if (chips) {
      chips.innerHTML = state.compare.map((id) => {
        const county = countyMap.get(id);
        return `<span class="compare-chip">${esc(county.name)}<button type="button" data-remove-compare="${county.id}" aria-label="移除${esc(county.name)}">${icon("x")}</button></span>`;
      }).join("");
    }
    const openBtn = document.getElementById("openCompareBtn");
    if (openBtn) {
      openBtn.disabled = count < 2;
      openBtn.innerHTML = `${count === 1 ? "再选 1 个" : "开始对比"} ${icon("arrowRight")}`;
    }
  }

  function renderCompareTable() {
    const body = document.getElementById("compareBody");
    if (!body) return;
    const counties = state.compare.map((id) => countyMap.get(id)).filter(Boolean);
    if (counties.length < 2) return;
    body.innerHTML = `
      <div class="compare-mobile-hint">${icon("arrowRight")}左右滑动查看完整对比表</div>
      <table class="compare-table">
        <thead>
          <tr>
            <th>对比维度</th>
            ${counties.map((county) => {
              const group = groupMap[county.group];
              return `<th style="--col-color:${group.color};--col-ink:${group.ink}"><div class="compare-county-head"><strong>${esc(county.name)}</strong><span>${esc(county.title)}</span></div></th>`;
            }).join("")}
          </tr>
        </thead>
        <tbody>
          <tr><td>机会角色</td>${counties.map((county) => `<td><strong>${esc(county.role)}</strong><br>${esc(county.tagline)}</td>`).join("")}</tr>
          <tr><td>所属分组</td>${counties.map((county) => `<td>${esc(groupMap[county.group].name)}</td>`).join("")}</tr>
          <tr><td>关键数据状态</td>${counties.map((county) => {
            const scale = county.keyMetrics?.find((metric) => metric.id === "scale");
            const enterprise = county.keyMetrics?.find((metric) => metric.id === "enterpriseCount");
            return `<td><strong>${esc(scale?.label || "产业规模")}：${esc(scale?.display || "TODO-待核实")}</strong><br>${esc(enterprise?.label || "企业数量")}：${esc(enterprise?.display || "TODO-待核实")}<br><span class="compare-todo">${esc(DATA.meta.todoLabel)}</span></td>`;
          }).join("")}</tr>
          <tr><td>结构矛盾</td>${counties.map((county) => `<td>${esc(county.contradiction)}</td>`).join("")}</tr>
          <tr><td>机会坐标</td>${counties.map((county) => `<td><strong>复制潜力 ${county.coordinate.x} / 壁垒 ${county.coordinate.y}</strong><br>编辑研判，仅作相对比较</td>`).join("")}</tr>
          <tr><td>服务类型覆盖</td>${counties.map((county) => {
            const ids = [...new Set(county.opportunities.flatMap((opp) => opp.serviceCategories || []))];
            return `<td><div class="compare-category-tags">${ids.map((id) => serviceCategoryTag(id, county.opportunities.some((opp) => opp.primaryServiceCategory === id))).join("")}</div></td>`;
          }).join("")}</tr>
          <tr><td>优先级组合</td>${counties.map((county) => {
            const counts = { A: 0, B: 0, C: 0 };
            county.opportunities.forEach((opp) => { counts[opp.priority] += 1; });
            return `<td><div class="compare-priority-row">${["A", "B", "C"].map((level) => `<span class="priority-pill priority-${level.toLowerCase()}">${level} ${counts[level]}</span>`).join("")}</div><small>A 优先验证 · B 联合验证 · C 前瞻占位</small></td>`;
          }).join("")}</tr>
          <tr><td>3 个服务切口</td>${counties.map((county) => `
            <td><ul class="compare-opp-list">${county.opportunities.map((opp) => `<li style="--track-color:${trackMap[opp.track].color}"><strong>${esc(opp.name)}</strong><span>${esc(serviceCategoryMap.get(opp.primaryServiceCategory)?.name || "")} · ${esc(priorityLabel(opp.priority))} · ${esc(opp.model)}</span></li>`).join("")}</ul></td>`).join("")}</tr>
          <tr><td>首个 90 天验证</td>${counties.map((county) => `<td>${esc(county.opportunities[0].validation)}</td>`).join("")}</tr>
          <tr><td>首要前置校验</td>${counties.map((county) => `<td>${esc(county.risks[0])}</td>`).join("")}</tr>
          <tr><td>数据口径</td>${counties.map((county) => `<td>数据更新时间 ${esc(DATA.meta.updatedAt)}。量化数字与产业方向来自委托材料或初筛，年份、原文、口径统一 ${esc(DATA.meta.todoLabel)}；服务机会与优先级为编辑研判。</td>`).join("")}</tr>
        </tbody>
      </table>`;
  }

  function openCompare() {
    if (state.compare.length < 2 || !compareDialog) return;
    renderCompareTable();
    compareDialog.showModal();
    document.body.classList.add("dialog-open");
    compareDock.hidden = true;
  }

  /* -----------------------------------------------------------------------
   * GANZHOU INDUSTRY MAP
   * --------------------------------------------------------------------- */

  function loadScriptOnce(src) {
    return new Promise((resolve, reject) => {
      const existing = document.querySelector(`script[data-atlas-src="${src}"]`);
      if (existing) {
        if (existing.dataset.loaded === "true") resolve();
        else {
          existing.addEventListener("load", resolve, { once: true });
          existing.addEventListener("error", () => reject(new Error(`无法加载 ${src}`)), { once: true });
        }
        return;
      }
      const script = document.createElement("script");
      script.src = src;
      script.dataset.atlasSrc = src;
      script.onload = () => {
        script.dataset.loaded = "true";
        resolve();
      };
      script.onerror = () => reject(new Error(`无法加载 ${src}`));
      document.head.appendChild(script);
    });
  }

  async function loadMapAssets() {
    const mapState = state.map;
    if (mapState.data && mapState.geo && window.echarts) return;
    if (mapState.loadPromise) return mapState.loadPromise;
    mapState.loading = true;
    mapState.loadPromise = (async () => {
      if (!window.echarts) await loadScriptOnce("./vendor/echarts.min.js");

      let data;
      let geo;
      if (location.protocol === "file:") {
        // file:// pages cannot fetch local JSON. Use auto-generated mirrors of the same JSON files.
        await loadScriptOnce("./data/ganzhou-map-data.fallback.js");
        await loadScriptOnce("./data/ganzhou-map-geojson.fallback.js");
        data = window.__ATLAS_MAP_DATA__;
        geo = window.__ATLAS_MAP_GEOJSON__;
      } else {
        try {
          const [dataResponse, geoResponse] = await Promise.all([
            fetch("./data/ganzhou-map-data.json"),
            fetch("./data/ganzhou-map.geojson")
          ]);
          if (!dataResponse.ok || !geoResponse.ok) throw new Error("地图数据文件读取失败");
          data = await dataResponse.json();
          geo = await geoResponse.json();
        } catch (error) {
          await loadScriptOnce("./data/ganzhou-map-data.fallback.js");
          await loadScriptOnce("./data/ganzhou-map-geojson.fallback.js");
          data = window.__ATLAS_MAP_DATA__;
          geo = window.__ATLAS_MAP_GEOJSON__;
          if (!data || !geo) throw error;
        }
      }

      if (!data?.counties || data.counties.length !== 20) throw new Error("地图数据必须包含 20 个观察单元");
      if (!geo?.features || geo.features.length !== 18) throw new Error("标准赣州 GeoJSON 应包含 18 个行政区县");
      if (!window.echarts) throw new Error("ECharts 未成功加载");

      mapState.data = data;
      mapState.geo = geo;
      mapState.loading = false;
      window.echarts.registerMap(data.meta.mapKey, geo);
    })();

    try {
      await mapState.loadPromise;
    } catch (error) {
      mapState.loading = false;
      throw error;
    }
  }

  function disposeMapCharts() {
    const mapState = state.map;
    Object.values(mapState.charts).forEach((chart) => {
      if (chart && !chart.isDisposed()) chart.dispose();
    });
    if (mapState.mapChart && !mapState.mapChart.isDisposed()) mapState.mapChart.dispose();
    mapState.mapChart = null;
    mapState.charts = {};
  }

  function mapLoadingTemplate() {
    return `
      <div class="map-page map-page--loading">
        <div class="map-loading-inner">
          <span class="map-loading-mark">${icon("map")}</span>
          <span class="eyebrow">GANZHOU INDUSTRY ATLAS</span>
          <h1>正在加载赣南地图</h1>
          <p>读取标准 GeoJSON、产业数据与 ECharts 图表组件…</p>
          <div class="map-loading-bar"><i></i></div>
        </div>
      </div>`;
  }

  function mapErrorTemplate(message) {
    return `
      <div class="map-page map-page--loading">
        <div class="map-loading-inner map-loading-inner--error">
          <span class="map-loading-mark">${icon("alert")}</span>
          <span class="eyebrow">MAP LOAD ERROR</span>
          <h1>产业地图暂时无法加载</h1>
          <p>${esc(message || "请检查本地数据文件，或在联网环境中刷新页面。")}</p>
          <button class="btn btn-primary" type="button" data-map-retry>${icon("refresh")}重新加载</button>
        </div>
      </div>`;
  }

  function mapPageTemplate(data) {
    const meta = data.meta;
    return `
      <div class="map-page" style="--map-ink:#10231e;--map-paper:#f3f5ef">
        <section class="map-head-band">
          <div class="map-head-inner">
            <div class="map-head-copy">
              <span class="eyebrow">${esc(data.cityOverview.kicker)}</span>
              <nav class="map-breadcrumb" id="mapBreadcrumb" aria-label="产业地图面包屑"></nav>
              <h1>赣南地图</h1>
              <p>20 个区县与功能区按四类产业集群着色。点击任一观察单元，立刻看清它的产业底盘、链条环节与可切入的生产性服务机会。</p>
            </div>
            <div class="map-head-status" aria-label="地图规格">
              <div><strong>18</strong><span>标准行政边界</span></div>
              <div><strong>2</strong><span>功能区点位叠加</span></div>
              <div><strong>${data.counties.reduce((sum, county) => sum + county.serviceOpportunities.length, 0)}</strong><span>服务机会</span></div>
              <em>${icon("shield")}${esc(meta.status)}</em>
            </div>
          </div>
        </section>

        <div class="map-page-body">
          <section class="map-filter-panel" aria-label="产业筛选与图例">
            <div class="map-filter-heading">
              <div>
                <span class="map-filter-title">按产业集群筛选</span>
                <small>沿用现有图谱四色分组；功能区以点位标记参与筛选</small>
              </div>
              <button class="map-all-btn" type="button" data-map-reset>${icon("target")}全市总览</button>
            </div>
            <div class="map-filter-chips" id="mapFilterChips"></div>
          </section>

          <div class="map-dashboard-grid">
            <section class="map-board-card" aria-labelledby="mapScopeTitle">
              <div class="map-board-head">
                <div>
                  <span class="eyebrow">CLICK TO EXPLORE</span>
                  <h2 id="mapScopeTitle">赣州市 · 全市总览</h2>
                </div>
                <div class="map-board-meta">
                  <span>${icon("map")} 标准 GeoJSON</span>
                  <span>${icon("layers")} ECharts 联动</span>
                </div>
              </div>
              <div class="map-chart-frame">
                <div id="industryMapChart" class="map-echart-map" role="img" aria-label="赣州市 18 个行政区县与蓉江新区、赣州经开区 2 个功能区点位的交互式产业地图"></div>
                <div class="map-chart-float-hint">${icon("compass")}<span>悬浮看指标 · 点击钻取 · 滚轮或双指缩放</span></div>
              </div>
              <div class="map-board-foot">
                <div class="map-legend-cities">
                  ${data.clusterGroups.map((group) => `<span><i style="background:${group.color}"></i>${esc(group.name)}</span>`).join("")}
                </div>
                <p><strong>点标记：</strong>蓉江新区、赣州经开区不在标准 18 区县 GeoJSON 中，以示意点位叠加，不编造边界。</p>
                <div class="map-keyboard-index" aria-label="键盘快速选择区县">
                  <span>键盘快速选择</span>
                  <div>${data.counties.map((county) => `<button type="button" data-map-county="${county.id}" style="--county-dot:${mapFilterById(county.group)?.color || "#15877a"}"><i></i>${esc(county.shortName)}</button>`).join("")}</div>
                </div>
              </div>
            </section>

            <aside class="district-panel" id="mapDistrictPanel" aria-live="polite"></aside>
          </div>

          <section class="map-chart-grid" aria-label="区县与全市产业联动图表">
            <article class="map-chart-card">
              <div class="map-chart-card-head">
                <div><h2 id="structureChartTitle">产业结构图</h2><p id="structureChartNote">区县覆盖数 · 同一县可多标签</p></div>
                <span class="map-chart-badge" id="structureChartBadge">全市</span>
              </div>
              <div id="mapStructureChart" class="map-echart-small" role="img" aria-label="产业结构联动图"></div>
            </article>
            <article class="map-chart-card">
              <div class="map-chart-card-head">
                <div><h2 id="priorityChartTitle">服务机会优先级图</h2><p id="priorityChartNote">机会数 · 编辑研判</p></div>
                <span class="map-chart-badge" id="priorityChartBadge">全市</span>
              </div>
              <div id="mapPriorityChart" class="map-echart-small" role="img" aria-label="生产性服务机会优先级联动图"></div>
            </article>
            <article class="map-chart-card">
              <div class="map-chart-card-head">
                <div><h2 id="comparisonChartTitle">规模指标（异口径） / 企业数量</h2><p id="comparisonChartNote">待核验材料数据仅作线索，不作同口径排名</p></div>
                <div class="map-metric-switch" role="group" aria-label="对比指标切换">
                  <button type="button" data-map-metric="scale">规模指标</button>
                  <button type="button" data-map-metric="enterprise">企业数量</button>
                </div>
              </div>
              <div id="mapComparisonChart" class="map-echart-small" role="img" aria-label="企业数量与营收规模对比联动图"></div>
            </article>
          </section>

          <div class="map-data-note">
            ${icon("info")}
            <p><strong>数据更新时间：</strong>${esc(meta.updated || DATA.meta.updatedAt)} · <strong>数据口径：</strong>${esc(meta.dataPolicy)} 标准边界来源：DataV GeoAtlas 政务边界数据，坐标参考系 ${esc(meta.geojson?.projection || "TODO-待核实")}；正式发布或测绘用途请以自然资源主管部门标准地图为准。${esc(meta.disclaimer || DATA.meta.disclaimer)}</p>
          </div>
        </div>
      </div>`;
  }

  function mapData() {
    return state.map.data;
  }

  function mapCountyById(id) {
    return mapData()?.counties.find((county) => county.id === id) || null;
  }

  function mapCountyByName(name) {
    return mapData()?.counties.find((county) => county.mapFeatureName === name || county.name === name) || null;
  }

  function mapFilterById(id) {
    return mapData()?.clusterGroups.find((group) => group.id === id) || null;
  }

  function mapIndustryById(id) {
    return mapData()?.industryFilters.find((filter) => filter.id === id) || null;
  }

  function mapTrackById(id) {
    return mapData()?.serviceTracks.find((track) => track.id === id) || null;
  }

  function mapCountyMatches(county, filterId) {
    return filterId === "all" || county.group === filterId;
  }

  function countiesForMapFilter(filterId, includeSelected) {
    const data = mapData();
    if (!data) return [];
    const selected = includeSelected ? mapCountyById(state.map.selectedId) : null;
    return data.counties.filter((county) => mapCountyMatches(county, filterId) || county.id === selected?.id);
  }

  function hexToRgb(hex) {
    const clean = String(hex || "#64716c").replace("#", "");
    const value = clean.length === 3 ? clean.split("").map((char) => char + char).join("") : clean;
    return {
      r: parseInt(value.slice(0, 2), 16),
      g: parseInt(value.slice(2, 4), 16),
      b: parseInt(value.slice(4, 6), 16)
    };
  }

  function mixHex(color, target, ratio) {
    const a = hexToRgb(color);
    const b = hexToRgb(target || "#ffffff");
    const mix = (x, y) => Math.round(x + (y - x) * ratio).toString(16).padStart(2, "0");
    return `#${mix(a.r, b.r)}${mix(a.g, b.g)}${mix(a.b, b.b)}`;
  }

  function primaryMapColor(county) {
    return mapFilterById(county.group)?.color || "#15877a";
  }

  function renderMapFilterChips() {
    const host = document.getElementById("mapFilterChips");
    const data = mapData();
    if (!host || !data) return;
    const active = state.map.filter;
    host.innerHTML = `
      <button class="map-filter-chip ${active === "all" ? "is-active" : ""}" type="button" data-map-filter="all" aria-pressed="${active === "all"}">
        <i style="background:#10231e"></i><span>全部产业</span><b>${data.counties.length}</b>
      </button>
      ${data.clusterGroups.map((group) => {
        const count = data.counties.filter((county) => county.group === group.id).length;
        return `<button class="map-filter-chip ${active === group.id ? "is-active" : ""}" type="button" data-map-filter="${group.id}" aria-pressed="${active === group.id}" style="--filter-color:${group.color};--filter-soft:${group.soft}" title="${esc(group.thesis)}"><i style="background:${group.color}"></i><span>${esc(group.name)}</span><b>${count}</b></button>`;
      }).join("")}`;
  }

  function renderMapBreadcrumb(county) {
    const host = document.getElementById("mapBreadcrumb");
    if (!host) return;
    if (!county) {
      host.innerHTML = `<span class="is-current" aria-current="page">赣州市</span><span class="sep">/</span><span>全市总览</span>`;
      return;
    }
    host.innerHTML = `<a href="#/map" title="返回全市视图">赣州市</a><span class="sep">›</span><span class="is-current" aria-current="page">${esc(county.name)}</span><span class="map-back-hint">点击“赣州市”返回全市</span>`;
  }

  function mapTooltipHtml(params) {
    const county = params.data?.countyId ? mapCountyById(params.data.countyId) : mapCountyByName(params.name);
    if (!county) return "";
    const scale = county.metrics.scale;
    const cluster = mapFilterById(county.group);
    const isPoint = county.geometryMode === "point";
    return `
      <div class="map-tip">
        <div class="map-tip-top"><strong>${esc(county.name)}</strong><span>${isPoint ? "功能区点位" : "标准行政边界"}</span></div>
        <div class="map-tip-industry"><i style="background:${cluster?.color || "#15877a"}"></i>${esc(county.groupName)} · ${esc(county.leadIndustry)}</div>
        <div class="map-tip-metric"><b>${esc(scale.display)}</b><span>${esc(scale.label)} · ${esc(scale.periodYear || "TODO-待核实")} · ${esc(scale.verificationStatus || "TODO-待核实")}</span></div>
        <div class="map-tip-sub">${esc(county.role)} · ${county.serviceOpportunities.length} 个服务机会</div>
        <div class="map-tip-hint">点击钻取区县产业与服务机会 →</div>
      </div>`;
  }

  function mapPanelTemplate(county) {
    const data = mapData();
    if (!county) {
      const overview = data.cityOverview;
      return `
        <div class="panel-cover panel-cover--city">
          <div class="panel-cover-top"><span class="eyebrow">${esc(overview.kicker)}</span><span class="panel-geo-badge">${icon("map")}全市视图</span></div>
          <h2>赣州市 <small>全市总览</small></h2>
          <p class="panel-summary panel-summary--lead">${esc(overview.headline)}</p>
          <p class="panel-summary">${esc(overview.summary)}</p>
          <div class="panel-metric-grid">
            ${overview.metrics.map((metric) => `<div><strong>${esc(metric.value)}<small>${esc(metric.unit)}</small></strong><span>${esc(metric.label)}</span><em>${esc(metric.note)}</em></div>`).join("")}
          </div>
        </div>
        <div class="panel-body">
          <section class="panel-section">
            <h3>怎么读这张地图</h3>
            <p>${esc(overview.readingGuide)}</p>
          </section>
          <section class="panel-section">
            <h3>全市优先关注的服务卡位</h3>
            <div class="panel-callout-list">
              ${overview.priorityCallouts.map((item, index) => {
                const track = mapTrackById(item.track);
                return `<button type="button" class="panel-callout" data-map-county="${item.countyId}" style="--opp-color:${track.color}">
                  <span class="panel-callout-no">${String(index + 1).padStart(2, "0")}</span>
                  <span><strong>${esc(item.name)}</strong><small>${esc(item.countyName)} · ${esc(item.trackName)}</small></span>
                  ${icon("arrowUpRight")}
                </button>`;
              }).join("")}
            </div>
          </section>
          <section class="panel-section panel-section--compact">
            <h3>数据透明度</h3>
            <div class="panel-data-tags">
              <span class="kind-tag material">材料规模 4 项 · TODO-待核实</span>
              <span class="kind-tag target">规划目标 1 项 · TODO-待核实</span>
              <span class="kind-tag direction">其余指标 TODO-待核实</span>
              <span class="map-sample-tag">产业结构示例</span>
            </div>
          </section>
        </div>`;
    }

    const primary = mapFilterById(county.group);
    const leadIndustryTag = mapIndustryById(county.industryIds[0]);
    const scale = county.metrics.scale;
    const enterprise = county.metrics.enterprise;
    const isPoint = county.geometryMode === "point";
    return `
      <div class="panel-cover" style="--panel-accent:${primary?.color || "#15877a"}">
        <div class="panel-cover-top"><span class="eyebrow">DISTRICT BRIEF · ${esc(county.groupName)}</span><span class="panel-geo-badge">${icon(isPoint ? "layers" : "map")}${isPoint ? "点位叠加" : "标准边界"}</span></div>
        <h2>${esc(county.name)}</h2>
        <div class="panel-lead-industry"><i></i>${esc(county.leadIndustry)}<span>${esc(county.role)}</span></div>
        <p class="panel-summary panel-summary--lead">${esc(county.summary)}</p>
        <div class="panel-metric-grid">
          <div><strong>${esc(scale.display)}</strong><span>${esc(scale.label)}</span><em>${esc(scale.periodYear || "TODO-待核实")} · ${esc(scale.verificationStatus || "TODO-待核实")}</em></div>
          <div><strong>${esc(enterprise.display)}</strong><span>${esc(enterprise.label)}</span><em>${esc(enterprise.periodYear || "TODO-待核实")} · ${esc(enterprise.verificationStatus || "TODO-待核实")}</em></div>
          <div><strong>3<small>项</small></strong><span>生产性服务机会</span><em>含付费方、首单产品与 90 天验证</em></div>
          <div><strong>${isPoint ? "点位" : "边界"}</strong><span>${isPoint ? "示意位置，待官方核准" : "标准 GeoJSON 行政区县"}</span><em>${esc(county.coordinateNote)}</em></div>
        </div>
      </div>
      <div class="panel-body">
        <section class="panel-section">
          <div class="panel-section-title"><h3>主导产业与产业现状</h3><span class="panel-status-tag" style="color:${primary?.ink || primary?.color || "var(--teal)"}">${esc(primary?.name || county.groupName)} · ${esc(leadIndustryTag?.name || county.leadIndustry)}</span></div>
          <p>${esc(county.industryStatus)}</p>
          <div class="panel-gap"><strong>结构矛盾 / 服务入口</strong><span>${esc(county.structuralGap)}</span></div>
        </section>
        <section class="panel-section">
          <h3>代表企业 / 关键平台 / 链条环节</h3>
          ${county.representativeEnterprises.length
            ? `<div class="panel-entity-list">${county.representativeEnterprises.map((name) => `<span>${icon("building")}${esc(name)}</span>`).join("")}</div>`
            : `<p class="panel-muted-note">${icon("info")}<span>${esc(county.representativeEntitiesNote)}</span></p>`}
          ${county.representativeEnterprises.length ? `<p class="panel-entity-note">${esc(county.representativeEntitiesNote)}</p>` : ""}
          <div class="panel-chain-title">关键链条环节</div>
          <div class="panel-chain-list">${county.chainLinks.map((link, index) => `<span><b>${String(index + 1).padStart(2, "0")}</b>${esc(link)}</span>`).join("")}</div>
        </section>
        <section class="panel-section">
          <div class="panel-section-title"><h3>十五五发展方向</h3><span class="kind-tag direction">研究梳理</span></div>
          <p>${esc(county.fifteenthFive)}</p>
          <p class="panel-source-micro">${esc(county.fifteenthFiveStatus)}</p>
        </section>
        <section class="panel-section panel-section--opportunities">
          <div class="panel-section-title"><h3>外源方案匹配与机会</h3><span class="kind-tag direction">编辑研判</span></div>
          <div class="panel-opportunity-list">
            ${county.serviceOpportunities.map((opp, index) => {
              const track = mapTrackById(opp.track);
              const matchedSolution = solutionMap.get(opp.primarySolutionId);
              return `<article class="panel-opportunity" style="--opp-color:${track.color};--opp-soft:${track.soft}">
                <div class="panel-opp-head"><span><b>${esc(opp.priority)}</b>${esc(DATA.priorities[opp.priority]?.label || "机会研判")}</span><em>${esc(track.name)}</em></div>
                <h4>${String(index + 1).padStart(2, "0")} · ${esc(opp.name)}</h4>
                <p>${esc(opp.headline)}</p>
                <div class="panel-solution-match"><span>匹配外源方案</span><strong>${esc(matchedSolution?.name || "待匹配")}</strong></div>
                <dl><div><dt>赣州试点</dt><dd>${esc(opp.offer)}</dd></div><div><dt>谁会付费</dt><dd>${esc(opp.payer)}</dd></div></dl>
              </article>`;
            }).join("")}
          </div>
          <a class="panel-full-link" href="#/county/${county.id}">查看 ${esc(county.name)} 完整区县图谱 ${icon("arrowRight")}</a>
        </section>
      </div>`;
  }

  function updateMapScope(county) {
    const data = mapData();
    const title = document.getElementById("mapScopeTitle");
    const activeFilter = mapFilterById(state.map.filter);
    if (title) {
      if (county) title.textContent = `当前钻取：${county.name} · ${county.leadIndustry}`;
      else if (activeFilter) {
        const count = data.counties.filter((item) => item.group === activeFilter.id).length;
        title.textContent = `${activeFilter.name} · 匹配 ${count} 个观察单元`;
      } else title.textContent = "赣州市 · 全市总览";
    }
    document.querySelectorAll("[data-map-filter]").forEach((button) => {
      const active = button.dataset.mapFilter === state.map.filter;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  function mapChartOption() {
    const data = mapData();
    const filterId = state.map.filter;
    const selectedId = state.map.selectedId;
    const filter = mapFilterById(filterId);
    const regions = data.counties.filter((county) => county.geometryMode === "boundary").map((county) => {
      const match = mapCountyMatches(county, filterId);
      const selected = county.id === selectedId;
      const color = primaryMapColor(county);
      const areaColor = selected
        ? mixHex(color, "#ffffff", 0.08)
        : match
          ? mixHex(color, "#ffffff", filterId === "all" ? 0.48 : 0.38)
          : "#e4e9e4";
      return {
        name: county.mapFeatureName,
        itemStyle: {
          areaColor,
          borderColor: selected ? "#10231e" : "#ffffff",
          borderWidth: selected ? 3 : 1.25,
          shadowBlur: selected ? 18 : 0,
          shadowColor: selected ? "rgba(16,35,30,.28)" : "transparent"
        },
        emphasis: {
          itemStyle: {
            areaColor: match ? mixHex(color, "#ffffff", selected ? 0.04 : 0.18) : "#d5ddd7",
            borderColor: match ? "#10231e" : "#9aa9a2",
            borderWidth: 2
          },
          label: { show: true, color: "#10231e", fontWeight: "bold" }
        }
      };
    });

    const pointData = data.counties.filter((county) => county.geometryMode === "point").map((county) => {
      const match = mapCountyMatches(county, filterId);
      const selected = county.id === selectedId;
      const color = primaryMapColor(county);
      return {
        name: county.name,
        countyId: county.id,
        value: [county.coordinates[0], county.coordinates[1], match ? 1 : 0],
        symbol: "diamond",
        symbolSize: selected ? 25 : 19,
        itemStyle: {
          color: match ? (selected ? "#f16a43" : color) : "#aebbb5",
          borderColor: selected ? "#10231e" : "#ffffff",
          borderWidth: selected ? 3 : 2,
          opacity: match ? 1 : 0.48,
          shadowBlur: selected ? 14 : 5,
          shadowColor: selected ? "rgba(16,35,30,.35)" : "rgba(16,35,30,.16)"
        },
        label: {
          show: true,
          silent: true,
          position: county.id === "jingkai" ? "left" : "right",
          distance: 7,
          formatter: county.shortName,
          color: match ? "#10231e" : "#7f8e87",
          backgroundColor: "rgba(255,255,255,.9)",
          borderColor: selected ? "#10231e" : "rgba(16,35,30,.12)",
          borderWidth: 1,
          borderRadius: 3,
          padding: [3, 5],
          fontSize: 10,
          fontWeight: 700
        },
        emphasis: { scale: 1.28, label: { show: true } }
      };
    });

    return {
      animationDuration: 450,
      animationDurationUpdate: 360,
      tooltip: {
        trigger: "item",
        confine: true,
        backgroundColor: "transparent",
        borderWidth: 0,
        padding: 0,
        extraCssText: "box-shadow:none;",
        formatter: mapTooltipHtml
      },
      geo: {
        map: data.meta.mapKey,
        roam: true,
        zoom: 1.06,
        scaleLimit: { min: 0.9, max: 3.5 },
        layoutCenter: ["50%", "50%"],
        layoutSize: "96%",
        aspectScale: 0.86,
        selectedMode: false,
        label: { show: false },
        itemStyle: { areaColor: "#e4e9e4", borderColor: "#ffffff", borderWidth: 1.2 },
        emphasis: { label: { show: false } },
        tooltip: {
          show: true,
          trigger: "item",
          confine: true,
          backgroundColor: "transparent",
          borderWidth: 0,
          padding: 0,
          extraCssText: "box-shadow:none;",
          formatter: mapTooltipHtml
        },
        regions
      },
      series: [
        {
          name: "功能区叠加点位",
          type: "scatter",
          coordinateSystem: "geo",
          geoIndex: 0,
          z: 12,
          data: pointData,
          animationDurationUpdate: 300
        }
      ]
    };
  }

  function structureChartOption() {
    const data = mapData();
    const county = mapCountyById(state.map.selectedId);
    if (county) {
      const colors = ["#15877a", "#e8643d", "#2f62d8", "#c69218", "#7958a6"];
      return {
        animationDuration: 420,
        color: colors,
        tooltip: {
          trigger: "item",
          backgroundColor: "#10231e",
          borderWidth: 0,
          textStyle: { color: "#fff", fontSize: 11 },
          formatter: (params) => `${params.name}<br><b>${params.value}%</b> · 示例权重`
        },
        legend: {
          type: "scroll",
          orient: "vertical",
          right: 4,
          top: "center",
          itemWidth: 8,
          itemHeight: 8,
          itemGap: 10,
          textStyle: { color: "#52645e", fontSize: 10 },
          formatter: (name) => name.length > 9 ? `${name.slice(0, 9)}…` : name
        },
        series: [{
          name: "产业结构示例",
          type: "pie",
          radius: ["48%", "74%"],
          center: ["34%", "52%"],
          avoidLabelOverlap: true,
          itemStyle: { borderColor: "#fff", borderWidth: 2, borderRadius: 3 },
          label: { show: false },
          emphasis: { scaleSize: 5, label: { show: false } },
          data: county.structureSample.items
        }],
        graphic: [{
          type: "text",
          left: "34%",
          top: "46%",
          style: { text: `${county.shortName}\n结构示例`, textAlign: "center", fill: "#53665f", font: "600 10px sans-serif", lineHeight: 15 }
        }]
      };
    }

    const filterId = state.map.filter;
    const scope = data.counties.filter((countyItem) => mapCountyMatches(countyItem, filterId));
    const counts = data.industryFilters.map((filter) => ({
      filter,
      value: scope.filter((countyItem) => countyItem.industryIds.includes(filter.id)).length
    })).sort((a, b) => a.value - b.value);
    return {
      animationDuration: 420,
      grid: { left: 78, right: 34, top: 8, bottom: 16 },
      tooltip: {
        trigger: "axis",
        axisPointer: { type: "shadow" },
        backgroundColor: "#10231e",
        borderWidth: 0,
        textStyle: { color: "#fff", fontSize: 11 },
        formatter: (params) => {
          const row = params[0];
          return `${row.name}<br><b>${row.value}</b> 个区县次覆盖`;
        }
      },
      xAxis: { type: "value", show: false, minInterval: 1 },
      yAxis: {
        type: "category",
        data: counts.map((item) => item.filter.name),
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { color: "#52645e", fontSize: 10, margin: 10 }
      },
      series: [{
        type: "bar",
        barWidth: 11,
        showBackground: true,
        backgroundStyle: { color: "#eef2ee", borderRadius: 3 },
        label: { show: true, position: "right", color: "#364c44", fontSize: 10, fontWeight: 700 },
        data: counts.map((item) => ({
          value: item.value,
          itemStyle: {
            color: item.filter.color,
            borderRadius: [0, 3, 3, 0]
          }
        }))
      }]
    };
  }

  function priorityChartOption() {
    const data = mapData();
    const county = mapCountyById(state.map.selectedId);
    const priorityScore = { A: 3, B: 2, C: 1 };
    const priorityColors = { A: "#e8643d", B: "#15877a", C: "#c69218" };

    if (county) {
      const opportunities = county.serviceOpportunities;
      return {
        animationDuration: 420,
        grid: { left: 122, right: 54, top: 12, bottom: 16 },
        tooltip: {
          trigger: "axis",
          axisPointer: { type: "shadow" },
          backgroundColor: "#10231e",
          borderWidth: 0,
          textStyle: { color: "#fff", fontSize: 11 },
          formatter: (params) => {
            const row = params[0];
            const opp = opportunities.find((item) => `${item.name.slice(0, 11)}${item.name.length > 11 ? "…" : ""}` === row.name);
            return opp ? `<b>${esc(opp.name)}</b><br>${opp.trackName} · ${opp.priority} ${esc(priorityLabel(opp.priority))}` : row.name;
          }
        },
        xAxis: { type: "value", min: 0, max: 3, show: false },
        yAxis: {
          type: "category",
          inverse: true,
          data: opportunities.map((opp) => `${opp.name.slice(0, 11)}${opp.name.length > 11 ? "…" : ""}`),
          axisLine: { show: false },
          axisTick: { show: false },
          axisLabel: { color: "#425850", fontSize: 10, margin: 10 }
        },
        series: [{
          type: "bar",
          barWidth: 13,
          showBackground: true,
          backgroundStyle: { color: "#eef2ee", borderRadius: 3 },
          label: {
            show: true,
            position: "right",
            fontSize: 10,
            fontWeight: 700,
            formatter: (params) => {
              const opp = opportunities[params.dataIndex];
              return `${opp.priority} · ${priorityLabel(opp.priority)}`;
            },
            color: "#364c44"
          },
          data: opportunities.map((opp) => ({
            value: priorityScore[opp.priority],
            itemStyle: { color: mapTrackById(opp.track)?.color || priorityColors[opp.priority], borderRadius: [0, 3, 3, 0] }
          }))
        }]
      };
    }

    const scope = countiesForMapFilter(state.map.filter, false);
    const tracks = data.serviceTracks;
    const priorityOrder = ["A", "B", "C"];
    return {
      animationDuration: 420,
      color: priorityOrder.map((priority) => priorityColors[priority]),
      legend: {
        top: 0,
        right: 4,
        itemWidth: 9,
        itemHeight: 9,
        itemGap: 12,
        textStyle: { color: "#5a6b64", fontSize: 10 },
        data: priorityOrder.map((priority) => `${priority} ${priorityLabel(priority)}`)
      },
      grid: { left: 118, right: 22, top: 36, bottom: 18 },
      tooltip: {
        trigger: "axis",
        axisPointer: { type: "shadow" },
        backgroundColor: "#10231e",
        borderWidth: 0,
        textStyle: { color: "#fff", fontSize: 11 }
      },
      xAxis: { type: "value", minInterval: 1, axisLabel: { color: "#7a8982", fontSize: 9 }, splitLine: { lineStyle: { color: "#e4e9e5" } } },
      yAxis: {
        type: "category",
        inverse: true,
        data: tracks.map((track) => track.short),
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { color: "#425850", fontSize: 10, margin: 10 }
      },
      series: priorityOrder.map((priority, index) => ({
        name: `${priority} ${priorityLabel(priority)}`,
        type: "bar",
        stack: "priority",
        barWidth: 15,
        itemStyle: { color: priorityColors[priority], borderRadius: index === priorityOrder.length - 1 ? [0, 3, 3, 0] : 0 },
        emphasis: { focus: "series" },
        data: tracks.map((track) => scope.reduce((sum, countyItem) => sum + countyItem.serviceOpportunities.filter((opp) => opp.track === track.id && opp.priority === priority).length, 0))
      }))
    };
  }

  function emptyChartOption(message) {
    return {
      graphic: [{
        type: "group",
        left: "center",
        top: "middle",
        children: [
          { type: "circle", shape: { cx: 0, cy: -14, r: 14 }, style: { fill: "#eef2ee", stroke: "#cbd5cf", lineWidth: 1 } },
          { type: "text", style: { x: 0, y: -18, text: "…", textAlign: "center", fill: "#65736d", font: "700 18px sans-serif" } },
          { type: "text", style: { x: 0, y: 16, text: message, textAlign: "center", fill: "#65736d", font: "500 11px sans-serif" } }
        ]
      }]
    };
  }

  function comparisonChartOption() {
    const data = mapData();
    const county = mapCountyById(state.map.selectedId);
    const field = state.map.metricMode === "scale" ? "scale" : "enterprise";
    const scope = county
      ? data.counties.filter((item) => item.group === county.group)
      : countiesForMapFilter(state.map.filter, false);
    const entries = scope.map((item) => ({ county: item, metric: item.metrics[field] }))
      .filter((entry) => entry.metric.value !== null && (county || entry.metric.status !== "规划目标"))
      .sort((a, b) => b.metric.value - a.metric.value);

    if (!entries.length) {
      return emptyChartOption(field === "scale" ? "可核验规模指标待补充" : "可核验企业数量待补充");
    }

    const focusFilter = county ? mapFilterById(county.group) : mapFilterById(state.map.filter);
    const baseColor = focusFilter?.color || "#15877a";
    return {
      animationDuration: 420,
      grid: { left: 82, right: 78, top: 12, bottom: 18 },
      tooltip: {
        trigger: "axis",
        axisPointer: { type: "shadow" },
        backgroundColor: "#10231e",
        borderWidth: 0,
        textStyle: { color: "#fff", fontSize: 11 },
        formatter: (params) => {
          const entry = entries[params[0].dataIndex];
          const metric = entry.metric;
          return `<b>${esc(entry.county.name)}</b><br>${esc(metric.display)} · ${esc(metric.label)}<br>${esc(metric.scope)} · ${esc(metric.status)}<br><span style="color:#9fe3d4">${esc(metric.note)}</span>`;
        }
      },
      xAxis: { type: "value", show: false },
      yAxis: {
        type: "category",
        inverse: true,
        data: entries.map((entry) => entry.county.shortName),
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { color: "#425850", fontSize: 10, margin: 10 }
      },
      series: [{
        type: "bar",
        barWidth: 14,
        showBackground: true,
        backgroundStyle: { color: "#eef2ee", borderRadius: 3 },
        label: {
          show: true,
          position: "right",
          color: "#364c44",
          fontSize: 9,
          fontWeight: 700,
          formatter: (params) => entries[params.dataIndex].metric.display
        },
        data: entries.map((entry) => {
          const selected = county && entry.county.id === county.id;
          const target = entry.metric.status === "规划目标";
          return {
            value: entry.metric.value,
            itemStyle: {
              color: selected ? "#e8643d" : target ? "#c69218" : county ? mixHex(baseColor, "#ffffff", 0.35) : baseColor,
              borderRadius: [0, 3, 3, 0]
            }
          };
        })
      }]
    };
  }

  function updateMapChartNotes(county) {
    const data = mapData();
    const filter = mapFilterById(state.map.filter);
    const scopeCount = county ? 1 : countiesForMapFilter(state.map.filter, false).length;
    const structureTitle = document.getElementById("structureChartTitle");
    const structureNote = document.getElementById("structureChartNote");
    const structureBadge = document.getElementById("structureChartBadge");
    const priorityTitle = document.getElementById("priorityChartTitle");
    const priorityNote = document.getElementById("priorityChartNote");
    const priorityBadge = document.getElementById("priorityChartBadge");
    const comparisonTitle = document.getElementById("comparisonChartTitle");
    const comparisonNote = document.getElementById("comparisonChartNote");
    if (structureTitle) structureTitle.textContent = county ? "产业结构图" : filter ? "筛选范围产业结构" : "全市产业覆盖结构";
    if (structureNote) structureNote.textContent = county ? "示例权重 · 非官方产值占比，待替换" : `区县次覆盖 · ${filter ? `${filter.name}范围` : "20 个观察单元"}`;
    if (structureBadge) {
      structureBadge.textContent = county ? "示例数据" : `${scopeCount} 个单元`;
      structureBadge.classList.toggle("is-sample", Boolean(county));
    }
    if (priorityTitle) priorityTitle.textContent = county ? "3 个机会相对优先级" : filter ? "筛选范围机会优先级" : "全市服务机会优先级";
    if (priorityNote) priorityNote.textContent = county ? "A=3 / B=2 / C=1 · 编辑研判" : `机会数 · ${filter ? `${filter.name}范围` : "60 项机会"} · 编辑研判`;
    if (priorityBadge) priorityBadge.textContent = county ? county.shortName : filter ? filter.short || filter.name : "全市";
    if (comparisonTitle) {
      comparisonTitle.textContent = state.map.metricMode === "scale"
        ? (county ? "同集群规模指标（异口径）" : "规模指标（异口径，不作排名）")
        : (county ? "同集群企业数量对比" : "企业数量对比（不同统计范围）");
    }
    if (comparisonNote) {
      const modeLabel = state.map.metricMode === "scale" ? "规模指标" : "企业数量";
      comparisonNote.textContent = county
        ? `${county.shortName} vs ${filter?.name || county.leadIndustry} · ${modeLabel} · TODO-待核实`
        : `${filter ? `${filter.name} · ` : "全市 · "}${modeLabel} · 来源年份口径均为 TODO-待核实`;
    }
    document.querySelectorAll("[data-map-metric]").forEach((button) => {
      const active = button.dataset.mapMetric === state.map.metricMode;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    if (data.meta) {
      document.querySelector(".map-all-btn")?.classList.toggle("is-active", !county && state.map.filter === "all");
    }
  }

  function updateMapView() {
    const data = mapData();
    if (!data || state.route !== "map" || !document.getElementById("industryMapChart")) return;
    const county = mapCountyById(state.map.selectedId);
    renderMapFilterChips();
    renderMapBreadcrumb(county);
    updateMapScope(county);
    const panel = document.getElementById("mapDistrictPanel");
    if (panel) panel.innerHTML = mapPanelTemplate(county);
    updateMapChartNotes(county);

    if (state.map.mapChart && !state.map.mapChart.isDisposed()) {
      state.map.mapChart.setOption(mapChartOption(), true);
    }
    if (state.map.charts.structure && !state.map.charts.structure.isDisposed()) {
      state.map.charts.structure.setOption(structureChartOption(), true);
    }
    if (state.map.charts.priority && !state.map.charts.priority.isDisposed()) {
      state.map.charts.priority.setOption(priorityChartOption(), true);
    }
    if (state.map.charts.comparison && !state.map.charts.comparison.isDisposed()) {
      state.map.charts.comparison.setOption(comparisonChartOption(), true);
    }

    document.title = county
      ? `${county.name}｜赣南地图｜赣州制造服务机会图谱`
      : "赣南地图｜赣州制造服务机会图谱";
  }

  function handleMapChartClick(params) {
    const county = params.data?.countyId
      ? mapCountyById(params.data.countyId)
      : mapCountyByName(params.name);
    if (county) navigateToMapCounty(county.id);
  }

  function initMapCharts() {
    const echarts = window.echarts;
    if (!echarts) throw new Error("ECharts 未加载");
    state.map.mapChart = echarts.init(document.getElementById("industryMapChart"), null, { renderer: "canvas" });
    state.map.charts.structure = echarts.init(document.getElementById("mapStructureChart"), null, { renderer: "canvas" });
    state.map.charts.priority = echarts.init(document.getElementById("mapPriorityChart"), null, { renderer: "canvas" });
    state.map.charts.comparison = echarts.init(document.getElementById("mapComparisonChart"), null, { renderer: "canvas" });
    state.map.mapChart.on("click", handleMapChartClick);
  }

  async function renderMapPage(countyId, options) {
    const opts = options || {};
    const requestedId = countyId || null;
    const idFromHash = requestedId && mapCountyById(requestedId) ? requestedId : null;
    const alreadyRendered = state.route === "map" && state.map.data && document.getElementById("industryMapChart");
    if (alreadyRendered) {
      if (!idFromHash && requestedId) history.replaceState(null, "", "#/map");
      state.map.selectedId = idFromHash;
      if (idFromHash) {
        const county = mapCountyById(idFromHash);
        if (!mapCountyMatches(county, state.map.filter)) state.map.filter = "all";
      }
      updateMapView();
      return;
    }

    disposeMapCharts();
    state.route = "map";
    state.map.selectedId = requestedId;
    state.map.filter = "all";
    state.map.metricMode = "scale";
    setActiveNav("map");
    closeMobileNav();
    app.innerHTML = mapLoadingTemplate();
    window.scrollTo({ top: 0, behavior: "auto" });

    try {
      await loadMapAssets();
      if (state.route !== "map") return;
      const loadedSelection = requestedId && mapCountyById(requestedId) ? requestedId : null;
      if (requestedId && !loadedSelection) history.replaceState(null, "", "#/map");
      state.map.selectedId = loadedSelection;
      app.innerHTML = mapPageTemplate(mapData());
      hydrateStaticIcons(app);
      initMapCharts();
      if (loadedSelection && !mapCountyMatches(mapCountyById(loadedSelection), state.map.filter)) state.map.filter = "all";
      updateMapView();
    } catch (error) {
      if (state.route !== "map") return;
      disposeMapCharts();
      app.innerHTML = mapErrorTemplate(error?.message);
      hydrateStaticIcons(app);
      state.map.loadPromise = null;
    }
  }

  function navigateToMapCounty(countyId) {
    const county = mapCountyById(countyId);
    if (!county) return;
    if (!mapCountyMatches(county, state.map.filter)) state.map.filter = "all";
    const targetHash = `#/map/${countyId}`;
    if (location.hash === targetHash) updateMapView();
    else location.hash = targetHash;
  }

  function resetMapOverview() {
    state.map.filter = "all";
    state.map.selectedId = null;
    state.map.metricMode = "scale";
    if (location.hash !== "#/map") history.replaceState(null, "", "#/map");
    updateMapView();
  }

  window.addEventListener("resize", () => {
    if (state.route !== "map") return;
    window.clearTimeout(state.map.resizeTimer);
    state.map.resizeTimer = window.setTimeout(() => {
      if (state.map.mapChart && !state.map.mapChart.isDisposed()) state.map.mapChart.resize();
      Object.values(state.map.charts).forEach((chart) => {
        if (chart && !chart.isDisposed()) chart.resize();
      });
    }, 120);
  });

  /* -----------------------------------------------------------------------
   * AI + PRODUCER SERVICES
   * --------------------------------------------------------------------- */

  async function loadAiAssets() {
    const aiState = state.ai;
    if (aiState.data) return aiState.data;
    if (aiState.loadPromise) return aiState.loadPromise;
    aiState.loading = true;
    aiState.loadPromise = (async () => {
      let data;
      if (location.protocol === "file:") {
        await loadScriptOnce("./data/ai-services-data.fallback.js");
        data = window.__ATLAS_AI_DATA__;
      } else {
        try {
          const response = await fetch("./data/ai-services-data.json");
          if (!response.ok) throw new Error("AI 服务数据读取失败");
          data = await response.json();
        } catch (error) {
          await loadScriptOnce("./data/ai-services-data.fallback.js");
          data = window.__ATLAS_AI_DATA__;
          if (!data) throw error;
        }
      }
      if (!data?.pages || data.pages.length !== 6) throw new Error("AI+生产性服务必须包含 6 个二级页面");
      aiState.data = data;
      aiState.loading = false;
      return data;
    })();
    try {
      return await aiState.loadPromise;
    } catch (error) {
      aiState.loading = false;
      aiState.loadPromise = null;
      throw error;
    }
  }

  function aiData() {
    return state.ai.data;
  }

  function aiPageById(id) {
    return aiData()?.pages.find((page) => page.id === id) || null;
  }

  function aiLoadingTemplate() {
    return `
      <div class="ai-page ai-page--loading">
        <div class="map-loading-inner">
          <span class="map-loading-mark">${icon("sparkles")}</span>
          <span class="eyebrow">AI × PRODUCER SERVICES</span>
          <h1>正在加载 AI+生产性服务</h1>
          <p>读取六个场景、区县清单、服务商机会与政策锚点…</p>
          <div class="map-loading-bar"><i></i></div>
        </div>
      </div>`;
  }

  function aiErrorTemplate(message) {
    return `
      <div class="ai-page ai-page--loading">
        <div class="map-loading-inner map-loading-inner--error">
          <span class="map-loading-mark">${icon("alert")}</span>
          <span class="eyebrow">AI DATA LOAD ERROR</span>
          <h1>AI+生产性服务暂时无法加载</h1>
          <p>${esc(message || "请检查 AI 服务 JSON 数据文件后重试。")}</p>
          <button class="btn btn-primary" type="button" data-ai-retry>${icon("refresh")}重新加载</button>
        </div>
      </div>`;
  }

  function aiPageTemplate(data, page) {
    const pageIndex = data.pages.findIndex((item) => item.id === page.id);
    const previous = data.pages[(pageIndex - 1 + data.pages.length) % data.pages.length];
    const next = data.pages[(pageIndex + 1) % data.pages.length];
    return `
      <div class="ai-page">
        <section class="ai-head-band">
          <div class="ai-head-inner">
            <div class="ai-head-copy reveal">
              <span class="eyebrow">AI × PRODUCER SERVICES · ${esc(page.index)} / 06</span>
              <nav class="ai-breadcrumb" aria-label="AI+生产性服务面包屑">
                <a href="#/">全市图谱</a><span>/</span><span>AI+生产性服务</span><span>/</span><strong>${esc(page.navTitle)}</strong>
              </nav>
              <h1>${esc(page.title)}</h1>
              <p class="ai-head-thesis">${esc(page.thesis)}</p>
              <div class="ai-anchor-list"><span>赣州锚点</span>${page.anchors.map((anchor) => `<em>${esc(anchor)}</em>`).join("")}</div>
            </div>
            <aside class="ai-scorecard reveal reveal-delay-1" aria-label="${esc(page.title)}内容概览">
              <div class="ai-score-top"><strong>${esc(page.index)}</strong><span>/ 06</span><em>${esc(page.kicker)}</em></div>
              <div class="ai-score-grid">
                <div><strong>${page.where.cases.length}</strong><span>区县 / 平台场景</span></div>
                <div><strong>${page.offers.items.length}</strong><span>服务商产品机会</span></div>
                <div><strong>${page.policy.quotes.length}</strong><span>政策引述</span></div>
              </div>
              <p>${icon("shield")}${esc(data.meta.status)} · 场景待访谈核验 · TODO-待核实 · 不收编造案例</p>
            </aside>
          </div>
        </section>

        <div class="ai-body">
          <nav class="ai-page-tabs" aria-label="AI+生产性服务六个二级页面">
            ${data.pages.map((item) => `
              <a href="#/ai/${item.id}" class="${item.id === page.id ? "is-active" : ""}" ${item.id === page.id ? 'aria-current="page"' : ""}>
                <b>${esc(item.index)}</b><span>${esc(item.navTitle)}</span>
              </a>`).join("")}
          </nav>

          <section class="ai-block" aria-labelledby="aiWhatTitle">
            <div class="ai-block-head">
              <span class="ai-block-no">01</span>
              <div><span class="eyebrow">WHAT TO BUILD</span><h2 id="aiWhatTitle">${esc(page.what.title)}</h2></div>
              <p>${esc(page.what.scopeIn)}</p>
            </div>
            <div class="ai-what-grid">
              <div class="ai-what-lead">
                <p>${esc(page.what.lead)}</p>
                <div class="ai-scope-box ai-scope-box--in"><strong>${icon("target")}优先进入</strong><span>${esc(page.what.scopeIn.replace(/^优先做：/, ""))}</span></div>
                <div class="ai-scope-box ai-scope-box--out"><strong>${icon("shield")}暂不优先</strong><span>${esc(page.what.scopeOut.replace(/^暂不做：/, ""))}</span></div>
              </div>
              <div class="ai-deliverable-grid">
                ${page.what.deliverables.map((item, index) => `
                  <article class="ai-deliverable">
                    <span>${String(index + 1).padStart(2, "0")}</span>
                    <h3>${esc(item.title)}</h3>
                    <p>${esc(item.desc)}</p>
                  </article>`).join("")}
              </div>
            </div>
          </section>

          <section class="ai-block" aria-labelledby="aiWhereTitle">
            <div class="ai-block-head">
              <span class="ai-block-no">02</span>
              <div><span class="eyebrow">WHERE IT FITS IN GANZHOU</span><h2 id="aiWhereTitle">${esc(page.where.title)}</h2></div>
              <p>${esc(page.where.lead)}</p>
            </div>
            <div class="ai-where-grid">
              ${page.where.cases.map((item) => {
                const group = groupMap[item.group] || groupMap.specialty;
                return `
                  <article class="ai-case-card" style="--case-color:${group.color};--case-soft:${group.soft};--case-ink:${group.ink}">
                    <div class="ai-case-top">
                      <a href="#/county/${item.countyId}" class="ai-county-link" title="打开 ${esc(item.countyName)} 区县图谱">${esc(item.countyName)} ${icon("arrowUpRight")}</a>
                      <span class="ai-case-status">${esc(item.status)}</span>
                    </div>
                    <div class="ai-case-industry"><i></i>${esc(group.name)} · ${esc(item.industry)}</div>
                    <h3>${esc(item.title)}</h3>
                    <p class="ai-case-scenario">${esc(item.scenario)}</p>
                    <div class="ai-case-existing"><span>已有基础 / 载体</span><p>${esc(item.existingBase)}</p></div>
                    <div class="ai-case-scenes"><span>场景清单 / 待核验</span><ul>${item.sceneList.map((scene) => `<li>${esc(scene)}</li>`).join("")}</ul></div>
                  </article>`;
              }).join("")}
            </div>
            <div class="ai-inline-note">${icon("info")}<span>${esc(data.meta.casePolicy)}</span></div>
          </section>

          <section class="ai-block" aria-labelledby="aiOfferTitle">
            <div class="ai-block-head">
              <span class="ai-block-no">03</span>
              <div><span class="eyebrow">SERVICE PROVIDER OPPORTUNITIES</span><h2 id="aiOfferTitle">${esc(page.offers.title)}</h2></div>
              <p>${esc(page.offers.lead)}</p>
            </div>
            <div class="ai-offer-list">
              ${page.offers.items.map((item, index) => `
                <article class="ai-offer-card">
                  <div class="ai-offer-rail"><span>${String(index + 1).padStart(2, "0")}</span><b>${esc(item.priority)}</b><em>${esc(DATA.priorities[item.priority]?.label || "机会研判")}</em></div>
                  <div class="ai-offer-main">
                    <h3>${esc(item.name)}</h3>
                    <div class="ai-offer-specs">
                      <div class="ai-offer-spec ai-offer-spec--product"><span>产品形态 · PRODUCT</span><p>${esc(item.productForm)}</p></div>
                      <div class="ai-offer-spec"><span>谁会付费 · PAYER</span><p>${esc(item.payer)}</p></div>
                      <div class="ai-offer-spec ai-offer-spec--pay"><span>付费逻辑 · REVENUE</span><p>${esc(item.payLogic)}</p></div>
                      <div class="ai-offer-spec"><span>首单 / 试点 · FIRST PILOT</span><p>${esc(item.entry)}</p></div>
                    </div>
                    <div class="ai-offer-foot">
                      <span><b>壁垒</b>${esc(item.moat)}</span>
                      <span><b>验证指标</b>${esc(item.kpi)}</span>
                    </div>
                  </div>
                </article>`).join("")}
            </div>
          </section>

          <section class="ai-block" aria-labelledby="aiPolicyTitle">
            <div class="ai-block-head">
              <span class="ai-block-no">04</span>
              <div><span class="eyebrow">POLICY ANCHORS</span><h2 id="aiPolicyTitle">${esc(page.policy.title)}</h2></div>
              <p>${esc(page.policy.lead)}</p>
            </div>
            <div class="ai-policy-grid">
              <div class="ai-quote-list">
                ${page.policy.quotes.map((quote, index) => `
                  <figure class="ai-policy-quote">
                    <span class="ai-quote-no">引文 ${String(index + 1).padStart(2, "0")}</span>
                    <blockquote>“${esc(quote.quote)}”</blockquote>
                    <figcaption><strong>${quote.url ? `<a href="${esc(quote.url)}" target="_blank" rel="noopener noreferrer">${esc(quote.source)} ↗</a>` : esc(quote.source)}</strong><span>${esc(quote.status)}${quote.publishedAt ? ` · ${esc(quote.publishedAt)}` : ""}</span></figcaption>
                  </figure>`).join("")}
              </div>
              <aside class="ai-policy-side">
                <span class="eyebrow">POLICY → BUSINESS</span>
                <h3>落到生意上</h3>
                ${page.policy.translations.map((item) => `<div class="ai-translation"><strong>${esc(item.title)}</strong><p>${esc(item.desc)}</p></div>`).join("")}
                <div class="ai-policy-boundary">${icon("alert")}<p><strong>引文边界 · TODO-待核实</strong>${esc(page.policy.boundary)}</p></div>
              </aside>
            </div>
            <div class="ai-inline-note">${icon("file")}<span>${esc(data.meta.policyPolicy)}</span></div>
          </section>

          <nav class="ai-prev-next" aria-label="相邻 AI 二级页面">
            <a href="#/ai/${previous.id}"><span>上一页 · ${esc(previous.index)}</span><strong>${esc(previous.navTitle)}</strong></a>
            <a href="#/ai/${next.id}" class="is-next"><span>下一页 · ${esc(next.index)}</span><strong>${esc(next.navTitle)}</strong>${icon("arrowRight")}</a>
          </nav>
          <div class="ai-source-note">${icon("info")}<span><strong>数据更新时间：</strong>${esc(data.meta.updated)} · <strong>已核验：</strong>全站 24 条政策引文均来自赣州市政府官网公开行动计划并提供原文链接。 · <strong>TODO-待核实：</strong>场景是否落地、企业名称、平台主体与运营情况仍待访谈核验。四块内容分别来自 <code>what</code>、<code>where</code>、<code>offers</code>、<code>policy</code>，可在 <code>outputs/data/ai-services-data.json</code> 独立替换。${esc(DATA.meta.disclaimer)}</span></div>
        </div>
      </div>`;
  }

  function syncAiMenu(pageId) {
    document.querySelectorAll("[data-ai-menu]").forEach((link) => {
      const active = link.dataset.aiMenu === pageId;
      link.classList.toggle("is-current", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    document.querySelectorAll(".mobile-ai-links a").forEach((link) => {
      const active = link.getAttribute("href") === `#/ai/${pageId}`;
      link.classList.toggle("is-current", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    const parentLink = document.querySelector('[data-nav="ai"]');
    if (parentLink) parentLink.setAttribute("aria-expanded", "false");
  }

  async function renderAiPage(pageId) {
    disposeMapCharts();
    state.route = "ai";
    setActiveNav("ai");
    closeMobileNav();
    app.innerHTML = aiLoadingTemplate();
    window.scrollTo({ top: 0, behavior: "auto" });
    try {
      const data = await loadAiAssets();
      if (state.route !== "ai") return;
      const requested = pageId || data.pages[0].id;
      const page = aiPageById(requested) || data.pages[0];
      if (!aiPageById(requested)) history.replaceState(null, "", `#/ai/${page.id}`);
      app.innerHTML = aiPageTemplate(data, page);
      hydrateStaticIcons(app);
      syncAiMenu(page.id);
      document.title = `${page.title}｜AI+生产性服务｜赣州制造服务机会图谱`;
    } catch (error) {
      if (state.route !== "ai") return;
      app.innerHTML = aiErrorTemplate(error?.message);
      hydrateStaticIcons(app);
    }
  }

  function aiRouteIdFromHash(hash) {
    if (hash === "#/ai" || hash === "#/ai/") return null;
    return decodeURIComponent(hash.replace("#/ai/", "").split("?")[0]);
  }

  /* -----------------------------------------------------------------------
   * EXTERNAL PRODUCT & SOLUTION LIBRARY
   * --------------------------------------------------------------------- */

  function solutionMatches(solutionId) {
    const matches = [];
    for (const county of DATA.counties) {
      for (const opportunity of county.opportunities) {
        if ((opportunity.solutionIds || []).includes(solutionId)) {
          matches.push({ county, opportunity, primary: opportunity.primarySolutionId === solutionId });
        }
      }
    }
    return matches;
  }

  function filteredSolutions() {
    const { category, query } = state.solutions;
    const q = query.trim().toLowerCase();
    return (DATA.externalSolutions || []).filter((solution) => {
      if (category !== "all" && solution.categoryId !== category) return false;
      if (!q) return true;
      const haystack = [
        solution.name, solution.shortName, solution.productForm, solution.providerProfile,
        solution.gannanFit, solution.deliveryModel, ...solution.localizationNeeds, ...solution.requirements,
        serviceCategoryMap.get(solution.categoryId)?.name,
        ...solutionMatches(solution.id).flatMap(({ county, opportunity }) => [county.name, county.title, opportunity.name])
      ].join(" ").toLowerCase();
      return q.split(/\s+/).every((term) => haystack.includes(term));
    });
  }

  function solutionCardTemplate(solution) {
    const category = serviceCategoryMap.get(solution.categoryId);
    const matches = solutionMatches(solution.id);
    const primaryMatches = matches.filter((match) => match.primary);
    const shownMatches = (primaryMatches.length ? primaryMatches : matches).slice(0, 6);
    return `
      <article class="solution-card" data-solution-id="${solution.id}" style="--solution-color:${category.color};--solution-soft:${category.soft || "#eef5f1"}">
        <div class="solution-card-head">
          <span class="solution-category">${icon(category.icon)}${esc(category.name)}</span>
          <span class="solution-match-count">匹配 ${matches.length} 个赣州机会</span>
        </div>
        <h2>${esc(solution.name)}</h2>
        <p class="solution-product-form">${esc(solution.productForm)}</p>
        <div class="solution-detail-grid">
          <div><span>外部供给画像</span><p>${esc(solution.providerProfile)}</p></div>
          <div><span>赣州场景适配</span><p>${esc(solution.gannanFit)}</p></div>
          <div class="solution-gap"><span>本地商务销售 / 交付缺位</span><ul>${solution.localizationNeeds.map((item) => `<li>${esc(item)}</li>`).join("")}</ul></div>
          <div><span>合作与收费方式</span><p>${esc(solution.deliveryModel)}</p></div>
        </div>
        <div class="solution-requirements"><span>落地前置</span><p>${solution.requirements.map(esc).join(" / ")}</p></div>
        <div class="solution-opportunity-links">
          <span>匹配机会</span>
          <div>${shownMatches.map(({ county, opportunity }) => `<button type="button" data-solution-opp="${opportunity.id}" data-county-id="${county.id}"><b>${esc(county.shortName)}</b>${esc(opportunity.name)} ${icon("arrowUpRight")}</button>`).join("")}</div>
        </div>
        <div class="solution-card-foot"><span>${esc(solution.evidenceStatus)}</span></div>
      </article>`;
  }

  function renderSolutionsPage(preserveScroll) {
    disposeMapCharts();
    state.route = "solutions";
    setActiveNav("solutions");
    closeMobileNav();
    document.title = "外源方案库｜赣州制造服务机会图谱";
    const solutions = DATA.externalSolutions || [];
    const categories = DATA.serviceCategories || [];
    app.innerHTML = `
      <div class="solutions-page">
        <section class="ai-head-band solutions-head-band">
          <div class="ai-head-inner">
            <div class="ai-head-copy">
              <span class="eyebrow">EXTERNAL PRODUCTS & SOLUTIONS SCOUTING</span>
              <nav class="ai-breadcrumb" aria-label="外源方案库面包屑"><a href="#/">全市图谱</a><span>/</span><strong>外源方案库</strong></nav>
              <h1>外源方案库</h1>
              <p class="ai-head-thesis">外地企业与科研机构有产品、技术和案例，但资源没有铺到赣南；机会不在于假定他们已在本地，而在于甄选可用的产品和解决方案，补齐赣州的商务销售、场景适配与交付。</p>
              <div class="ai-anchor-list"><span>甄选原则</span><em>具体产品/方案</em><em>具体区县场景</em><em>本地交付缺位</em><em>可验证首单</em></div>
            </div>
            <aside class="ai-scorecard">
              <div class="ai-score-top"><strong>${solutions.length}</strong><span>类方案</span><em>EDITORIAL SCOUTING</em></div>
              <div class="ai-score-grid">
                <div><strong>60</strong><span>匹配区县机会</span></div>
                <div><strong>${categories.length}</strong><span>服务类别</span></div>
                <div><strong>20</strong><span>观察单元</span></div>
              </div>
              <p>${icon("shield")}产品类型与落地方案为编辑研判；具体供应商、报价、案例与知识产权须逐项尽调。</p>
            </aside>
          </div>
        </section>
        <div class="solutions-body">
          <section class="solutions-flow" aria-label="外源方案落地路径">
            <div><b>01</b><span><strong>甄选外源产品</strong><small>看成熟度、产品形态与可复制案例</small></span></div>
            <i>${icon("arrowRight")}</i>
            <div><b>02</b><span><strong>匹配赣州场景</strong><small>落到区县、产业、工序与预算方</small></span></div>
            <i>${icon("arrowRight")}</i>
            <div><b>03</b><span><strong>本地适配试点</strong><small>补数据、接口、工艺与现场服务</small></span></div>
            <i>${icon("arrowRight")}</i>
            <div><b>04</b><span><strong>商务销售与交付</strong><small>区域代理、联合体或项目运营</small></span></div>
          </section>
          <section class="solutions-toolbar" aria-label="筛选外源方案">
            <div class="solutions-search">
              ${icon("search")}
              <label class="sr-only" for="solutionSearch">搜索外源产品、解决方案或适用场景</label>
              <input id="solutionSearch" type="search" placeholder="搜索产品、技术、场景或机会，例如：视觉、APS、VMI、检测…" value="${esc(state.solutions.query)}" autocomplete="off">
            </div>
            <div class="solution-category-filters" role="group" aria-label="按服务类别筛选方案">
              <button class="${state.solutions.category === "all" ? "is-active" : ""}" type="button" data-solution-cat="all">全部 ${solutions.length}</button>
              ${categories.map((category) => {
                const count = solutions.filter((solution) => solution.categoryId === category.id).length;
                return `<button class="${state.solutions.category === category.id ? "is-active" : ""}" type="button" data-solution-cat="${category.id}" style="--cat-color:${category.color}"><i></i>${esc(category.short)} ${count}</button>`;
              }).join("")}
            </div>
          </section>
          <div class="solutions-result-bar"><span id="solutionCount"></span><span>点击匹配机会可直接进入对应区县图谱的 90 天验证卡</span></div>
          <div class="solutions-grid" id="solutionGrid"></div>
          <div class="solutions-method-note">${icon("info")}<span><strong>怎么用：</strong>先按服务类别或场景搜索，选出 2–3 个外源产品；再用“匹配机会”进入区县图谱，与当地企业访谈核实预算、数据、接口和交付责任。方案为产品类型画像，不构成对任何具体厂商的背书。</span></div>
        </div>
      </div>`;
    hydrateStaticIcons(app);
    renderSolutionsContent();
    syncCompareUI();
    if (!preserveScroll) window.scrollTo({ top: 0, behavior: "auto" });
  }

  function renderSolutionsContent() {
    const grid = document.getElementById("solutionGrid");
    const count = document.getElementById("solutionCount");
    if (!grid || !count) return;
    const list = filteredSolutions();
    document.querySelectorAll("[data-solution-cat]").forEach((button) => {
      button.classList.toggle("is-active", button.dataset.solutionCat === state.solutions.category);
    });
    const activeCategory = serviceCategoryMap.get(state.solutions.category);
    const parts = [];
    if (activeCategory) parts.push(activeCategory.name);
    if (state.solutions.query.trim()) parts.push(`“${state.solutions.query.trim()}”`);
    count.innerHTML = `显示 <strong>${list.length}</strong> / ${(DATA.externalSolutions || []).length} 类外源方案${parts.length ? ` · ${esc(parts.join(" × "))}` : " · 全部分类"}`;
    if (!list.length) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1">${icon("search")}<h3>没有找到匹配的外源方案</h3><p>试试更短的场景或产品关键词，或重置分类筛选。</p><button class="btn btn-dark btn-sm" type="button" data-reset-solutions>重置筛选</button></div>`;
      return;
    }
    grid.innerHTML = list.map(solutionCardTemplate).join("");
  }

  /* -----------------------------------------------------------------------
   * EVENTS & ROUTING
   * --------------------------------------------------------------------- */

  app.addEventListener("click", (event) => {
    const homeSection = event.target.closest("[data-home-section]");
    if (homeSection) {
      event.preventDefault();
      navigateHomeSection(homeSection.dataset.homeSection);
      return;
    }

    const solutionCategory = event.target.closest("[data-solution-cat]");
    if (solutionCategory) {
      state.solutions.category = solutionCategory.dataset.solutionCat;
      renderSolutionsContent();
      return;
    }

    const solutionOpportunity = event.target.closest("[data-solution-opp]");
    if (solutionOpportunity) {
      state.pendingOpp = solutionOpportunity.dataset.solutionOpp;
      location.hash = `#/county/${solutionOpportunity.dataset.countyId}`;
      return;
    }

    if (event.target.closest("[data-reset-solutions]")) {
      state.solutions = { category: "all", query: "" };
      renderSolutionsPage(true);
      return;
    }

    const mapFilter = event.target.closest("[data-map-filter]");
    if (mapFilter) {
      state.map.filter = mapFilter.dataset.mapFilter;
      state.map.selectedId = null;
      if (location.hash !== "#/map") history.replaceState(null, "", "#/map");
      updateMapView();
      return;
    }

    const mapCountyButton = event.target.closest("[data-map-county]");
    if (mapCountyButton) {
      navigateToMapCounty(mapCountyButton.dataset.mapCounty);
      return;
    }

    if (event.target.closest("[data-map-reset]")) {
      resetMapOverview();
      return;
    }

    const mapMetric = event.target.closest("[data-map-metric]");
    if (mapMetric) {
      state.map.metricMode = mapMetric.dataset.mapMetric;
      updateMapView();
      return;
    }

    if (event.target.closest("[data-map-retry]")) {
      state.map.loadPromise = null;
      renderMapPage(state.map.selectedId);
      return;
    }

    if (event.target.closest("[data-ai-retry]")) {
      state.ai.loadPromise = null;
      renderAiPage(null);
      return;
    }

    const countyDot = event.target.closest(".coord-dot");
    if (countyDot) {
      location.hash = `#/county/${countyDot.dataset.county}`;
      return;
    }

    const groupTab = event.target.closest(".group-tab");
    if (groupTab) {
      state.explorer.group = groupTab.dataset.group;
      renderGroupTabs();
      renderCountyExplorer();
      return;
    }

    const homeTrack = event.target.closest("[data-home-track]");
    if (homeTrack) {
      state.explorer.track = homeTrack.dataset.homeTrack;
      renderTrackFilters("trackFilters", "home");
      renderCountyExplorer();
      return;
    }

    const compareBtn = event.target.closest("[data-compare-id]");
    if (compareBtn) {
      event.preventDefault();
      toggleCompare(compareBtn.dataset.compareId);
      return;
    }

    const clearLocal = event.target.closest(".clear-local");
    if (clearLocal) {
      state.explorer.query = "";
      renderCountyExplorer();
      document.getElementById("localSearch")?.focus();
      return;
    }

    if (event.target.closest("[data-reset-explorer]")) {
      state.explorer = { county: "all", group: "all", industry: "all", serviceCategory: "all", track: "all", query: "" };
      renderGroupTabs();
      renderTrackFilters("trackFilters", "home");
      renderCountyExplorer();
      return;
    }

    const matrixFilter = event.target.closest("[data-matrix-track]");
    if (matrixFilter) {
      state.matrix.track = matrixFilter.dataset.matrixTrack;
      const visible = state.matrix.track === "all" ? DATA.matrix : DATA.matrix.filter((item) => item.track === state.matrix.track);
      if (!visible.some((item) => item.id === state.matrix.selected) && visible.length) {
        state.matrix.selected = visible.sort((a, b) => b.r - a.r)[0].id;
      }
      renderMatrix();
      return;
    }

    const matrixStep = event.target.closest("[data-matrix-step]");
    if (matrixStep) {
      const visible = state.matrix.track === "all" ? DATA.matrix : DATA.matrix.filter((item) => item.track === state.matrix.track);
      if (!visible.length) return;
      const index = visible.findIndex((item) => item.id === state.matrix.selected);
      const next = (index + Number(matrixStep.dataset.matrixStep) + visible.length) % visible.length;
      selectMatrixItem(visible[next].id);
      return;
    }

    const matrixItem = event.target.closest("[data-matrix-id]");
    if (matrixItem) {
      selectMatrixItem(matrixItem.dataset.matrixId);
      return;
    }
  });

  app.addEventListener("input", (event) => {
    if (event.target.id === "localSearch") {
      state.explorer.query = event.target.value;
      renderCountyExplorer();
    }
    if (event.target.id === "solutionSearch") {
      state.solutions.query = event.target.value;
      renderSolutionsContent();
    }
  });

  app.addEventListener("change", (event) => {
    const bindings = {
      explorerCountyFilter: "county",
      explorerIndustryFilter: "industry",
      explorerServiceFilter: "serviceCategory"
    };
    const key = bindings[event.target.id];
    if (!key) return;
    state.explorer[key] = event.target.value;
    renderCountyExplorer();
  });

  app.addEventListener("keydown", (event) => {
    const countyDot = event.target.closest(".coord-dot");
    if (countyDot && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      location.hash = `#/county/${countyDot.dataset.county}`;
      return;
    }
    const matrixBubble = event.target.closest(".matrix-bubble");
    if (matrixBubble && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      selectMatrixItem(matrixBubble.dataset.matrixId);
    }
  });

  app.addEventListener("mouseover", (event) => {
    const dot = event.target.closest(".coord-dot");
    if (dot) showCoordinateTooltip(dot.dataset.county);
  });

  app.addEventListener("mouseout", (event) => {
    const dot = event.target.closest(".coord-dot");
    if (dot) hideCoordinateTooltip();
  });

  app.addEventListener("focusin", (event) => {
    const dot = event.target.closest(".coord-dot");
    if (dot) showCoordinateTooltip(dot.dataset.county);
  });

  app.addEventListener("focusout", (event) => {
    const dot = event.target.closest(".coord-dot");
    if (dot) hideCoordinateTooltip();
  });

  document.addEventListener("click", (event) => {
    const openSearchBtn = event.target.closest("[data-open-search]");
    if (openSearchBtn) {
      event.preventDefault();
      openSearch();
      return;
    }

    const closeBtn = event.target.closest("[data-close-dialog]");
    if (closeBtn) {
      closeDialog(document.getElementById(closeBtn.dataset.closeDialog));
      return;
    }

    const removeCompare = event.target.closest("[data-remove-compare]");
    if (removeCompare) {
      toggleCompare(removeCompare.dataset.removeCompare);
      return;
    }

    if (event.target.closest("#clearCompareBtn")) {
      state.compare = [];
      saveCompare();
      syncCompareUI();
      return;
    }

    if (event.target.closest("#openCompareBtn")) {
      openCompare();
      return;
    }
  });

  searchDialog.addEventListener("click", (event) => {
    if (event.target === searchDialog) closeDialog(searchDialog);
  });

  compareDialog.addEventListener("click", (event) => {
    if (event.target === compareDialog) closeDialog(compareDialog);
  });

  [searchDialog, compareDialog].forEach((dialog) => {
    dialog.addEventListener("close", () => {
      if (!searchDialog.open && !compareDialog.open) document.body.classList.remove("dialog-open");
      syncCompareUI();
    });
  });

  document.getElementById("searchHints")?.addEventListener("click", (event) => {
    const termBtn = event.target.closest("[data-search-term]");
    if (!termBtn) return;
    globalSearch.value = termBtn.dataset.searchTerm;
    state.search.query = termBtn.dataset.searchTerm;
    state.search.active = 0;
    renderSearchResults();
    globalSearch.focus();
  });

  globalSearch?.addEventListener("input", () => {
    state.search.query = globalSearch.value;
    state.search.active = 0;
    renderSearchResults();
  });

  globalSearch?.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const length = state.search.items.length;
      if (!length) return;
      state.search.active = (state.search.active + (event.key === "ArrowDown" ? 1 : -1) + length) % length;
      renderSearchResults();
      searchResults.querySelector(".search-result.is-active")?.scrollIntoView({ block: "nearest" });
    } else if (event.key === "Enter") {
      event.preventDefault();
      openSearchEntry(state.search.active);
    }
  });

  searchResults?.addEventListener("click", (event) => {
    const result = event.target.closest(".search-result");
    if (!result) return;
    openSearchEntry(Number(result.dataset.searchIndex));
  });

  document.addEventListener("keydown", (event) => {
    const target = event.target;
    const editing = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);
    if ((event.key === "/" && !editing) || ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k")) {
      event.preventDefault();
      openSearch();
    }
    if (event.key === "Escape") {
      closeMobileNav();
      if (compareDialog.open) compareDialog.close();
      if (searchDialog.open) searchDialog.close();
    }
  });

  document.getElementById("mobileMenuBtn")?.addEventListener("click", () => {
    const nav = document.getElementById("mobileNav");
    const btn = document.getElementById("mobileMenuBtn");
    if (!nav || !btn) return;
    const willOpen = nav.hidden;
    nav.hidden = !willOpen;
    btn.setAttribute("aria-expanded", String(willOpen));
  });

  const aiNavDropdown = document.querySelector(".nav-dropdown");
  const aiNavTrigger = aiNavDropdown?.querySelector('[data-nav="ai"]');
  if (aiNavDropdown && aiNavTrigger) {
    const setAiExpanded = (value) => aiNavTrigger.setAttribute("aria-expanded", String(value));
    aiNavDropdown.addEventListener("mouseenter", () => setAiExpanded(true));
    aiNavDropdown.addEventListener("mouseleave", () => setAiExpanded(false));
    aiNavDropdown.addEventListener("focusin", () => setAiExpanded(true));
    aiNavDropdown.addEventListener("focusout", (event) => {
      if (!aiNavDropdown.contains(event.relatedTarget)) setAiExpanded(false);
    });
  }

  /* Header navigation links work both on home and from county detail pages. */
  document.querySelectorAll(".main-nav a, .mobile-nav a").forEach((link) => {
    const href = link.getAttribute("href") || "";
    if (href.startsWith("#/") || href === "#") return;
    const sectionId = href.slice(1);
    link.addEventListener("click", (event) => {
      event.preventDefault();
      navigateHomeSection(sectionId);
    });
  });

  window.addEventListener("hashchange", () => {
    closeMobileNav();
    const hash = location.hash;
    if (hash === "#/solutions") {
      renderSolutionsPage(false);
    } else if (hash === "#/ai" || hash.startsWith("#/ai/")) {
      renderAiPage(aiRouteIdFromHash(hash));
    } else if (hash === "#/map" || hash.startsWith("#/map/")) {
      const mapId = hash.startsWith("#/map/")
        ? decodeURIComponent(hash.replace("#/map/", "").split("?")[0])
        : null;
      renderMapPage(mapId);
    } else if (hash.startsWith("#/county/")) {
      const id = decodeURIComponent(hash.replace("#/county/", "").split("?")[0]);
      renderCounty(id);
    } else if (hash.startsWith("#/")) {
      if (state.route !== "home") renderHome();
      else window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  function boot() {
    hydrateStaticIcons(document);
    syncGlobalDisclosure();
    const initialHash = location.hash;
    if (initialHash === "#/solutions") {
      renderSolutionsPage(false);
    } else if (initialHash === "#/ai" || initialHash.startsWith("#/ai/")) {
      renderAiPage(aiRouteIdFromHash(initialHash));
    } else if (initialHash === "#/map" || initialHash.startsWith("#/map/")) {
      const mapId = initialHash.startsWith("#/map/")
        ? decodeURIComponent(initialHash.replace("#/map/", "").split("?")[0])
        : null;
      renderMapPage(mapId);
    } else if (initialHash.startsWith("#/county/")) {
      renderCounty(decodeURIComponent(initialHash.replace("#/county/", "").split("?")[0]));
    } else {
      renderHome();
      if (initialHash && !initialHash.startsWith("#/")) {
        const targetId = initialHash.slice(1);
        window.setTimeout(() => scrollToId(targetId, "auto"), 50);
      }
    }
    syncCompareUI();
  }

  boot();
})();
