# 赣州制造服务机会图谱

> 用市级战略做锚点，用 20 个区县的产业底盘做证据，最后落在可查询、可比较、可验证的生产性服务机会矩阵上。

一个零依赖、可离线运行、可直接发布到 GitHub Pages 的投资研判型静态网站。项目由 Codex 完成开发、内容结构化、交互实现与真实浏览器校验。

## 页面预览

![赣州制造服务机会图谱桌面端首页](docs/preview/home-desktop.png)

<p>
  <img src="docs/preview/home-mobile.png" width="320" alt="移动端首页">
  <img src="docs/preview/county-desktop.png" width="760" alt="龙南市区县独立图谱">
</p>

## 核心能力

- **市级战略锚点**：把 5612 亿 → 8000 亿、6 个千亿产业集群、生产性服务业 2028 年目标翻译成明确的付费场景。
- **四道需求缺口**：订单差、效率差、信任差、工艺差，用同一套逻辑判断不同区县的机会。
- **20 个区县独立图谱**：每个区县拥有独立展示页面，包含产业底盘、关键信号、结构矛盾、3 个服务机会、90 天验证动作、落地路线、风险与相邻区县。
- **60 个服务机会**：逐项拆解付费方、首单产品、收益模型、壁垒、验证动作和关键指标。
- **可查询图谱**：支持产业分组、服务方向、区县关键词筛选；全局搜索覆盖区县、产业方向和具体机会。
- **机会矩阵**：29 个重点机会气泡，按“数智改造、研发与品牌、检测认证与中试、供应链与共享制造”四类联动筛选。
- **三县横向对比**：最多选择 3 个区县，对比结构矛盾、机会坐标、服务切口、验证动作与数据口径。
- **离线优先**：无外部脚本、样式、字体或图片依赖，不依赖构建工具，直接打开即可运行。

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

项目没有第三方依赖，不需要先执行 `npm install`：

```bash
npm run validate
```

校验内容包括：

- 20 个观察单元、60 个机会、29 个矩阵节点及四类分组数量；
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
│  ├─ README.md                  # 站点与数据口径说明
│  └─ .nojekyll
├─ scripts/
│  ├─ validate-data.mjs          # 数据与静态资源校验
│  └─ serve.mjs                  # 本地预览服务
├─ AGENTS.md                     # 后续 Codex 协作约定
├─ package.json
└─ README.md
```

`work/` 仅用于本地截图、测试与临时文件，已通过 `.gitignore` 排除。

## 发布到 GitHub Pages

仓库已初始化为 `main` 分支，并准备好了 Pages 工作流。首次发布时，在项目目录执行：

```bash
git add -A
git commit -m "feat: build Ganzhou producer services atlas"
git remote add origin https://github.com/<你的用户名>/<仓库名>.git
git push -u origin main
```

然后进入 GitHub 仓库：

1. 打开 **Settings → Pages**；
2. 将 **Build and deployment → Source** 设为 **GitHub Actions**；
3. 打开 **Actions → Deploy GitHub Pages**，等待 `build` 与 `deploy` 两个任务完成；
4. 站点地址通常为 `https://<你的用户名>.github.io/<仓库名>/`。

工作流会在每次推送到 `main` 时自动执行：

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

修改后运行：

```bash
npm run validate
```

若改动页面布局或交互，建议再分别在 1440px 桌面宽度与 390px 手机宽度下检查横向溢出、导航与弹窗。

## 数据口径

- **材料口径 / 规划目标**：量化数字与政策方向来自委托材料，保留原口径，尚未独立核验原始文件。
- **方向初筛**：其余区县仅用于产业底盘识别，不写未经核验的企业数量、营收等统计数字。
- **编辑研判**：服务切口、坐标、优先级、收费对象、90 天验证动作与风险均为研究推演，不构成投资建议。
- **观察单元**：20 个观察单元沿用委托口径，即 18 个行政区县，加上赣州经开区、蓉江新区 2 个功能区；功能区不与行政区作同口径工业统计排名。

正式对外发布前，建议为委托材料补充原始出处与页码，并对各区县最新统计公报、政府工作报告、园区规划及产业链名单进行脚注核验。

## 许可证

当前未附开源许可证。公开仓库前如需允许他人复制、修改或商用，请先选择并添加合适的许可证。
