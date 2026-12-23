# 赣州制造服务机会图谱

> 用市级战略做锚点，用 20 个区县的产业底盘做证据，最后落在可查询、可比较、可验证的生产性服务机会矩阵上。

一个零依赖、可离线运行、可直接发布到 GitHub Pages 的投资研判型静态网站。项目由 Codex 完成开发、内容结构化、交互实现与真实浏览器校验。

**在线站点：** <https://jiayou2027.github.io/ganzhou-producer-services-atlas/>  
**GitHub 仓库：** <https://github.com/jiayou2027/ganzhou-producer-services-atlas>

## 页面预览

![赣州制造服务机会图谱桌面端首页](docs/preview/home-desktop.png)

<p>
  <img src="docs/preview/home-mobile.png" width="320" alt="移动端首页">
  <img src="docs/preview/county-desktop.png" width="760" alt="龙南市区县独立图谱">
</p>

### 赣南地图

![赣南地图全市总览](docs/preview/map-overview.png)

<p>
  <img src="docs/preview/map-mobile.png" width="320" alt="产业地图移动端">
  <img src="docs/preview/map-longnan.png" width="760" alt="龙南市地图钻取联动">
</p>

### AI+生产性服务

![AI视觉与在线质检](docs/preview/ai-vision.png)

<p>
  <img src="docs/preview/ai-mobile.png" width="320" alt="AI+生产性服务移动端">
  <img src="docs/preview/ai-process.png" width="760" alt="工艺参数优化与AI辅助研发">
</p>

### 外源方案库

![外源方案库桌面端](docs/preview/solutions-desktop.png)

<p>
  <img src="docs/preview/solutions-mobile.png" width="320" alt="外源方案库移动端">
</p>

## 核心能力

- **市级战略锚点**：把 5612 亿 → 8000 亿、6 个千亿产业集群、生产性服务业 2028 年目标翻译成明确的付费场景。
- **赣南地图**：一级菜单“赣南地图”对应独立的投资研判看板。ECharts + 标准赣州 GeoJSON 展示 18 个行政区县，蓉江新区、赣州经开区以可点击、可悬浮的点位叠加；沿用传统产业集群、电子信息与装备制造、稀金新材料与生物医药、特色产业与共性需求四类集群色与筛选，支持地图钻取、面包屑返回，以及产业结构、服务机会优先级、企业数量/营收三张联动图表。
- **AI+生产性服务**：一级菜单下含六个独立二级页面：AI视觉与在线质检、工艺参数优化与AI辅助研发、智能排产与柔性制造调度、设备预测性维护与能耗AI管控、产业链协同与供应链AI、AI数据与模型基础设施。每页固定四块，但分别从 `what / where / offers / policy` 更新。
- **外源方案库**：一级菜单“外源方案”提供 26 类可甄选的外部产品/解决方案，明确产品形态、外部供给画像、赣州适用场景、本地商务销售与交付缺位、合作方式、落地前置条件和对应区县机会；60 个机会全部与 1–3 个外源方案匹配。
- **四道需求缺口**：订单差、效率差、信任差、工艺差，用同一套逻辑判断不同区县的机会。
- **20 个区县独立图谱**：每个区县拥有独立展示页面，包含产业底盘、关键信号、结构矛盾、3 个服务机会、90 天验证动作、落地路线、风险与相邻区县。
- **60 个服务机会**：逐项拆解付费方、首单产品、收益模型、壁垒、验证动作和关键指标。
- **可查询图谱**：支持区县、产业方向、11 类生产性服务、四类分析主题、关键词与产业分组组合筛选；提供结果摘要、清除按钮与空状态恢复。全局搜索覆盖区县、产业方向和具体机会。
- **机会矩阵**：29 个重点机会气泡，按“数智改造、研发与品牌、检测认证与中试、供应链与共享制造”四类联动筛选。
- **三县横向对比**：最多选择 3 个区县，对比结构矛盾、机会坐标、服务切口、验证动作与数据口径。
- **数据治理**：`outputs/data/county-master.json` 为唯一主数据，`outputs/data.js` 与 `ganzhou-map-data.json` 由脚本生成。每个区县包含 7 项关键指标、园区、代表主体、来源与核验状态；140 个指标槽位中 91 项已按 20 份官方公开统计/运行材料核验，剩余 49 项统一 `TODO-待核实`。
- **证据与披露**：区县页展示 GDP、规上工业增加值、产业规模、官方产业结构、企业数量、园区数量及来源/年份/口径；全站顶部展示数据更新时间与免责声明。
- **搜索与无障碍基础**：补齐 canonical、Open Graph、Twitter Card、JSON-LD、robots.txt、sitemap.xml；地图增加 20 个按钮式区县快捷入口。
- **离线优先**：ECharts 与地图数据均已本地化，无运行时外部依赖；`file://` 模式自动使用与 JSON 同步生成的离线回退文件，不依赖构建工具。

## 本地使用

直接打开 [`outputs/index.html`](outputs/index.html) 即可。

也可以启动零依赖本地服务：

```bash
npm run serve
```

然后访问 `http://127.0.0.1:4173`。若 PowerShell 限制 `npm` 脚本执行，可改用：

```powershell
npm.cmd run serve
```

## 数据校验

项目没有需要安装的 npm 依赖，不需要先执行 `npm install`：

```bash
npm run validate
```

校验内容包括：

- 20 个观察单元、60 个机会、29 个矩阵节点及四类分组数量；
- 产业地图 20 个单元、18 个标准边界、2 个功能区点位的完整性与名称一致性；
- GeoJSON 不伪造蓉江新区、赣州经开区边界，产业地图 60 个服务机会字段完整；
- 地图 JSON 与 `file://` 回退文件严格同步，ECharts 资源完整；
- 主数据字段、7 项关键指标、20 份区县官方来源、官方核验 URL/年份/口径与 `TODO-待核实` 状态完整；
- 26 类外源方案字段完整，60 个机会全部匹配方案且每个方案至少对应 1 个赣州机会；
- 11 类服务标签全部被使用，优先级分布保持 A/B/C 区分度；
- AI+生产性服务 6 个二级页面、26 个区县/平台场景、18 个服务商产品机会、24 条政策引述；
- 每个 AI 页面均含 `what / where / offers / policy`，场景保留“待核验”状态；24 条政策引述均链接赣州市政府官网公开原文；
- 区县、机会、矩阵节点 ID 唯一性与引用完整性；
- 每条机会必填字段、服务方向和优先级合法性；
- 证据标签范围；
- 站点资源引用完整性与无远程依赖。

## 仓库结构

```text
.
├─ .github/workflows/pages.yml   # GitHub Pages 自动部署
├─ docs/preview/                 # README 展示截图
├─ outputs/                      # 可直接发布的静态站点
│  ├─ index.html
│  ├─ styles.css
│  ├─ data.js                    # 20 个区县与 60 个机会的结构化数据
│  ├─ app.js                     # 路由、搜索、筛选、矩阵、对比
│  ├─ data/
│  │  ├─ county-master.json      # 唯一主数据源（区县、证据、指标、机会）
│  │  ├─ ganzhou-map-data.json   # 产业地图的 20 单元可替换 JSON 数据
│  │  ├─ ganzhou-map.geojson     # 标准赣州 18 个行政区县边界
│  │  ├─ ai-services-data.json   # AI+生产性服务六页、四区块独立数据
│  │  └─ *.fallback.js           # 由 JSON 自动生成，供 file:// 离线兼容
│  ├─ vendor/echarts.min.js      # 本地化 ECharts 5.6.0
│  ├─ README.md                  # 站点与数据口径说明
│  ├─ robots.txt / sitemap.xml   # 搜索引擎基础文件
│  ├─ assets/og-cover.png        # 社交分享图
│  └─ .nojekyll
├─ scripts/
│  ├─ sync-data.mjs              # 从主数据生成 data.js 与地图 JSON
│  ├─ validate-data.mjs          # 数据与静态资源校验
│  ├─ sync-map-fallbacks.mjs     # 同步地图 JSON 与 file:// 回退文件
│  └─ serve.mjs                  # 本地预览服务
├─ AGENTS.md                     # 后续 Codex 协作约定
├─ package.json
└─ README.md
```

`work/` 仅用于本地截图、测试与临时文件，已通过 `.gitignore` 排除。

## 在线站点与自动部署

站点已发布到 GitHub Pages：

- **线上地址：** <https://jiayou2027.github.io/ganzhou-producer-services-atlas/>
- **代码仓库：** <https://github.com/jiayou2027/ganzhou-producer-services-atlas>
- **Pages 模式：** GitHub Actions，工作流文件为 `.github/workflows/pages.yml`

后续每次推送到 `main`，工作流会自动执行：

1. 安装 Node.js；
2. 运行 `npm run validate`；
3. 上传 `outputs/`；
4. 部署到 GitHub Pages。

站点全部使用相对路径和哈希路由，发布在仓库子路径下不需要修改代码。

## 更新数据

区县唯一主数据入口是 [`outputs/data/county-master.json`](outputs/data/county-master.json)。`outputs/data.js` 与 `outputs/data/ganzhou-map-data.json` 是自动生成产物，不应直接手改：

```bash
npm run sync:data
npm run validate
```

主数据内的 `counties` 包含：

- 主导产业、特色产业、园区、代表企业/项目/平台；
- 7 项关键指标：GDP、全部工业增加值、规上工业增加值增速、规上工业营业收入、三次产业结构、规上企业数、园区数量；
- 每项指标的来源、统计年份、口径、核验状态；
- 产业现状、结构矛盾、3 个服务机会、落地路线、风险；
- 每个机会的 11 类服务标签、主分类、A/B/C 优先级与重校理由。
- 每个机会的 `solutionIds` 与 `primarySolutionId`；主数据顶层 `externalSolutions` 维护 26 类外源产品/方案。

`policy`、`gaps`、`matrix`、`groups`、`tracks`、`serviceCategories` 与 `mapAtlas` 也保存在主数据中，由 `sync-data.mjs` 分别生成运行所需的 `data.js` 与地图 JSON。

标准边界位于 [`outputs/data/ganzhou-map.geojson`](outputs/data/ganzhou-map.geojson)，来源为 DataV GeoAtlas `360700_full.json`，包含 18 个行政区县。蓉江新区、赣州经开区没有独立边界，数据中明确标记 `geometryMode: "point"` 与示意坐标。正式发布或测绘用途应以自然资源主管部门标准地图为准。

修改主数据或 GeoJSON 后运行：

```bash
npm run sync:data
npm run validate
```

`sync:data` 会先重生成 `data.js` 与地图 JSON，再同步全部 `*.fallback.js`，使线上 HTTP 与直接双击 HTML 两种方式显示一致。

### AI+生产性服务数据

[`outputs/data/ai-services-data.json`](outputs/data/ai-services-data.json) 是独立可替换数据源，每个二级页面均包含四个可单独维护的区块：

- `what`：做什么、交付物、优先进入与暂不优先的边界；
- `where`：区县/平台、产业、具体环节、已有载体或案例、场景清单、核验状态；
- `offers`：产品形态、付费方、付费逻辑、首单试点、壁垒和验证指标；
- `policy`：带来源与核验状态的政策引述、业务翻译、引文边界。

更新任意 JSON 数据后运行：

```bash
npm run sync:data
npm run validate
```

`sync:data` 会保留 AI JSON 为独立可替换数据源，并重生成其 `file://` 回退文件。

修改后运行：

```bash
npm run validate
```

若改动页面布局或交互，建议再分别在 1440px 桌面宽度与 390px 手机宽度下检查横向溢出、导航与弹窗。

## 数据口径

- **官方来源已核验**：区县 GDP、工业增加值、规上工业增速/营收、产业结构、企业数与部分园区/代表主体来自区县政府官网统计公报、经济指标或政府工作报告，逐项保留 URL、发布日期、统计年份与口径；多数采用 2024 年公报，兴国、宁都、蓉江新区采用可获得的 2025 年数据，跨县比较须注意年份。
- **TODO-待核实**：官方公开页面未披露的指标（如赣州经开区全区宏观统计、部分县规上营收/企业数、园区级别及坐标参考系）继续保留该标记，不以推算填充。
- **方向初筛**：其余区县用于产业底盘识别，不写未经核验的企业数量、营收等统计数字；缺失项统一显示 `TODO-待核实`。
- **示例数据**：区县产业结构权重为演示用示例，非官方产值占比，已在图表与数据文件中标注，取得官方数据后可直接替换 `structureSample.items`。
- **AI 场景与案例**：未核验是否已有企业部署的项目统一标注“场景清单/待访谈核验”；南康产业大脑、全市数据标注基地、赣州智研院平台仅按需求材料保留名称，现有模块、主体与规模待核验。
- **外源方案匹配**：外源方案描述的是可甄选的产品类型与供给画像，不指向具体厂商；供应商名称、报价、客户案例、知识产权与交付能力须逐项尽调。机会卡中的“谁会付费、试点、收益模型、本地交付壁垒”描述的是赣州落地伙伴的经营切口，而非假定外地机构已在本地设有销售与交付团队。
- **AI 政策引述**：24 条引文均来自赣州市人民政府官网公开的《赣州市生产性服务业培育壮大行动计划（2026—2028年）》（赣市府办发〔2026〕3号，2026-02-25），逐条附原文链接；场景是否已落地仍为 `TODO-待核实`。
- **编辑研判**：服务切口、坐标、优先级、收费对象、90 天验证动作与风险均为研究推演，不构成投资建议。
- **观察单元**：20 个观察单元沿用委托口径，即 18 个行政区县，加上赣州经开区、蓉江新区 2 个功能区；功能区不与行政区作同口径工业统计排名。
- **免责声明**：仅供研究参考，以官方发布为准。全站顶部与页脚统一展示数据更新时间、TODO 标记与免责声明。

正式对外发布前，建议为委托材料补充原始出处与页码，并对各区县最新统计公报、政府工作报告、园区规划及产业链名单进行脚注核验。

## 许可证

当前未附开源许可证。公开仓库前如需允许他人复制、修改或商用，请先选择并添加合适的许可证。
