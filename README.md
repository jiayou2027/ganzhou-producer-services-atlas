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

## 核心能力

- **市级战略锚点**：把 5612 亿 → 8000 亿、6 个千亿产业集群、生产性服务业 2028 年目标翻译成明确的付费场景。
- **赣南地图**：一级菜单“赣南地图”对应独立的投资研判看板。ECharts + 标准赣州 GeoJSON 展示 18 个行政区县，蓉江新区、赣州经开区以可点击、可悬浮的点位叠加；沿用传统产业集群、电子信息与装备制造、稀金新材料与生物医药、特色产业与共性需求四类集群色与筛选，支持地图钻取、面包屑返回，以及产业结构、服务机会优先级、企业数量/营收三张联动图表。
- **AI+生产性服务**：一级菜单下含六个独立二级页面：AI视觉与在线质检、工艺参数优化与AI辅助研发、智能排产与柔性制造调度、设备预测性维护与能耗AI管控、产业链协同与供应链AI、AI数据与模型基础设施。每页固定四块，但分别从 `what / where / offers / policy` 更新。
- **四道需求缺口**：订单差、效率差、信任差、工艺差，用同一套逻辑判断不同区县的机会。
- **20 个区县独立图谱**：每个区县拥有独立展示页面，包含产业底盘、关键信号、结构矛盾、3 个服务机会、90 天验证动作、落地路线、风险与相邻区县。
- **60 个服务机会**：逐项拆解付费方、首单产品、收益模型、壁垒、验证动作和关键指标。
- **可查询图谱**：支持产业分组、服务方向、区县关键词筛选；全局搜索覆盖区县、产业方向和具体机会。
- **机会矩阵**：29 个重点机会气泡，按“数智改造、研发与品牌、检测认证与中试、供应链与共享制造”四类联动筛选。
- **三县横向对比**：最多选择 3 个区县，对比结构矛盾、机会坐标、服务切口、验证动作与数据口径。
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
- AI+生产性服务 6 个二级页面、26 个区县/平台场景、18 个服务商产品机会、24 条政策引述；
- 每个 AI 页面均含 `what / where / offers / policy`，场景保留“待核验”状态，政策引述保留“待核对原文”状态；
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
│  │  ├─ ganzhou-map-data.json   # 产业地图的 20 单元可替换 JSON 数据
│  │  ├─ ganzhou-map.geojson     # 标准赣州 18 个行政区县边界
│  │  ├─ ai-services-data.json   # AI+生产性服务六页、四区块独立数据
│  │  └─ *.fallback.js           # 由 JSON 自动生成，供 file:// 离线兼容
│  ├─ vendor/echarts.min.js      # 本地化 ECharts 5.6.0
│  ├─ README.md                  # 站点与数据口径说明
│  └─ .nojekyll
├─ scripts/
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

主要编辑入口是 [`outputs/data.js`](outputs/data.js)：

- `policy`：政策目标、政策解读与时间口径；
- `gaps`：四道需求缺口；
- `counties`：20 个观察单元、机会、路线与风险；
- `matrix`：机会矩阵气泡及坐标；
- `groups`、`tracks`、`priorities`：分组、服务方向与优先级定义。

产业地图使用独立的可替换数据文件 [`outputs/data/ganzhou-map-data.json`](outputs/data/ganzhou-map-data.json)。每个区县包含：

- 名称、地理编码、边界或点位类型、经纬度与数据状态；
- 主导产业、产业筛选标签、产业现状、结构矛盾；
- 代表企业/关键平台、链条环节、十五五方向；
- 3 个生产性服务机会、付费方、首单产品与 90 天验证；
- 产业规模、企业数量、原始信号与产业结构示例权重。

标准边界位于 [`outputs/data/ganzhou-map.geojson`](outputs/data/ganzhou-map.geojson)，来源为 DataV GeoAtlas `360700_full.json`，包含 18 个行政区县。蓉江新区、赣州经开区没有独立边界，数据中明确标记 `geometryMode: "point"` 与示意坐标。正式发布或测绘用途应以自然资源主管部门标准地图为准。

修改地图 JSON 或 GeoJSON 后运行：

```bash
npm run sync:map
npm run validate
```

`sync:map` 会重新生成 `*.fallback.js`，使线上 HTTP 读取 JSON、直接双击 HTML 时读取同步镜像，两种方式显示一致。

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

`sync:data` 会重新生成地图与 AI 数据对应的 `file://` 回退文件。

修改后运行：

```bash
npm run validate
```

若改动页面布局或交互，建议再分别在 1440px 桌面宽度与 390px 手机宽度下检查横向溢出、导航与弹窗。

## 数据口径

- **材料口径 / 规划目标**：量化数字与政策方向来自委托材料，保留原口径，尚未独立核验原始文件。
- **方向初筛 / 待补充**：其余区县仅用于产业底盘识别，不写未经核验的企业数量、营收等统计数字；产业地图中明确显示“待补充”。
- **示例数据**：区县产业结构权重为演示用示例，非官方产值占比，已在图表与数据文件中标注，取得官方数据后可直接替换 `structureSample.items`。
- **AI 场景与案例**：未核验是否已有企业部署的项目统一标注“场景清单/待访谈核验”；南康产业大脑、全市数据标注基地、赣州智研院平台仅按需求材料保留名称，现有模块、主体与规模待核验。
- **AI 政策引述**：只使用委托材料中出现过的规划与行动计划表述，保留“待核对正式文件全称、版本与页码”状态，不补造文件号、条款号、补贴比例或专项政策。
- **编辑研判**：服务切口、坐标、优先级、收费对象、90 天验证动作与风险均为研究推演，不构成投资建议。
- **观察单元**：20 个观察单元沿用委托口径，即 18 个行政区县，加上赣州经开区、蓉江新区 2 个功能区；功能区不与行政区作同口径工业统计排名。

正式对外发布前，建议为委托材料补充原始出处与页码，并对各区县最新统计公报、政府工作报告、园区规划及产业链名单进行脚注核验。

## 许可证

当前未附开源许可证。公开仓库前如需允许他人复制、修改或商用，请先选择并添加合适的许可证。
