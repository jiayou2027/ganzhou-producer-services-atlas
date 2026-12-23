/* AUTO-GENERATED from outputs/data/county-master.json. Do not edit directly. Run: npm run sync:data */
window.ATLAS_DATA = {
  "schemaVersion": "2.0.0",
  "meta": {
    "title": "赣州制造服务机会图谱",
    "edition": "投资研判演示版",
    "updated": "2026.12",
    "totalCounties": 20,
    "revenueBase": 5612,
    "revenueTarget": 8000,
    "clusters": 6,
    "updatedAt": "2026-12-23",
    "status": "投资研判演示版",
    "todoLabel": "TODO-待核实",
    "disclaimer": "免责声明：仅供研究参考，以官方发布为准。",
    "singleSourceOfTruth": "outputs/data/county-master.json",
    "derivedArtifacts": [
      "outputs/data.js",
      "outputs/data/ganzhou-map-data.json"
    ],
    "externalSolutionCount": 26,
    "solutionMatchingNote": "外源方案为产品类型/供给画像研判，不指向具体厂商；每个机会按一个主方案和至多两个辅助方案匹配。"
  },
  "dataGovernance": {
    "updatedAt": "2026-12-23",
    "todoLabel": "TODO-待核实",
    "disclaimer": "免责声明：仅供研究参考，以官方发布为准。",
    "sourcePolicy": "关键指标优先采用区县政府官方网站公开统计公报、经济指标与政府工作报告；每项数值记录原文标题、链接、发布日期、统计年份与口径。官方未披露的指标保留 TODO-待核实，不以推算填充。 外源方案库为产品类型与落地方式研判，具体供应商、报价、案例和知识产权须逐项尽调。 外源方案库为产品类型与落地方式研判，具体供应商、报价、案例和知识产权须逐项尽调。",
    "sources": [
      {
        "id": "supplied-material",
        "type": "委托材料",
        "title": "用户提供的赣州产业研究材料与网页内容框架",
        "publisher": "TODO-待核实",
        "url": null,
        "publishedAt": null,
        "accessedAt": "2026-12-20",
        "status": "TODO-待核实",
        "note": "尚未提供原始文件链接、文号、页码及发布日期。"
      },
      {
        "id": "geodata",
        "type": "地图边界",
        "title": "DataV GeoAtlas 赣州市 360700_full.json",
        "publisher": "阿里云 DataV GeoAtlas",
        "url": "https://geo.datav.aliyun.com/areas_v3/bound/360700_full.json",
        "publishedAt": null,
        "accessedAt": "2026-12-20",
        "status": "已获取接口数据；坐标参考系与正式测绘用途 TODO-待核实",
        "note": "标准文件包含 18 个行政区县，不含蓉江新区、赣州经开区独立边界。"
      },
      {
        "id": "official-nankang-2024",
        "type": "官方统计公报/经济指标",
        "title": "南康区2024年国民经济和社会发展统计公报",
        "publisher": "南康区人民政府",
        "url": "https://www.nkjx.gov.cn/nkqrmzf/c105208/202504/75442b6f9eb24de9ac3ccf4c20019f87.shtml",
        "publishedAt": "2026-06-18",
        "accessedAt": "2026-12-23",
        "status": "已核验（官方公开资料）",
        "note": "2024年统计公报/经济运行数据。"
      },
      {
        "id": "official-yudu-2024",
        "type": "官方统计公报/经济指标",
        "title": "于都县2024年国民经济和社会发展统计公报",
        "publisher": "于都县人民政府",
        "url": "https://www.yudu.gov.cn/ydxxxgk/c108380/202504/e8b5a43705d442af8c725a75c9937465.shtml",
        "publishedAt": "2025-04-28",
        "accessedAt": "2026-12-23",
        "status": "已核验（官方公开资料）",
        "note": "2024年统计公报/经济运行数据。"
      },
      {
        "id": "official-ruijin-2024",
        "type": "官方统计公报/经济指标",
        "title": "瑞金市2024年国民经济和社会发展统计公报",
        "publisher": "瑞金市人民政府",
        "url": "https://www.ruijin.gov.cn/rjsxxgk/tjxx/202504/00d357237a7f4a608178f4fc46dff1ea.shtml",
        "publishedAt": "2025-04",
        "accessedAt": "2026-12-23",
        "status": "已核验（官方公开资料）",
        "note": "2024年统计公报/经济运行数据。"
      },
      {
        "id": "official-longnan-2024",
        "type": "官方统计公报/经济指标",
        "title": "龙南市2024年国民经济和社会发展统计公报",
        "publisher": "龙南市人民政府",
        "url": "https://www.jxln.gov.cn/lnxxxgk/yhyshjrds/202512/002eab691a27429b9ec4deb75c0a52a0.shtml",
        "publishedAt": "2025-05-26",
        "accessedAt": "2026-12-23",
        "status": "已核验（官方公开资料）",
        "note": "2024年统计公报/经济运行数据。"
      },
      {
        "id": "official-xinfeng-2024",
        "type": "官方统计公报/经济指标",
        "title": "信丰县2024年国民经济和社会发展统计公报",
        "publisher": "信丰县人民政府",
        "url": "https://www.jxxf.gov.cn/xfxxxgk/tjixxx/202505/dc10c039c88e44e499e5d36ec743c5b5.shtml",
        "publishedAt": "2025-05-19",
        "accessedAt": "2026-12-23",
        "status": "已核验（官方公开资料）",
        "note": "2024年统计公报/经济运行数据。"
      },
      {
        "id": "official-xunwu-2024",
        "type": "官方统计公报/经济指标",
        "title": "寻乌县2024年国民经济和社会发展统计公报",
        "publisher": "寻乌县人民政府",
        "url": "https://www.xunwu.gov.cn/xwxxxgk/xwzd616/202506/41078e5c02ba45b4a4d8d462b6463ba2.shtml",
        "publishedAt": "2025-06-19",
        "accessedAt": "2026-12-23",
        "status": "已核验（官方公开资料）",
        "note": "2024年统计公报/经济运行数据。"
      },
      {
        "id": "official-jingkai-2024-highlights",
        "type": "官方工作亮点",
        "title": "赣州经开区2024年度“10大亮点”",
        "publisher": "赣州经济技术开发区管理委员会",
        "url": "https://gzjkq.ganzhou.gov.cn/jkqxxgk/c109943/202502/a6df7462c8cd4bac864946bf21f94800.shtml",
        "publishedAt": "2025-01-27",
        "accessedAt": "2026-12-23",
        "status": "已核验（官方公开资料）"
      },
      {
        "id": "official-rongjiang-2025",
        "type": "官方统计公报/经济指标",
        "title": "赣州蓉江新区2025年主要经济指标数据",
        "publisher": "蓉江新区人民政府",
        "url": "https://rjxq.ganzhou.gov.cn/rjxqxxgk/tjxx/202604/56eabad49c67498dadbe6299dd9e4edd.shtml",
        "publishedAt": "2026-04-02",
        "accessedAt": "2026-12-23",
        "status": "已核验（官方公开资料）",
        "note": "其他多数区县采用2024年公报；本县采用可获得的2025年官方公报，跨县比较须注意年份。"
      },
      {
        "id": "official-ganxian-2024",
        "type": "官方统计公报/经济指标",
        "title": "赣县区2024年国民经济和社会发展统计公报",
        "publisher": "赣县区人民政府",
        "url": "https://www.ganxian.gov.cn/gxqxxgk/tjgb/202504/ad1797ad05f549ec962205ba770a64c4.shtml",
        "publishedAt": "2025-04-14",
        "accessedAt": "2026-12-23",
        "status": "已核验（官方公开资料）",
        "note": "2024年统计公报/经济运行数据。"
      },
      {
        "id": "official-zhanggong-2024",
        "type": "官方统计公报/经济指标",
        "title": "2024年章贡区国民经济和社会发展统计公报",
        "publisher": "章贡区人民政府",
        "url": "https://www.zgq.gov.cn/zgqxxgk/c108380/202506/1819caf284d248d88e9f4835a7b03f4d.shtml",
        "publishedAt": "2025-05-30",
        "accessedAt": "2026-12-23",
        "status": "已核验（官方公开资料）",
        "note": "2024年统计公报/经济运行数据。"
      },
      {
        "id": "official-dayu-2024",
        "type": "官方统计公报/经济指标",
        "title": "大余县2024年国民经济和社会发展统计公报",
        "publisher": "大余县人民政府",
        "url": "https://www.jxdy.gov.cn/dyxxxgk/c100175/202505/08c6fc43b7f048838b571bb2a297499b.shtml",
        "publishedAt": "2025-05-29",
        "accessedAt": "2026-12-23",
        "status": "已核验（官方公开资料）",
        "note": "2024年统计公报/经济运行数据。"
      },
      {
        "id": "official-shangyou-2024",
        "type": "官方统计公报/经济指标",
        "title": "上犹县2024年国民经济和社会发展统计公报",
        "publisher": "上犹县人民政府",
        "url": "https://www.shangyou.gov.cn/syxxxgk/tjsj/202505/98018bd0fec643b2bdcfc186a53e4fe1.shtml",
        "publishedAt": "2025-05-07",
        "accessedAt": "2026-12-23",
        "status": "已核验（官方公开资料）",
        "note": "2024年统计公报/经济运行数据。"
      },
      {
        "id": "official-chongyi-2024",
        "type": "官方统计公报/经济指标",
        "title": "崇义县2024年国民经济和社会发展统计公报",
        "publisher": "崇义县人民政府",
        "url": "http://www.chongyi.gov.cn/cyxxxgk/tjxxs/202505/28fa5c17e98642af84956327afba52e8.shtml",
        "publishedAt": "2025-05-27",
        "accessedAt": "2026-12-23",
        "status": "已核验（官方公开资料）",
        "note": "2024年统计公报/经济运行数据。"
      },
      {
        "id": "official-anyuan-2024",
        "type": "官方统计公报/经济指标",
        "title": "安远县2024年国民经济和社会发展统计公报",
        "publisher": "安远县人民政府",
        "url": "https://www.ay.gov.cn/ayzf/sjkf20221102/202503/ea7fbc44db8f4e46bf8c7342dfd70001.shtml",
        "publishedAt": "2026-05-12",
        "accessedAt": "2026-12-23",
        "status": "已核验（官方公开资料）",
        "note": "2024年统计公报/经济运行数据。"
      },
      {
        "id": "official-quannan-2024",
        "type": "官方统计公报/经济指标",
        "title": "全南县2024年国民经济和社会发展统计公报",
        "publisher": "全南县人民政府",
        "url": "https://www.quannan.gov.cn/qnxxxgk/qn53464/202506/670caf8320964ac08ca489f79777c690.shtml",
        "publishedAt": "2025-06-09",
        "accessedAt": "2026-12-23",
        "status": "已核验（官方公开资料）",
        "note": "2024年统计公报/经济运行数据。"
      },
      {
        "id": "official-dingnan-2024",
        "type": "官方统计公报/经济指标",
        "title": "定南县2024年国民经济和社会发展统计公报",
        "publisher": "定南县人民政府",
        "url": "https://www.dingnan.gov.cn/dnxxxgk/gjxx/202509/6e1779a77dcf4a3191d66c83c4285c4b.shtml",
        "publishedAt": "2025-09-26",
        "accessedAt": "2026-12-23",
        "status": "已核验（官方公开资料）",
        "note": "2024年统计公报/经济运行数据。"
      },
      {
        "id": "official-xingguo-2025",
        "type": "官方统计公报/经济指标",
        "title": "兴国县2025年国民经济和社会发展统计公报",
        "publisher": "兴国县人民政府",
        "url": "https://www.xingguo.gov.cn/xgxxxgk/c130288/202605/83ac0e25ff1443b5a48d948ce6dc8ee2.shtml",
        "publishedAt": "2026-05-18",
        "accessedAt": "2026-12-23",
        "status": "已核验（官方公开资料）",
        "note": "其他多数区县采用2024年公报；本县采用可获得的2025年官方公报，跨县比较须注意年份。"
      },
      {
        "id": "official-ningdu-2025",
        "type": "官方统计公报/经济指标",
        "title": "宁都县2025年国民经济和社会发展统计公报",
        "publisher": "宁都县人民政府",
        "url": "https://www.ningdu.gov.cn/ndxxxgk/c100943tjxx/202607/d5222bd87ad24ba7969e5908345221ed.shtml",
        "publishedAt": "2026-07-10",
        "accessedAt": "2026-12-23",
        "status": "已核验（官方公开资料）",
        "note": "其他多数区县采用2024年公报；本县采用可获得的2025年官方公报，跨县比较须注意年份。"
      },
      {
        "id": "official-huichang-2024",
        "type": "官方统计公报/经济指标",
        "title": "会昌县2024年国民经济和社会发展统计公报",
        "publisher": "会昌县人民政府",
        "url": "https://www.huichang.gov.cn/hcxxxgk/hc1380/202504/002d0478bc06461cbd2fc31ea936163a.shtml",
        "publishedAt": "2025-04-27",
        "accessedAt": "2026-12-23",
        "status": "已核验（官方公开资料）",
        "note": "2024年统计公报/经济运行数据。"
      },
      {
        "id": "official-shicheng-2024",
        "type": "官方统计公报/经济指标",
        "title": "石城县2024年国民经济和社会发展统计公报",
        "publisher": "石城县人民政府",
        "url": "https://www.shicheng.gov.cn/scxxxgk/tjgb/202504/4fb261873e12441b9fefadc04551f0c8.shtml",
        "publishedAt": "2025-04-29",
        "accessedAt": "2026-12-23",
        "status": "已核验（官方公开资料）",
        "note": "2024年统计公报/经济运行数据。"
      },
      {
        "id": "public-official-todo",
        "type": "官方统计/规划/园区资料",
        "title": "TODO-待核实",
        "publisher": "TODO-待核实",
        "url": null,
        "publishedAt": null,
        "accessedAt": null,
        "status": "TODO-待核实",
        "note": "仅保留尚未在官方公开页面检索到的指标。"
      },
      {
        "id": "official-policy-2026-3",
        "type": "官方政策原文",
        "title": "赣州市人民政府办公室关于印发赣州市生产性服务业培育壮大行动计划（2026—2028年）的通知",
        "documentNumber": "赣市府办发〔2026〕3号",
        "publisher": "赣州市人民政府办公室",
        "url": "https://www.ganzhou.gov.cn/zfxxgk/c101854/202602/6490f33394b84b62beaf155c38162bd8.shtml",
        "publishedAt": "2026-02-25",
        "accessedAt": "2026-12-23",
        "status": "已核验（官方原文）"
      }
    ]
  },
  "serviceCategories": [
    {
      "id": "rd",
      "name": "研发设计",
      "short": "研发设计",
      "color": "#E8643D",
      "icon": "sparkles",
      "desc": "产品定义、工业设计、工艺研发、概念验证与中试放大。"
    },
    {
      "id": "testing",
      "name": "检验检测",
      "short": "检验检测",
      "color": "#2F62D8",
      "icon": "flask",
      "desc": "材料、产品、可靠性、计量、认证与质量品控。"
    },
    {
      "id": "logistics",
      "name": "物流仓储",
      "short": "物流仓储",
      "color": "#4E7C8A",
      "icon": "network",
      "desc": "集货、冷链、共享仓、VMI、海外仓与履约配送。"
    },
    {
      "id": "supplyChain",
      "name": "供应链管理",
      "short": "供应链管理",
      "color": "#7958A6",
      "icon": "network",
      "desc": "寻源、集采、产能协同、计划、账期与供应链运营。"
    },
    {
      "id": "finance",
      "name": "金融财税",
      "short": "金融财税",
      "color": "#B78119",
      "icon": "bars",
      "desc": "供应链金融科技、确权、结算、风险与财税数据服务。"
    },
    {
      "id": "software",
      "name": "信息软件",
      "short": "信息软件",
      "color": "#15877A",
      "icon": "scan",
      "desc": "MES、APS、AI应用、数据平台、追溯与数字化运营。"
    },
    {
      "id": "consulting",
      "name": "商务咨询",
      "short": "商务咨询",
      "color": "#68786D",
      "icon": "compass",
      "desc": "战略与运营咨询、技术经理人、项目申报、撮合与托管。"
    },
    {
      "id": "hr",
      "name": "人力资源",
      "short": "人力资源",
      "color": "#C05A6A",
      "icon": "building",
      "desc": "技能培训、共享用工、技术人才与产业工人服务。"
    },
    {
      "id": "brand",
      "name": "品牌营销",
      "short": "品牌营销",
      "color": "#D5683F",
      "icon": "target",
      "desc": "区域品牌、内容电商、IP授权、展会与渠道运营。"
    },
    {
      "id": "green",
      "name": "节能环保",
      "short": "节能环保",
      "color": "#6F8F31",
      "icon": "shield",
      "desc": "碳足迹、节能诊断、安全环保、清洁生产与循环利用。"
    },
    {
      "id": "legal",
      "name": "法律合规",
      "short": "法律合规",
      "color": "#385A80",
      "icon": "file",
      "desc": "注册认证、出口合规、追溯审核、数据合规与法规辅导。"
    }
  ],
  "externalSolutions": [
    {
      "id": "vision-pcb-aoi",
      "name": "PCB 在线视觉质检与复判系统",
      "shortName": "PCB 视觉质检",
      "categoryId": "testing",
      "productForm": "工业相机/光源 + 边缘推理 + AOI 复判 + MES/QMS 接口 + 缺陷模型迭代",
      "providerProfile": "长三角/珠三角 PCB 视觉检测厂商、AOI 设备商、工业 AI 团队",
      "gannanFit": "信丰、龙南、定南 PCB/电子企业外观、尺寸、缺陷复判与追溯；龙南高端 PCB 对可靠性数据要求更高。",
      "localizationNeeds": [
        "商务获客与样板线组织",
        "现场光源/相机与工艺适配",
        "MES/QMS 接口和驻厂运维"
      ],
      "deliveryModel": "区域代理 + 首线联合实施 + 模型年度订阅；本地伙伴负责交付与续费",
      "requirements": [
        "可获得的缺陷样本与判定标准",
        "工位节拍和产线网络条件",
        "客户允许离线回放验证"
      ],
      "evidenceStatus": "产品类型研判，具体供应商、报价与客户案例待筛选核验"
    },
    {
      "id": "vision-surface",
      "name": "通用表面缺陷视觉检测工作站",
      "shortName": "表面质检工作站",
      "categoryId": "testing",
      "productForm": "龙门/工位相机 + 光源 + 缺陷字典 + 分拣执行 + 云端模型运维",
      "providerProfile": "视觉检测设备商、工业相机/算法公司、家具或鞋服行业集成商",
      "gannanFit": "南康板材/封边/喷涂、石城鞋面/鞋底、瑞金文创玩具；多款式小批量换线是核心适配点。",
      "localizationNeeds": [
        "多款式样本采集与工人复判",
        "产线改造与设备停机协调",
        "48 小时现场响应与备件"
      ],
      "deliveryModel": "设备集成项目 + 年度模型运维 + 共享质检中心按件收费",
      "requirements": [
        "缺陷标准明确且样本充足",
        "稳定光照与工位空间",
        "愿意用历史图片先离线验收"
      ],
      "evidenceStatus": "产品类型研判，具体供应商、报价与客户案例待筛选核验"
    },
    {
      "id": "vision-textile",
      "name": "纺织品在线验布与成衣视觉质检",
      "shortName": "纺织视觉质检",
      "categoryId": "testing",
      "productForm": "在线验布机 + 成衣外观工位 + 面料缺陷库 + 客户验货报告",
      "providerProfile": "纺织检测设备商、服装产业互联网平台、第三方验货机构",
      "gannanFit": "于都 3850+ 服装企业、宁都轻纺、石城鞋服的验布、裁片、成衣外观与客户验货。",
      "localizationNeeds": [
        "产业带销售与多厂获客",
        "花型/面料缺陷本地标注",
        "移动工位部署和验货背书"
      ],
      "deliveryModel": "设备租赁/按款按件检测 + 品牌验货服务费 + SaaS 年费",
      "requirements": [
        "面料/款式切换规范",
        "历史返工与客诉数据",
        "品牌客户认可检测报告"
      ],
      "evidenceStatus": "产品类型研判，具体供应商、报价与客户案例待筛选核验"
    },
    {
      "id": "rnd-materials",
      "name": "材料工艺参数优化与实验设计平台",
      "shortName": "材料工艺优化",
      "categoryId": "rd",
      "productForm": "实验数据治理 + 代理模型/参数推荐 + DOE 实验设计 + 工程师工作台",
      "providerProfile": "材料计算/工业软件公司、高校材料团队、流程优化算法团队",
      "gannanFit": "赣县/崇义稀土钨、经开区磁材与电机工艺、龙南 PCB 制程、会昌氟盐新材料的工艺窗口优化。",
      "localizationNeeds": [
        "企业实验数据治理",
        "驻场工艺工程师与机理专家",
        "链主联合验证与里程碑项目管理"
      ],
      "deliveryModel": "诊断与数据治理项目 + 里程碑验证费 + 年度平台订阅/改善分成",
      "requirements": [
        "批次级工艺与检测数据",
        "可量化的收率/性能/能耗目标",
        "工艺负责人深度参与"
      ],
      "evidenceStatus": "产品类型研判，具体供应商、报价与客户案例待筛选核验"
    },
    {
      "id": "rnd-biomed",
      "name": "生物医药研发数据助手与 DOE",
      "shortName": "医药研发助手",
      "categoryId": "rd",
      "productForm": "ELN/实验记录结构化 + 私有知识库 + DOE 推荐 + 审计与权限",
      "providerProfile": "医药研发信息化厂商、科研院所知识工程团队、垂直 AI 公司",
      "gannanFit": "章贡区中小 Biotech、赣南创新与转化医学研究院及概念验证/中试平台。",
      "localizationNeeds": [
        "实验室流程梳理与数据治理",
        "私有化部署与合规审计",
        "科研专家网络与长期客户成功"
      ],
      "deliveryModel": "按团队席位/项目订阅 + 实验设计验证项目 + 私有化运维",
      "requirements": [
        "实验室数据授权与脱敏",
        "审计追踪和权限体系",
        "模型只做辅助，不替代实验与法规判断"
      ],
      "evidenceStatus": "产品类型研判，具体供应商、报价与客户案例待筛选核验"
    },
    {
      "id": "pilot-shared",
      "name": "共享中试与柔性试制线运营系统",
      "shortName": "共享中试系统",
      "categoryId": "rd",
      "productForm": "共享产线排程 + 工艺验证项目管理 + 机时计费 + 质量追溯",
      "providerProfile": "中试平台运营商、柔性制造系统集成商、检测/工艺设备商",
      "gannanFit": "赣县稀金材料、经开区电机、信丰电子专用设备、章贡生物医药、会昌氟盐中试需求。",
      "localizationNeeds": [
        "本地客户订单组织",
        "设备运维与工艺工程师",
        "安全环保/资质与分时排产"
      ],
      "deliveryModel": "机时费 + 中试项目费 + 平台共建运营费；本地伙伴承担获客与现场交付",
      "requirements": [
        "稳定订单密度",
        "共享设备产权与质量责任清晰",
        "专业工程师和配套公辅"
      ],
      "evidenceStatus": "产品类型研判，具体供应商、报价与客户案例待筛选核验"
    },
    {
      "id": "aps-light",
      "name": "小单快反 APS/MES 排产套件",
      "shortName": "轻工 APS 套件",
      "categoryId": "software",
      "productForm": "订单拆解 + 有限产能排程 + 移动报工 + 外协产能池 + 交期承诺",
      "providerProfile": "轻工行业 APS/MES 厂商、服装/家具产业互联网平台",
      "gannanFit": "于都服装、南康家具、宁都/石城轻纺的插单、返单、面辅料齐套与外协调度。",
      "localizationNeeds": [
        "工艺工时与款式数据初始化",
        "工厂计划员培训与变革管理",
        "外协工厂开拓和持续运营"
      ],
      "deliveryModel": "按工厂/产线月订阅 + 实施费 + 外协履约服务费",
      "requirements": [
        "基础订单与物料数据电子化",
        "关键工序工时标准",
        "计划员愿意使用系统闭环"
      ],
      "evidenceStatus": "产品类型研判，具体供应商、报价与客户案例待筛选核验"
    },
    {
      "id": "aps-equipment",
      "name": "多品种装备制造 APS 与共享加工调度",
      "shortName": "装备 APS 调度",
      "categoryId": "software",
      "productForm": "多品种小批量 APS + 换线优化 + 模具/设备产能日历 + 外协协同",
      "providerProfile": "装备制造 APS 厂商、ERP/MES 集成商、工业工程咨询团队",
      "gannanFit": "寻乌空压机多规格核心件、经开区电机、全南光电、信丰电子专用设备与共享加工。",
      "localizationNeeds": [
        "ERP/MES 连接器实施",
        "设备与模具数据采集",
        "现场计划员与集成商生态"
      ],
      "deliveryModel": "模块订阅 + 实施服务 + 换线/准交改善绩效费",
      "requirements": [
        "现有 ERP/MES 可开放接口",
        "瓶颈工序与换线数据",
        "生产计划有明确责任人"
      ],
      "evidenceStatus": "产品类型研判，具体供应商、报价与客户案例待筛选核验"
    },
    {
      "id": "phm-edge",
      "name": "设备预测性维护边缘监测与健康管理平台",
      "shortName": "预测维护平台",
      "categoryId": "software",
      "productForm": "振动/温度/电流传感器 + 边缘网关 + 健康评分 + 工单/备件闭环",
      "providerProfile": "工业物联网厂商、设备诊断公司、装备厂商服务部门",
      "gannanFit": "信丰/龙南 PCB 钻孔、电镀、空压站，赣县稀土冶炼窑炉与公辅，经开区装备台架。",
      "localizationNeeds": [
        "现场安装与设备台账",
        "故障样本和维修工单沉淀",
        "备件与维保服务网络"
      ],
      "deliveryModel": "网关/实施费 + 按设备年订阅 + 维保派单/备件服务费",
      "requirements": [
        "关键设备清单和历史维修记录",
        "允许安装或接入传感器/PLC",
        "预警必须进入维修工单闭环"
      ],
      "evidenceStatus": "产品类型研判，具体供应商、报价与客户案例待筛选核验"
    },
    {
      "id": "energy-ai",
      "name": "能源管理与 AI 节能优化平台",
      "shortName": "能源 AI 管控",
      "categoryId": "green",
      "productForm": "能耗计量 + 能源基线 + 空压/窑炉/制冷优化 + M&V 节能量核证",
      "providerProfile": "综合能源服务公司、能源数字化厂商、节能诊断与计量机构",
      "gannanFit": "赣县稀土冶炼、信丰/龙南 PCB 公辅、经开区装备、南康共享喷涂/空压站、会昌氟盐园区。",
      "localizationNeeds": [
        "计量改造与数据采集",
        "现场节能技改和运维",
        "节能效益测量、争议处理与分成合同"
      ],
      "deliveryModel": "诊断费 + 改造项目 + 经核证的节能效益分享/年度订阅",
      "requirements": [
        "连续 3 个月以上能耗基线",
        "计量设备可追溯",
        "明确节能量测量与验证边界"
      ],
      "evidenceStatus": "产品类型研判，具体供应商、报价与客户案例待筛选核验"
    },
    {
      "id": "supply-collab",
      "name": "产业链供应链协同与履约控制塔",
      "shortName": "供应链控制塔",
      "categoryId": "supplyChain",
      "productForm": "供应商图谱 + 订单协同 + 交期/质量风险 + 外协产能池 + 交付看板",
      "providerProfile": "产业互联网平台、SRM/供应链软件商、链主数字化服务商",
      "gannanFit": "南康产业大脑、于都小单快反、信丰 PCB 链主供应商、全南湾区配套、定南 VMI。",
      "localizationNeeds": [
        "链主/产业平台商务突破",
        "供应商上线与数据治理",
        "持续运营、结算与本地客服"
      ],
      "deliveryModel": "平台项目费 + 年度 SaaS/运营费 + 按撮合订单或履约服务费",
      "requirements": [
        "链主或平台授权",
        "订单/验收/交期数据可共享",
        "供应商愿意持续维护数据"
      ],
      "evidenceStatus": "产品类型研判，具体供应商、报价与客户案例待筛选核验"
    },
    {
      "id": "supply-fin",
      "name": "供应链数据确权、账期与风控平台",
      "shortName": "供应链金融科技",
      "categoryId": "finance",
      "productForm": "订单/验收电子确权 + 履约画像 + 账期管理 + 金融机构接口",
      "providerProfile": "供应链金融科技公司、产业数据平台、保理/银行科技团队",
      "gannanFit": "信丰 PCB 链主供应商账期、大余矿产品贸易结算、南康材料五金集采与供应链数据。",
      "localizationNeeds": [
        "链主数据授权与供应商推广",
        "持牌金融机构产品对接",
        "本地运营与风险解释"
      ],
      "deliveryModel": "平台服务费 + 数据/风控服务费 + 金融科技分润；不默认自担信用风险",
      "requirements": [
        "真实可验证的交易与验收数据",
        "持牌金融机构参与",
        "数据授权、隐私和风控合规"
      ],
      "evidenceStatus": "产品类型研判，具体供应商、报价与客户案例待筛选核验"
    },
    {
      "id": "logistics-vmi",
      "name": "共享仓储、VMI 与冷链/跨境履约系统",
      "shortName": "VMI 与履约系统",
      "categoryId": "logistics",
      "productForm": "WMS/VMI + 共享仓 + 运输调度 + 冷链/海外仓 + 库存与履约看板",
      "providerProfile": "物流科技公司、第三方仓配/冷链运营商、跨境物流平台",
      "gannanFit": "南康跨境家具、安远冷链、全南/定南/兴国电子 VMI、寻乌出口售后备件、赣州国际陆港。",
      "localizationNeeds": [
        "本地仓、运力与报关资源整合",
        "库存/订单系统对接",
        "仓库现场运营与客户服务"
      ],
      "deliveryModel": "仓储操作费 + 订单履约费 + 系统订阅 + 跨境/冷链服务差价",
      "requirements": [
        "订单密度与库存周转可支撑",
        "库存所有权/损耗/呆滞责任清晰",
        "WMS 与客户系统可对接"
      ],
      "evidenceStatus": "产品类型研判，具体供应商、报价与客户案例待筛选核验"
    },
    {
      "id": "lab-testing",
      "name": "第三方检测、可靠性与计量服务包",
      "shortName": "第三方检测",
      "categoryId": "testing",
      "productForm": "委托检测 + 驻场/移动检测 + 失效分析 + 认证辅导 + 数字报告",
      "providerProfile": "CMA/CNAS 实验室、高校检测平台、行业检测设备与服务商",
      "gannanFit": "龙南/信丰 PCB、赣县/崇义稀金材料、大余矿产品、全南/定南电子、于都面料、Anyuan/宁都/石城食品。",
      "localizationNeeds": [
        "本地采样、客户经理与报告解释",
        "高频项目驻点或移动实验室",
        "链主认可与资质协同"
      ],
      "deliveryModel": "单次检测费 + 年度测试框架 + 驻场/联合实验室运营费",
      "requirements": [
        "实验室资质覆盖检测项目",
        "样品物流与时效可承诺",
        "与本地链主/监管部门采信机制"
      ],
      "evidenceStatus": "产品类型研判，具体供应商、报价与客户案例待筛选核验"
    },
    {
      "id": "compliance-trace",
      "name": "质量追溯、碳足迹与合规数字平台",
      "shortName": "追溯碳合规",
      "categoryId": "legal",
      "productForm": "批次追溯 + 供应商档案 + 碳核算 + 出口合规 + 审核报告",
      "providerProfile": "合规科技公司、碳核算/认证机构、质量追溯软件商",
      "gannanFit": "赣县稀金、大余矿产品、全南氟材料、定南出口、兴国新材料、食品区域品牌与稀土供应链。",
      "localizationNeeds": [
        "企业数据采集与供应链协同",
        "碳/合规方法本地化",
        "审核、整改与年度维护"
      ],
      "deliveryModel": "年度合规包 + 单产品核算费 + 审核辅导/平台订阅",
      "requirements": [
        "供应链和能耗数据可获取",
        "核算边界与方法学明确",
        "与客户审核/监管要求对齐"
      ],
      "evidenceStatus": "产品类型研判，具体供应商、报价与客户案例待筛选核验"
    },
    {
      "id": "brand-cmi",
      "name": "产业带品牌孵化与内容电商增长平台",
      "shortName": "品牌增长平台",
      "categoryId": "brand",
      "productForm": "产品企划 + 视觉内容 + 达人/店铺运营 + 小单快反 + 销售数据",
      "providerProfile": "品牌代运营公司、内容电商/达人机构、消费品牌孵化器",
      "gannanFit": "于都服装、瑞金文创 IP、崇义/安远/宁都/会昌/石城绿色食品、南康家具、石城鞋服。",
      "localizationNeeds": [
        "工厂选品与供应链组织",
        "本地内容拍摄/直播与客服",
        "品牌长期运营和渠道资源"
      ],
      "deliveryModel": "基础服务费 + 销售分成 + 品牌孵化股权/对赌",
      "requirements": [
        "稳定快反供应链",
        "至少一个可验证单品",
        "库存、退货与毛利可算清"
      ],
      "evidenceStatus": "产品类型研判，具体供应商、报价与客户案例待筛选核验"
    },
    {
      "id": "design-cloud",
      "name": "共享设计、整装/款式方案库 SaaS",
      "shortName": "共享设计 SaaS",
      "categoryId": "rd",
      "productForm": "模块化设计方案库 + 3D/打样协同 + 材料库 + 按款/年订阅",
      "providerProfile": "工业设计软件公司、家居/服装设计平台、设计院所",
      "gannanFit": "南康全屋整装、于都/宁都/石城服装鞋服、崇义竹基材料、上犹玻纤应用设计、兴国轻纺。",
      "localizationNeeds": [
        "款式本地化与设计师网络",
        "工厂打样/材料资源整合",
        "版权、交易和用户运营"
      ],
      "deliveryModel": "工厂年费/按款付费 + 设计师分成 + 材料商上架费",
      "requirements": [
        "款式数据与版权清晰",
        "设计与打样/量产衔接",
        "足够工厂数量摊薄内容成本"
      ],
      "evidenceStatus": "产品类型研判，具体供应商、报价与客户案例待筛选核验"
    },
    {
      "id": "ip-matching",
      "name": "IP 授权与代工撮合平台",
      "shortName": "IP 授权撮合",
      "categoryId": "brand",
      "productForm": "IP 库 + 授权撮合 + 打样排产 + 品控交付 + 授权金结算",
      "providerProfile": "IP 代理/文创平台、版权交易平台、品牌授权服务商",
      "gannanFit": "瑞金文创玩具和纺织服装、南康家居、石城鞋服与文旅文创。",
      "localizationNeeds": [
        "IP 方与本地工厂双向 BD",
        "打样/排产/品控项目运营",
        "版权与授权金结算"
      ],
      "deliveryModel": "授权佣金 + 项目服务费 + 供应链差价",
      "requirements": [
        "清晰的 IP 授权链",
        "小批量打样与柔性产能",
        "版权与质量责任机制"
      ],
      "evidenceStatus": "产品类型研判，具体供应商、报价与客户案例待筛选核验"
    },
    {
      "id": "tech-transfer",
      "name": "技术经理人与概念验证运营服务包",
      "shortName": "技术转移运营包",
      "categoryId": "consulting",
      "productForm": "技术需求挖掘 + 技术尽调 + 概念验证设计 + 首单撮合 + 成果转化",
      "providerProfile": "技术转移机构、高校院所产业合作团队、专业咨询/项目经理团队",
      "gannanFit": "蓉江研发资源、经开区中试、章贡概念验证、各县企业技术升级需求。",
      "localizationNeeds": [
        "本地企业需求 BD 与长期驻点",
        "工程化/中试伙伴网络",
        "里程碑和收益分成机制"
      ],
      "deliveryModel": "顾问/项目管理费 + 里程碑费 + 成功佣金/转化分成",
      "requirements": [
        "企业真实技术需求与预算",
        "可验证的概念验证里程碑",
        "知识产权和收益分配约定"
      ],
      "evidenceStatus": "产品类型研判，具体供应商、报价与客户案例待筛选核验"
    },
    {
      "id": "regulatory-med",
      "name": "医疗器械注册与质量体系合规服务包",
      "shortName": "器械注册合规",
      "categoryId": "legal",
      "productForm": "注册策略 + 注册资料 + 临床评价 + 质量体系 + 检测资源协同",
      "providerProfile": "医疗器械 CRO/法规咨询公司、检测机构、质量体系专家团队",
      "gannanFit": "章贡区智慧医疗器械、生物医药研发企业、注册人制度下轻资产研发团队。",
      "localizationNeeds": [
        "本地客户开发与法规培训",
        "审评资源与检测临床协同",
        "长期合规维护与人才网络"
      ],
      "deliveryModel": "年度顾问费 + 单证项目费 + 体系维护费",
      "requirements": [
        "产品分类与注册路径明确",
        "研发/临床/生产资源协同",
        "数据真实性与合规底线"
      ],
      "evidenceStatus": "产品类型研判，具体供应商、报价与客户案例待筛选核验"
    },
    {
      "id": "equipment-service",
      "name": "空压机/通用设备上云与远程运维 SaaS",
      "shortName": "设备服务化 SaaS",
      "categoryId": "software",
      "productForm": "设备上云 + 远程监测 + 故障预警 + 能效报告 + 售后备件/派单",
      "providerProfile": "工业物联网平台、设备厂商服务部门、远程运维/售后网络运营商",
      "gannanFit": "寻乌空压机整机厂及经销商、经开区装备、南康/信丰空压站与公辅设备。",
      "localizationNeeds": [
        "存量设备安装与客户成功",
        "海外/区域售后商网络",
        "备件仓与远程支持团队"
      ],
      "deliveryModel": "硬件实施费 + 年度订阅 + 节能/维保分成 + 备件派单佣金",
      "requirements": [
        "设备控制器可读取数据",
        "存量装机与客户清单",
        "售后 SLA 与备件体系"
      ],
      "evidenceStatus": "产品类型研判，具体供应商、报价与客户案例待筛选核验"
    },
    {
      "id": "shared-mfg-mes",
      "name": "共享制造产能调度与数字工厂套件",
      "shortName": "共享制造 MES",
      "categoryId": "software",
      "productForm": "共享产能日历 + 订单分派 + 工序追溯 + 计件结算 + 设备数据",
      "providerProfile": "共享制造平台、行业 MES 厂商、园区数字化运营商",
      "gannanFit": "瑞金数字印染/共享中台、南康共享喷涂/家具、寻乌共享精密加工、上犹模具、赣县/信丰中试。",
      "localizationNeeds": [
        "共享设备/工厂资源整合",
        "现场实施与班组培训",
        "计价结算与质量责任运营"
      ],
      "deliveryModel": "平台运营费 + 机时/订单撮合费 + SaaS 模块订阅",
      "requirements": [
        "共享产能产权和排产权重明确",
        "计件/机时计价规则",
        "质量与交期责任可追溯"
      ],
      "evidenceStatus": "产品类型研判，具体供应商、报价与客户案例待筛选核验"
    },
    {
      "id": "export-compliance",
      "name": "出口认证、海外服务与备件网络服务包",
      "shortName": "出海合规服务包",
      "categoryId": "legal",
      "productForm": "目标国认证 + 技术文件 + 海外经销商/服务商 + 备件仓 + 远程支持",
      "providerProfile": "国际认证/TIC 机构、跨境服务商、海外渠道与售后网络运营商",
      "gannanFit": "寻乌空压机、信丰电子装备、南康家具、定南新材料、全南电子等出口导向企业。",
      "localizationNeeds": [
        "集群联合出海与商务 BD",
        "认证资料与海外服务商整合",
        "备件仓、工单和现场服务管理"
      ],
      "deliveryModel": "认证项目费 + 海外服务年费 + 备件/派单服务费",
      "requirements": [
        "明确目标市场与法规",
        "产品技术文件和样机",
        "海外服务商 SLA 与备件投入"
      ],
      "evidenceStatus": "产品类型研判，具体供应商、报价与客户案例待筛选核验"
    },
    {
      "id": "hr-training",
      "name": "产业人才培训与共享用工/技能认证平台",
      "shortName": "产业人才平台",
      "categoryId": "hr",
      "productForm": "岗位课程 + 实训认证 + 共享用工匹配 + 技能档案 + 企业培训管理",
      "providerProfile": "职业教育/培训机构、人力资源服务平台、设备/软件厂商培训部门",
      "gannanFit": "瑞金文创/印染、蓉江科技服务、全南/会昌安全环保、各县数字化与设备运维人才。",
      "localizationNeeds": [
        "本地招生与院校合作",
        "实训场景和认证师资",
        "企业用工需求与派遣/共享合规"
      ],
      "deliveryModel": "培训项目费 + 认证/人才服务费 + SaaS 年费 + 共享用工服务费",
      "requirements": [
        "岗位技能标准",
        "实训场地与设备",
        "人力资源服务许可与用工合规"
      ],
      "evidenceStatus": "产品类型研判，具体供应商、报价与客户案例待筛选核验"
    },
    {
      "id": "data-annotation",
      "name": "行业数据标注、质检与高质量数据集运营平台",
      "shortName": "数据标注与数据集",
      "categoryId": "software",
      "productForm": "多模态采集/标注 + 复标质检 + 版本管理 + 数据集授权 + 标注用工运营",
      "providerProfile": "数据标注/数据服务商、行业数据集平台、科研院所数据团队",
      "gannanFit": "全市数据标注基地、PCB 缺陷、家具款式、纺织面料、稀金材料、医药实验记录数据集。",
      "localizationNeeds": [
        "本地标注团队和场地运营",
        "行业标注规范与质检",
        "客户订单获取、数据授权与交付管理"
      ],
      "deliveryModel": "按批次标注服务费 + 数据集授权/年度更新 + 质检维护费",
      "requirements": [
        "数据来源合法且可授权",
        "行业标注规范与验收标准",
        "数据安全、脱敏与版本管理"
      ],
      "evidenceStatus": "产品类型研判，具体供应商、报价与客户案例待筛选核验"
    },
    {
      "id": "model-ops",
      "name": "行业模型微调评测与私有化/边缘部署平台",
      "shortName": "模型评测与托管",
      "categoryId": "software",
      "productForm": "模型评测基准 + 私有化微调/RAG + 智能体工作流 + 边缘部署 + 推理运维",
      "providerProfile": "大模型/机器学习平台、行业 AI 公司、科研院所与系统集成商",
      "gannanFit": "赣州智研院类平台、蓉江/经开区 AI 工程化、南康家居、龙南/信丰电子、章贡/赣县行业模型。",
      "localizationNeeds": [
        "场景筛选与项目交付",
        "企业私有数据治理和部署",
        "模型评测、持续运维与客户成功"
      ],
      "deliveryModel": "平台订阅 + 评测/微调项目 + 推理用量/运维服务费",
      "requirements": [
        "高质量行业数据与评测集",
        "私有化/边缘算力和网络条件",
        "模型效果、风险与人工复核机制"
      ],
      "evidenceStatus": "产品类型研判，具体供应商、报价与客户案例待筛选核验"
    }
  ],
  "industryFilters": [
    {
      "id": "home",
      "name": "现代家居",
      "color": "#D5683F",
      "desc": "家居整装、环保材料、五金与展贸"
    },
    {
      "id": "textile",
      "name": "纺织服装",
      "color": "#C64F75",
      "desc": "服装、鞋服、家纺与品牌供应链"
    },
    {
      "id": "electronics",
      "name": "电子信息",
      "color": "#2F62D8",
      "desc": "PCB、电子元器件、智能终端与光电显示"
    },
    {
      "id": "rareEarth",
      "name": "稀土新材料",
      "color": "#15877A",
      "desc": "稀土、钨及有色稀金材料"
    },
    {
      "id": "biomed",
      "name": "生物医药",
      "color": "#7A5BA7",
      "desc": "创新药、医疗器械、精准医学与大健康"
    },
    {
      "id": "equipment",
      "name": "装备制造",
      "color": "#3F6D78",
      "desc": "电机、输配电、空压机、电子专用设备与精工智造"
    },
    {
      "id": "newEnergy",
      "name": "新能源",
      "color": "#C69218",
      "desc": "新能源汽车配套、电池材料与新能源应用"
    },
    {
      "id": "newMaterials",
      "name": "新材料",
      "color": "#6675B8",
      "desc": "氟盐、玻纤复材、超纤与先进基础材料"
    },
    {
      "id": "greenFood",
      "name": "绿色食品",
      "color": "#6F8F31",
      "desc": "脐橙、白莲、南酸枣、米粉等特色食品"
    }
  ],
  "groups": {
    "traditional": {
      "name": "传统产业集群",
      "short": "传统集群",
      "code": "A",
      "color": "#E8643D",
      "soft": "#FFF0EA",
      "ink": "#A43B1F",
      "thesis": "量大面广，用平台化、订阅制服务摊薄单个中小企业的付费门槛。",
      "counties": [
        "nankang",
        "yudu",
        "ruijin"
      ]
    },
    "advanced": {
      "name": "电子信息与装备制造",
      "short": "电子装备",
      "code": "B",
      "color": "#2F62D8",
      "soft": "#ECF2FF",
      "ink": "#2149A8",
      "thesis": "链条长、环节多，围绕链主与关键工序提供高信任度配套。",
      "counties": [
        "longnan",
        "xinfeng",
        "xunwu",
        "jingkai",
        "rongjiang"
      ]
    },
    "materials": {
      "name": "稀金新材料与生物医药",
      "short": "稀金生医",
      "code": "C",
      "color": "#15877A",
      "soft": "#E7F6F2",
      "ink": "#0B655B",
      "thesis": "壁垒最高、验证周期最长，用检测、中试、合规建立长期黏性。",
      "counties": [
        "ganxian",
        "zhanggong"
      ]
    },
    "specialty": {
      "name": "特色产业与共性需求",
      "short": "特色产业",
      "code": "D",
      "color": "#B78119",
      "soft": "#FCF5E4",
      "ink": "#825A0E",
      "thesis": "产业各异但服务同构，先在头部打磨标准品，再向同类县复制。",
      "counties": [
        "dayu",
        "shangyou",
        "chongyi",
        "anyuan",
        "quannan",
        "dingnan",
        "xingguo",
        "ningdu",
        "huichang",
        "shicheng"
      ]
    }
  },
  "tracks": {
    "digital": {
      "name": "数智改造",
      "short": "数智",
      "color": "#15877A",
      "soft": "#E7F6F2",
      "icon": "scan",
      "desc": "从卖系统转向卖效率，围绕数据贯通、柔性排产、能耗优化、AI 质检与预测性维护。"
    },
    "rd": {
      "name": "研发与品牌",
      "short": "研发品牌",
      "color": "#E8643D",
      "soft": "#FFF0EA",
      "icon": "sparkles",
      "desc": "把制造能力翻译成产品定义、工业设计、品牌资产、内容电商与研发外包。"
    },
    "trust": {
      "name": "检测、认证与中试",
      "short": "检测中试",
      "color": "#2F62D8",
      "soft": "#ECF2FF",
      "icon": "flask",
      "desc": "用第三方信任与工艺放大，解决“卖得出去、做得稳定、进得了高端链”的问题。"
    },
    "supply": {
      "name": "供应链与共享制造",
      "short": "供应链",
      "color": "#7958A6",
      "soft": "#F2EDFA",
      "icon": "network",
      "desc": "以共享产能、集采、品控、仓储物流、账期管理与跨区协同降低单厂固定成本。"
    }
  },
  "priorities": {
    "A": {
      "label": "优先卡位",
      "desc": "付费方较清晰、场景可量化，适合 90 天内验证首单",
      "criteria": "需求刚性 + 付费方可识别 + 可在 90 天内形成可量化验证"
    },
    "B": {
      "label": "成长卡位",
      "desc": "需求成立，但需伙伴、数据、资质或客户联合验证",
      "criteria": "场景成立，但需要联合试点、资源整合或更长的销售周期"
    },
    "C": {
      "label": "前瞻卡位",
      "desc": "周期较长或前置条件多，适合低成本占位与联合试点",
      "criteria": "依赖政策、重资产、跨界数据或长周期客户教育，先小额验证"
    }
  },
  "policy": {
    "headline": "政策不是背景板，而是第一批预算科目。",
    "intro": "《赣州市生产性服务业培育壮大行动计划（2026—2028年）》把需求增长写成了量化目标。对服务商而言，关键不是等待补贴，而是用政策资金完成首批产品验证，再转向企业持续付费。",
    "targets": [
      {
        "value": "1100+",
        "unit": "家",
        "label": "规（限）上生产性服务业企业",
        "note": "到2028年 · 不含金融业 · 官方原文"
      },
      {
        "value": "2000+",
        "unit": "亿元",
        "label": "规（限）上生产性服务业营业收入",
        "note": "到2028年 · 年均增速8%以上 · 官方原文"
      },
      {
        "value": "4 / 40 / 100",
        "unit": "家",
        "label": "工业设计中心",
        "note": "国家级 / 省级 / 市级目标 · 官方原文"
      },
      {
        "value": "20 / 10",
        "unit": "家",
        "label": "中试基地（平台）",
        "note": "市级 / 省级及以上目标 · 官方原文"
      },
      {
        "value": "15+",
        "unit": "家",
        "label": "省级及以上技术服务平台",
        "note": "到2028年目标 · 官方原文，不等同于单一检验检测平台"
      },
      {
        "value": "2401",
        "unit": "家",
        "label": "已完成数字化改造的规上工业企业",
        "note": "据委托材料，年份与原文仍为 TODO-待核实"
      }
    ],
    "levers": [
      {
        "no": "01",
        "icon": "flask",
        "title": "载体已经开建，运营效率成为新缺口",
        "tag": "研发设计 · 检验检测 · 中试",
        "body": "设计中心、中试基地、检测平台被列入目标，意味着公共载体将持续增加。真正稀缺的是把设备、专家和流程变成“可报价、可交付、可续约”的产品化运营能力。",
        "implication": "机会不在再建一个平台，而在做平台的运营层、订单层和合同化交付。"
      },
      {
        "no": "02",
        "icon": "scan",
        "title": "数字化从“装系统”进入“改工艺”",
        "tag": "AI 赋能 · 服务型制造",
        "body": "2401 家规上工业企业已完成一轮数字化改造。下一轮预算会更集中地流向能直接改善良率、排产、能耗和交期的垂直方案，而非通用软件许可。",
        "implication": "用结果指标收费：良率、停机时长、交期、能耗与人均产值。"
      },
      {
        "no": "03",
        "icon": "layers",
        "title": "传统产业占比越高，标准化杠杆越大",
        "tag": "产品 + 服务 · 价值链高端延伸",
        "body": "家具、纺织服装等传统产业营收、税收、用工占全市工业六成以上。痛点分散、重复、可标准化，适合平台型服务以更低边际成本跨企业、跨县复制。",
        "implication": "先在南康、于都打磨标准品，再向同类产业集群输出。"
      }
    ],
    "note": "前五项量化目标与产业表述已按赣州市人民政府官网公开的《赣州市生产性服务业培育壮大行动计划（2026—2028年）》（赣市府办发〔2026〕3号）核验；2401家数字化改造企业来自委托材料，仍待核验。",
    "sourceId": "official-policy-2026-3",
    "sourceUrl": "https://www.ganzhou.gov.cn/zfxxgk/c101854/202602/6490f33394b84b62beaf155c38162bd8.shtml",
    "sourcePublishedAt": "2026-02-25"
  },
  "gaps": [
    {
      "no": "01",
      "code": "ORDER GAP",
      "name": "订单差",
      "short": "有产能，缺高毛利订单",
      "desc": "南康 7000+ 家具企业、于都 3850+ 服装企业，制造能力并不稀缺；稀缺的是产品定义、品牌溢价与直达终端的能力。",
      "services": [
        "共享设计",
        "内容电商",
        "区域品牌",
        "跨境运营"
      ]
    },
    {
      "no": "02",
      "code": "EFFICIENCY GAP",
      "name": "效率差",
      "short": "系统装上了，工艺还没重写",
      "desc": "第一轮数字化解决“上系统”，下一轮要解决排产、良率、能耗和跨厂协同。客户不再为工具买单，而为可验证的经营结果买单。",
      "services": [
        "垂直 AI 质检",
        "工艺数据",
        "预测性维护",
        "数字品控"
      ]
    },
    {
      "no": "03",
      "code": "TRUST GAP",
      "name": "信任差",
      "short": "本地能做，外部不敢买",
      "desc": "从 PCB、稀金材料到食品与医疗器械，真正阻止企业进入高端供应链的，常常是一张检测报告、一项认证或一条可追溯记录。",
      "services": [
        "检验检测",
        "可靠性认证",
        "合规追溯",
        "碳足迹"
      ]
    },
    {
      "no": "04",
      "code": "PROCESS GAP",
      "name": "工艺差",
      "short": "实验室有配方，量产不稳定",
      "desc": "新材料、生物医药、电子装备的“死亡谷”都在工艺放大。中试、共享加工与柔性小批量线，把研发成果变成稳定量产。",
      "services": [
        "中试熟化",
        "共享加工",
        "工艺验证",
        "柔性制造"
      ]
    }
  ],
  "methodology": {
    "thesis": "我们不按“县里有什么厂”平均分配注意力，而是连续追问四件事：底盘形成了什么结构？结构制造了什么缺口？谁有预算为缺口付费？同一能力能否跨县复制？",
    "standards": [
      {
        "title": "明确付费方",
        "desc": "企业、链主、园区或政府平台中，至少有一个主体已有预算科目。"
      },
      {
        "title": "重复发生",
        "desc": "不是一次性咨询，而是高频、刚需、可形成年度合同或持续订单。"
      },
      {
        "title": "信任可积累",
        "desc": "数据、资质、工艺参数、客户网络或品牌资产会随交付增厚。"
      },
      {
        "title": "跨县可复制",
        "desc": "在头部场景打磨出的标准品，能以较低边际成本迁移到同类产业。"
      }
    ],
    "scope": "本页 20 个观察单元沿用委托口径：18 个行政区县，加上赣州经开区、蓉江新区 2 个功能区。功能区不与行政区作同口径工业统计排名，也不虚构营收和企业数量。",
    "scores": "坐标轴与优先级均为编辑研判：横轴表示标准化复制潜力，纵轴表示专业壁垒与客单价潜力；气泡大小为综合机会显著度，不对应市场规模。它们用于排序讨论，不是统计排名，也不构成投资建议。",
    "evidence": [
      {
        "label": "材料口径",
        "style": "material",
        "desc": "来自委托材料的量化数据或政策目标，保留原口径，尚未独立核验原文。"
      },
      {
        "label": "方向初筛",
        "style": "direction",
        "desc": "用于其他区县的产业底盘识别，只写产业方向，不写未经核验的企业数、营收等数字。"
      },
      {
        "label": "编辑研判",
        "style": "analysis",
        "desc": "服务切口、付费方、优先级、坐标与 90 天验证动作，均为研究推演，需一手访谈验证。"
      }
    ]
  },
  "matrix": [
    {
      "id": "m01",
      "county": "nankang",
      "countyName": "南康区",
      "name": "全屋整装方案订阅",
      "short": "整装方案订阅",
      "track": "rd",
      "x": 91,
      "y": 57,
      "r": 24,
      "serviceCategories": [
        "rd",
        "brand"
      ]
    },
    {
      "id": "m02",
      "county": "nankang",
      "countyName": "南康区",
      "name": "环保五金供应链品控",
      "short": "环保五金品控",
      "track": "supply",
      "x": 84,
      "y": 49,
      "r": 17,
      "serviceCategories": [
        "testing",
        "supplyChain",
        "green"
      ]
    },
    {
      "id": "m03",
      "county": "nankang",
      "countyName": "南康区",
      "name": "产业带跨境物流与海外仓",
      "short": "跨境物流海外仓",
      "track": "supply",
      "x": 94,
      "y": 38,
      "r": 18,
      "serviceCategories": [
        "testing",
        "supplyChain",
        "green"
      ]
    },
    {
      "id": "m04",
      "county": "yudu",
      "countyName": "于都县",
      "name": "品牌孵化与内容电商",
      "short": "品牌内容电商",
      "track": "rd",
      "x": 88,
      "y": 69,
      "r": 24,
      "serviceCategories": [
        "brand",
        "consulting"
      ]
    },
    {
      "id": "m05",
      "county": "yudu",
      "countyName": "于都县",
      "name": "小单快反供应链协同",
      "short": "小单快反协同",
      "track": "supply",
      "x": 79,
      "y": 55,
      "r": 18,
      "serviceCategories": [
        "supplyChain",
        "software",
        "logistics"
      ]
    },
    {
      "id": "m06",
      "county": "ruijin",
      "countyName": "瑞金市",
      "name": "文创 IP 与代工撮合",
      "short": "文创 IP 撮合",
      "track": "rd",
      "x": 76,
      "y": 53,
      "r": 16,
      "serviceCategories": [
        "brand",
        "consulting",
        "legal"
      ]
    },
    {
      "id": "m07",
      "county": "longnan",
      "countyName": "龙南市",
      "name": "PCB 专用检测与可靠性认证",
      "short": "PCB 检测认证",
      "track": "trust",
      "x": 52,
      "y": 93,
      "r": 25,
      "serviceCategories": [
        "testing",
        "legal"
      ]
    },
    {
      "id": "m08",
      "county": "longnan",
      "countyName": "龙南市",
      "name": "PCB 数字化车间与工艺数据",
      "short": "PCB 工艺数据",
      "track": "digital",
      "x": 68,
      "y": 76,
      "r": 16,
      "serviceCategories": [
        "software",
        "consulting"
      ]
    },
    {
      "id": "m09",
      "county": "xinfeng",
      "countyName": "信丰县",
      "name": "电子装备共享中试与验证",
      "short": "电子装备中试",
      "track": "trust",
      "x": 61,
      "y": 87,
      "r": 22,
      "serviceCategories": [
        "testing",
        "rd"
      ]
    },
    {
      "id": "m10",
      "county": "xinfeng",
      "countyName": "信丰县",
      "name": "PCB 供应链协同与账期管理",
      "short": "PCB 供应链账期",
      "track": "supply",
      "x": 74,
      "y": 72,
      "r": 18,
      "serviceCategories": [
        "finance",
        "supplyChain",
        "software"
      ]
    },
    {
      "id": "m11",
      "county": "xunwu",
      "countyName": "寻乌县",
      "name": "空压机核心件共享精密加工",
      "short": "空压机共享加工",
      "track": "supply",
      "x": 84,
      "y": 75,
      "r": 17,
      "serviceCategories": [
        "supplyChain",
        "testing",
        "hr"
      ]
    },
    {
      "id": "m12",
      "county": "xunwu",
      "countyName": "寻乌县",
      "name": "空压机预测性维护",
      "short": "空压机预测维护",
      "track": "digital",
      "x": 86,
      "y": 66,
      "r": 16,
      "serviceCategories": [
        "software",
        "consulting"
      ]
    },
    {
      "id": "m13",
      "county": "jingkai",
      "countyName": "赣州经开区",
      "name": "电驱系统检测与标定",
      "short": "电驱检测标定",
      "track": "trust",
      "x": 55,
      "y": 89,
      "r": 19,
      "serviceCategories": [
        "testing",
        "rd"
      ]
    },
    {
      "id": "m14",
      "county": "jingkai",
      "countyName": "赣州经开区",
      "name": "电机柔性共享中试线",
      "short": "电机共享中试",
      "track": "supply",
      "x": 67,
      "y": 80,
      "r": 15,
      "serviceCategories": [
        "supplyChain",
        "rd",
        "testing"
      ]
    },
    {
      "id": "m15",
      "county": "rongjiang",
      "countyName": "蓉江新区",
      "name": "研发在蓉江 · 中试在经开",
      "short": "跨组团中试协同",
      "track": "supply",
      "x": 63,
      "y": 74,
      "r": 15,
      "serviceCategories": [
        "consulting",
        "rd",
        "hr"
      ]
    },
    {
      "id": "m16",
      "county": "ganxian",
      "countyName": "赣县区",
      "name": "稀土钨材料分析检测",
      "short": "稀土钨材料检测",
      "track": "trust",
      "x": 40,
      "y": 94,
      "r": 24,
      "serviceCategories": [
        "testing"
      ]
    },
    {
      "id": "m17",
      "county": "ganxian",
      "countyName": "赣县区",
      "name": "新材料中试熟化与工艺放大",
      "short": "稀金中试放大",
      "track": "trust",
      "x": 30,
      "y": 91,
      "r": 18,
      "serviceCategories": [
        "testing"
      ]
    },
    {
      "id": "m18",
      "county": "zhanggong",
      "countyName": "章贡区",
      "name": "概念验证与合同化中试",
      "short": "概念验证中试",
      "track": "rd",
      "x": 36,
      "y": 92,
      "r": 21,
      "serviceCategories": [
        "rd",
        "testing",
        "consulting"
      ]
    },
    {
      "id": "m19",
      "county": "zhanggong",
      "countyName": "章贡区",
      "name": "医疗器械注册与合规",
      "short": "器械注册合规",
      "track": "trust",
      "x": 71,
      "y": 84,
      "r": 17,
      "serviceCategories": [
        "legal",
        "consulting"
      ]
    },
    {
      "id": "m20",
      "county": "dayu",
      "countyName": "大余县",
      "name": "矿产品品位检测与结算",
      "short": "矿产品检测结算",
      "track": "trust",
      "x": 63,
      "y": 82,
      "r": 18,
      "serviceCategories": [
        "testing",
        "finance"
      ]
    },
    {
      "id": "m21",
      "county": "shangyou",
      "countyName": "上犹县",
      "name": "玻纤复材应用设计与检测",
      "short": "玻纤应用设计",
      "track": "rd",
      "x": 66,
      "y": 84,
      "r": 16,
      "serviceCategories": [
        "rd",
        "testing"
      ]
    },
    {
      "id": "m22",
      "county": "chongyi",
      "countyName": "崇义县",
      "name": "钨深加工工艺验证",
      "short": "钨深加工验证",
      "track": "trust",
      "x": 58,
      "y": 86,
      "r": 15,
      "serviceCategories": [
        "testing",
        "rd"
      ]
    },
    {
      "id": "m23",
      "county": "anyuan",
      "countyName": "安远县",
      "name": "区域公用品牌与食品溯源",
      "short": "区域品牌与溯源",
      "track": "rd",
      "x": 84,
      "y": 56,
      "r": 18,
      "serviceCategories": [
        "testing",
        "brand"
      ]
    },
    {
      "id": "m24",
      "county": "quannan",
      "countyName": "全南县",
      "name": "光电与电子元器件可靠性检测",
      "short": "光电元件检测",
      "track": "trust",
      "x": 69,
      "y": 78,
      "r": 16,
      "serviceCategories": [
        "testing"
      ]
    },
    {
      "id": "m25",
      "county": "dingnan",
      "countyName": "定南县",
      "name": "园区共享仓储与 VMI",
      "short": "共享仓储 VMI",
      "track": "supply",
      "x": 88,
      "y": 55,
      "r": 15,
      "serviceCategories": [
        "logistics",
        "supplyChain",
        "software"
      ]
    },
    {
      "id": "m26",
      "county": "xingguo",
      "countyName": "兴国县",
      "name": "电子供应链集采与共享仓储",
      "short": "电子集采仓储",
      "track": "supply",
      "x": 86,
      "y": 46,
      "r": 16,
      "serviceCategories": [
        "supplyChain",
        "logistics",
        "software"
      ]
    },
    {
      "id": "m27",
      "county": "ningdu",
      "countyName": "宁都县",
      "name": "服装共享设计、打样与柔性供应",
      "short": "服装共享打样",
      "track": "rd",
      "x": 89,
      "y": 48,
      "r": 16,
      "serviceCategories": [
        "rd",
        "supplyChain",
        "brand"
      ]
    },
    {
      "id": "m28",
      "county": "huichang",
      "countyName": "会昌县",
      "name": "氟盐新材料检测与安全环保",
      "short": "氟盐检测与安环",
      "track": "trust",
      "x": 57,
      "y": 80,
      "r": 17,
      "serviceCategories": [
        "testing",
        "green",
        "legal",
        "hr"
      ]
    },
    {
      "id": "m29",
      "county": "shicheng",
      "countyName": "石城县",
      "name": "鞋服共享设计与内容电商",
      "short": "鞋服设计与电商",
      "track": "rd",
      "x": 87,
      "y": 44,
      "r": 16,
      "serviceCategories": [
        "brand",
        "rd",
        "consulting"
      ]
    }
  ],
  "counties": [
    {
      "id": "nankang",
      "order": 1,
      "name": "南康区",
      "shortName": "南康",
      "code": "NK·01",
      "group": "traditional",
      "role": "平台型卡位",
      "title": "现代家居",
      "tagline": "把 7000 家小微企业的分散需求，做成可订阅的公共能力。",
      "industries": [
        "现代家居",
        "环保材料",
        "高端五金",
        "全屋智能"
      ],
      "coordinate": {
        "x": 91,
        "y": 57,
        "size": 26
      },
      "signals": [
        {
          "value": "7000+",
          "label": "家具企业",
          "kind": "material",
          "note": "据委托材料"
        },
        {
          "value": "2900 亿+",
          "label": "全产业链营收",
          "kind": "material",
          "note": "据委托材料"
        },
        {
          "value": "实木家具基地",
          "label": "全国规模最大、配套最完善",
          "kind": "material",
          "note": "据委托材料"
        }
      ],
      "baseline": "南康拥有全国规模最大、配套最完善的实木家具产业基地，正在从“家居制造之都”向“展贸之城”和世界级家居产业集群升级，重点补齐环保材料、高端五金，推进全屋智能整装与数字化转型。",
      "contradiction": "大集群、小单厂。制造规模很大，但设计、品控、跨境与整装能力分散在单个工厂之外；单家企业付费能力有限，却共同需要同一套公共能力。",
      "opportunities": [
        {
          "id": "nk-01",
          "name": "共享设计中心与全屋整装方案订阅",
          "track": "rd",
          "priority": "A",
          "headline": "把“款式研发”从单个工厂的固定成本，变成产业带的公共订阅。",
          "why": "7000+ 家具企业大多无力独立组建整装研发团队；全屋智能、环保材料与高端五金又要求跨品类协同。可复用的方案库、模块化设计与打样网络，天然适合订阅制。",
          "payer": "中小家具厂、整装公司、材料与五金品牌、园区平台",
          "offer": "整装套系方案库 + 模块化设计 + 打样协同 + 新材料选型库",
          "model": "年度订阅费 + 新方案定制费 + 材料商上架佣金",
          "moat": "款式与成交数据、供应链匹配效率、设计师与打样网络",
          "validation": "访谈 30 家工厂，跑通 5 套整装方案，拿下 3 家年费种子客户。",
          "kpi": "付费续约率 · 方案转量产率 · 单客户方案数",
          "serviceCategories": [
            "rd",
            "brand"
          ],
          "primaryServiceCategory": "rd",
          "previousPriority": "A",
          "priorityRationale": "需求刚性 + 付费方可识别 + 可在 90 天内形成可量化验证",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "design-cloud",
            "vision-surface"
          ],
          "primarySolutionId": "design-cloud"
        },
        {
          "id": "nk-02",
          "name": "环保材料与高端五金供应链品控",
          "track": "supply",
          "priority": "A",
          "headline": "链短补强的关键不是多开供应商，而是让材料可验证、交期可承诺。",
          "why": "环保材料与高端五金是南康明确要补的环节。家具厂需要稳定品质与更低采购成本，材料商需要进入产业带的快速通道；第三方品控与集采恰好连接两端。",
          "payer": "规上家具厂、出口型家具企业、材料与五金厂商",
          "offer": "合格供应商目录 + 来料检测 + 集采议价 + 驻厂品控",
          "model": "会员年费 + 检测费 + 集采服务费",
          "moat": "供应商履约数据、检测能力、集采规模与账期能力",
          "validation": "锁定 3 类高频材料，完成 50 家供应商抽检，形成首份品控标准。",
          "kpi": "集采降本率 · 来料合格率 · 供应商复购率",
          "serviceCategories": [
            "testing",
            "supplyChain",
            "green"
          ],
          "primaryServiceCategory": "testing",
          "previousPriority": "A",
          "priorityRationale": "需求刚性 + 付费方可识别 + 可在 90 天内形成可量化验证",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "lab-testing",
            "supply-collab",
            "compliance-trace"
          ],
          "primarySolutionId": "lab-testing"
        },
        {
          "id": "nk-03",
          "name": "产业带跨境物流与海外仓运营",
          "track": "supply",
          "priority": "A",
          "headline": "把分散的出海订单集成为一张可承诺的履约网络。",
          "why": "家具属于大件、非标、履约复杂的品类，单厂自建海外仓不经济。产业带集货、拼柜、报关、海外仓与尾程一旦标准化，可直接提升工厂接海外订单的确定性。",
          "payer": "出海家具厂、跨境贸易商、平台卖家",
          "offer": "集货拼柜 + 报关合规 + 海外仓一件代发 + 尾程配送",
          "model": "基础物流费 + 仓储操作费 + 订单履约服务费",
          "moat": "规模集货、海外仓位、目的国合规与履约数据",
          "validation": "先做 1 个目的国、20 家工厂拼柜，验证单柜成本与妥投时效。",
          "kpi": "单柜成本 · 妥投时效 · 海外订单复购率",
          "serviceCategories": [
            "logistics",
            "supplyChain"
          ],
          "primaryServiceCategory": "logistics",
          "previousPriority": "B",
          "priorityRationale": "需求刚性 + 付费方可识别 + 可在 90 天内形成可量化验证",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "logistics-vmi",
            "supply-collab"
          ],
          "primarySolutionId": "logistics-vmi"
        }
      ],
      "roadmap": [
        {
          "period": "0–3 个月",
          "title": "用共享设计拿入口",
          "text": "联合园区与头部工厂发布 5 套可售整装方案，同时锁定高频材料与五金品控清单。"
        },
        {
          "period": "3–12 个月",
          "title": "把入口做成续费",
          "text": "将设计、品控、集采打包为年度会员，跑通首条目的国集货与海外仓线路。"
        },
        {
          "period": "12–36 个月",
          "title": "复制为产业带操作系统",
          "text": "沉淀款式、供应商与履约数据，向赣州其他轻工产业集群输出标准模块。"
        }
      ],
      "risks": [
        "避免一开始做重资产展贸中心或泛家居平台，先验证企业是否愿意为“设计促成交”持续付费。",
        "材料品控与集采涉及利益重分配，需要链主或园区平台背书，并建立透明的供应商准入机制。"
      ],
      "leadIndustry": "现代家居",
      "characteristicIndustries": [
        "现代家居",
        "环保材料",
        "高端五金",
        "全屋智能"
      ],
      "parks": [
        {
          "id": "nankang-park-todo",
          "name": "TODO-待核实",
          "level": "TODO-待核实",
          "note": "待以园区名录、政府工作报告或自然资源/发改部门资料核验。",
          "verificationStatus": "TODO-待核实"
        }
      ],
      "parkStatus": "TODO-待核实",
      "representativeEntities": [
        {
          "id": "nankang-entity-todo",
          "name": "TODO-待核实",
          "role": "代表企业 / 项目 / 关键平台",
          "verificationStatus": "TODO-待核实",
          "sourceId": "public-official-todo"
        }
      ],
      "representativeEntitiesNote": "代表企业待补充；以家具制造、环保材料、五金与跨境履约环节识别链条。",
      "chainLinks": [
        "现代家居整装",
        "环保材料",
        "高端五金",
        "跨境物流与海外仓"
      ],
      "fifteenthFive": "从“家居制造之都”向“展贸之城”和世界级家居产业集群迈进，补齐环保材料、高端五金，推进全屋智能整装与数字化转型。",
      "fifteenthFiveStatus": "研究梳理，待以正式规划原文核验；TODO-待核实",
      "keyMetrics": [
        {
          "id": "gdp",
          "label": "地区生产总值（GDP）",
          "display": "508.21 亿元",
          "value": 508.21,
          "unit": "亿元",
          "scope": "地区生产总值（现价，初步核算）",
          "periodYear": "2024年",
          "sourceId": "official-nankang-2024",
          "sourceTitle": "南康区2024年国民经济和社会发展统计公报",
          "sourcePublisher": "南康区人民政府",
          "sourceUrl": "https://www.nkjx.gov.cn/nkqrmzf/c105208/202504/75442b6f9eb24de9ac3ccf4c20019f87.shtml",
          "sourcePublishedAt": "2026-06-18",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "初步核算，按不变价增长5.5%。",
          "originStatus": "官方公报"
        },
        {
          "id": "industrialAddedValue",
          "label": "全部工业增加值",
          "display": "159.91 亿元",
          "value": 159.91,
          "unit": "亿元",
          "scope": "全部工业增加值（现价）",
          "periodYear": "2024年",
          "sourceId": "official-nankang-2024",
          "sourceTitle": "南康区2024年国民经济和社会发展统计公报",
          "sourcePublisher": "南康区人民政府",
          "sourceUrl": "https://www.nkjx.gov.cn/nkqrmzf/c105208/202504/75442b6f9eb24de9ac3ccf4c20019f87.shtml",
          "sourcePublishedAt": "2026-06-18",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "全部工业增加值159.91亿元，增速6.6%（公报可比价口径）。",
          "originStatus": "官方公报"
        },
        {
          "id": "aboveScaleIndustrialGrowth",
          "label": "规上工业增加值增速",
          "display": "增长 8.3%",
          "value": 8.3,
          "unit": "%",
          "scope": "规模以上工业增加值同比增速（可比价）",
          "periodYear": "2024年",
          "sourceId": "official-nankang-2024",
          "sourceTitle": "南康区2024年国民经济和社会发展统计公报",
          "sourcePublisher": "南康区人民政府",
          "sourceUrl": "https://www.nkjx.gov.cn/nkqrmzf/c105208/202504/75442b6f9eb24de9ac3ccf4c20019f87.shtml",
          "sourcePublishedAt": "2026-06-18",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "全部工业增加值159.91亿元，增长6.6%；规上工业增加值增长8.3%。",
          "originStatus": "官方公报"
        },
        {
          "id": "scale",
          "label": "规上工业营业收入",
          "display": "590.19 亿元",
          "value": 590.19,
          "unit": "亿元",
          "scope": "规模以上工业企业营业收入（现价）",
          "periodYear": "2024年",
          "sourceId": "official-nankang-2024",
          "sourceTitle": "南康区2024年国民经济和社会发展统计公报",
          "sourcePublisher": "南康区人民政府",
          "sourceUrl": "https://www.nkjx.gov.cn/nkqrmzf/c105208/202504/75442b6f9eb24de9ac3ccf4c20019f87.shtml",
          "sourcePublishedAt": "2026-06-18",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "originStatus": "官方公报",
          "note": "规模以上工业企业营业收入590.19亿元，增长9.4%。"
        },
        {
          "id": "industrialStructure",
          "label": "官方产业结构",
          "display": "5.9 : 38.5 : 55.6",
          "value": [
            5.9,
            38.5,
            55.6
          ],
          "unit": "%",
          "scope": "三次产业结构（GDP占比，%）",
          "periodYear": "2024年",
          "sourceId": "official-nankang-2024",
          "sourceTitle": "南康区2024年国民经济和社会发展统计公报",
          "sourcePublisher": "南康区人民政府",
          "sourceUrl": "https://www.nkjx.gov.cn/nkqrmzf/c105208/202504/75442b6f9eb24de9ac3ccf4c20019f87.shtml",
          "sourcePublishedAt": "2026-06-18",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "公报口径三次产业结构；并非工业内部行业结构。",
          "structure": null,
          "originStatus": "官方公报"
        },
        {
          "id": "enterpriseCount",
          "label": "规上工业企业数",
          "display": "567 家",
          "value": 567,
          "unit": "家",
          "scope": "年末规模以上工业企业数",
          "periodYear": "2024年",
          "sourceId": "official-nankang-2024",
          "sourceTitle": "南康区2024年国民经济和社会发展统计公报",
          "sourcePublisher": "南康区人民政府",
          "sourceUrl": "https://www.nkjx.gov.cn/nkqrmzf/c105208/202504/75442b6f9eb24de9ac3ccf4c20019f87.shtml",
          "sourcePublishedAt": "2026-06-18",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "originStatus": "官方公报",
          "note": "年末规上工业企业567家，其中家具企业477家。"
        },
        {
          "id": "parkCount",
          "label": "园区数量",
          "display": "TODO-待核实",
          "value": null,
          "unit": "个",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "尚未取得可追溯的官方数字；不得以编辑推算替代。"
        }
      ],
      "sources": [
        {
          "sourceId": "supplied-material",
          "use": "产业方向、部分企业与量化信号",
          "status": "TODO-待核实"
        },
        {
          "sourceId": "public-official-todo",
          "use": "GDP、规上工业增加值、园区、企业名录、产业结构与年份口径",
          "status": "TODO-待核实"
        },
        {
          "sourceId": "official-nankang-2024",
          "use": "GDP、产业结构、工业增加值、规上工业增速/营收、企业数与园区",
          "status": "已核验（官方公开资料）",
          "url": "https://www.nkjx.gov.cn/nkqrmzf/c105208/202504/75442b6f9eb24de9ac3ccf4c20019f87.shtml",
          "publishedAt": "2026-06-18",
          "periodYear": "2024年"
        }
      ],
      "narrativeEvidence": {
        "sourceId": "supplied-material",
        "verificationStatus": "TODO-待核实",
        "note": "结构化关键指标已按官方公报（2024年）更新并注明口径；区县现状文字中的其他数字仍作为委托材料线索保留，未逐项核验的部分继续标记 TODO-待核实。"
      },
      "mapIndustryIds": [
        "home"
      ],
      "mapGeometryMode": "boundary",
      "mapCoordinates": [
        114.696299,
        25.832669
      ]
    },
    {
      "id": "yudu",
      "order": 2,
      "name": "于都县",
      "shortName": "于都",
      "code": "YD·02",
      "group": "traditional",
      "role": "品牌跃升型卡位",
      "title": "纺织服装",
      "tagline": "制造能力已经过剩，品牌能力才是溢价瓶颈。",
      "industries": [
        "纺织服装",
        "品牌运营",
        "面料检测",
        "内容电商"
      ],
      "coordinate": {
        "x": 88,
        "y": 69,
        "size": 25
      },
      "signals": [
        {
          "value": "3850+",
          "label": "纺织服装企业",
          "kind": "material",
          "note": "其中规上 141 家"
        },
        {
          "value": "1000 亿+",
          "label": "全行业年营收",
          "kind": "material",
          "note": "据委托材料"
        },
        {
          "value": "< 10%",
          "label": "自主品牌占比",
          "kind": "material",
          "note": "长期以代工为主"
        }
      ],
      "baseline": "于都是“中国服装品牌制造名城”，拥有纺织服装企业 3850 余家、规上企业 141 家，全行业年营收突破千亿。“十五五”明确走“智能化改造 + 品牌化提升”，目标规上企业数控化率超 85%，培育区域公共品牌和知名自有品牌 180 个以上。",
      "contradiction": "制造能力很强、品牌资产很弱。长期代工让企业擅长按单生产，却缺少定义产品、经营用户、讲清价值的能力，利润被锁在价值链低端。",
      "opportunities": [
        {
          "id": "yd-01",
          "name": "品牌孵化与内容电商服务",
          "track": "rd",
          "priority": "A",
          "headline": "做“代工厂到品牌”的中间层，而不是再开一家代运营公司。",
          "why": "自主品牌占比不足 10%，大量二代接班人与新锐团队有品牌意愿、缺完整能力。把产品定义、视觉、内容、投流、分销和快反供应链连成一体，才能分享品牌溢价。",
          "payer": "产业带有品牌意愿的工厂、二代创业团队、新消费品牌",
          "offer": "产品企划 + 视觉与内容 + 达人分销 + 小单快反 + 品牌托管",
          "model": "基础服务费 + 销售分成 + 少数深度孵化项目的股权 / 对赌",
          "moat": "爆款数据、内容方法、柔性供应链与渠道资源",
          "validation": "筛选 5 家工厂、10 个 SKU 做 90 天孵化，至少跑出 1 个可复购单品。",
          "kpi": "单品毛利 · 退货率 · 90 天复购 · 自有品牌营收占比",
          "serviceCategories": [
            "brand",
            "consulting"
          ],
          "primaryServiceCategory": "brand",
          "previousPriority": "A",
          "priorityRationale": "需求刚性 + 付费方可识别 + 可在 90 天内形成可量化验证",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "brand-cmi",
            "vision-textile"
          ],
          "primarySolutionId": "brand-cmi"
        },
        {
          "id": "yd-02",
          "name": "小单快反供应链协同平台",
          "track": "supply",
          "priority": "B",
          "headline": "把 3850 家工厂的剩余产能，组织成品牌需要的最小起订量。",
          "why": "新品牌需要小单、快反、多款；单厂单独接单成本高、面料与产能利用率低。平台通过订单拆解、面料集采、产能匹配与统一品控，把分散产能变成稳定的柔性供给。",
          "payer": "品牌与电商卖家、中小服装厂、面辅料商",
          "offer": "订单拆解 + 面辅料集采 + 产能匹配 + 统一验货",
          "model": "交易撮合费 + 集采价差 + 履约服务费",
          "moat": "工厂产能与履约数据、面辅料议价、品控标准",
          "validation": "先接入 20 家工厂与 300 个小单，验证 7–15 天返单与准交率。",
          "kpi": "准交率 · 返单周期 · 工厂空闲产能利用率",
          "serviceCategories": [
            "supplyChain",
            "software",
            "logistics"
          ],
          "primaryServiceCategory": "supplyChain",
          "previousPriority": "A",
          "priorityRationale": "场景成立，但需要联合试点、资源整合或更长的销售周期",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "aps-light",
            "shared-mfg-mes",
            "supply-collab"
          ],
          "primarySolutionId": "aps-light"
        },
        {
          "id": "yd-03",
          "name": "面料检测与可持续认证服务",
          "track": "trust",
          "priority": "A",
          "headline": "想让代工走向品牌与出海，先让每一米面料有可被相信的数据。",
          "why": "品牌客户和海外市场越来越关注色牢度、缩水、成分、化学物质与可持续声明。县域内缺少便捷、高性价比的第三方检测与认证辅导，服务可同时卡住内销升级和出海合规。",
          "payer": "服装出口企业、品牌代工厂、面辅料供应商",
          "offer": "面料基础检测 + 供应商审核 + 可持续认证辅导 + 数字报告",
          "model": "按项目检测费 + 年度合规顾问费 + 认证辅导费",
          "moat": "实验室合作网络、审核经验、客户质量档案",
          "validation": "与 1 家省级实验室合作，为 20 家出口工厂做检测与认证差距诊断。",
          "kpi": "检测周转天数 · 客户复购 · 认证通过率",
          "serviceCategories": [
            "testing",
            "legal"
          ],
          "primaryServiceCategory": "testing",
          "previousPriority": "B",
          "priorityRationale": "需求刚性 + 付费方可识别 + 可在 90 天内形成可量化验证",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "lab-testing",
            "compliance-trace"
          ],
          "primarySolutionId": "lab-testing"
        }
      ],
      "roadmap": [
        {
          "period": "0–3 个月",
          "title": "做一个爆款样板",
          "text": "从 5 家工厂中选出最适合品牌化的团队，联合打造 10 个 SKU 的完整样板。"
        },
        {
          "period": "3–12 个月",
          "title": "让供应链围着订单重组",
          "text": "把面辅料集采、20 家产能节点与统一验货接起来，跑通 7–15 天返单。"
        },
        {
          "period": "12–36 个月",
          "title": "从项目制走向品牌矩阵",
          "text": "形成品牌孵化、供应链与检测认证三层收入，并向宁都、石城等轻纺县输出。"
        }
      ],
      "risks": [
        "品牌孵化成功具有偶然性，避免把所有收入押在少数项目的销售分成上，应保持服务费现金流。",
        "小单快反不是简单撮合，需先解决面辅料库存与统一品控，否则规模越大、纠纷越多。"
      ],
      "leadIndustry": "纺织服装",
      "characteristicIndustries": [
        "纺织服装",
        "品牌运营",
        "面料检测",
        "内容电商"
      ],
      "parks": [
        {
          "id": "yudu-park-todo",
          "name": "TODO-待核实",
          "level": "TODO-待核实",
          "note": "待以园区名录、政府工作报告或自然资源/发改部门资料核验。",
          "verificationStatus": "TODO-待核实"
        }
      ],
      "parkStatus": "TODO-待核实",
      "representativeEntities": [
        {
          "id": "yudu-entity-todo",
          "name": "TODO-待核实",
          "role": "代表企业 / 项目 / 关键平台",
          "verificationStatus": "TODO-待核实",
          "sourceId": "public-official-todo"
        }
      ],
      "representativeEntitiesNote": "代表企业待补充；重点识别代工龙头、品牌孵化团队与面辅料供应商。",
      "chainLinks": [
        "面料/辅料",
        "纺织服装制造",
        "品牌与内容电商",
        "检验检测"
      ],
      "fifteenthFive": "推进“智能化改造 + 品牌化提升”，目标规上企业数控化率超 85%，培育区域公共品牌和知名自有品牌 180 个以上。",
      "fifteenthFiveStatus": "研究梳理，待以正式规划原文核验；TODO-待核实",
      "keyMetrics": [
        {
          "id": "gdp",
          "label": "地区生产总值（GDP）",
          "display": "352.6094 亿元",
          "value": 352.6094,
          "unit": "亿元",
          "scope": "地区生产总值（现价，初步核算）",
          "periodYear": "2024年",
          "sourceId": "official-yudu-2024",
          "sourceTitle": "于都县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "于都县人民政府",
          "sourceUrl": "https://www.yudu.gov.cn/ydxxxgk/c108380/202504/e8b5a43705d442af8c725a75c9937465.shtml",
          "sourcePublishedAt": "2025-04-28",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "公报原值3526094万元，按可比价增长4.9%。",
          "originStatus": "官方公报"
        },
        {
          "id": "industrialAddedValue",
          "label": "全部工业增加值",
          "display": "94.785 亿元",
          "value": 94.785,
          "unit": "亿元",
          "scope": "全部工业增加值（现价）",
          "periodYear": "2024年",
          "sourceId": "official-yudu-2024",
          "sourceTitle": "于都县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "于都县人民政府",
          "sourceUrl": "https://www.yudu.gov.cn/ydxxxgk/c108380/202504/e8b5a43705d442af8c725a75c9937465.shtml",
          "sourcePublishedAt": "2025-04-28",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "全部工业增加值94.785亿元，增速9.7%（公报可比价口径）。",
          "originStatus": "官方公报"
        },
        {
          "id": "aboveScaleIndustrialGrowth",
          "label": "规上工业增加值增速",
          "display": "增长 13.8%",
          "value": 13.8,
          "unit": "%",
          "scope": "规模以上工业增加值同比增速（可比价）",
          "periodYear": "2024年",
          "sourceId": "official-yudu-2024",
          "sourceTitle": "于都县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "于都县人民政府",
          "sourceUrl": "https://www.yudu.gov.cn/ydxxxgk/c108380/202504/e8b5a43705d442af8c725a75c9937465.shtml",
          "sourcePublishedAt": "2025-04-28",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "全部工业增加值947850万元，增长9.7%；规上工业增加值增长13.8%。",
          "originStatus": "官方公报"
        },
        {
          "id": "scale",
          "label": "规上工业营业收入",
          "display": "207.0292 亿元",
          "value": 207.0292,
          "unit": "亿元",
          "scope": "规模以上工业企业营业收入（现价）",
          "periodYear": "2024年",
          "sourceId": "official-yudu-2024",
          "sourceTitle": "于都县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "于都县人民政府",
          "sourceUrl": "https://www.yudu.gov.cn/ydxxxgk/c108380/202504/e8b5a43705d442af8c725a75c9937465.shtml",
          "sourcePublishedAt": "2025-04-28",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "originStatus": "官方公报",
          "note": "规上工业营业收入2070292万元，增长7.9%。"
        },
        {
          "id": "industrialStructure",
          "label": "官方产业结构",
          "display": "10.6 : 32.6 : 56.8",
          "value": [
            10.6,
            32.6,
            56.8
          ],
          "unit": "%",
          "scope": "三次产业结构（GDP占比，%）",
          "periodYear": "2024年",
          "sourceId": "official-yudu-2024",
          "sourceTitle": "于都县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "于都县人民政府",
          "sourceUrl": "https://www.yudu.gov.cn/ydxxxgk/c108380/202504/e8b5a43705d442af8c725a75c9937465.shtml",
          "sourcePublishedAt": "2025-04-28",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "公报口径三次产业结构；并非工业内部行业结构。",
          "structure": null,
          "originStatus": "官方公报"
        },
        {
          "id": "enterpriseCount",
          "label": "规上工业企业数",
          "display": "3850+ 家",
          "value": 3850,
          "unit": "亿元",
          "scope": "纺织服装企业（非规上口径）",
          "periodYear": "TODO-待核实",
          "sourceId": "supplied-material",
          "sourceTitle": "用户提供的赣州产业研究材料（未提供原文）",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": "2026-12-20",
          "verificationStatus": "TODO-待核实",
          "originStatus": "材料口径",
          "note": "其中规上企业 141 家；据委托材料。 统计年份、原文出处与口径均为 TODO-待核实。"
        },
        {
          "id": "parkCount",
          "label": "园区数量",
          "display": "TODO-待核实",
          "value": null,
          "unit": "个",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "尚未取得可追溯的官方数字；不得以编辑推算替代。"
        }
      ],
      "sources": [
        {
          "sourceId": "supplied-material",
          "use": "产业方向、部分企业与量化信号",
          "status": "TODO-待核实"
        },
        {
          "sourceId": "public-official-todo",
          "use": "GDP、规上工业增加值、园区、企业名录、产业结构与年份口径",
          "status": "TODO-待核实"
        },
        {
          "sourceId": "official-yudu-2024",
          "use": "GDP、产业结构、工业增加值、规上工业增速/营收、企业数与园区",
          "status": "已核验（官方公开资料）",
          "url": "https://www.yudu.gov.cn/ydxxxgk/c108380/202504/e8b5a43705d442af8c725a75c9937465.shtml",
          "publishedAt": "2025-04-28",
          "periodYear": "2024年"
        }
      ],
      "narrativeEvidence": {
        "sourceId": "supplied-material",
        "verificationStatus": "TODO-待核实",
        "note": "结构化关键指标已按官方公报（2024年）更新并注明口径；区县现状文字中的其他数字仍作为委托材料线索保留，未逐项核验的部分继续标记 TODO-待核实。"
      },
      "mapIndustryIds": [
        "textile"
      ],
      "mapGeometryMode": "boundary",
      "mapCoordinates": [
        115.502678,
        25.931466
      ]
    },
    {
      "id": "ruijin",
      "order": 3,
      "name": "瑞金市",
      "shortName": "瑞金",
      "code": "RJ·03",
      "group": "traditional",
      "role": "跨品类共享中台",
      "title": "纺织服装 · 文创玩具 · 精工智造",
      "tagline": "多品类、小体量集群，更适合共建一套共享中后台。",
      "industries": [
        "纺织服装",
        "文创玩具",
        "精工智造",
        "低空经济"
      ],
      "coordinate": {
        "x": 76,
        "y": 53,
        "size": 18
      },
      "signals": [
        {
          "value": "5315",
          "label": "行动计划",
          "kind": "material",
          "note": "精工智造、纺织服装、文创玩具规模扩大"
        },
        {
          "value": "数字印染",
          "label": "配套中心推进中",
          "kind": "material",
          "note": "纺织服装关键共享环节"
        },
        {
          "value": "低空经济",
          "label": "孵化方向",
          "kind": "direction",
          "note": "尚处产业培育阶段"
        }
      ],
      "baseline": "在“5315”行动计划下，瑞金的精工智造、纺织服装、文创玩具是规模持续扩大的产业，同时低空经济在加速孵化。品类多、单一体量有限，是瑞金区别于南康、于都的核心结构。",
      "contradiction": "每个品类都有需求，但每个品类单独建平台都不够经济。设计、打样、检测、电商运营与供应链服务高度同构，真正缺的是一个跨品类的共享中后台。",
      "opportunities": [
        {
          "id": "rj-01",
          "name": "文创 IP 授权与代工撮合服务",
          "track": "rd",
          "priority": "B",
          "headline": "把 IP 方的创意与本地玩具、纺织代工能力做成一站式交付。",
          "why": "文创玩具与纺织服装共享大量 IP 衍生、打样、小批量生产与电商分发场景。单独工厂难拿 IP、IP 方也难管理多家小厂，撮合与项目管理层有明确价值。",
          "payer": "IP 版权方、文创品牌、景区与博物馆、本地制造企业",
          "offer": "IP 选品与授权对接 + 打样协同 + 小批量排产 + 品控与交付",
          "model": "项目服务费 + 授权佣金 + 供应链差价",
          "moat": "IP 资源、工厂履约档案、设计与打样协同能力",
          "validation": "完成 3 个 IP 合作样本，跑通从授权到 500 件以内小批量的闭环。",
          "kpi": "授权转化周期 · 打样次数 · 单 IP 衍生 SKU 数",
          "serviceCategories": [
            "brand",
            "consulting",
            "legal"
          ],
          "primaryServiceCategory": "brand",
          "previousPriority": "A",
          "priorityRationale": "场景成立，但需要联合试点、资源整合或更长的销售周期",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "ip-matching",
            "brand-cmi"
          ],
          "primarySolutionId": "ip-matching"
        },
        {
          "id": "rj-02",
          "name": "数字印染与表面处理共享配套",
          "track": "supply",
          "priority": "B",
          "headline": "抓住正在建设的数字印染中心，把它做成按需计价的小单快反节点。",
          "why": "印染与表面处理投入大、环保门槛高，是纺织服装与文创玩具小单快反的共同瓶颈。瑞金已在推进数字印染中心，提前设计订单组织、工艺数据与小批量计价模式，比等产能建成后再招商更关键。",
          "payer": "本地纺织服装厂、文创玩具厂、外部小单品牌",
          "offer": "小批量打样 + 数字印染加工 + 表面处理 + 工艺数据存档",
          "model": "打样费 + 按米 / 件加工费 + 年度快反产能预留费",
          "moat": "小单工艺参数、交期稳定性、环保合规与产能调度",
          "validation": "跟进数字印染中心运营方案，签约 10 家种子客户并记录首批小单数据。",
          "kpi": "最小起订量 · 打样到量产周期 · 设备稼动率",
          "serviceCategories": [
            "supplyChain",
            "green"
          ],
          "primaryServiceCategory": "supplyChain",
          "previousPriority": "A",
          "priorityRationale": "场景成立，但需要联合试点、资源整合或更长的销售周期",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "shared-mfg-mes",
            "energy-ai"
          ],
          "primarySolutionId": "shared-mfg-mes"
        },
        {
          "id": "rj-03",
          "name": "跨品类共享数字化中台",
          "track": "digital",
          "priority": "C",
          "headline": "不是再卖一套 ERP，而是把共用能力做成轻量、可分摊的共享中台。",
          "why": "纺织、玩具、精工企业规模不同，却都需要订单跟踪、打样版本、质检记录、供应商协同与电商数据。共享中台可按模块订阅，降低单个小厂的数字化门槛。",
          "payer": "20–100 人规模的制造企业、园区平台、共享工厂",
          "offer": "订单与打样协同 + 轻量 MES / 质检 + 供应商管理 + 数据看板",
          "model": "按账号 / 模块年费 + 实施费 + 共享运维费",
          "moat": "跨品类标准模板、低实施成本、园区客户密度",
          "validation": "选 1 个品类、10 家工厂做 60 天试点，验证上线周期与续费意愿。",
          "kpi": "上线周期 · 周活用户 · 首年续费率",
          "serviceCategories": [
            "software",
            "consulting",
            "hr"
          ],
          "primaryServiceCategory": "software",
          "previousPriority": "B",
          "priorityRationale": "依赖政策、重资产、跨界数据或长周期客户教育，先小额验证",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "aps-light",
            "hr-training",
            "supply-collab"
          ],
          "primarySolutionId": "aps-light"
        }
      ],
      "roadmap": [
        {
          "period": "0–3 个月",
          "title": "沿现有共享节点切入",
          "text": "围绕数字印染中心与文创代工项目建立客户清单、工艺清单与报价模型。"
        },
        {
          "period": "3–12 个月",
          "title": "跑通两个高频闭环",
          "text": "一个 IP 小单闭环、一个印染快反闭环；用真实订单验证跨厂协同。"
        },
        {
          "period": "12–36 个月",
          "title": "把中台变成园区能力",
          "text": "将客户、订单、工艺与质检数据沉淀为园区共享中台，向赣南同类县输出。"
        }
      ],
      "risks": [
        "数字印染中心若仍按传统大单逻辑运营，小单快反的价值会被削弱，需要从运营机制入手而非只做技术对接。",
        "跨品类共享中台容易做成大而全系统，必须以一个高频流程和可量化省时效果切入。"
      ],
      "leadIndustry": "纺织服装 · 文创玩具 · 精工智造",
      "characteristicIndustries": [
        "纺织服装",
        "文创玩具",
        "精工智造",
        "低空经济"
      ],
      "parks": [
        {
          "id": "ruijin-park-todo",
          "name": "TODO-待核实",
          "level": "TODO-待核实",
          "note": "待以园区名录、政府工作报告或自然资源/发改部门资料核验。",
          "verificationStatus": "TODO-待核实"
        }
      ],
      "parkStatus": "TODO-待核实",
      "representativeEntities": [
        {
          "id": "ruijin-entity-todo",
          "name": "TODO-待核实",
          "role": "代表企业 / 项目 / 关键平台",
          "verificationStatus": "TODO-待核实",
          "sourceId": "public-official-todo"
        }
      ],
      "representativeEntitiesNote": "代表企业待补充；数字印染中心与文创代工主体需进一步核验。",
      "chainLinks": [
        "纺织服装",
        "数字印染/表面处理",
        "文创玩具",
        "精工智造"
      ],
      "fifteenthFive": "深入实施“5315”行动计划，扩大精工智造、纺织服装、文创玩具产业，孵化低空经济。",
      "fifteenthFiveStatus": "研究梳理，待以正式规划原文核验；TODO-待核实",
      "keyMetrics": [
        {
          "id": "gdp",
          "label": "地区生产总值（GDP）",
          "display": "228.1 亿元",
          "value": 228.1,
          "unit": "亿元",
          "scope": "地区生产总值（现价，初步核算）",
          "periodYear": "2024年",
          "sourceId": "official-ruijin-2024",
          "sourceTitle": "瑞金市2024年国民经济和社会发展统计公报",
          "sourcePublisher": "瑞金市人民政府",
          "sourceUrl": "https://www.ruijin.gov.cn/rjsxxgk/tjxx/202504/00d357237a7f4a608178f4fc46dff1ea.shtml",
          "sourcePublishedAt": "2025-04",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "全市GDP 228.1亿元，增长6.7%。",
          "originStatus": "官方公报"
        },
        {
          "id": "industrialAddedValue",
          "label": "全部工业增加值",
          "display": "72 亿元",
          "value": 72,
          "unit": "亿元",
          "scope": "全部工业增加值（现价）",
          "periodYear": "2024年",
          "sourceId": "official-ruijin-2024",
          "sourceTitle": "瑞金市2024年国民经济和社会发展统计公报",
          "sourcePublisher": "瑞金市人民政府",
          "sourceUrl": "https://www.ruijin.gov.cn/rjsxxgk/tjxx/202504/00d357237a7f4a608178f4fc46dff1ea.shtml",
          "sourcePublishedAt": "2025-04",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "全部工业增加值72亿元，增速10.5%（公报可比价口径）。",
          "originStatus": "官方公报"
        },
        {
          "id": "aboveScaleIndustrialGrowth",
          "label": "规上工业增加值增速",
          "display": "增长 17.5%",
          "value": 17.5,
          "unit": "%",
          "scope": "规模以上工业增加值同比增速（可比价）",
          "periodYear": "2024年",
          "sourceId": "official-ruijin-2024",
          "sourceTitle": "瑞金市2024年国民经济和社会发展统计公报",
          "sourcePublisher": "瑞金市人民政府",
          "sourceUrl": "https://www.ruijin.gov.cn/rjsxxgk/tjxx/202504/00d357237a7f4a608178f4fc46dff1ea.shtml",
          "sourcePublishedAt": "2025-04",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "全部工业增加值72亿元，增长10.5%；规上工业增加值增长17.5%。",
          "originStatus": "官方公报"
        },
        {
          "id": "scale",
          "label": "规上工业营业收入",
          "display": "288.3 亿元",
          "value": 288.3,
          "unit": "亿元",
          "scope": "规模以上工业企业营业收入（现价）",
          "periodYear": "2024年",
          "sourceId": "official-ruijin-2024",
          "sourceTitle": "瑞金市2024年国民经济和社会发展统计公报",
          "sourcePublisher": "瑞金市人民政府",
          "sourceUrl": "https://www.ruijin.gov.cn/rjsxxgk/tjxx/202504/00d357237a7f4a608178f4fc46dff1ea.shtml",
          "sourcePublishedAt": "2025-04",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "规上工业企业营业收入288.3亿元，增长4.9%。",
          "originStatus": "官方公报"
        },
        {
          "id": "industrialStructure",
          "label": "官方产业结构",
          "display": "14.1 : 36.6 : 49.3",
          "value": [
            14.1,
            36.6,
            49.3
          ],
          "unit": "%",
          "scope": "三次产业结构（GDP占比，%）",
          "periodYear": "2024年",
          "sourceId": "official-ruijin-2024",
          "sourceTitle": "瑞金市2024年国民经济和社会发展统计公报",
          "sourcePublisher": "瑞金市人民政府",
          "sourceUrl": "https://www.ruijin.gov.cn/rjsxxgk/tjxx/202504/00d357237a7f4a608178f4fc46dff1ea.shtml",
          "sourcePublishedAt": "2025-04",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "公报口径三次产业结构；并非工业内部行业结构。",
          "structure": null,
          "originStatus": "官方公报"
        },
        {
          "id": "enterpriseCount",
          "label": "规上工业企业数",
          "display": "136 家",
          "value": 136,
          "unit": "家",
          "scope": "年末规模以上工业企业数",
          "periodYear": "2024年",
          "sourceId": "official-ruijin-2024",
          "sourceTitle": "瑞金市2024年国民经济和社会发展统计公报",
          "sourcePublisher": "瑞金市人民政府",
          "sourceUrl": "https://www.ruijin.gov.cn/rjsxxgk/tjxx/202504/00d357237a7f4a608178f4fc46dff1ea.shtml",
          "sourcePublishedAt": "2025-04",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "全市规上工业企业136户。",
          "originStatus": "官方公报"
        },
        {
          "id": "parkCount",
          "label": "园区数量",
          "display": "TODO-待核实",
          "value": null,
          "unit": "个",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "尚未取得可追溯的官方数字；不得以编辑推算替代。"
        }
      ],
      "sources": [
        {
          "sourceId": "supplied-material",
          "use": "产业方向、部分企业与量化信号",
          "status": "TODO-待核实"
        },
        {
          "sourceId": "public-official-todo",
          "use": "GDP、规上工业增加值、园区、企业名录、产业结构与年份口径",
          "status": "TODO-待核实"
        },
        {
          "sourceId": "official-ruijin-2024",
          "use": "GDP、产业结构、工业增加值、规上工业增速/营收、企业数与园区",
          "status": "已核验（官方公开资料）",
          "url": "https://www.ruijin.gov.cn/rjsxxgk/tjxx/202504/00d357237a7f4a608178f4fc46dff1ea.shtml",
          "publishedAt": "2025-04",
          "periodYear": "2024年"
        }
      ],
      "narrativeEvidence": {
        "sourceId": "supplied-material",
        "verificationStatus": "TODO-待核实",
        "note": "结构化关键指标已按官方公报（2024年）更新并注明口径；区县现状文字中的其他数字仍作为委托材料线索保留，未逐项核验的部分继续标记 TODO-待核实。"
      },
      "mapIndustryIds": [
        "textile",
        "equipment",
        "newMaterials"
      ],
      "mapGeometryMode": "boundary",
      "mapCoordinates": [
        115.979264,
        25.916274
      ]
    },
    {
      "id": "longnan",
      "order": 4,
      "name": "龙南市",
      "shortName": "龙南",
      "code": "LN·04",
      "group": "advanced",
      "role": "高壁垒检测卡位",
      "title": "电子电路（PCB）",
      "tagline": "龙南的下一笔高价值投资，不一定是再建一条线路板产线。",
      "industries": [
        "高端 PCB",
        "电子材料",
        "智能终端",
        "算力硬件"
      ],
      "coordinate": {
        "x": 52,
        "y": 93,
        "size": 25
      },
      "signals": [
        {
          "value": "413.45 亿",
          "label": "规上工业营收",
          "kind": "material",
          "note": "据委托材料"
        },
        {
          "value": "省级集群",
          "label": "电子信息（PCB）",
          "kind": "material",
          "note": "已入选省级产业集群"
        },
        {
          "value": "3312",
          "label": "行动计划",
          "kind": "material",
          "note": "明确提及公共服务平台方向"
        }
      ],
      "baseline": "龙南电子信息以 PCB 为基础，正向高端电子材料、高端线路板、智能终端延伸，目标打造具有全国竞争力的高端印制电路板产业集群；同时布局算力、具身智能等领域线路板研发生产。",
      "contradiction": "产业密度已经能支撑专业第三方服务，但高端材料、可靠性验证与工艺数据能力仍相对分散。谁能提供链主认可的检测报告与工艺改进，谁就握住了高端链准入权。",
      "opportunities": [
        {
          "id": "ln-01",
          "name": "PCB 专用检验检测与可靠性认证",
          "track": "trust",
          "priority": "A",
          "headline": "用一张链主认得的报告，占据高端 PCB 的准入节点。",
          "why": "PCB 向高多层、高频高速、汽车与算力场景升级，对材料、电性能、热可靠性与失效分析要求更高。“3312”行动计划已明确公共服务平台方向，产业密度足以支撑专业化第三方检测。",
          "payer": "PCB 制造企业、覆铜板与电子材料商、终端客户与园区",
          "offer": "材料与成品检测 + 可靠性验证 + 失效分析 + 认证辅导",
          "model": "单次检测费 + 年度框架协议 + 平台共建运营费",
          "moat": "资质、设备、工艺数据库、链主认可与工程师团队",
          "validation": "锁定 10 家 PCB 与材料企业的高频检测项目，与省级平台共建首批服务包。",
          "kpi": "报告周转时长 · 链主认可项目数 · 年度框架续签率",
          "serviceCategories": [
            "testing",
            "legal"
          ],
          "primaryServiceCategory": "testing",
          "previousPriority": "A",
          "priorityRationale": "需求刚性 + 付费方可识别 + 可在 90 天内形成可量化验证",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "lab-testing",
            "vision-pcb-aoi"
          ],
          "primarySolutionId": "lab-testing"
        },
        {
          "id": "ln-02",
          "name": "高端电子材料寻源与品控服务",
          "track": "supply",
          "priority": "B",
          "headline": "高端线路板向上游走，材料选得对、供得稳，比单纯压价更重要。",
          "why": "高频高速、载板与高端 PCB 对覆铜板、树脂、铜箔等材料的一致性极敏感。本地企业需要可靠寻源、替代验证与持续品控，材料商也需要更快进入龙南供应链。",
          "payer": "中高端 PCB 厂、电子材料供应商、链主企业",
          "offer": "材料寻源 + 小批量验证 + 来料品控 + 替代料数据库",
          "model": "寻源服务费 + 年度品控费 + 导入佣金",
          "moat": "材料性能数据库、导入案例、供应商履约记录",
          "validation": "选取 3 类关键材料，完成 5 家工厂的替代验证与导入成本测算。",
          "kpi": "验证周期 · 导入成功率 · 材料异常率",
          "serviceCategories": [
            "supplyChain",
            "testing"
          ],
          "primaryServiceCategory": "supplyChain",
          "previousPriority": "B",
          "priorityRationale": "场景成立，但需要联合试点、资源整合或更长的销售周期",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "supply-collab",
            "lab-testing"
          ],
          "primarySolutionId": "supply-collab"
        },
        {
          "id": "ln-03",
          "name": "PCB 数字化车间与工艺数据服务",
          "track": "digital",
          "priority": "B",
          "headline": "从采集设备数据，走到锁定工艺窗口和降低报废率。",
          "why": "PCB 工艺链长、参数耦合复杂，单点设备联网难以直接产生收益。将压合、钻孔、电镀、检测等关键数据与良率关联，沉淀行业模板，比通用 MES 更有价值。",
          "payer": "中大型 PCB 工厂、新建智能车间、设备厂商",
          "offer": "关键工序数据采集 + 良率分析 + AI 质检 + 工艺参数推荐",
          "model": "项目实施费 + 按产线订阅费 + 良率改善分成",
          "moat": "PCB 工艺知识、跨厂数据模板、模型迭代与现场实施经验",
          "validation": "选 1 条瓶颈工序做 8 周试点，以报废率或换线时间改善证明价值。",
          "kpi": "良率提升 · 换线时间 · 误报率 · 订阅续费率",
          "serviceCategories": [
            "software",
            "consulting"
          ],
          "primaryServiceCategory": "software",
          "previousPriority": "B",
          "priorityRationale": "场景成立，但需要联合试点、资源整合或更长的销售周期",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "shared-mfg-mes",
            "rnd-materials"
          ],
          "primarySolutionId": "shared-mfg-mes"
        }
      ],
      "roadmap": [
        {
          "period": "0–3 个月",
          "title": "先做检测需求地图",
          "text": "盘点 20 家重点企业的检测项目、外送比例、费用与痛点，形成共建实验室方案。"
        },
        {
          "period": "3–12 个月",
          "title": "拿下首批链主框架",
          "text": "以可靠性认证与失效分析切入，逐步增加材料验证和工艺数据服务。"
        },
        {
          "period": "12–36 个月",
          "title": "成为全国 PCB 服务节点",
          "text": "把检测、材料数据库与工艺模板产品化，向信丰、定南及外部集群输出。"
        }
      ],
      "risks": [
        "检测属于重资产、强资质行业，应先采用“共建 + 合作实验室 + 委托项目”降低一次性投入。",
        "高端 PCB 客户认证周期长，不能用普通工业园区招商节奏判断成败，要设置阶段里程碑。"
      ],
      "leadIndustry": "电子电路（PCB）",
      "characteristicIndustries": [
        "高端 PCB",
        "电子材料",
        "智能终端",
        "算力硬件"
      ],
      "parks": [
        {
          "id": "longnan-park-todo",
          "name": "TODO-待核实",
          "level": "TODO-待核实",
          "note": "待以园区名录、政府工作报告或自然资源/发改部门资料核验。",
          "verificationStatus": "TODO-待核实"
        }
      ],
      "parkStatus": "TODO-待核实",
      "representativeEntities": [
        {
          "id": "longnan-entity-todo",
          "name": "TODO-待核实",
          "role": "代表企业 / 项目 / 关键平台",
          "verificationStatus": "TODO-待核实",
          "sourceId": "public-official-todo"
        }
      ],
      "representativeEntitiesNote": "代表企业待补充；现有材料未给出完整企业名单。",
      "chainLinks": [
        "高端电子材料",
        "高端线路板",
        "智能终端",
        "算力/具身智能硬件"
      ],
      "fifteenthFive": "向高端电子材料、高端线路板、智能终端延伸，打造全国竞争力高端 PCB 集群，并布局算力、具身智能相关线路板。",
      "fifteenthFiveStatus": "研究梳理，待以正式规划原文核验；TODO-待核实",
      "keyMetrics": [
        {
          "id": "gdp",
          "label": "地区生产总值（GDP）",
          "display": "234.294 亿元",
          "value": 234.294,
          "unit": "亿元",
          "scope": "地区生产总值（现价，初步核算）",
          "periodYear": "2024年",
          "sourceId": "official-longnan-2024",
          "sourceTitle": "龙南市2024年国民经济和社会发展统计公报",
          "sourcePublisher": "龙南市人民政府",
          "sourceUrl": "https://www.jxln.gov.cn/lnxxxgk/yhyshjrds/202512/002eab691a27429b9ec4deb75c0a52a0.shtml",
          "sourcePublishedAt": "2025-05-26",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "公报原值2342940万元；三次产业结构按公报三次产业增加值计算并四舍五入。",
          "originStatus": "官方公报"
        },
        {
          "id": "industrialAddedValue",
          "label": "全部工业增加值",
          "display": "TODO-待核实",
          "value": null,
          "unit": "亿元",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "规上工业增加值同比增长6.7%；公报未披露全部工业增加值绝对额。"
        },
        {
          "id": "aboveScaleIndustrialGrowth",
          "label": "规上工业增加值增速",
          "display": "增长 6.7%",
          "value": 6.7,
          "unit": "%",
          "scope": "规模以上工业增加值同比增速（可比价）",
          "periodYear": "2024年",
          "sourceId": "official-longnan-2024",
          "sourceTitle": "龙南市2024年国民经济和社会发展统计公报",
          "sourcePublisher": "龙南市人民政府",
          "sourceUrl": "https://www.jxln.gov.cn/lnxxxgk/yhyshjrds/202512/002eab691a27429b9ec4deb75c0a52a0.shtml",
          "sourcePublishedAt": "2025-05-26",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "规上工业增加值同比增长6.7%；公报未披露全部工业增加值绝对额。",
          "originStatus": "官方公报"
        },
        {
          "id": "scale",
          "label": "规上工业营业收入",
          "display": "382.989 亿元",
          "value": 382.989,
          "unit": "亿元",
          "scope": "规模以上工业企业营业收入（现价）",
          "periodYear": "2024年",
          "sourceId": "official-longnan-2024",
          "sourceTitle": "龙南市2024年国民经济和社会发展统计公报",
          "sourcePublisher": "龙南市人民政府",
          "sourceUrl": "https://www.jxln.gov.cn/lnxxxgk/yhyshjrds/202512/002eab691a27429b9ec4deb75c0a52a0.shtml",
          "sourcePublishedAt": "2025-05-26",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "originStatus": "官方公报",
          "note": "规模以上工业企业营业收入382.989亿元，同比下降14.5%；电子信息及新材料首位产业营收220.4892亿元。"
        },
        {
          "id": "industrialStructure",
          "label": "官方产业结构",
          "display": "7.7 : 42.5 : 49.8",
          "value": [
            7.7,
            42.5,
            49.8
          ],
          "unit": "%",
          "scope": "三次产业结构（GDP占比，%）",
          "periodYear": "2024年",
          "sourceId": "official-longnan-2024",
          "sourceTitle": "龙南市2024年国民经济和社会发展统计公报",
          "sourcePublisher": "龙南市人民政府",
          "sourceUrl": "https://www.jxln.gov.cn/lnxxxgk/yhyshjrds/202512/002eab691a27429b9ec4deb75c0a52a0.shtml",
          "sourcePublishedAt": "2025-05-26",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "按公报三次产业增加值计算并四舍五入。",
          "structure": null,
          "originStatus": "官方公报"
        },
        {
          "id": "enterpriseCount",
          "label": "规上工业企业数",
          "display": "TODO-待核实",
          "value": null,
          "unit": "亿元",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "尚未取得可追溯的官方数字；不得以编辑推算替代。"
        },
        {
          "id": "parkCount",
          "label": "园区数量",
          "display": "TODO-待核实",
          "value": null,
          "unit": "个",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "尚未取得可追溯的官方数字；不得以编辑推算替代。"
        }
      ],
      "sources": [
        {
          "sourceId": "supplied-material",
          "use": "产业方向、部分企业与量化信号",
          "status": "TODO-待核实"
        },
        {
          "sourceId": "public-official-todo",
          "use": "GDP、规上工业增加值、园区、企业名录、产业结构与年份口径",
          "status": "TODO-待核实"
        },
        {
          "sourceId": "official-longnan-2024",
          "use": "GDP、产业结构、工业增加值、规上工业增速/营收、企业数与园区",
          "status": "已核验（官方公开资料）",
          "url": "https://www.jxln.gov.cn/lnxxxgk/yhyshjrds/202512/002eab691a27429b9ec4deb75c0a52a0.shtml",
          "publishedAt": "2025-05-26",
          "periodYear": "2024年"
        }
      ],
      "narrativeEvidence": {
        "sourceId": "supplied-material",
        "verificationStatus": "TODO-待核实",
        "note": "结构化关键指标已按官方公报（2024年）更新并注明口径；区县现状文字中的其他数字仍作为委托材料线索保留，未逐项核验的部分继续标记 TODO-待核实。"
      },
      "mapIndustryIds": [
        "electronics",
        "newMaterials"
      ],
      "mapGeometryMode": "boundary",
      "mapCoordinates": [
        114.726965,
        24.767921
      ]
    },
    {
      "id": "xinfeng",
      "order": 5,
      "name": "信丰县",
      "shortName": "信丰",
      "code": "XF·05",
      "group": "advanced",
      "role": "链主配套型卡位",
      "title": "绿色 PCB · 电子专用设备",
      "tagline": "围绕链主做“外包部”，比面向零散小厂更可行。",
      "industries": [
        "绿色 PCB",
        "电子专用设备",
        "电子材料",
        "智能终端"
      ],
      "coordinate": {
        "x": 61,
        "y": 87,
        "size": 22
      },
      "signals": [
        {
          "value": "280 亿+",
          "label": "电子信息年产值",
          "kind": "material",
          "note": "据委托材料"
        },
        {
          "value": "149 家",
          "label": "规上企业",
          "kind": "material",
          "note": "联动 15 家上市公司"
        },
        {
          "value": "核心承载区",
          "label": "装备制造布局",
          "kind": "material",
          "note": "聚焦电子专用设备"
        }
      ],
      "baseline": "信丰是全国以 PCB 为主导的电子信息产业集聚区，拥有景旺电子、科翔等链主企业，联动 15 家上市公司、149 家规上企业，已形成从上游材料到下游终端的生态；同时被定位为赣州装备制造产业布局的核心承载区，聚焦电子专用设备。",
      "contradiction": "链主密度高，但配套企业的工艺验证、品控一致性与账期周转仍承压。服务机会不是平均撒向所有企业，而是围绕链主采购标准和供应商网络做高确定性配套。",
      "opportunities": [
        {
          "id": "xf-01",
          "name": "电子专用设备共享中试与工艺验证",
          "track": "trust",
          "priority": "A",
          "headline": "让设备厂不必先建整条示范线，也能拿到客户的量产验证。",
          "why": "电子专用设备客户导入周期长，需要贴近真实产线做工艺验证。链主与新导入供应商都存在小批量试产、参数调试和验收需求，共享中试可以摊薄设备与工程师成本。",
          "payer": "电子专用设备厂商、PCB 工厂、新工艺团队",
          "offer": "共享验证线 + 工艺调试 + 小批量试产 + 客户联合验收",
          "model": "机时费 + 验证项目费 + 年度联合实验室费",
          "moat": "真实产线数据、工艺工程师、链主验收经验",
          "validation": "联合 2 家链主与 5 家设备企业，完成 3 个可量化的验证项目。",
          "kpi": "客户导入周期 · 验证成功率 · 机时利用率",
          "serviceCategories": [
            "testing",
            "rd"
          ],
          "primaryServiceCategory": "testing",
          "previousPriority": "A",
          "priorityRationale": "需求刚性 + 付费方可识别 + 可在 90 天内形成可量化验证",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "pilot-shared",
            "lab-testing"
          ],
          "primarySolutionId": "pilot-shared"
        },
        {
          "id": "xf-02",
          "name": "PCB 供应链协同与账期管理",
          "track": "supply",
          "priority": "B",
          "headline": "链主竞争的是整条链的资金与交付效率，不只是单个工厂的成本。",
          "why": "PCB 供应链层级多、账期长，二级、三级供应商常因确权难、订单碎而融资贵。基于真实订单、验收与履约数据的供应链协同和金融撮合，可同时改善链主稳供与供应商现金流。",
          "payer": "链主企业、一级供应商、材料商、金融机构或产业平台",
          "offer": "订单协同 + 电子确权 + 履约数据 + 账期融资撮合",
          "model": "平台服务费 + 数据服务费 + 金融科技分润",
          "moat": "链主订单数据、供应商履约记录、风控模型与资金伙伴",
          "validation": "选 1 家链主与 10 家供应商做 90 天账单与履约数据试点，不先碰自营放贷。",
          "kpi": "确权时长 · 融资到账周期 · 逾期率 · 供应商覆盖数",
          "serviceCategories": [
            "finance",
            "supplyChain",
            "software"
          ],
          "primaryServiceCategory": "finance",
          "previousPriority": "A",
          "priorityRationale": "场景成立，但需要联合试点、资源整合或更长的销售周期",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "supply-fin",
            "supply-collab"
          ],
          "primarySolutionId": "supply-fin"
        },
        {
          "id": "xf-03",
          "name": "链主供应商数字化品控协同",
          "track": "digital",
          "priority": "B",
          "headline": "把链主的来料标准，变成供应商能执行、能留痕、能追溯的日常动作。",
          "why": "链主降本离不开稳定的二三级供应商，但大量中小企业质量记录靠表格和纸单。轻量品控协同工具与驻场辅导结合，可降低来料异常、客诉与审核成本。",
          "payer": "链主企业、核心供应商、园区平台",
          "offer": "来料标准数字化 + 首件与巡检记录 + 异常闭环 + 供应商评分",
          "model": "链主平台年费 + 供应商账号费 + 实施辅导费",
          "moat": "链主标准模板、供应商网络、质量数据与低实施成本",
          "validation": "围绕 1 家链主的 20 家供应商，验证来料异常下降和审核工时节省。",
          "kpi": "来料不良率 · 异常闭环时长 · 供应商上线率",
          "serviceCategories": [
            "software",
            "testing"
          ],
          "primaryServiceCategory": "software",
          "previousPriority": "B",
          "priorityRationale": "场景成立，但需要联合试点、资源整合或更长的销售周期",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "supply-collab",
            "compliance-trace"
          ],
          "primarySolutionId": "supply-collab"
        }
      ],
      "roadmap": [
        {
          "period": "0–3 个月",
          "title": "绑定一个链主场景",
          "text": "从景旺、科翔等链主的采购或质量部门切入选题，明确一个可量化的年度痛点。"
        },
        {
          "period": "3–12 个月",
          "title": "把配套做成标准化产品",
          "text": "在一个供应商网络内跑通品控或账期协同，形成可复制的报价与交付手册。"
        },
        {
          "period": "12–36 个月",
          "title": "沿赣深链向外延伸",
          "text": "将链主配套服务复制到龙南、定南、兴国等电子产业节点，形成跨县网络。"
        }
      ],
      "risks": [
        "供应链金融必须坚持“数据与撮合优先”，避免服务商自担信用风险；先验证订单和验收数据的可得性。",
        "链主内部有多套系统和既定供应商，产品需兼容现有流程，不能要求链主为一家服务商重构体系。"
      ],
      "leadIndustry": "绿色 PCB 与电子专用设备",
      "characteristicIndustries": [
        "绿色 PCB",
        "电子专用设备",
        "电子材料",
        "智能终端"
      ],
      "parks": [
        {
          "id": "xinfeng-park-official",
          "name": "信丰高新技术产业园区",
          "level": "TODO-待核实",
          "note": "2024年公报：园区投产工业企业338家，开发区工业增加值增长21.23%。 园区级别与完整边界仍为 TODO-待核实。",
          "sourceId": "official-xinfeng-2024",
          "verificationStatus": "已核验（官方公开资料）",
          "periodYear": "2024年"
        }
      ],
      "parkStatus": "园区名称已核验；级别待核实",
      "representativeEntities": [
        {
          "id": "xinfeng-entity-1",
          "name": "景旺电子",
          "role": "代表企业/集团（据委托材料）",
          "verificationStatus": "TODO-待核实",
          "sourceId": "supplied-material"
        },
        {
          "id": "xinfeng-entity-2",
          "name": "科翔",
          "role": "代表企业/集团（据委托材料）",
          "verificationStatus": "TODO-待核实",
          "sourceId": "supplied-material"
        }
      ],
      "representativeEntitiesNote": "链主企业名称来自委托材料；完整供应商名录待补充。",
      "chainLinks": [
        "绿色 PCB",
        "电子材料",
        "电子专用设备",
        "智能终端"
      ],
      "fifteenthFive": "做强绿色 PCB 主导的电子信息生态，强化电子专用设备等装备制造核心承载功能。",
      "fifteenthFiveStatus": "研究梳理，待以正式规划原文核验；TODO-待核实",
      "keyMetrics": [
        {
          "id": "gdp",
          "label": "地区生产总值（GDP）",
          "display": "323.91 亿元",
          "value": 323.91,
          "unit": "亿元",
          "scope": "地区生产总值（现价，初步核算）",
          "periodYear": "2024年",
          "sourceId": "official-xinfeng-2024",
          "sourceTitle": "信丰县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "信丰县人民政府",
          "sourceUrl": "https://www.jxxf.gov.cn/xfxxxgk/tjixxx/202505/dc10c039c88e44e499e5d36ec743c5b5.shtml",
          "sourcePublishedAt": "2025-05-19",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "初步核算，比上年增长6.8%。",
          "originStatus": "官方公报"
        },
        {
          "id": "industrialAddedValue",
          "label": "全部工业增加值",
          "display": "112.33 亿元",
          "value": 112.33,
          "unit": "亿元",
          "scope": "全部工业增加值（现价）",
          "periodYear": "2024年",
          "sourceId": "official-xinfeng-2024",
          "sourceTitle": "信丰县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "信丰县人民政府",
          "sourceUrl": "https://www.jxxf.gov.cn/xfxxxgk/tjixxx/202505/dc10c039c88e44e499e5d36ec743c5b5.shtml",
          "sourcePublishedAt": "2025-05-19",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "全部工业增加值112.33亿元，增速10.9%（公报可比价口径）。",
          "originStatus": "官方公报"
        },
        {
          "id": "aboveScaleIndustrialGrowth",
          "label": "规上工业增加值增速",
          "display": "增长 16.4%",
          "value": 16.4,
          "unit": "%",
          "scope": "规模以上工业增加值同比增速（可比价）",
          "periodYear": "2024年",
          "sourceId": "official-xinfeng-2024",
          "sourceTitle": "信丰县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "信丰县人民政府",
          "sourceUrl": "https://www.jxxf.gov.cn/xfxxxgk/tjixxx/202505/dc10c039c88e44e499e5d36ec743c5b5.shtml",
          "sourcePublishedAt": "2025-05-19",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "全部工业增加值112.33亿元，增长10.9%；规上工业增加值增长16.4%。",
          "originStatus": "官方公报"
        },
        {
          "id": "scale",
          "label": "规上工业营业收入",
          "display": "335.9 亿元",
          "value": 335.9,
          "unit": "亿元",
          "scope": "规模以上工业企业营业收入（现价）",
          "periodYear": "2024年",
          "sourceId": "official-xinfeng-2024",
          "sourceTitle": "信丰县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "信丰县人民政府",
          "sourceUrl": "https://www.jxxf.gov.cn/xfxxxgk/tjixxx/202505/dc10c039c88e44e499e5d36ec743c5b5.shtml",
          "sourcePublishedAt": "2025-05-19",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "originStatus": "官方公报",
          "note": "规模以上工业企业营业收入335.9亿元，增长1.6%。公报另披露信丰高新技术产业园区投产工业企业338家。"
        },
        {
          "id": "industrialStructure",
          "label": "官方产业结构",
          "display": "15.6 : 39.5 : 44.9",
          "value": [
            15.6,
            39.5,
            44.9
          ],
          "unit": "%",
          "scope": "三次产业结构（GDP占比，%）",
          "periodYear": "2024年",
          "sourceId": "official-xinfeng-2024",
          "sourceTitle": "信丰县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "信丰县人民政府",
          "sourceUrl": "https://www.jxxf.gov.cn/xfxxxgk/tjixxx/202505/dc10c039c88e44e499e5d36ec743c5b5.shtml",
          "sourcePublishedAt": "2025-05-19",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "公报口径三次产业结构；并非工业内部行业结构。",
          "structure": null,
          "originStatus": "官方公报"
        },
        {
          "id": "enterpriseCount",
          "label": "规上工业企业数",
          "display": "149 家",
          "value": 149,
          "unit": "亿元",
          "scope": "规上工业企业",
          "periodYear": "TODO-待核实",
          "sourceId": "supplied-material",
          "sourceTitle": "用户提供的赣州产业研究材料（未提供原文）",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": "2026-12-20",
          "verificationStatus": "TODO-待核实",
          "originStatus": "材料口径",
          "note": "联动 15 家上市公司；据委托材料。 统计年份、原文出处与口径均为 TODO-待核实。"
        },
        {
          "id": "parkCount",
          "label": "园区数量",
          "display": "1 个（公报口径）",
          "value": 1,
          "unit": "个",
          "scope": "官方公报明确提及的工业园区/开发区",
          "periodYear": "2024年",
          "sourceId": "official-xinfeng-2024",
          "sourceTitle": "信丰县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "信丰县人民政府",
          "sourceUrl": "https://www.jxxf.gov.cn/xfxxxgk/tjixxx/202505/dc10c039c88e44e499e5d36ec743c5b5.shtml",
          "sourcePublishedAt": "2025-05-19",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "公报明确提及信丰高新技术产业园区；不推断其他未披露园区。",
          "originStatus": "官方公报"
        }
      ],
      "sources": [
        {
          "sourceId": "supplied-material",
          "use": "产业方向、部分企业与量化信号",
          "status": "TODO-待核实"
        },
        {
          "sourceId": "public-official-todo",
          "use": "GDP、规上工业增加值、园区、企业名录、产业结构与年份口径",
          "status": "TODO-待核实"
        },
        {
          "sourceId": "official-xinfeng-2024",
          "use": "GDP、产业结构、工业增加值、规上工业增速/营收、企业数与园区",
          "status": "已核验（官方公开资料）",
          "url": "https://www.jxxf.gov.cn/xfxxxgk/tjixxx/202505/dc10c039c88e44e499e5d36ec743c5b5.shtml",
          "publishedAt": "2025-05-19",
          "periodYear": "2024年"
        }
      ],
      "narrativeEvidence": {
        "sourceId": "supplied-material",
        "verificationStatus": "TODO-待核实",
        "note": "结构化关键指标已按官方公报（2024年）更新并注明口径；区县现状文字中的其他数字仍作为委托材料线索保留，未逐项核验的部分继续标记 TODO-待核实。"
      },
      "mapIndustryIds": [
        "electronics",
        "equipment"
      ],
      "mapGeometryMode": "boundary",
      "mapCoordinates": [
        114.975481,
        25.280707
      ]
    },
    {
      "id": "xunwu",
      "order": 6,
      "name": "寻乌县",
      "shortName": "寻乌",
      "code": "XW·06",
      "group": "advanced",
      "role": "小而专共享制造",
      "title": "空压机 · 新材料",
      "tagline": "体量不大，正适合把共享加工、检测和售后做成高黏性节点。",
      "industries": [
        "空压机",
        "稀土新材料",
        "超纤新材料",
        "通用设备"
      ],
      "coordinate": {
        "x": 84,
        "y": 75,
        "size": 18
      },
      "signals": [
        {
          "value": "7.5–355 kW",
          "label": "全功率覆盖",
          "kind": "material",
          "note": "螺杆空压机绝大多数核心部件本地量产"
        },
        {
          "value": "8%–15%",
          "label": "物流与时间成本下降",
          "kind": "material",
          "note": "供应链整合效果，据委托材料"
        },
        {
          "value": "32 家 / 60 亿",
          "label": "2027 年目标",
          "kind": "target",
          "note": "规上企业数 / 营收目标"
        }
      ],
      "baseline": "寻乌空压机已实现从 7.5kW 到 355kW 全功率覆盖，绝大多数螺杆空压机核心部件实现本地量产，企业综合物流成本与时间成本降低 8%—15%。当地目标 2027 年规上企业达 32 家、营收突破 60 亿，同时打造稀土新材料、超纤新材料 50 亿级产业。",
      "contradiction": "集群完整度在提升，但单厂仍难以经济地自建精密加工、检测、出口认证与海外售后。寻乌不需要大而全的平台，需要按工序收费、可被多家企业共用的“小而专”节点。",
      "opportunities": [
        {
          "id": "xw-01",
          "name": "空压机核心部件共享精密加工与检测",
          "track": "supply",
          "priority": "A",
          "headline": "把单厂吃不饱、却又不能没有的精密工序，做成共享产能。",
          "why": "空压机核心部件对精度与一致性要求高，单厂自建高端加工和检测设备利用率不足。寻乌已有供应链公司整合资源降本，下一步可从物流集采深入到工艺共享。",
          "payer": "空压机整机厂、核心部件厂、园区平台",
          "offer": "共享精密加工 + 在线检测 + 工装夹具管理 + 产能调度",
          "model": "机时费 + 检测费 + 年度产能预留费",
          "moat": "工艺参数、设备利用率、质量记录与交付响应",
          "validation": "盘点 10 家企业的外协工序，选 2 类高频件跑通按月结算。",
          "kpi": "设备稼动率 · 外协交期 · 返工率 · 单件降本",
          "serviceCategories": [
            "supplyChain",
            "testing",
            "hr"
          ],
          "primaryServiceCategory": "supplyChain",
          "previousPriority": "A",
          "priorityRationale": "需求刚性 + 付费方可识别 + 可在 90 天内形成可量化验证",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "shared-mfg-mes",
            "lab-testing",
            "hr-training"
          ],
          "primarySolutionId": "shared-mfg-mes"
        },
        {
          "id": "xw-02",
          "name": "通用设备出口认证与海外售后网络",
          "track": "trust",
          "priority": "C",
          "headline": "从卖一台设备，走向卖“合规进入 + 持续运行”的确定性。",
          "why": "通用设备出海涉及目标市场认证、能效与安全合规，以及安装、备件、维修的售后承诺。单一中小企业难以独立建设，共享认证与售后网络能把出口门槛变成集群公共服务。",
          "payer": "空压机出口企业、海外经销商、产业平台",
          "offer": "目标国认证辅导 + 技术文件 + 海外服务商网络 + 备件管理",
          "model": "认证项目费 + 海外服务年费 + 备件与派单服务费",
          "moat": "认证资料库、海外服务商网络、故障与备件数据",
          "validation": "选 2 个目标市场、5 家企业做认证差距审计，与 1 家海外服务商签约。",
          "kpi": "认证周期 · 海外服务响应 · 出口订单转化",
          "serviceCategories": [
            "legal",
            "testing",
            "logistics"
          ],
          "primaryServiceCategory": "legal",
          "previousPriority": "B",
          "priorityRationale": "依赖政策、重资产、跨界数据或长周期客户教育，先小额验证",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "export-compliance",
            "equipment-service"
          ],
          "primarySolutionId": "export-compliance"
        },
        {
          "id": "xw-03",
          "name": "空压机预测性维护与设备即服务",
          "track": "digital",
          "priority": "C",
          "headline": "把售后从被动维修，变成按设备运行数据收费的经常性收入。",
          "why": "空压机是典型高能耗、连续运行设备，客户关注停机与电耗。整机厂通过传感器、边缘网关与远程平台提供监测、预警、能效优化和备件服务，可提升客户黏性并创造订阅收入。",
          "payer": "空压机整机厂、工业用气企业、经销商与服务商",
          "offer": "设备上云 + 远程监测 + 故障预警 + 能效报告 + 备件服务",
          "model": "硬件与实施费 + 年度订阅费 + 节能 / 维保分成",
          "moat": "设备故障数据、行业模型、服务网络与客户装机量",
          "validation": "连接 50 台存量设备，验证故障预警准确率与客户续费意愿。",
          "kpi": "设备在线率 · 预警准确率 · 非计划停机下降 · 续费率",
          "serviceCategories": [
            "software",
            "consulting"
          ],
          "primaryServiceCategory": "software",
          "previousPriority": "B",
          "priorityRationale": "依赖政策、重资产、跨界数据或长周期客户教育，先小额验证",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "equipment-service",
            "phm-edge"
          ],
          "primarySolutionId": "equipment-service"
        }
      ],
      "roadmap": [
        {
          "period": "0–3 个月",
          "title": "从外协清单里找共享工序",
          "text": "盘点 10 家企业的精密加工与检测外协，选最标准化、最高频的两类工序。"
        },
        {
          "period": "3–12 个月",
          "title": "把共享节点做成收费产品",
          "text": "跑通按机时 / 检测计费，同时试点 50 台设备上云与远程维保。"
        },
        {
          "period": "12–36 个月",
          "title": "向同类装备集群复制",
          "text": "把“共享加工 + 认证售后 + 设备服务”打包为通用设备集群解决方案。"
        }
      ],
      "risks": [
        "共享加工需明确产权、排产优先级与质量责任，否则容易退化为园区内的一般代工。",
        "海外服务网络投入大，建议先与目标国经销商和第三方服务商轻资产合作。"
      ],
      "leadIndustry": "空压机与新材料",
      "characteristicIndustries": [
        "空压机",
        "稀土新材料",
        "超纤新材料",
        "通用设备"
      ],
      "parks": [
        {
          "id": "xunwu-park-todo",
          "name": "TODO-待核实",
          "level": "TODO-待核实",
          "note": "待以园区名录、政府工作报告或自然资源/发改部门资料核验。",
          "verificationStatus": "TODO-待核实"
        }
      ],
      "parkStatus": "TODO-待核实",
      "representativeEntities": [
        {
          "id": "xunwu-entity-todo",
          "name": "TODO-待核实",
          "role": "代表企业 / 项目 / 关键平台",
          "verificationStatus": "TODO-待核实",
          "sourceId": "public-official-todo"
        }
      ],
      "representativeEntitiesNote": "代表企业待补充；现有材料强调核心部件本地量产与供应链整合。",
      "chainLinks": [
        "空压机核心部件",
        "整机制造",
        "精密加工与检测",
        "稀土/超纤新材料"
      ],
      "fifteenthFive": "打造全国知名空压机产业集群，2027 年规上企业 32 家、营收突破 60 亿元；同时培育稀土新材料、超纤新材料 50 亿级产业。",
      "fifteenthFiveStatus": "研究梳理，待以正式规划原文核验；TODO-待核实",
      "keyMetrics": [
        {
          "id": "gdp",
          "label": "地区生产总值（GDP）",
          "display": "156.44 亿元",
          "value": 156.44,
          "unit": "亿元",
          "scope": "地区生产总值（现价，初步核算）",
          "periodYear": "2024年",
          "sourceId": "official-xunwu-2024",
          "sourceTitle": "寻乌县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "寻乌县人民政府",
          "sourceUrl": "https://www.xunwu.gov.cn/xwxxxgk/xwzd616/202506/41078e5c02ba45b4a4d8d462b6463ba2.shtml",
          "sourcePublishedAt": "2025-06-19",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "按可比价增长7.1%。",
          "originStatus": "官方公报"
        },
        {
          "id": "industrialAddedValue",
          "label": "全部工业增加值",
          "display": "47.53 亿元",
          "value": 47.53,
          "unit": "亿元",
          "scope": "全部工业增加值（现价）",
          "periodYear": "2024年",
          "sourceId": "official-xunwu-2024",
          "sourceTitle": "寻乌县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "寻乌县人民政府",
          "sourceUrl": "https://www.xunwu.gov.cn/xwxxxgk/xwzd616/202506/41078e5c02ba45b4a4d8d462b6463ba2.shtml",
          "sourcePublishedAt": "2025-06-19",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "全部工业增加值47.53亿元，增速9.8%（公报可比价口径）。",
          "originStatus": "官方公报"
        },
        {
          "id": "aboveScaleIndustrialGrowth",
          "label": "规上工业增加值增速",
          "display": "增长 13.2%",
          "value": 13.2,
          "unit": "%",
          "scope": "规模以上工业增加值同比增速（可比价）",
          "periodYear": "2024年",
          "sourceId": "official-xunwu-2024",
          "sourceTitle": "寻乌县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "寻乌县人民政府",
          "sourceUrl": "https://www.xunwu.gov.cn/xwxxxgk/xwzd616/202506/41078e5c02ba45b4a4d8d462b6463ba2.shtml",
          "sourcePublishedAt": "2025-06-19",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "全部工业增加值47.53亿元，增长9.8%；规上工业增加值增长13.2%。",
          "originStatus": "官方公报"
        },
        {
          "id": "scale",
          "label": "规上工业营业收入",
          "display": "125.47 亿元",
          "value": 125.47,
          "unit": "亿元",
          "scope": "规模以上工业企业营业收入（现价）",
          "periodYear": "2024年",
          "sourceId": "official-xunwu-2024",
          "sourceTitle": "寻乌县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "寻乌县人民政府",
          "sourceUrl": "https://www.xunwu.gov.cn/xwxxxgk/xwzd616/202506/41078e5c02ba45b4a4d8d462b6463ba2.shtml",
          "sourcePublishedAt": "2025-06-19",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "originStatus": "官方公报",
          "note": "规上工业营业收入125.47亿元，增长9.3%。"
        },
        {
          "id": "industrialStructure",
          "label": "官方产业结构",
          "display": "19.7 : 35.7 : 44.7",
          "value": [
            19.7,
            35.7,
            44.7
          ],
          "unit": "%",
          "scope": "三次产业结构（GDP占比，%）",
          "periodYear": "2024年",
          "sourceId": "official-xunwu-2024",
          "sourceTitle": "寻乌县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "寻乌县人民政府",
          "sourceUrl": "https://www.xunwu.gov.cn/xwxxxgk/xwzd616/202506/41078e5c02ba45b4a4d8d462b6463ba2.shtml",
          "sourcePublishedAt": "2025-06-19",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "公报口径三次产业结构；并非工业内部行业结构。",
          "structure": null,
          "originStatus": "官方公报"
        },
        {
          "id": "enterpriseCount",
          "label": "规上工业企业数",
          "display": "108 家",
          "value": 108,
          "unit": "家",
          "scope": "年末规模以上工业企业数",
          "periodYear": "2024年",
          "sourceId": "official-xunwu-2024",
          "sourceTitle": "寻乌县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "寻乌县人民政府",
          "sourceUrl": "https://www.xunwu.gov.cn/xwxxxgk/xwzd616/202506/41078e5c02ba45b4a4d8d462b6463ba2.shtml",
          "sourcePublishedAt": "2025-06-19",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "年末规上工业企业108家。",
          "originStatus": "官方公报"
        },
        {
          "id": "parkCount",
          "label": "园区数量",
          "display": "TODO-待核实",
          "value": null,
          "unit": "个",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "尚未取得可追溯的官方数字；不得以编辑推算替代。"
        }
      ],
      "sources": [
        {
          "sourceId": "supplied-material",
          "use": "产业方向、部分企业与量化信号",
          "status": "TODO-待核实"
        },
        {
          "sourceId": "public-official-todo",
          "use": "GDP、规上工业增加值、园区、企业名录、产业结构与年份口径",
          "status": "TODO-待核实"
        },
        {
          "sourceId": "official-xunwu-2024",
          "use": "GDP、产业结构、工业增加值、规上工业增速/营收、企业数与园区",
          "status": "已核验（官方公开资料）",
          "url": "https://www.xunwu.gov.cn/xwxxxgk/xwzd616/202506/41078e5c02ba45b4a4d8d462b6463ba2.shtml",
          "publishedAt": "2025-06-19",
          "periodYear": "2024年"
        }
      ],
      "narrativeEvidence": {
        "sourceId": "supplied-material",
        "verificationStatus": "TODO-待核实",
        "note": "结构化关键指标已按官方公报（2024年）更新并注明口径；区县现状文字中的其他数字仍作为委托材料线索保留，未逐项核验的部分继续标记 TODO-待核实。"
      },
      "mapIndustryIds": [
        "equipment",
        "rareEarth",
        "newMaterials"
      ],
      "mapGeometryMode": "boundary",
      "mapCoordinates": [
        115.659991,
        24.899152
      ]
    },
    {
      "id": "jingkai",
      "order": 7,
      "name": "赣州经开区",
      "shortName": "经开区",
      "code": "JK·07",
      "group": "advanced",
      "role": "工程化中试卡位",
      "title": "电机与高端装备制造",
      "tagline": "把图纸变成可量产产品，是经开区最有条件承接的服务层。",
      "industries": [
        "伺服电机",
        "新能源汽车驱动电机",
        "输配电",
        "智能装备"
      ],
      "coordinate": {
        "x": 55,
        "y": 89,
        "size": 19
      },
      "signals": [
        {
          "value": "核心布局区",
          "label": "电机制造",
          "kind": "material",
          "note": "伺服电机、新能源汽车驱动电机"
        },
        {
          "value": "输配电",
          "label": "控制设备方向",
          "kind": "material",
          "note": "装备制造三年行动方案布局"
        },
        {
          "value": "工程化",
          "label": "编辑定位",
          "kind": "direction",
          "note": "研发—中试—量产分工中的中试与量产层"
        }
      ],
      "baseline": "装备制造业三年行动方案中，赣州经开区在电机制造（伺服电机、新能源汽车驱动电机）、输配电及控制设备等方向是核心布局区之一，与赣县区、章贡区、于都县形成分工。",
      "contradiction": "研发成果与量产之间缺少工程化服务层：检测、标定、可靠性验证与柔性中试若仍由每家企业各自建设，创新速度会被设备利用率和工程师短缺拖慢。",
      "opportunities": [
        {
          "id": "jk-01",
          "name": "驱动控制系统检测与标定",
          "track": "trust",
          "priority": "A",
          "headline": "电驱产品竞争从“能转”走向“控制得准、运行得稳”，标定就是隐形门槛。",
          "why": "伺服电机、新能源汽车驱动电机与控制系统需要台架测试、参数标定、工况模拟和可靠性验证。自建全工况实验室成本高，第三方专业实验室可服务多家企业并随研发项目收费。",
          "payer": "电机与电驱企业、机器人 / 自动化厂商、汽车零部件公司",
          "offer": "台架测试 + 控制参数标定 + 工况模拟 + 失效诊断",
          "model": "台架机时费 + 标定项目费 + 年度研发测试框架",
          "moat": "台架设备、标定算法、测试数据与工程团队",
          "validation": "与 5 家企业确认外送测试清单，先以合作实验室方式获得首批订单。",
          "kpi": "测试排期 · 报告交付周期 · 研发框架续约率",
          "serviceCategories": [
            "testing",
            "rd"
          ],
          "primaryServiceCategory": "testing",
          "previousPriority": "A",
          "priorityRationale": "需求刚性 + 付费方可识别 + 可在 90 天内形成可量化验证",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "lab-testing"
          ],
          "primarySolutionId": "lab-testing"
        },
        {
          "id": "jk-02",
          "name": "电机柔性小批量共享中试线",
          "track": "supply",
          "priority": "C",
          "headline": "让新产品先以几十台、几百台跑通工艺，再决定要不要重资产扩产。",
          "why": "驱动电机、伺服电机的新产品导入需要柔性绕线、装配、测试和小批量试制。共享中试线降低研发团队和中小装备企业的固定资产门槛，也可承接跨区研发成果。",
          "payer": "研发型企业、中小电机厂、高校与成果转化团队",
          "offer": "柔性试制 + 工艺验证 + 小批量代工 + 可靠性评估",
          "model": "开机费 + 小批量加工费 + 中试项目费",
          "moat": "柔性工艺、工程技师、试制数据与质量体系",
          "validation": "锁定 5 个新机型试制项目，跑通从图纸到百台级交付。",
          "kpi": "首批交付周期 · 试制良率 · 产线综合利用 · 转量产率",
          "serviceCategories": [
            "supplyChain",
            "rd",
            "testing"
          ],
          "primaryServiceCategory": "supplyChain",
          "previousPriority": "A",
          "priorityRationale": "依赖政策、重资产、跨界数据或长周期客户教育，先小额验证",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "pilot-shared",
            "aps-equipment"
          ],
          "primarySolutionId": "pilot-shared"
        },
        {
          "id": "jk-03",
          "name": "装备企业数字化工艺与质量管理",
          "track": "digital",
          "priority": "B",
          "headline": "装备制造的数字化，先解决工艺版本、装配追溯与质量闭环。",
          "why": "多品种、小批量装备企业的痛点不是单一排产，而是图纸、工艺、物料、装配与质量数据脱节。垂直化数字工艺包比通用制造软件更贴近实际流程。",
          "payer": "中小装备企业、链主供应商、园区平台",
          "offer": "工艺版本管理 + 装配追溯 + 质量闭环 + 设备数据看板",
          "model": "模块订阅 + 实施服务 + 链主协同平台费",
          "moat": "装备行业模板、现场实施方法、链主供应商入口",
          "validation": "选择 3 家企业做 8 周试点，验证返工和追溯工时下降。",
          "kpi": "返工率 · 追溯耗时 · 上线周期 · 续费率",
          "serviceCategories": [
            "software",
            "consulting"
          ],
          "primaryServiceCategory": "software",
          "previousPriority": "B",
          "priorityRationale": "场景成立，但需要联合试点、资源整合或更长的销售周期",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "aps-equipment",
            "rnd-materials"
          ],
          "primarySolutionId": "aps-equipment"
        }
      ],
      "roadmap": [
        {
          "period": "0–3 个月",
          "title": "确认区内对外服务缺口",
          "text": "盘点电机与装备企业的测试、标定、试制需求，区分高频与低频项目。"
        },
        {
          "period": "3–12 个月",
          "title": "先轻资产跑通首批项目",
          "text": "用合作实验室 + 共享中试线接首批研发项目，再决定是否追加设备。"
        },
        {
          "period": "12–36 个月",
          "title": "连接蓉江与湾区研发",
          "text": "形成“研发在蓉江 / 湾区、中试验证在经开、量产在县区”的服务链。"
        }
      ],
      "risks": [
        "检测与中试都很吃工程师，必须把人才与客户订单一起规划，不能只买设备。",
        "经开区与其他县区存在产业分工边界，需要主动做跨区协同机制，避免重复建设同类实验室。"
      ],
      "leadIndustry": "电机与高端装备制造",
      "characteristicIndustries": [
        "伺服电机",
        "新能源汽车驱动电机",
        "输配电",
        "智能装备"
      ],
      "parks": [
        {
          "id": "jingkai-park-1",
          "name": "深赣共建产业园（凤岗组团）",
          "level": "TODO-待核实",
          "note": "2024年启动合作开发；官方披露启动区约2.73平方公里、规划区约6.05平方公里。",
          "sourceId": "official-jingkai-2024-highlights",
          "verificationStatus": "已核验（官方公开资料）",
          "periodYear": "2024年"
        },
        {
          "id": "jingkai-park-2",
          "name": "赣州综合保税区（启动区毗邻/范围内）",
          "level": "TODO-待核实",
          "note": "官方亮点材料提及启动区位于原赣州综合保税区范围内；园区级别与统计口径待核实。",
          "sourceId": "official-jingkai-2024-highlights",
          "verificationStatus": "已核验（官方公开资料）",
          "periodYear": "2024年"
        }
      ],
      "parkStatus": "园区载体已核验；数量统计口径待核实",
      "representativeEntities": [
        {
          "id": "jingkai-entity-1",
          "name": "富联精密",
          "role": "官方2024年度亮点提及的代表企业",
          "verificationStatus": "已核验（官方公开资料）",
          "sourceId": "official-jingkai-2024-highlights"
        },
        {
          "id": "jingkai-entity-2",
          "name": "孚能科技（赣州）股份有限公司",
          "role": "官方2024年度亮点提及的代表企业",
          "verificationStatus": "已核验（官方公开资料）",
          "sourceId": "official-jingkai-2024-highlights"
        },
        {
          "id": "jingkai-entity-3",
          "name": "江西金力永磁科技股份有限公司",
          "role": "官方2024年度亮点提及的代表企业",
          "verificationStatus": "已核验（官方公开资料）",
          "sourceId": "official-jingkai-2024-highlights"
        },
        {
          "id": "jingkai-entity-4",
          "name": "赣州禾江科技有限公司",
          "role": "官方2024年度亮点提及的代表企业",
          "verificationStatus": "已核验（官方公开资料）",
          "sourceId": "official-jingkai-2024-highlights"
        },
        {
          "id": "jingkai-entity-5",
          "name": "赣州市同兴达电子科技有限公司",
          "role": "官方2024年度亮点提及的代表企业",
          "verificationStatus": "已核验（官方公开资料）",
          "sourceId": "official-jingkai-2024-highlights"
        },
        {
          "id": "jingkai-entity-6",
          "name": "赣州立德电子有限公司",
          "role": "官方2024年度亮点提及的代表企业",
          "verificationStatus": "已核验（官方公开资料）",
          "sourceId": "official-jingkai-2024-highlights"
        }
      ],
      "representativeEntitiesNote": "代表企业来自赣州经开区2024年度“10大亮点”；未据此推断全区企业总数。",
      "chainLinks": [
        "伺服电机",
        "新能源汽车驱动电机",
        "输配电及控制设备",
        "智能装备"
      ],
      "fifteenthFive": "做强伺服电机、新能源汽车驱动电机、输配电及控制设备，强化与赣县、章贡、于都的分工协同。",
      "fifteenthFiveStatus": "研究梳理，待以正式规划原文核验；TODO-待核实",
      "keyMetrics": [
        {
          "id": "gdp",
          "label": "地区生产总值（GDP）",
          "display": "TODO-待核实",
          "value": null,
          "unit": "亿元",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "尚未取得可追溯的官方数字；不得以编辑推算替代。"
        },
        {
          "id": "industrialAddedValue",
          "label": "全部工业增加值",
          "display": "TODO-待核实",
          "value": null,
          "unit": "亿元",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "尚未取得可追溯的官方数字；不得以编辑推算替代。"
        },
        {
          "id": "aboveScaleIndustrialGrowth",
          "label": "规上工业增加值增速",
          "display": "TODO-待核实",
          "value": null,
          "unit": "%",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "TODO-待核实：已检索官方公开页面未披露全区规上工业增加值可比增速。"
        },
        {
          "id": "scale",
          "label": "规上工业营业收入",
          "display": "TODO-待核实",
          "value": null,
          "unit": "亿元",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "尚未取得可追溯的官方数字；不得以编辑推算替代。"
        },
        {
          "id": "industrialStructure",
          "label": "官方产业结构",
          "display": "TODO-待核实",
          "value": null,
          "unit": "%",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "尚未录入官方产值/营收构成；当前页面结构图为示例数据。",
          "structure": null
        },
        {
          "id": "enterpriseCount",
          "label": "规上工业企业数",
          "display": "TODO-待核实",
          "value": null,
          "unit": "亿元",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "尚未取得可追溯的官方数字；不得以编辑推算替代。"
        },
        {
          "id": "parkCount",
          "label": "园区数量",
          "display": "2 个（官方提及）",
          "value": 2,
          "unit": "个",
          "scope": "官方2024年度亮点明确提及的园区/开放载体",
          "periodYear": "2024年",
          "sourceId": "official-jingkai-2024-highlights",
          "sourceTitle": "赣州经开区2024年度“10大亮点”",
          "sourcePublisher": "赣州经济技术开发区管理委员会",
          "sourceUrl": "https://gzjkq.ganzhou.gov.cn/jkqxxgk/c109943/202502/a6df7462c8cd4bac864946bf21f94800.shtml",
          "sourcePublishedAt": "2025-01-27",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "仅计官方材料明确提及的深赣共建产业园（凤岗组团）与赣州综合保税区相关载体，不作为全部园区数量。",
          "originStatus": "官方公开资料"
        }
      ],
      "sources": [
        {
          "sourceId": "supplied-material",
          "use": "产业方向、部分企业与量化信号",
          "status": "TODO-待核实"
        },
        {
          "sourceId": "public-official-todo",
          "use": "GDP、规上工业增加值、园区、企业名录、产业结构与年份口径",
          "status": "TODO-待核实"
        },
        {
          "sourceId": "official-jingkai-2024-highlights",
          "use": "代表企业、园区载体与年度项目进展；不用于推算全区GDP等宏观指标",
          "status": "已核验（官方公开资料）",
          "url": "https://gzjkq.ganzhou.gov.cn/jkqxxgk/c109943/202502/a6df7462c8cd4bac864946bf21f94800.shtml",
          "publishedAt": "2025-01-27",
          "periodYear": "2024年"
        }
      ],
      "narrativeEvidence": {
        "sourceId": "supplied-material",
        "verificationStatus": "TODO-待核实",
        "note": "园区载体与代表企业已按官方2024年度亮点更新；全区GDP、工业增加值、规上营收、企业总数等宏观统计未在已核验官方页面披露，继续标记 TODO-待核实，不以单家企业数据替代全区指标。"
      },
      "mapIndustryIds": [
        "equipment",
        "newEnergy",
        "electronics"
      ],
      "mapGeometryMode": "point",
      "mapCoordinates": [
        114.845,
        25.829
      ]
    },
    {
      "id": "rongjiang",
      "order": 8,
      "name": "蓉江新区",
      "shortName": "蓉江",
      "code": "RJX·08",
      "group": "advanced",
      "role": "跨组团研发服务",
      "title": "研发总部 · 科技服务",
      "tagline": "这里不靠厂房产值，靠研发密度和跨区协同创造服务机会。",
      "industries": [
        "研发总部",
        "工业设计",
        "检验检测",
        "科技服务",
        "数字经济"
      ],
      "coordinate": {
        "x": 63,
        "y": 74,
        "size": 15
      },
      "signals": [
        {
          "value": "城市组团",
          "label": "功能定位",
          "kind": "material",
          "note": "更多承担研发、总部、服务配套"
        },
        {
          "value": "研发—中试—量产",
          "label": "协同链条",
          "kind": "direction",
          "note": "与经开区等制造组团分工"
        },
        {
          "value": "无统计口径",
          "label": "本页不列工业营收",
          "kind": "direction",
          "note": "避免把功能区等同于行政区比较"
        }
      ],
      "baseline": "蓉江新区作为城市组团，更多承担研发、总部、服务配套功能。它的机会不来自大规模厂房，而来自能否把研发机构、工业设计、科技服务与经开区和各县制造场景连接起来。",
      "contradiction": "研发资源与制造场景分处不同组团：实验室里的成果找不到中试线，工厂里的难题找不到研发团队。跨组团协同的组织成本和收益分配，是蓉江最值得做的服务产品。",
      "opportunities": [
        {
          "id": "rjx-01",
          "name": "“研发在蓉江、中试在经开”的跨组团协同运营",
          "track": "supply",
          "priority": "B",
          "headline": "把行政边界上的断点，做成一个可计价的成果转化产品。",
          "why": "蓉江具备研发、总部与服务配套，经开区具备检测、中试与装备制造场景。双方缺少的不是资源清单，而是项目经理、里程碑、知识产权与收益分配机制。",
          "payer": "研发团队、高校院所、经开区企业、园区平台",
          "offer": "技术需求匹配 + 中试项目管理 + 样机验证 + 成果落地与政策申报",
          "model": "项目管理费 + 里程碑服务费 + 转化收益分成",
          "moat": "跨区项目库、工程化伙伴网络、里程碑管理与成功案例",
          "validation": "先跑通 3 个“研发—中试”结对项目，建立一套双方认可的分工与分账机制。",
          "kpi": "项目立项数 · 中试周期 · 融资 / 转产量 · 服务复购",
          "serviceCategories": [
            "consulting",
            "rd",
            "hr"
          ],
          "primaryServiceCategory": "consulting",
          "previousPriority": "A",
          "priorityRationale": "场景成立，但需要联合试点、资源整合或更长的销售周期",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "tech-transfer",
            "pilot-shared",
            "hr-training"
          ],
          "primarySolutionId": "tech-transfer"
        },
        {
          "id": "rjx-02",
          "name": "垂直产业 AI 设计与工业软件服务",
          "track": "digital",
          "priority": "B",
          "headline": "不做通用大模型，做赣州工厂愿意按月付费的垂直设计工具。",
          "why": "家具款式与整装方案、服装花型与版型、PCB 工艺参数都拥有高频、重复、可数据化的设计任务。蓉江可连接研发人才与产业带数据，孵化垂直设计和工业软件产品。",
          "payer": "南康家具企业、于都服装企业、电子与装备厂商",
          "offer": "垂直 AI 设计助手 + 模板库 + 人工专家协同 + 数据服务",
          "model": "SaaS 订阅 + 用量费 + 企业定制项目",
          "moat": "产业带专属数据、工作流嵌入、设计到生产闭环",
          "validation": "只选 1 个产业、1 个高频任务，做 20 家企业付费意愿测试。",
          "kpi": "出图效率 · 方案采纳率 · 付费转化 · 月活续费",
          "serviceCategories": [
            "software",
            "rd"
          ],
          "primaryServiceCategory": "software",
          "previousPriority": "B",
          "priorityRationale": "场景成立，但需要联合试点、资源整合或更长的销售周期",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "design-cloud",
            "model-ops",
            "data-annotation"
          ],
          "primarySolutionId": "design-cloud"
        },
        {
          "id": "rjx-03",
          "name": "技术经理人与概念验证服务",
          "track": "rd",
          "priority": "C",
          "headline": "帮实验室成果找到第一位产业客户，比再做一场路演更重要。",
          "why": "大量科研项目缺应用场景、商业验证与首笔订单。技术经理人把企业需求拆解、技术筛选、样机试点和采购路径组织起来，可按项目收费并逐步形成成果池。",
          "payer": "高校院所、研发团队、寻求技术升级的企业、园区平台",
          "offer": "需求挖掘 + 技术尽调 + 概念验证设计 + 首单撮合 + 政策申报",
          "model": "顾问费 + 项目里程碑费 + 成功佣金",
          "moat": "技术与企业需求数据库、专家网络、转化案例",
          "validation": "访谈 30 家企业形成需求清单，推动 5 个概念验证项目立项。",
          "kpi": "有效需求数 · 验证立项数 · 首笔订单转化 · 项目周期",
          "serviceCategories": [
            "consulting",
            "rd",
            "finance",
            "hr"
          ],
          "primaryServiceCategory": "consulting",
          "previousPriority": "B",
          "priorityRationale": "依赖政策、重资产、跨界数据或长周期客户教育，先小额验证",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "tech-transfer",
            "hr-training",
            "supply-fin"
          ],
          "primarySolutionId": "tech-transfer"
        }
      ],
      "roadmap": [
        {
          "period": "0–3 个月",
          "title": "建立跨区资源与需求台账",
          "text": "把蓉江研发服务能力与经开区、南康、于都的企业问题做成双向清单。"
        },
        {
          "period": "3–12 个月",
          "title": "跑通三个协同样板",
          "text": "完成 3 个研发—中试结对项目，形成一个垂直 AI 设计付费试点。"
        },
        {
          "period": "12–36 个月",
          "title": "从项目制走向网络运营",
          "text": "沉淀技术经理人、工程化伙伴与产业数据，成为全市创新网络的服务层。"
        }
      ],
      "risks": [
        "蓉江不应照搬行政区考核工业项目，否则会偏离研发与服务配套的功能优势。",
        "跨区协同若只签框架协议、不设共同里程碑和分账规则，很难形成真实商业闭环。"
      ],
      "leadIndustry": "研发总部与科技服务",
      "characteristicIndustries": [
        "研发总部",
        "工业设计",
        "检验检测",
        "科技服务",
        "数字经济"
      ],
      "parks": [
        {
          "id": "rongjiang-park-todo",
          "name": "TODO-待核实",
          "level": "TODO-待核实",
          "note": "待以园区名录、政府工作报告或自然资源/发改部门资料核验。",
          "verificationStatus": "TODO-待核实"
        }
      ],
      "parkStatus": "TODO-待核实",
      "representativeEntities": [
        {
          "id": "rongjiang-entity-todo",
          "name": "TODO-待核实",
          "role": "代表企业 / 项目 / 关键平台",
          "verificationStatus": "TODO-待核实",
          "sourceId": "public-official-todo"
        }
      ],
      "representativeEntitiesNote": "无同口径工业企业统计；代表研发与服务主体待补充。",
      "chainLinks": [
        "研发总部",
        "工业设计",
        "科技服务",
        "成果转化与中试协同"
      ],
      "fifteenthFive": "承担研发、总部与服务配套功能，强化与经开区等制造组团的“研发—中试—量产”协同。",
      "fifteenthFiveStatus": "研究梳理，待以正式规划原文核验；TODO-待核实",
      "keyMetrics": [
        {
          "id": "gdp",
          "label": "地区生产总值（GDP）",
          "display": "107 亿元",
          "value": 107,
          "unit": "亿元",
          "scope": "地区生产总值（现价，初步核算）",
          "periodYear": "2025年",
          "sourceId": "official-rongjiang-2025",
          "sourceTitle": "赣州蓉江新区2025年主要经济指标数据",
          "sourcePublisher": "蓉江新区人民政府",
          "sourceUrl": "https://rjxq.ganzhou.gov.cn/rjxqxxgk/tjxx/202604/56eabad49c67498dadbe6299dd9e4edd.shtml",
          "sourcePublishedAt": "2026-04-02",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "2025年主要经济指标表：GDP 107亿元，增速6%。",
          "originStatus": "官方公报"
        },
        {
          "id": "industrialAddedValue",
          "label": "全部工业增加值",
          "display": "TODO-待核实",
          "value": null,
          "unit": "亿元",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "TODO-待核实：公报未披露全部工业增加值绝对额。"
        },
        {
          "id": "aboveScaleIndustrialGrowth",
          "label": "规上工业增加值增速",
          "display": "TODO-待核实",
          "value": null,
          "unit": "%",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "TODO-待核实：公报未披露规上工业增加值增速。"
        },
        {
          "id": "scale",
          "label": "规上工业营业收入",
          "display": "TODO-待核实",
          "value": null,
          "unit": "亿元",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "尚未取得可追溯的官方数字；不得以编辑推算替代。"
        },
        {
          "id": "industrialStructure",
          "label": "官方产业结构",
          "display": "TODO-待核实",
          "value": null,
          "unit": "%",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "尚未录入官方产值/营收构成；当前页面结构图为示例数据。",
          "structure": null
        },
        {
          "id": "enterpriseCount",
          "label": "规上工业企业数",
          "display": "TODO-待核实",
          "value": null,
          "unit": "亿元",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "尚未取得可追溯的官方数字；不得以编辑推算替代。"
        },
        {
          "id": "parkCount",
          "label": "园区数量",
          "display": "TODO-待核实",
          "value": null,
          "unit": "个",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "尚未取得可追溯的官方数字；不得以编辑推算替代。"
        }
      ],
      "sources": [
        {
          "sourceId": "supplied-material",
          "use": "产业方向、部分企业与量化信号",
          "status": "TODO-待核实"
        },
        {
          "sourceId": "public-official-todo",
          "use": "GDP、规上工业增加值、园区、企业名录、产业结构与年份口径",
          "status": "TODO-待核实"
        },
        {
          "sourceId": "official-rongjiang-2025",
          "use": "GDP、产业结构、工业增加值、规上工业增速/营收、企业数与园区",
          "status": "已核验（官方公开资料）",
          "url": "https://rjxq.ganzhou.gov.cn/rjxqxxgk/tjxx/202604/56eabad49c67498dadbe6299dd9e4edd.shtml",
          "publishedAt": "2026-04-02",
          "periodYear": "2025年"
        }
      ],
      "narrativeEvidence": {
        "sourceId": "supplied-material",
        "verificationStatus": "TODO-待核实",
        "note": "结构化关键指标已按官方公报（2025年）更新并注明口径；区县现状文字中的其他数字仍作为委托材料线索保留，未逐项核验的部分继续标记 TODO-待核实。"
      },
      "mapIndustryIds": [
        "equipment",
        "electronics"
      ],
      "mapGeometryMode": "point",
      "mapCoordinates": [
        114.891,
        25.782
      ]
    },
    {
      "id": "ganxian",
      "order": 9,
      "name": "赣县区",
      "shortName": "赣县",
      "code": "GX·09",
      "group": "materials",
      "role": "高客单专业深耕",
      "title": "稀土与钨新材料 · 中国稀金谷",
      "tagline": "单价最高、周期最长，也最难被替代。先拿到链主信任，再扩到全链。",
      "industries": [
        "稀土新材料",
        "钨新材料",
        "永磁电机",
        "稀金装备"
      ],
      "coordinate": {
        "x": 40,
        "y": 94,
        "size": 24
      },
      "signals": [
        {
          "value": "77%",
          "label": "稀金产业集聚度",
          "kind": "material",
          "note": "据委托材料"
        },
        {
          "value": "国家级",
          "label": "先进制造业集群",
          "kind": "material",
          "note": "稀土新材料及应用；全市唯一国家级创新型产业集群"
        },
        {
          "value": "6 + 8",
          "label": "龙头产业项目",
          "kind": "material",
          "note": "中国稀土集团 6 个、江钨集团 8 个，据委托材料"
        }
      ],
      "baseline": "赣县稀金产业集聚度达 77%，稀土新材料及应用集群是国家先进制造业集群、全市唯一的国家级创新型产业集群，钨新材料及应用集群为省级集群。已落地中国稀土集团 6 个产业化项目、江钨集团 8 个生产制造项目，目标打造具有全球影响力的稀土新材料产业集聚区。",
      "contradiction": "国家级平台与龙头项目已经就位，但中小企业的市场化检测、工艺放大与合规追溯仍缺便捷供给。壁垒高意味着客单价高，也意味着资质、人才和验证周期更长。",
      "opportunities": [
        {
          "id": "gx-01",
          "name": "稀土 / 钨材料成分分析与性能检测",
          "track": "trust",
          "priority": "A",
          "headline": "围绕中小材料企业做国家平台之外的“市场化、快响应”检测层。",
          "why": "国家钨与稀土产业计量测试中心已在赣州布局，但市场化、面向中小企业的第三方检测仍有空间。材料企业需要更快排期、更贴近工艺的诊断，以及可进入下游客户体系的报告。",
          "payer": "稀土与钨材料企业、磁材与合金厂、下游电机与装备客户",
          "offer": "成分与纯度分析 + 物理性能测试 + 工艺诊断 + 客户认证支持",
          "model": "单次检测费 + 年度研发测试包 + 联合实验室运营费",
          "moat": "资质、标准物质与方法库、工艺诊断专家、链主认可",
          "validation": "盘点 20 家中小企业外送检测项目，与国家平台形成差异化服务清单。",
          "kpi": "排期时长 · 年度框架数 · 复购率 · 链主采信项目",
          "serviceCategories": [
            "testing"
          ],
          "primaryServiceCategory": "testing",
          "previousPriority": "A",
          "priorityRationale": "需求刚性 + 付费方可识别 + 可在 90 天内形成可量化验证",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "lab-testing"
          ],
          "primarySolutionId": "lab-testing"
        },
        {
          "id": "gx-02",
          "name": "新材料中试熟化与工艺放大",
          "track": "trust",
          "priority": "A",
          "headline": "从实验室配方到稳定量产，是最贵也最难外包的一段。",
          "why": "稀金新材料对纯度、粒度、相结构、批次稳定性极敏感，中试放大往往决定项目生死。链主与创新团队需要可共享的工程化团队、设备与标准操作规程，按里程碑付费意愿强。",
          "payer": "新材料创新企业、高校院所、链主研发部门、产业基金被投企业",
          "offer": "工艺可行性验证 + 中试放大 + 批次稳定性评估 + 量产导入",
          "model": "里程碑研发费 + 机时 / 设备费 + 成果转化分成",
          "moat": "工程化团队、工艺包、设备、失败数据库与链主验证通道",
          "validation": "锁定 3 个有明确量产需求的中试项目，优先用现有平台做联合交付。",
          "kpi": "中试良率 · 批次稳定性 · 放大周期 · 转量产项目数",
          "serviceCategories": [
            "rd",
            "testing"
          ],
          "primaryServiceCategory": "rd",
          "previousPriority": "A",
          "priorityRationale": "需求刚性 + 付费方可识别 + 可在 90 天内形成可量化验证",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "pilot-shared",
            "rnd-materials",
            "lab-testing"
          ],
          "primarySolutionId": "pilot-shared"
        },
        {
          "id": "gx-03",
          "name": "稀金材料供应链追溯与合规服务",
          "track": "supply",
          "priority": "B",
          "headline": "下游越来越需要证明“这批材料从哪里来、经历了什么”，合规就是订单能力。",
          "why": "稀土、钨等关键材料面对供应链尽职调查、质量追溯、环保与碳足迹要求。将批次质量、供应商、工艺与能耗数据变成可审计档案，可降低链主审核成本并支撑出口。",
          "payer": "链主企业、出口型材料厂、下游汽车与装备客户",
          "offer": "批次级质量追溯 + 供应商档案 + 碳足迹核算 + 合规报告",
          "model": "平台订阅 + 审核项目费 + 链主推广服务费",
          "moat": "链主标准、材料工艺知识、审核与数据集成能力",
          "validation": "选 1 类材料、5 家供应商跑通批次追溯与一份合规报告。",
          "kpi": "溯源覆盖率 · 审核工时下降 · 客户采信率",
          "serviceCategories": [
            "legal",
            "supplyChain",
            "software"
          ],
          "primaryServiceCategory": "legal",
          "previousPriority": "B",
          "priorityRationale": "场景成立，但需要联合试点、资源整合或更长的销售周期",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "compliance-trace",
            "supply-collab"
          ],
          "primarySolutionId": "compliance-trace"
        }
      ],
      "roadmap": [
        {
          "period": "0–5 个月",
          "title": "用联合实验室借船出海",
          "text": "与国家平台、链主和高校共建检测 / 中试项目，先拿订单再扩设备。"
        },
        {
          "period": "5–15 个月",
          "title": "形成可复制的工艺包",
          "text": "在 3 类材料上沉淀检测、放大与质量控制 SOP，建立年度框架客户。"
        },
        {
          "period": "15–36 个月",
          "title": "从稀金谷走向全国节点",
          "text": "把资质、数据与工艺包做成品牌，服务全国稀土钨材料创新企业。"
        }
      ],
      "risks": [
        "重资产、强资质、长周期，不能用短周期现金流项目标准要求；需引入链主或产业基金共担早期投入。",
        "与国家级平台应是互补而非同质竞争，重点在市场响应、工艺诊断和中小客户服务。"
      ],
      "leadIndustry": "稀土与钨新材料",
      "characteristicIndustries": [
        "稀土新材料",
        "钨新材料",
        "永磁电机",
        "稀金装备"
      ],
      "parks": [
        {
          "id": "ganxian-park-todo",
          "name": "TODO-待核实",
          "level": "TODO-待核实",
          "note": "待以园区名录、政府工作报告或自然资源/发改部门资料核验。",
          "verificationStatus": "TODO-待核实"
        }
      ],
      "parkStatus": "TODO-待核实",
      "representativeEntities": [
        {
          "id": "ganxian-entity-1",
          "name": "中国稀土集团（已落地产业化项目）",
          "role": "代表企业/集团（据委托材料）",
          "verificationStatus": "TODO-待核实",
          "sourceId": "supplied-material"
        },
        {
          "id": "ganxian-entity-2",
          "name": "江钨集团（已落地生产制造项目）",
          "role": "代表企业/集团（据委托材料）",
          "verificationStatus": "TODO-待核实",
          "sourceId": "supplied-material"
        }
      ],
      "representativeEntitiesNote": "企业/集团名称来自委托材料，具体主体与项目口径待核验。",
      "chainLinks": [
        "稀土新材料",
        "钨新材料",
        "永磁电机",
        "稀金装备"
      ],
      "fifteenthFive": "打造具有全球影响力的稀土新材料产业集聚区，推动稀土、钨向高端材料与应用端延伸。",
      "fifteenthFiveStatus": "研究梳理，待以正式规划原文核验；TODO-待核实",
      "keyMetrics": [
        {
          "id": "gdp",
          "label": "地区生产总值（GDP）",
          "display": "292.56 亿元",
          "value": 292.56,
          "unit": "亿元",
          "scope": "地区生产总值（现价，初步核算）",
          "periodYear": "2024年",
          "sourceId": "official-ganxian-2024",
          "sourceTitle": "赣县区2024年国民经济和社会发展统计公报",
          "sourcePublisher": "赣县区人民政府",
          "sourceUrl": "https://www.ganxian.gov.cn/gxqxxgk/tjgb/202504/ad1797ad05f549ec962205ba770a64c4.shtml",
          "sourcePublishedAt": "2025-04-14",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "按不变价增长6.5%。",
          "originStatus": "官方公报"
        },
        {
          "id": "industrialAddedValue",
          "label": "全部工业增加值",
          "display": "TODO-待核实",
          "value": null,
          "unit": "亿元",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "公报披露规上工业增加值增长18.1%，未披露全部工业增加值绝对额。"
        },
        {
          "id": "aboveScaleIndustrialGrowth",
          "label": "规上工业增加值增速",
          "display": "增长 18.1%",
          "value": 18.1,
          "unit": "%",
          "scope": "规模以上工业增加值同比增速（可比价）",
          "periodYear": "2024年",
          "sourceId": "official-ganxian-2024",
          "sourceTitle": "赣县区2024年国民经济和社会发展统计公报",
          "sourcePublisher": "赣县区人民政府",
          "sourceUrl": "https://www.ganxian.gov.cn/gxqxxgk/tjgb/202504/ad1797ad05f549ec962205ba770a64c4.shtml",
          "sourcePublishedAt": "2025-04-14",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "公报披露规上工业增加值增长18.1%，未披露全部工业增加值绝对额。",
          "originStatus": "官方公报"
        },
        {
          "id": "scale",
          "label": "规上工业营业收入",
          "display": "TODO-待核实",
          "value": null,
          "unit": "亿元",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "尚未取得可追溯的官方数字；不得以编辑推算替代。"
        },
        {
          "id": "industrialStructure",
          "label": "官方产业结构",
          "display": "9.62 : 40.04 : 50.34",
          "value": [
            9.62,
            40.04,
            50.34
          ],
          "unit": "%",
          "scope": "三次产业结构（GDP占比，%）",
          "periodYear": "2024年",
          "sourceId": "official-ganxian-2024",
          "sourceTitle": "赣县区2024年国民经济和社会发展统计公报",
          "sourcePublisher": "赣县区人民政府",
          "sourceUrl": "https://www.ganxian.gov.cn/gxqxxgk/tjgb/202504/ad1797ad05f549ec962205ba770a64c4.shtml",
          "sourcePublishedAt": "2025-04-14",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "公报口径三次产业结构；并非工业内部行业结构。",
          "structure": null,
          "originStatus": "官方公报"
        },
        {
          "id": "enterpriseCount",
          "label": "规上工业企业数",
          "display": "TODO-待核实",
          "value": null,
          "unit": "亿元",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "尚未取得可追溯的官方数字；不得以编辑推算替代。"
        },
        {
          "id": "parkCount",
          "label": "园区数量",
          "display": "TODO-待核实",
          "value": null,
          "unit": "个",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "尚未取得可追溯的官方数字；不得以编辑推算替代。"
        }
      ],
      "sources": [
        {
          "sourceId": "supplied-material",
          "use": "产业方向、部分企业与量化信号",
          "status": "TODO-待核实"
        },
        {
          "sourceId": "public-official-todo",
          "use": "GDP、规上工业增加值、园区、企业名录、产业结构与年份口径",
          "status": "TODO-待核实"
        },
        {
          "sourceId": "official-ganxian-2024",
          "use": "GDP、产业结构、工业增加值、规上工业增速/营收、企业数与园区",
          "status": "已核验（官方公开资料）",
          "url": "https://www.ganxian.gov.cn/gxqxxgk/tjgb/202504/ad1797ad05f549ec962205ba770a64c4.shtml",
          "publishedAt": "2025-04-14",
          "periodYear": "2024年"
        }
      ],
      "narrativeEvidence": {
        "sourceId": "supplied-material",
        "verificationStatus": "TODO-待核实",
        "note": "结构化关键指标已按官方公报（2024年）更新并注明口径；区县现状文字中的其他数字仍作为委托材料线索保留，未逐项核验的部分继续标记 TODO-待核实。"
      },
      "mapIndustryIds": [
        "rareEarth",
        "equipment",
        "newEnergy"
      ],
      "mapGeometryMode": "boundary",
      "mapCoordinates": [
        115.066147,
        25.895865
      ]
    },
    {
      "id": "zhanggong",
      "order": 10,
      "name": "章贡区",
      "shortName": "章贡",
      "code": "ZG·10",
      "group": "materials",
      "role": "平台产品化运营",
      "title": "生物医药 · 大健康",
      "tagline": "稀缺的不是再建一个平台，而是把平台能力变成可报价、可交付的合同。",
      "industries": [
        "创新药",
        "高端医疗器械",
        "精准医学",
        "大健康"
      ],
      "coordinate": {
        "x": 36,
        "y": 92,
        "size": 21
      },
      "signals": [
        {
          "value": "全国重点实验室",
          "label": "新药创制",
          "kind": "material",
          "note": "据委托材料"
        },
        {
          "value": "概念验证 + 精准医学",
          "label": "省级平台",
          "kind": "material",
          "note": "省创新药物概念验证中心、江西精准医学中心等"
        },
        {
          "value": "研发—中试—生产",
          "label": "一体化外包链",
          "kind": "material",
          "note": "十五五方向"
        }
      ],
      "baseline": "章贡生物医药的核心优势在平台：新药创制全国重点实验室、赣南创新与转化医学研究院、江西省创新药物概念验证中心、江西精准医学中心等。“十五五”方向是构建“研发—中试—生产”一体化外包服务链，推动医疗器械与电子信息、AI 融合，培育智慧医疗器械。",
      "contradiction": "平台已经建成，但中小 Biotech 需要的不是“来使用一台设备”，而是按明确周期、里程碑和合规标准交付的合同服务。平台运营效率与对外开放程度，就是服务商的切入点。",
      "opportunities": [
        {
          "id": "zg-01",
          "name": "概念验证与合同化中试外包",
          "track": "rd",
          "priority": "A",
          "headline": "把“概念验证中心”从公共平台语言，翻译成 Biotech 听得懂的合同语言。",
          "why": "章贡已有概念验证中心，但面向中小 Biotech 的市场化、合同化中试服务仍稀缺。创新团队需要明确交付物、周期、费用与失败退出机制，才能把项目放心外包。",
          "payer": "中小 Biotech、科研转化团队、药企外部创新部门、产业基金被投企业",
          "offer": "概念验证设计 + 药学研究 + 小试 / 中试 + 里程碑报告",
          "model": "项目制服务费 + 里程碑付款 + 成功分成 / 权益",
          "moat": "平台设备、科学家与项目经理、监管经验、转化案例",
          "validation": "选 5 个早期项目，把服务拆成可报价的里程碑产品，至少签下 2 个。",
          "kpi": "项目立项数 · 里程碑达成率 · 单项目客单 · 后续订单",
          "serviceCategories": [
            "rd",
            "testing",
            "consulting"
          ],
          "primaryServiceCategory": "rd",
          "previousPriority": "A",
          "priorityRationale": "需求刚性 + 付费方可识别 + 可在 90 天内形成可量化验证",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "rnd-biomed",
            "pilot-shared"
          ],
          "primarySolutionId": "rnd-biomed"
        },
        {
          "id": "zg-02",
          "name": "医疗器械注册与合规咨询",
          "track": "trust",
          "priority": "A",
          "headline": "注册人制度释放了研发型企业，也释放了第三方注册与质量体系需求。",
          "why": "大量研发型企业有技术、缺注册路径、临床评价与质量体系能力。医疗器械注册周期长、容错低，企业愿意为确定性付费，并可延伸至体系辅导、检测与代生产撮合。",
          "payer": "医疗器械研发企业、智慧医疗器械团队、受托生产企业",
          "offer": "注册策略 + 注册资料 + 质量体系 + 检测与临床资源协同",
          "model": "年度顾问费 + 单证项目费 + 体系维护费",
          "moat": "审评经验、法规数据库、检测临床资源与成功案例",
          "validation": "访谈 15 家器械企业，做成 2 类高频产品的注册路径与报价包。",
          "kpi": "受理周期 · 一次发补通过率 · 转取证率 · 续约率",
          "serviceCategories": [
            "legal",
            "consulting"
          ],
          "primaryServiceCategory": "legal",
          "previousPriority": "A",
          "priorityRationale": "需求刚性 + 付费方可识别 + 可在 90 天内形成可量化验证",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "regulatory-med",
            "compliance-trace"
          ],
          "primarySolutionId": "regulatory-med"
        },
        {
          "id": "zg-03",
          "name": "临床前动物模型与药效评价",
          "track": "rd",
          "priority": "B",
          "headline": "做创新药与智慧器械都绕不开的验证环节，把稀缺实验资源变成可预约服务。",
          "why": "药效、安全性、疾病模型和器械有效性评价是研发刚需，自建动物房与模型团队成本高、合规要求严。与研究院、医院和实验动物机构合作，可形成标准化、按项目交付的服务。",
          "payer": "创新药企业、医疗器械公司、高校与临床研究团队",
          "offer": "模型定制 + 药效评价 + 器械有效性验证 + 数据报告",
          "model": "单项目服务费 + 年度研发框架 + 联合课题",
          "moat": "模型资源、实验资质、疾病领域专家与数据积累",
          "validation": "先与 1 家实验动物平台签约合作，确定 3 类可对外报价的标准模型。",
          "kpi": "项目交付周期 · 模型成功率 · 框架客户数 · 数据复购",
          "serviceCategories": [
            "rd",
            "testing"
          ],
          "primaryServiceCategory": "rd",
          "previousPriority": "B",
          "priorityRationale": "场景成立，但需要联合试点、资源整合或更长的销售周期",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "rnd-biomed",
            "lab-testing"
          ],
          "primarySolutionId": "rnd-biomed"
        }
      ],
      "roadmap": [
        {
          "period": "0–4 个月",
          "title": "把平台能力产品化",
          "text": "盘点现有设备与专家，把对外服务拆成 5 个有价格、周期和交付物的产品。"
        },
        {
          "period": "4–12 个月",
          "title": "用里程碑合同拿首批客户",
          "text": "聚焦概念验证、器械注册与动物模型，签下首批外部付费项目。"
        },
        {
          "period": "12–36 个月",
          "title": "形成一体化外包链",
          "text": "打通验证、中试、注册与生产撮合，沉淀跨区域 Biotech 客户池。"
        }
      ],
      "risks": [
        "公共平台团队若缺少对外销售、项目管理和商业分账机制，服务会停留在零散委托。",
        "生物医药交付周期长，需把里程碑、数据归属、失败责任和后续知识产权写清，避免合同纠纷。"
      ],
      "leadIndustry": "生物医药与大健康",
      "characteristicIndustries": [
        "创新药",
        "高端医疗器械",
        "精准医学",
        "大健康"
      ],
      "parks": [
        {
          "id": "zhanggong-park-todo",
          "name": "TODO-待核实",
          "level": "TODO-待核实",
          "note": "待以园区名录、政府工作报告或自然资源/发改部门资料核验。",
          "verificationStatus": "TODO-待核实"
        }
      ],
      "parkStatus": "TODO-待核实",
      "representativeEntities": [
        {
          "id": "zhanggong-entity-todo",
          "name": "TODO-待核实",
          "role": "代表企业 / 项目 / 关键平台",
          "verificationStatus": "TODO-待核实",
          "sourceId": "public-official-todo"
        }
      ],
      "representativeEntitiesNote": "代表企业待补充；现有材料明确提及创新平台与研发机构。",
      "chainLinks": [
        "新药创制全国重点实验室",
        "赣南创新与转化医学研究院",
        "江西省创新药物概念验证中心",
        "江西精准医学中心"
      ],
      "fifteenthFive": "构建“研发—中试—生产”一体化外包服务链，推动医疗器械与电子信息、AI 融合，培育智慧医疗器械。",
      "fifteenthFiveStatus": "研究梳理，待以正式规划原文核验；TODO-待核实",
      "keyMetrics": [
        {
          "id": "gdp",
          "label": "地区生产总值（GDP）",
          "display": "740.62 亿元",
          "value": 740.62,
          "unit": "亿元",
          "scope": "地区生产总值（现价，初步核算）",
          "periodYear": "2024年",
          "sourceId": "official-zhanggong-2024",
          "sourceTitle": "2024年章贡区国民经济和社会发展统计公报",
          "sourcePublisher": "章贡区人民政府",
          "sourceUrl": "https://www.zgq.gov.cn/zgqxxgk/c108380/202506/1819caf284d248d88e9f4835a7b03f4d.shtml",
          "sourcePublishedAt": "2025-05-30",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "初步核算，按可比价增长6.6%。",
          "originStatus": "官方公报"
        },
        {
          "id": "industrialAddedValue",
          "label": "全部工业增加值",
          "display": "TODO-待核实",
          "value": null,
          "unit": "亿元",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "TODO-待核实：公报未披露全部工业增加值绝对额。"
        },
        {
          "id": "aboveScaleIndustrialGrowth",
          "label": "规上工业增加值增速",
          "display": "TODO-待核实",
          "value": null,
          "unit": "%",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "TODO-待核实：公报未披露规上工业增加值增速。"
        },
        {
          "id": "scale",
          "label": "规上工业营业收入",
          "display": "TODO-待核实",
          "value": null,
          "unit": "亿元",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "尚未取得可追溯的官方数字；不得以编辑推算替代。"
        },
        {
          "id": "industrialStructure",
          "label": "官方产业结构",
          "display": "0.6 : 32.2 : 67.2",
          "value": [
            0.6,
            32.2,
            67.2
          ],
          "unit": "%",
          "scope": "三次产业结构（GDP占比，%）",
          "periodYear": "2024年",
          "sourceId": "official-zhanggong-2024",
          "sourceTitle": "2024年章贡区国民经济和社会发展统计公报",
          "sourcePublisher": "章贡区人民政府",
          "sourceUrl": "https://www.zgq.gov.cn/zgqxxgk/c108380/202506/1819caf284d248d88e9f4835a7b03f4d.shtml",
          "sourcePublishedAt": "2025-05-30",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "公报口径三次产业结构；并非工业内部行业结构。",
          "structure": null,
          "originStatus": "官方公报"
        },
        {
          "id": "enterpriseCount",
          "label": "规上工业企业数",
          "display": "TODO-待核实",
          "value": null,
          "unit": "亿元",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "尚未取得可追溯的官方数字；不得以编辑推算替代。"
        },
        {
          "id": "parkCount",
          "label": "园区数量",
          "display": "TODO-待核实",
          "value": null,
          "unit": "个",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "尚未取得可追溯的官方数字；不得以编辑推算替代。"
        }
      ],
      "sources": [
        {
          "sourceId": "supplied-material",
          "use": "产业方向、部分企业与量化信号",
          "status": "TODO-待核实"
        },
        {
          "sourceId": "public-official-todo",
          "use": "GDP、规上工业增加值、园区、企业名录、产业结构与年份口径",
          "status": "TODO-待核实"
        },
        {
          "sourceId": "official-zhanggong-2024",
          "use": "GDP、产业结构、工业增加值、规上工业增速/营收、企业数与园区",
          "status": "已核验（官方公开资料）",
          "url": "https://www.zgq.gov.cn/zgqxxgk/c108380/202506/1819caf284d248d88e9f4835a7b03f4d.shtml",
          "publishedAt": "2025-05-30",
          "periodYear": "2024年"
        }
      ],
      "narrativeEvidence": {
        "sourceId": "supplied-material",
        "verificationStatus": "TODO-待核实",
        "note": "结构化关键指标已按官方公报（2024年）更新并注明口径；区县现状文字中的其他数字仍作为委托材料线索保留，未逐项核验的部分继续标记 TODO-待核实。"
      },
      "mapIndustryIds": [
        "biomed"
      ],
      "mapGeometryMode": "boundary",
      "mapCoordinates": [
        114.919866,
        25.814665
      ]
    },
    {
      "id": "dayu",
      "order": 11,
      "name": "大余县",
      "shortName": "大余",
      "code": "DY·11",
      "group": "specialty",
      "role": "资源型信任节点",
      "title": "钨及有色金属精深加工",
      "tagline": "资源型县首先卖的是可信度：检测、碳足迹与环保记录决定交易价格。",
      "industries": [
        "钨及有色金属",
        "新材料",
        "资源综合利用",
        "绿色食品"
      ],
      "coordinate": {
        "x": 63,
        "y": 82,
        "size": 18
      },
      "signals": [
        {
          "value": "钨及有色金属",
          "label": "核心底盘",
          "kind": "direction",
          "note": "产业方向初筛 · 历史资源型工业基础"
        },
        {
          "value": "精深加工",
          "label": "升级方向",
          "kind": "direction",
          "note": "从资源开采向材料与制品延伸"
        },
        {
          "value": "绿色食品",
          "label": "特色配套",
          "kind": "direction",
          "note": "县域特色产业补充"
        }
      ],
      "baseline": "大余具备鲜明的有色金属资源型工业底色，制造业升级主线是从钨及有色金属的开采、冶炼向精深加工、新材料与资源综合利用延伸，并配套发展绿色食品等特色产业。",
      "contradiction": "资源型工业的核心难题不是“有没有矿”，而是品位、质量、环保与碳数据能否被交易对手、金融机构和下游客户相信；一次检测与一条可信记录，直接连接价格与融资。",
      "opportunities": [
        {
          "id": "dy-01",
          "name": "矿产品品位检测与贸易结算服务",
          "track": "trust",
          "priority": "A",
          "headline": "在矿产品交易里，检测报告就是定价权。",
          "why": "钨、有色金属及矿产品的品位、杂质与水分直接影响交易价格。中小企业自建完整实验室不经济，独立、快速、可追溯的取样与检测服务能降低争议与结算成本。",
          "payer": "矿产品加工与贸易企业、下游冶炼厂、园区平台、金融机构",
          "offer": "规范取样 + 品位与杂质检测 + 留样追溯 + 结算争议复检",
          "model": "批次检测费 + 驻场取样服务费 + 年度框架",
          "moat": "资质、取样公信力、数据库与争议处理经验",
          "validation": "签约 10 家高频交易企业，明确检测项目、时效与采信规则。",
          "kpi": "批次检测量 · 报告时效 · 争议复检率 · 框架续签",
          "serviceCategories": [
            "testing",
            "finance"
          ],
          "primaryServiceCategory": "testing",
          "previousPriority": "A",
          "priorityRationale": "需求刚性 + 付费方可识别 + 可在 90 天内形成可量化验证",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "lab-testing",
            "supply-fin"
          ],
          "primarySolutionId": "lab-testing"
        },
        {
          "id": "dy-02",
          "name": "绿色矿山与产品碳足迹核算",
          "track": "trust",
          "priority": "B",
          "headline": "把环保与碳数据从“迎检材料”变成进入下游供应链的经营资产。",
          "why": "绿色矿山、清洁生产与下游客户碳足迹要求持续加码。县域企业普遍缺少专职团队，可将诊断、数据核算、整改项目管理与复核辅导打包为年度服务。",
          "payer": "矿山与冶炼企业、材料加工厂、园区平台、下游链主",
          "offer": "绿色矿山诊断 + 碳足迹核算 + 清洁生产整改 + 年度数据维护",
          "model": "诊断项目费 + 年度顾问费 + 供应链碳数据服务费",
          "moat": "行业方法学、审核经验、数据模板与专家网络",
          "validation": "为 5 家企业完成碳足迹或绿色矿山差距诊断，选 1 个产品做全周期核算。",
          "kpi": "核算交付周期 · 客户整改完成率 · 年度续约率",
          "serviceCategories": [
            "green",
            "consulting",
            "legal"
          ],
          "primaryServiceCategory": "green",
          "previousPriority": "B",
          "priorityRationale": "场景成立，但需要联合试点、资源整合或更长的销售周期",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "compliance-trace",
            "energy-ai"
          ],
          "primarySolutionId": "compliance-trace"
        },
        {
          "id": "dy-03",
          "name": "有色金属企业安全环保数字化托管",
          "track": "digital",
          "priority": "C",
          "headline": "把分散的巡检、排放、能耗与隐患闭环，变成园区级可视化运营。",
          "why": "资源加工企业安全环保风险点多，靠纸质台账和人工巡检难以持续。轻量传感器、移动巡检、隐患闭环与园区驾驶舱结合，可降低合规成本并提升应急响应。",
          "payer": "有色金属与材料企业、工业园区、安全环保服务商",
          "offer": "风险点数字化 + 移动巡检 + 排放能耗监测 + 隐患闭环",
          "model": "SaaS 年费 + 现场实施费 + 园区平台运营费",
          "moat": "行业风险模板、园区入口、软硬件集成与持续运维",
          "validation": "在 1 个园区选 5 家企业做 60 天隐患闭环试点，验证工时与整改率。",
          "kpi": "隐患闭环时长 · 巡检覆盖率 · 告警处置率 · 续费",
          "serviceCategories": [
            "software",
            "green",
            "consulting"
          ],
          "primaryServiceCategory": "software",
          "previousPriority": "B",
          "priorityRationale": "依赖政策、重资产、跨界数据或长周期客户教育，先小额验证",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "phm-edge",
            "energy-ai"
          ],
          "primarySolutionId": "phm-edge"
        }
      ],
      "roadmap": [
        {
          "period": "0–4 个月",
          "title": "先做检测与结算样板",
          "text": "争取高频交易企业的检测份额，用独立取样和时效建立公信力。"
        },
        {
          "period": "4–12 个月",
          "title": "叠加碳与安环年度服务",
          "text": "从一次性报告延伸到年度数据维护、整改项目和园区数字化托管。"
        },
        {
          "period": "12–36 个月",
          "title": "复制到资源型县区",
          "text": "将矿产品检测、碳核算与安环托管的标准包向崇义、会昌等地输出。"
        }
      ],
      "risks": [
        "检测公信力依赖独立性与资质，若与贸易商存在利益冲突会迅速损伤品牌。",
        "安全环保数字化必须与现场整改和责任人绑定，不能只交付一块数据大屏。"
      ],
      "leadIndustry": "钨及有色金属精深加工",
      "characteristicIndustries": [
        "钨及有色金属",
        "新材料",
        "资源综合利用",
        "绿色食品"
      ],
      "parks": [
        {
          "id": "dayu-park-official",
          "name": "大余工业园区（公报称“工业园区”）",
          "level": "TODO-待核实",
          "note": "2024年末园区入园投产企业139户，营业收入171.2亿元。 园区级别与完整边界仍为 TODO-待核实。",
          "sourceId": "official-dayu-2024",
          "verificationStatus": "已核验（官方公开资料）",
          "periodYear": "2024年"
        }
      ],
      "parkStatus": "园区名称已核验；级别待核实",
      "representativeEntities": [
        {
          "id": "dayu-entity-todo",
          "name": "TODO-待核实",
          "role": "代表企业 / 项目 / 关键平台",
          "verificationStatus": "TODO-待核实",
          "sourceId": "public-official-todo"
        }
      ],
      "representativeEntitiesNote": "代表企业待补充；先以资源加工与材料延伸环节识别链条。",
      "chainLinks": [
        "钨及有色金属",
        "精深加工",
        "资源综合利用",
        "新材料"
      ],
      "fifteenthFive": "推动钨及有色金属从资源开采、冶炼向精深加工、新材料与资源综合利用延伸。",
      "fifteenthFiveStatus": "研究梳理，待以正式规划原文核验；TODO-待核实",
      "keyMetrics": [
        {
          "id": "gdp",
          "label": "地区生产总值（GDP）",
          "display": "142.8554 亿元",
          "value": 142.8554,
          "unit": "亿元",
          "scope": "地区生产总值（现价，初步核算）",
          "periodYear": "2024年",
          "sourceId": "official-dayu-2024",
          "sourceTitle": "大余县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "大余县人民政府",
          "sourceUrl": "https://www.jxdy.gov.cn/dyxxxgk/c100175/202505/08c6fc43b7f048838b571bb2a297499b.shtml",
          "sourcePublishedAt": "2025-05-29",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "公报原值1428554万元，按可比价增长3.5%。",
          "originStatus": "官方公报"
        },
        {
          "id": "industrialAddedValue",
          "label": "全部工业增加值",
          "display": "54.9 亿元",
          "value": 54.9,
          "unit": "亿元",
          "scope": "全部工业增加值（现价）",
          "periodYear": "2024年",
          "sourceId": "official-dayu-2024",
          "sourceTitle": "大余县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "大余县人民政府",
          "sourceUrl": "https://www.jxdy.gov.cn/dyxxxgk/c100175/202505/08c6fc43b7f048838b571bb2a297499b.shtml",
          "sourcePublishedAt": "2025-05-29",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "全部工业增加值54.9亿元，增速3%（公报可比价口径）。",
          "originStatus": "官方公报"
        },
        {
          "id": "aboveScaleIndustrialGrowth",
          "label": "规上工业增加值增速",
          "display": "增长 2.1%",
          "value": 2.1,
          "unit": "%",
          "scope": "规模以上工业增加值同比增速（可比价）",
          "periodYear": "2024年",
          "sourceId": "official-dayu-2024",
          "sourceTitle": "大余县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "大余县人民政府",
          "sourceUrl": "https://www.jxdy.gov.cn/dyxxxgk/c100175/202505/08c6fc43b7f048838b571bb2a297499b.shtml",
          "sourcePublishedAt": "2025-05-29",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "全县工业增加值54.90亿元，增长3.0%；规上工业增加值增长2.1%。",
          "originStatus": "官方公报"
        },
        {
          "id": "scale",
          "label": "规上工业营业收入",
          "display": "TODO-待核实",
          "value": null,
          "unit": "亿元",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "TODO-待核实：公报披露园区营业收入171.2亿元，但未披露全县规上工业营业收入。"
        },
        {
          "id": "industrialStructure",
          "label": "官方产业结构",
          "display": "11.4 : 42.1 : 46.5",
          "value": [
            11.4,
            42.1,
            46.5
          ],
          "unit": "%",
          "scope": "三次产业结构（GDP占比，%）",
          "periodYear": "2024年",
          "sourceId": "official-dayu-2024",
          "sourceTitle": "大余县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "大余县人民政府",
          "sourceUrl": "https://www.jxdy.gov.cn/dyxxxgk/c100175/202505/08c6fc43b7f048838b571bb2a297499b.shtml",
          "sourcePublishedAt": "2025-05-29",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "公报口径三次产业结构；并非工业内部行业结构。",
          "structure": null,
          "originStatus": "官方公报"
        },
        {
          "id": "enterpriseCount",
          "label": "规上工业企业数",
          "display": "TODO-待核实",
          "value": null,
          "unit": "亿元",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "尚未取得可追溯的官方数字；不得以编辑推算替代。"
        },
        {
          "id": "parkCount",
          "label": "园区数量",
          "display": "1 个（公报口径）",
          "value": 1,
          "unit": "个",
          "scope": "官方公报明确提及的工业园区/开发区",
          "periodYear": "2024年",
          "sourceId": "official-dayu-2024",
          "sourceTitle": "大余县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "大余县人民政府",
          "sourceUrl": "https://www.jxdy.gov.cn/dyxxxgk/c100175/202505/08c6fc43b7f048838b571bb2a297499b.shtml",
          "sourcePublishedAt": "2025-05-29",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "公报明确提及大余工业园区（公报称“工业园区”）；不推断其他未披露园区。",
          "originStatus": "官方公报"
        }
      ],
      "sources": [
        {
          "sourceId": "supplied-material",
          "use": "产业方向、部分企业与量化信号",
          "status": "TODO-待核实"
        },
        {
          "sourceId": "public-official-todo",
          "use": "GDP、规上工业增加值、园区、企业名录、产业结构与年份口径",
          "status": "TODO-待核实"
        },
        {
          "sourceId": "official-dayu-2024",
          "use": "GDP、产业结构、工业增加值、规上工业增速/营收、企业数与园区",
          "status": "已核验（官方公开资料）",
          "url": "https://www.jxdy.gov.cn/dyxxxgk/c100175/202505/08c6fc43b7f048838b571bb2a297499b.shtml",
          "publishedAt": "2025-05-29",
          "periodYear": "2024年"
        }
      ],
      "narrativeEvidence": {
        "sourceId": "supplied-material",
        "verificationStatus": "TODO-待核实",
        "note": "结构化关键指标已按官方公报（2024年）更新并注明口径；区县现状文字中的其他数字仍作为委托材料线索保留，未逐项核验的部分继续标记 TODO-待核实。"
      },
      "mapIndustryIds": [
        "rareEarth",
        "newMaterials"
      ],
      "mapGeometryMode": "boundary",
      "mapCoordinates": [
        114.362509,
        25.443382
      ]
    },
    {
      "id": "shangyou",
      "order": 12,
      "name": "上犹县",
      "shortName": "上犹",
      "code": "SY·12",
      "group": "specialty",
      "role": "材料应用翻译者",
      "title": "玻纤新型复合材料",
      "tagline": "从“按吨卖材料”走向“按应用卖解决方案”，检测与设计是翻译器。",
      "industries": [
        "玻纤新型复合材料",
        "电子信息",
        "智能装备",
        "模具配套"
      ],
      "coordinate": {
        "x": 66,
        "y": 84,
        "size": 16
      },
      "signals": [
        {
          "value": "玻纤复材",
          "label": "首位产业方向",
          "kind": "direction",
          "note": "产业方向初筛 · 需以园区规划核验"
        },
        {
          "value": "电子信息",
          "label": "延伸产业",
          "kind": "direction",
          "note": "与珠三角电子制造配套"
        },
        {
          "value": "智能装备",
          "label": "配套方向",
          "kind": "direction",
          "note": "模具与零部件共享需求"
        }
      ],
      "baseline": "上犹制造业以玻纤新型复合材料为鲜明特色，并向电子信息、智能装备及模具配套延伸。对这类材料型县域，核心不是再扩大一般产能，而是向汽车、新能源、建材、电子等下游应用场景延伸。",
      "contradiction": "材料厂懂配方与生产，却未必懂不同终端对耐温、阻燃、轻量、寿命与外观的要求；下游客户也需要材料选型和应用验证。中间缺少“检测 + 应用设计 + 小批量打样”的翻译层。",
      "opportunities": [
        {
          "id": "sy-01",
          "name": "玻纤复材性能检测与应用设计",
          "track": "rd",
          "priority": "B",
          "headline": "把材料参数翻译成客户听得懂的场景方案。",
          "why": "玻纤复材进入汽车、新能源、建材等高端场景需要性能检测、结构设计与工艺匹配。多数材料厂缺少独立应用研发团队，第三方“检测 + 选型 + 打样”可提高溢价和客户黏性。",
          "payer": "玻纤与复材企业、下游装备与建材客户、新材料研发团队",
          "offer": "性能检测 + 应用选型 + 结构 / 配方建议 + 小批量打样",
          "model": "检测费 + 应用开发项目费 + 年度材料顾问费",
          "moat": "材料数据库、应用案例、设计与工艺复合团队",
          "validation": "锁定 2 个下游场景，完成 10 家企业检测需求与 3 个应用打样。",
          "kpi": "应用项目数 · 打样转订单率 · 检测复购 · 单项目客单",
          "serviceCategories": [
            "rd",
            "testing"
          ],
          "primaryServiceCategory": "rd",
          "previousPriority": "A",
          "priorityRationale": "场景成立，但需要联合试点、资源整合或更长的销售周期",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "lab-testing",
            "rnd-materials"
          ],
          "primarySolutionId": "lab-testing"
        },
        {
          "id": "sy-02",
          "name": "精密模具与零部件共享加工",
          "track": "supply",
          "priority": "B",
          "headline": "让复材、电子与装备企业共用高精度加工能力，而不必各自重复买设备。",
          "why": "上犹多个产业共享模具、精密零部件加工与快速修模需求，但单个中小企业订单波动大。共享加工网络按机时和项目计价，可提升设备利用率并缩短打样周期。",
          "payer": "模具与复材厂、电子与智能装备企业、研发团队",
          "offer": "共享模具设计 + 精密加工 + 快速修模 + 小批量试制",
          "model": "机时费 + 模具项目费 + 年度产能预留",
          "moat": "设备密度、技师、工艺数据库与快速响应",
          "validation": "盘点 15 家企业的模具与外协加工，先整合 5 台关键设备接单。",
          "kpi": "打样周期 · 设备稼动率 · 外协回流率 · 一次合格率",
          "serviceCategories": [
            "supplyChain",
            "rd"
          ],
          "primaryServiceCategory": "supplyChain",
          "previousPriority": "A",
          "priorityRationale": "场景成立，但需要联合试点、资源整合或更长的销售周期",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "shared-mfg-mes",
            "aps-equipment"
          ],
          "primarySolutionId": "shared-mfg-mes"
        },
        {
          "id": "sy-03",
          "name": "园区电子与装备企业数字化轻改造",
          "track": "digital",
          "priority": "C",
          "headline": "不追求无人车间，先把排产、报工、质检和能耗四项数据跑通。",
          "why": "上犹制造企业以中小规模为主，难以承受长周期、重实施的大型数字化项目。轻量、模块化、低成本的产线数据化服务，可以更快带来交期、良率和能耗改善。",
          "payer": "中小电子与装备企业、模具厂、园区平台",
          "offer": "轻量 MES + 报工质检 + 能耗监测 + 数据看板",
          "model": "模块订阅 + 轻实施费 + 园区批量推广服务费",
          "moat": "行业模板、低实施成本、园区客户密度与本地服务",
          "validation": "选 5 家工厂、2 个高频模块做 60 天试点，验证交期或报工工时改善。",
          "kpi": "上线周期 · 报工及时率 · 准交率 · 首年续费",
          "serviceCategories": [
            "software",
            "consulting"
          ],
          "primaryServiceCategory": "software",
          "previousPriority": "B",
          "priorityRationale": "依赖政策、重资产、跨界数据或长周期客户教育，先小额验证",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "aps-light",
            "aps-equipment"
          ],
          "primarySolutionId": "aps-light"
        }
      ],
      "roadmap": [
        {
          "period": "0–4 个月",
          "title": "围绕一个材料做深",
          "text": "聚焦玻纤复材，建立检测项目、应用场景与专家合作网络。"
        },
        {
          "period": "4–12 个月",
          "title": "把检测扩展为应用开发",
          "text": "跑通 3 个下游应用打样，同时用共享加工解决模具与试制瓶颈。"
        },
        {
          "period": "12–36 个月",
          "title": "形成材料服务品牌",
          "text": "向赣州及大湾区下游客户输出检测、设计、打样和小批量制造。"
        }
      ],
      "risks": [
        "应用开发要避免变成无边界的研发外包，应限定行业、性能目标与里程碑。",
        "共享加工涉及设备产权与排产公平，建议由多家企业共同参股或依托园区平台运营。"
      ],
      "leadIndustry": "玻纤新型复合材料",
      "characteristicIndustries": [
        "玻纤新型复合材料",
        "电子信息",
        "智能装备",
        "模具配套"
      ],
      "parks": [
        {
          "id": "shangyou-park-official",
          "name": "上犹县工业园区（公报口径）",
          "level": "TODO-待核实",
          "note": "2024年园区工业企业营业收入189.07亿元。 园区级别与完整边界仍为 TODO-待核实。",
          "sourceId": "official-shangyou-2024",
          "verificationStatus": "已核验（官方公开资料）",
          "periodYear": "2024年"
        }
      ],
      "parkStatus": "园区名称已核验；级别待核实",
      "representativeEntities": [
        {
          "id": "shangyou-entity-todo",
          "name": "TODO-待核实",
          "role": "代表企业 / 项目 / 关键平台",
          "verificationStatus": "TODO-待核实",
          "sourceId": "public-official-todo"
        }
      ],
      "representativeEntitiesNote": "代表企业待补充；以玻纤复材、电子与装备配套环节为主。",
      "chainLinks": [
        "玻纤复材",
        "下游应用设计",
        "电子信息",
        "智能装备与模具配套"
      ],
      "fifteenthFive": "做强玻纤新型复合材料首位产业，向电子信息、智能装备及下游应用场景延伸。",
      "fifteenthFiveStatus": "研究梳理，待以正式规划原文核验；TODO-待核实",
      "keyMetrics": [
        {
          "id": "gdp",
          "label": "地区生产总值（GDP）",
          "display": "127.97 亿元",
          "value": 127.97,
          "unit": "亿元",
          "scope": "地区生产总值（现价，初步核算）",
          "periodYear": "2024年",
          "sourceId": "official-shangyou-2024",
          "sourceTitle": "上犹县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "上犹县人民政府",
          "sourceUrl": "https://www.shangyou.gov.cn/syxxxgk/tjsj/202505/98018bd0fec643b2bdcfc186a53e4fe1.shtml",
          "sourcePublishedAt": "2025-05-07",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "初步核算，比上年增长6.0%。",
          "originStatus": "官方公报"
        },
        {
          "id": "industrialAddedValue",
          "label": "全部工业增加值",
          "display": "46.37 亿元",
          "value": 46.37,
          "unit": "亿元",
          "scope": "全部工业增加值（现价）",
          "periodYear": "2024年",
          "sourceId": "official-shangyou-2024",
          "sourceTitle": "上犹县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "上犹县人民政府",
          "sourceUrl": "https://www.shangyou.gov.cn/syxxxgk/tjsj/202505/98018bd0fec643b2bdcfc186a53e4fe1.shtml",
          "sourcePublishedAt": "2025-05-07",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "全部工业增加值46.37亿元，增速10%（公报可比价口径）。",
          "originStatus": "官方公报"
        },
        {
          "id": "aboveScaleIndustrialGrowth",
          "label": "规上工业增加值增速",
          "display": "增长 15.9%",
          "value": 15.9,
          "unit": "%",
          "scope": "规模以上工业增加值同比增速（可比价）",
          "periodYear": "2024年",
          "sourceId": "official-shangyou-2024",
          "sourceTitle": "上犹县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "上犹县人民政府",
          "sourceUrl": "https://www.shangyou.gov.cn/syxxxgk/tjsj/202505/98018bd0fec643b2bdcfc186a53e4fe1.shtml",
          "sourcePublishedAt": "2025-05-07",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "全部工业增加值46.37亿元，增长10.0%；规上工业增加值增长15.9%。",
          "originStatus": "官方公报"
        },
        {
          "id": "scale",
          "label": "规上工业营业收入",
          "display": "190.3 亿元",
          "value": 190.3,
          "unit": "亿元",
          "scope": "规模以上工业企业营业收入（现价）",
          "periodYear": "2024年",
          "sourceId": "official-shangyou-2024",
          "sourceTitle": "上犹县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "上犹县人民政府",
          "sourceUrl": "https://www.shangyou.gov.cn/syxxxgk/tjsj/202505/98018bd0fec643b2bdcfc186a53e4fe1.shtml",
          "sourcePublishedAt": "2025-05-07",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "规模以上工业企业营业收入190.3亿元，增长3.6%。",
          "originStatus": "官方公报"
        },
        {
          "id": "industrialStructure",
          "label": "官方产业结构",
          "display": "13.7 : 41.2 : 45.1",
          "value": [
            13.7,
            41.2,
            45.1
          ],
          "unit": "%",
          "scope": "三次产业结构（GDP占比，%）",
          "periodYear": "2024年",
          "sourceId": "official-shangyou-2024",
          "sourceTitle": "上犹县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "上犹县人民政府",
          "sourceUrl": "https://www.shangyou.gov.cn/syxxxgk/tjsj/202505/98018bd0fec643b2bdcfc186a53e4fe1.shtml",
          "sourcePublishedAt": "2025-05-07",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "公报口径三次产业结构；并非工业内部行业结构。",
          "structure": null,
          "originStatus": "官方公报"
        },
        {
          "id": "enterpriseCount",
          "label": "规上工业企业数",
          "display": "99 家",
          "value": 99,
          "unit": "家",
          "scope": "年末规模以上工业企业数",
          "periodYear": "2024年",
          "sourceId": "official-shangyou-2024",
          "sourceTitle": "上犹县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "上犹县人民政府",
          "sourceUrl": "https://www.shangyou.gov.cn/syxxxgk/tjsj/202505/98018bd0fec643b2bdcfc186a53e4fe1.shtml",
          "sourcePublishedAt": "2025-05-07",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "年末规上工业企业99家。",
          "originStatus": "官方公报"
        },
        {
          "id": "parkCount",
          "label": "园区数量",
          "display": "1 个（公报口径）",
          "value": 1,
          "unit": "个",
          "scope": "官方公报明确提及的工业园区/开发区",
          "periodYear": "2024年",
          "sourceId": "official-shangyou-2024",
          "sourceTitle": "上犹县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "上犹县人民政府",
          "sourceUrl": "https://www.shangyou.gov.cn/syxxxgk/tjsj/202505/98018bd0fec643b2bdcfc186a53e4fe1.shtml",
          "sourcePublishedAt": "2025-05-07",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "公报明确提及上犹县工业园区（公报口径）；不推断其他未披露园区。",
          "originStatus": "官方公报"
        }
      ],
      "sources": [
        {
          "sourceId": "supplied-material",
          "use": "产业方向、部分企业与量化信号",
          "status": "TODO-待核实"
        },
        {
          "sourceId": "public-official-todo",
          "use": "GDP、规上工业增加值、园区、企业名录、产业结构与年份口径",
          "status": "TODO-待核实"
        },
        {
          "sourceId": "official-shangyou-2024",
          "use": "GDP、产业结构、工业增加值、规上工业增速/营收、企业数与园区",
          "status": "已核验（官方公开资料）",
          "url": "https://www.shangyou.gov.cn/syxxxgk/tjsj/202505/98018bd0fec643b2bdcfc186a53e4fe1.shtml",
          "publishedAt": "2025-05-07",
          "periodYear": "2024年"
        }
      ],
      "narrativeEvidence": {
        "sourceId": "supplied-material",
        "verificationStatus": "TODO-待核实",
        "note": "结构化关键指标已按官方公报（2024年）更新并注明口径；区县现状文字中的其他数字仍作为委托材料线索保留，未逐项核验的部分继续标记 TODO-待核实。"
      },
      "mapIndustryIds": [
        "newMaterials",
        "electronics",
        "equipment"
      ],
      "mapGeometryMode": "boundary",
      "mapCoordinates": [
        114.396197,
        25.933383
      ]
    },
    {
      "id": "chongyi",
      "order": 13,
      "name": "崇义县",
      "shortName": "崇义",
      "code": "CY·13",
      "group": "specialty",
      "role": "双面产业运营",
      "title": "钨及硬质合金 · 竹木 · 绿色食品",
      "tagline": "一面是钨的工艺验证，一面是竹与食品的品牌溢价，不能用同一套逻辑。",
      "industries": [
        "钨及硬质合金",
        "竹木精深加工",
        "绿色食品",
        "林下经济"
      ],
      "coordinate": {
        "x": 58,
        "y": 86,
        "size": 15
      },
      "signals": [
        {
          "value": "钨及硬质合金",
          "label": "工业长板",
          "kind": "direction",
          "note": "产业方向初筛 · 深加工与材料延伸"
        },
        {
          "value": "竹木精深加工",
          "label": "资源型产业",
          "kind": "direction",
          "note": "竹资源丰富，向材料与制品升级"
        },
        {
          "value": "绿色食品",
          "label": "消费品牌基础",
          "kind": "direction",
          "note": "以南酸枣等特色食品为代表"
        }
      ],
      "baseline": "崇义制造业呈现“工业材料 + 生态资源”双面结构：一面是以钨及硬质合金为代表的精深加工，另一面是竹木精深加工与以南酸枣等为代表的绿色食品。两类产业对服务的需求逻辑截然不同。",
      "contradiction": "钨看的是工艺参数、检测与下游认证，竹与食品看的是应用设计、品牌、检测与渠道。县级服务商最容易犯的错误，是用一套工业平台逻辑覆盖所有产业。",
      "opportunities": [
        {
          "id": "cy-01",
          "name": "钨深加工材料检测与工艺验证",
          "track": "trust",
          "priority": "B",
          "headline": "把高门槛工业服务嵌入本地龙头与供应商体系，做深一颗“工业牙齿”。",
          "why": "硬质合金与钨深加工对成分、粒度、硬度、韧性及涂层性能要求高。本地企业有工艺积累，但中小企业缺少完整检测与工艺验证条件，可与赣县检测和中试资源联动。",
          "payer": "硬质合金与钨制品企业、装备刀具客户、材料研发团队",
          "offer": "材料检测 + 工艺窗口验证 + 失效分析 + 客户认证支持",
          "model": "项目检测费 + 年度研发框架 + 联合实验室服务费",
          "moat": "工艺 know-how、检测数据、专家与下游客户认可",
          "validation": "访谈 8 家钨深加工企业，梳理 5 项高频外送检测与工艺问题。",
          "kpi": "外送回流项目数 · 检测复购 · 认证支持转化",
          "serviceCategories": [
            "testing",
            "rd"
          ],
          "primaryServiceCategory": "testing",
          "previousPriority": "A",
          "priorityRationale": "场景成立，但需要联合试点、资源整合或更长的销售周期",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "lab-testing",
            "rnd-materials"
          ],
          "primarySolutionId": "lab-testing"
        },
        {
          "id": "cy-02",
          "name": "竹基新材料设计与应用检测",
          "track": "rd",
          "priority": "B",
          "headline": "不把竹子只当原料卖，而是把它做成可被建筑、家居、包装采用的绿色材料方案。",
          "why": "竹材在双碳与绿色消费背景下有应用空间，但需要解决防腐、防霉、强度、稳定性、外观与标准化。应用设计、性能检测、样件打样与场景认证，可帮助本地竹木厂进入更高价值市场。",
          "payer": "竹木加工企业、家居与包装客户、建筑与设计机构",
          "offer": "材料应用设计 + 性能检测 + 样件打样 + 绿色产品认证辅导",
          "model": "设计打样项目费 + 检测费 + 应用授权 / 联合品牌",
          "moat": "竹材工艺数据库、设计案例与认证资源",
          "validation": "选 2 类竹材、3 个应用场景，完成性能检测与 6 套可展示样件。",
          "kpi": "打样转化 · 新场景客户数 · 单材售价提升",
          "serviceCategories": [
            "rd",
            "testing",
            "green"
          ],
          "primaryServiceCategory": "rd",
          "previousPriority": "B",
          "priorityRationale": "场景成立，但需要联合试点、资源整合或更长的销售周期",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "design-cloud",
            "rnd-materials",
            "lab-testing"
          ],
          "primarySolutionId": "design-cloud"
        },
        {
          "id": "cy-03",
          "name": "绿色食品区域品牌与溯源运营",
          "track": "rd",
          "priority": "B",
          "headline": "把县域生态优势做成统一的品牌资产与可持续复购的用户资产。",
          "why": "南酸枣等特色食品已有区域认知，但企业规模小、品牌分散。统一区域品牌、产品标准、溯源故事、内容电商与渠道分销，可减少单家企业自建品牌的高成本。",
          "payer": "食品加工企业、合作社与产业平台、渠道商",
          "offer": "区域品牌运营 + 包装与内容 + 溯源体系 + 电商渠道托管",
          "model": "品牌服务费 + 销售分成 + 渠道服务费",
          "moat": "区域品牌授权、供应链标准、内容与渠道数据",
          "validation": "联合 5 家企业先做 1 个统一品牌系列与 10 个 SKU，跑 90 天销售。",
          "kpi": "品牌溢价 · 复购率 · 线上 GMV · 授权企业数",
          "serviceCategories": [
            "brand",
            "testing",
            "software"
          ],
          "primaryServiceCategory": "brand",
          "previousPriority": "A",
          "priorityRationale": "场景成立，但需要联合试点、资源整合或更长的销售周期",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "brand-cmi",
            "compliance-trace"
          ],
          "primarySolutionId": "brand-cmi"
        }
      ],
      "roadmap": [
        {
          "period": "0–4 个月",
          "title": "工业与消费分线验证",
          "text": "钨服务先接入赣县检测与中试资源，食品先做统一品牌与 5 家企业联盟。"
        },
        {
          "period": "4–12 个月",
          "title": "形成两个独立产品包",
          "text": "钨做年度研发检测框架，竹与食品做应用打样、品牌溯源和渠道闭环。"
        },
        {
          "period": "12–36 个月",
          "title": "输出崇义双面模型",
          "text": "把“工业检测 + 生态品牌”组合复制到有色金属与生态资源并存的县区。"
        }
      ],
      "risks": [
        "区域公共品牌需要严格授权与质量标准，若只做包装和传播，很快会被低质产品稀释。",
        "钨检测不必县内重复建实验室，应优先与赣县国家级平台形成分工和联合交付。"
      ],
      "leadIndustry": "钨及硬质合金 · 竹木 · 绿色食品",
      "characteristicIndustries": [
        "钨及硬质合金",
        "竹木精深加工",
        "绿色食品",
        "林下经济"
      ],
      "parks": [
        {
          "id": "chongyi-park-todo",
          "name": "TODO-待核实",
          "level": "TODO-待核实",
          "note": "待以园区名录、政府工作报告或自然资源/发改部门资料核验。",
          "verificationStatus": "TODO-待核实"
        }
      ],
      "parkStatus": "TODO-待核实",
      "representativeEntities": [
        {
          "id": "chongyi-entity-todo",
          "name": "TODO-待核实",
          "role": "代表企业 / 项目 / 关键平台",
          "verificationStatus": "TODO-待核实",
          "sourceId": "public-official-todo"
        }
      ],
      "representativeEntitiesNote": "代表企业待补充；不把区域品牌等同于单一企业。",
      "chainLinks": [
        "钨及硬质合金",
        "竹基材料",
        "竹木精深加工",
        "南酸枣等绿色食品"
      ],
      "fifteenthFive": "推动钨及硬质合金精深加工，提升竹木精深加工与绿色食品的品牌化、标准化水平。",
      "fifteenthFiveStatus": "研究梳理，待以正式规划原文核验；TODO-待核实",
      "keyMetrics": [
        {
          "id": "gdp",
          "label": "地区生产总值（GDP）",
          "display": "120.88 亿元",
          "value": 120.88,
          "unit": "亿元",
          "scope": "地区生产总值（现价，初步核算）",
          "periodYear": "2024年",
          "sourceId": "official-chongyi-2024",
          "sourceTitle": "崇义县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "崇义县人民政府",
          "sourceUrl": "http://www.chongyi.gov.cn/cyxxxgk/tjxxs/202505/28fa5c17e98642af84956327afba52e8.shtml",
          "sourcePublishedAt": "2025-05-27",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "初步核算，比上年增长3.6%。",
          "originStatus": "官方公报"
        },
        {
          "id": "industrialAddedValue",
          "label": "全部工业增加值",
          "display": "42.11 亿元",
          "value": 42.11,
          "unit": "亿元",
          "scope": "全部工业增加值（现价）",
          "periodYear": "2024年",
          "sourceId": "official-chongyi-2024",
          "sourceTitle": "崇义县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "崇义县人民政府",
          "sourceUrl": "http://www.chongyi.gov.cn/cyxxxgk/tjxxs/202505/28fa5c17e98642af84956327afba52e8.shtml",
          "sourcePublishedAt": "2025-05-27",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "全部工业增加值42.11亿元，增速-0.4%（公报可比价口径）。",
          "originStatus": "官方公报"
        },
        {
          "id": "aboveScaleIndustrialGrowth",
          "label": "规上工业增加值增速",
          "display": "下降 23.4%",
          "value": -23.4,
          "unit": "%",
          "scope": "规模以上工业增加值同比增速（可比价）",
          "periodYear": "2024年",
          "sourceId": "official-chongyi-2024",
          "sourceTitle": "崇义县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "崇义县人民政府",
          "sourceUrl": "http://www.chongyi.gov.cn/cyxxxgk/tjxxs/202505/28fa5c17e98642af84956327afba52e8.shtml",
          "sourcePublishedAt": "2025-05-27",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "全部工业增加值42.11亿元，下降0.4%；规上工业增加值下降23.4%。",
          "originStatus": "官方公报"
        },
        {
          "id": "scale",
          "label": "规上工业营业收入",
          "display": "119.12 亿元",
          "value": 119.12,
          "unit": "亿元",
          "scope": "规模以上工业企业营业收入（现价）",
          "periodYear": "2024年",
          "sourceId": "official-chongyi-2024",
          "sourceTitle": "崇义县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "崇义县人民政府",
          "sourceUrl": "http://www.chongyi.gov.cn/cyxxxgk/tjxxs/202505/28fa5c17e98642af84956327afba52e8.shtml",
          "sourcePublishedAt": "2025-05-27",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "规模以上工业实现营业收入119.12亿元。",
          "originStatus": "官方公报"
        },
        {
          "id": "industrialStructure",
          "label": "官方产业结构",
          "display": "10.6 : 39.0 : 50.4",
          "value": [
            10.6,
            39,
            50.4
          ],
          "unit": "%",
          "scope": "三次产业结构（GDP占比，%）",
          "periodYear": "2024年",
          "sourceId": "official-chongyi-2024",
          "sourceTitle": "崇义县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "崇义县人民政府",
          "sourceUrl": "http://www.chongyi.gov.cn/cyxxxgk/tjxxs/202505/28fa5c17e98642af84956327afba52e8.shtml",
          "sourcePublishedAt": "2025-05-27",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "公报口径三次产业结构；并非工业内部行业结构。",
          "structure": null,
          "originStatus": "官方公报"
        },
        {
          "id": "enterpriseCount",
          "label": "规上工业企业数",
          "display": "TODO-待核实",
          "value": null,
          "unit": "亿元",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "TODO-待核实：公报仅披露全年新增6家规上工业企业，未披露年末总数。"
        },
        {
          "id": "parkCount",
          "label": "园区数量",
          "display": "TODO-待核实",
          "value": null,
          "unit": "个",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "尚未取得可追溯的官方数字；不得以编辑推算替代。"
        }
      ],
      "sources": [
        {
          "sourceId": "supplied-material",
          "use": "产业方向、部分企业与量化信号",
          "status": "TODO-待核实"
        },
        {
          "sourceId": "public-official-todo",
          "use": "GDP、规上工业增加值、园区、企业名录、产业结构与年份口径",
          "status": "TODO-待核实"
        },
        {
          "sourceId": "official-chongyi-2024",
          "use": "GDP、产业结构、工业增加值、规上工业增速/营收、企业数与园区",
          "status": "已核验（官方公开资料）",
          "url": "http://www.chongyi.gov.cn/cyxxxgk/tjxxs/202505/28fa5c17e98642af84956327afba52e8.shtml",
          "publishedAt": "2025-05-27",
          "periodYear": "2024年"
        }
      ],
      "narrativeEvidence": {
        "sourceId": "supplied-material",
        "verificationStatus": "TODO-待核实",
        "note": "结构化关键指标已按官方公报（2024年）更新并注明口径；区县现状文字中的其他数字仍作为委托材料线索保留，未逐项核验的部分继续标记 TODO-待核实。"
      },
      "mapIndustryIds": [
        "rareEarth",
        "newMaterials",
        "greenFood"
      ],
      "mapGeometryMode": "boundary",
      "mapCoordinates": [
        114.19239,
        25.672703
      ]
    },
    {
      "id": "anyuan",
      "order": 14,
      "name": "安远县",
      "shortName": "安远",
      "code": "AY·14",
      "group": "specialty",
      "role": "标准品牌型卡位",
      "title": "绿色食品 · 电子信息配套",
      "tagline": "从卖原料到卖标准，检测、溯源和冷链是把农产品变成品牌的底座。",
      "industries": [
        "脐橙及绿色食品",
        "电子信息配套",
        "矿产品加工",
        "电商物流"
      ],
      "coordinate": {
        "x": 84,
        "y": 56,
        "size": 18
      },
      "signals": [
        {
          "value": "脐橙及绿色食品",
          "label": "特色名片",
          "kind": "direction",
          "note": "产业方向初筛 · 以果品与食品加工为代表"
        },
        {
          "value": "电子信息配套",
          "label": "工业增量",
          "kind": "direction",
          "note": "园区承接电子制造配套环节"
        },
        {
          "value": "矿产品加工",
          "label": "资源型配套",
          "kind": "direction",
          "note": "县域工业补充"
        }
      ],
      "baseline": "安远以脐橙等绿色食品为鲜明特色，并发展电子信息配套、矿产品加工与电商物流。对这类“农业品牌 + 县域工业”混合型县区，生产性服务应同时服务食品安全、品牌溢价与园区制造效率。",
      "contradiction": "好产品不缺，缺的是稳定标准、可信溯源、统一品牌和高效冷链。分散的农户与食品厂难以单独建立品牌和渠道，必须由平台型运营把标准、检测、加工、仓配与内容连接起来。",
      "opportunities": [
        {
          "id": "ay-01",
          "name": "食品安全检测与区域公用品牌运营",
          "track": "rd",
          "priority": "A",
          "headline": "区域品牌不是一句口号，而是“标准 + 检测 + 授权 + 渠道”的运营系统。",
          "why": "脐橙等区域名片已有认知，但分散主体容易造成品控不一、品牌稀释。统一标准、抽检、溯源、包装与品牌故事，可提升溢价并扩大稳定渠道采购。",
          "payer": "果品与食品加工企业、合作社、区域平台、渠道商",
          "offer": "品牌标准 + 农残与食品检测 + 溯源标签 + 包装内容 + 渠道对接",
          "model": "品牌授权服务费 + 检测费 + 销售分成",
          "moat": "区域品牌授权、检测与溯源数据、稳定渠道",
          "validation": "联合 5 家主体推出 1 个标准系列，完成检测与首批渠道试销。",
          "kpi": "授权主体数 · 抽检合格率 · 品牌溢价 · 复购率",
          "serviceCategories": [
            "testing",
            "brand"
          ],
          "primaryServiceCategory": "testing",
          "previousPriority": "A",
          "priorityRationale": "需求刚性 + 付费方可识别 + 可在 90 天内形成可量化验证",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "lab-testing",
            "brand-cmi"
          ],
          "primarySolutionId": "lab-testing"
        },
        {
          "id": "ay-02",
          "name": "农产品电商与冷链供应链服务",
          "track": "supply",
          "priority": "B",
          "headline": "把“采后第一公里”做成品牌体验的一部分，而不只是物流费用。",
          "why": "生鲜果品损耗、分级、预冷、仓配和电商履约直接决定利润与口碑。分散小主体需要共享分级、冷链、仓配与店铺运营，按订单或重量付费比自建更经济。",
          "payer": "食品加工厂、合作社、电商卖家、渠道与商超",
          "offer": "分级分选 + 预冷仓储 + 共享冷链 + 电商履约 + 数据分析",
          "model": "仓配操作费 + 订单履约费 + 冷链租用费",
          "moat": "产地仓、冷链网络、标准分级与订单密度",
          "validation": "在 1 个产区做 90 天共享仓试点，跑通 3 家主体的订单与损耗数据。",
          "kpi": "损耗率 · 48 小时妥投率 · 单票成本 · 复购率",
          "serviceCategories": [
            "logistics",
            "supplyChain",
            "brand"
          ],
          "primaryServiceCategory": "logistics",
          "previousPriority": "A",
          "priorityRationale": "场景成立，但需要联合试点、资源整合或更长的销售周期",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "logistics-vmi",
            "brand-cmi"
          ],
          "primarySolutionId": "logistics-vmi"
        },
        {
          "id": "ay-03",
          "name": "电子信息配套企业共享品控与轻数字化",
          "track": "digital",
          "priority": "C",
          "headline": "县域电子配套厂不需要豪华系统，需要能帮它接下大客户订单的品控记录。",
          "why": "安远电子配套企业规模与链接能力弱于龙南、信丰，但同样面对来料、首件、巡检、追溯与客诉要求。轻量品控 + 共享检测，能直接提升接单资质与交付一致性。",
          "payer": "电子配套中小企业、链主、园区平台",
          "offer": "来料与制程品控 + 移动质检记录 + 追溯 + 共享检测撮合",
          "model": "SaaS 年费 + 检测撮合费 + 链主推广服务费",
          "moat": "链主标准模板、低实施成本和跨县检测网络",
          "validation": "先服务 1 家链主的 10 家配套厂，验证客诉与审核工时下降。",
          "kpi": "上线企业数 · 来料不良率 · 客诉下降 · 链主认可",
          "serviceCategories": [
            "software",
            "testing"
          ],
          "primaryServiceCategory": "software",
          "previousPriority": "B",
          "priorityRationale": "依赖政策、重资产、跨界数据或长周期客户教育，先小额验证",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "lab-testing",
            "compliance-trace"
          ],
          "primarySolutionId": "lab-testing"
        }
      ],
      "roadmap": [
        {
          "period": "0–4 个月",
          "title": "用一个标准系列立样板",
          "text": "联合区域平台和 5 家企业做标准、检测、溯源与包装内容。"
        },
        {
          "period": "4–12 个月",
          "title": "把仓配和订单接起来",
          "text": "跑通共享冷链与电商履约，把物流从成本中心变成品牌体验。"
        },
        {
          "period": "12–36 个月",
          "title": "复制到食品特色县",
          "text": "把“标准 + 检测 + 品牌 + 冷链”的方案输出到宁都、石城等地。"
        }
      ],
      "risks": [
        "区域品牌运营涉及多方主体，必须先明确授权、质量责任和利益分配，否则难以持续。",
        "冷链是重资产业务，建议从共享产地仓与第三方运力组合起步，避免一次性铺网。"
      ],
      "leadIndustry": "绿色食品与电子信息配套",
      "characteristicIndustries": [
        "脐橙及绿色食品",
        "电子信息配套",
        "矿产品加工",
        "电商物流"
      ],
      "parks": [
        {
          "id": "anyuan-park-todo",
          "name": "TODO-待核实",
          "level": "TODO-待核实",
          "note": "待以园区名录、政府工作报告或自然资源/发改部门资料核验。",
          "verificationStatus": "TODO-待核实"
        }
      ],
      "parkStatus": "TODO-待核实",
      "representativeEntities": [
        {
          "id": "anyuan-entity-todo",
          "name": "TODO-待核实",
          "role": "代表企业 / 项目 / 关键平台",
          "verificationStatus": "TODO-待核实",
          "sourceId": "public-official-todo"
        }
      ],
      "representativeEntitiesNote": "代表企业待补充；公共品牌运营主体与龙头企业名录待核验。",
      "chainLinks": [
        "脐橙及绿色食品",
        "分级与冷链",
        "电商物流",
        "电子信息配套"
      ],
      "fifteenthFive": "做强脐橙及绿色食品品牌，提升电子信息配套、矿产品加工与电商冷链能力。",
      "fifteenthFiveStatus": "研究梳理，待以正式规划原文核验；TODO-待核实",
      "keyMetrics": [
        {
          "id": "gdp",
          "label": "地区生产总值（GDP）",
          "display": "132.02 亿元",
          "value": 132.02,
          "unit": "亿元",
          "scope": "地区生产总值（现价，初步核算）",
          "periodYear": "2024年",
          "sourceId": "official-anyuan-2024",
          "sourceTitle": "安远县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "安远县人民政府",
          "sourceUrl": "https://www.ay.gov.cn/ayzf/sjkf20221102/202503/ea7fbc44db8f4e46bf8c7342dfd70001.shtml",
          "sourcePublishedAt": "2026-05-12",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "按可比价增长7.0%。",
          "originStatus": "官方公报"
        },
        {
          "id": "industrialAddedValue",
          "label": "全部工业增加值",
          "display": "TODO-待核实",
          "value": null,
          "unit": "亿元",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "公报披露全部工业增加值增速12.3%、规上工业增加值增长20.3%，未披露全部工业增加值绝对额。"
        },
        {
          "id": "aboveScaleIndustrialGrowth",
          "label": "规上工业增加值增速",
          "display": "增长 20.3%",
          "value": 20.3,
          "unit": "%",
          "scope": "规模以上工业增加值同比增速（可比价）",
          "periodYear": "2024年",
          "sourceId": "official-anyuan-2024",
          "sourceTitle": "安远县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "安远县人民政府",
          "sourceUrl": "https://www.ay.gov.cn/ayzf/sjkf20221102/202503/ea7fbc44db8f4e46bf8c7342dfd70001.shtml",
          "sourcePublishedAt": "2026-05-12",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "公报披露全部工业增加值增速12.3%、规上工业增加值增长20.3%，未披露全部工业增加值绝对额。",
          "originStatus": "官方公报"
        },
        {
          "id": "scale",
          "label": "规上工业营业收入",
          "display": "110.64 亿元",
          "value": 110.64,
          "unit": "亿元",
          "scope": "规模以上工业企业营业收入（现价）",
          "periodYear": "2024年",
          "sourceId": "official-anyuan-2024",
          "sourceTitle": "安远县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "安远县人民政府",
          "sourceUrl": "https://www.ay.gov.cn/ayzf/sjkf20221102/202503/ea7fbc44db8f4e46bf8c7342dfd70001.shtml",
          "sourcePublishedAt": "2026-05-12",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "规上工业营业收入110.64亿元，增长15.4%。",
          "originStatus": "官方公报"
        },
        {
          "id": "industrialStructure",
          "label": "官方产业结构",
          "display": "19.9 : 33.6 : 46.5",
          "value": [
            19.9,
            33.6,
            46.5
          ],
          "unit": "%",
          "scope": "三次产业结构（GDP占比，%）",
          "periodYear": "2024年",
          "sourceId": "official-anyuan-2024",
          "sourceTitle": "安远县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "安远县人民政府",
          "sourceUrl": "https://www.ay.gov.cn/ayzf/sjkf20221102/202503/ea7fbc44db8f4e46bf8c7342dfd70001.shtml",
          "sourcePublishedAt": "2026-05-12",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "公报口径三次产业结构；并非工业内部行业结构。",
          "structure": null,
          "originStatus": "官方公报"
        },
        {
          "id": "enterpriseCount",
          "label": "规上工业企业数",
          "display": "85 家",
          "value": 85,
          "unit": "家",
          "scope": "年末规模以上工业企业数",
          "periodYear": "2024年",
          "sourceId": "official-anyuan-2024",
          "sourceTitle": "安远县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "安远县人民政府",
          "sourceUrl": "https://www.ay.gov.cn/ayzf/sjkf20221102/202503/ea7fbc44db8f4e46bf8c7342dfd70001.shtml",
          "sourcePublishedAt": "2026-05-12",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "全年纳入统计的规上工业企业85家。",
          "originStatus": "官方公报"
        },
        {
          "id": "parkCount",
          "label": "园区数量",
          "display": "TODO-待核实",
          "value": null,
          "unit": "个",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "尚未取得可追溯的官方数字；不得以编辑推算替代。"
        }
      ],
      "sources": [
        {
          "sourceId": "supplied-material",
          "use": "产业方向、部分企业与量化信号",
          "status": "TODO-待核实"
        },
        {
          "sourceId": "public-official-todo",
          "use": "GDP、规上工业增加值、园区、企业名录、产业结构与年份口径",
          "status": "TODO-待核实"
        },
        {
          "sourceId": "official-anyuan-2024",
          "use": "GDP、产业结构、工业增加值、规上工业增速/营收、企业数与园区",
          "status": "已核验（官方公开资料）",
          "url": "https://www.ay.gov.cn/ayzf/sjkf20221102/202503/ea7fbc44db8f4e46bf8c7342dfd70001.shtml",
          "publishedAt": "2026-05-12",
          "periodYear": "2024年"
        }
      ],
      "narrativeEvidence": {
        "sourceId": "supplied-material",
        "verificationStatus": "TODO-待核实",
        "note": "结构化关键指标已按官方公报（2024年）更新并注明口径；区县现状文字中的其他数字仍作为委托材料线索保留，未逐项核验的部分继续标记 TODO-待核实。"
      },
      "mapIndustryIds": [
        "greenFood",
        "electronics",
        "newMaterials"
      ],
      "mapGeometryMode": "boundary",
      "mapCoordinates": [
        115.389607,
        25.232415
      ]
    },
    {
      "id": "quannan",
      "order": 15,
      "name": "全南县",
      "shortName": "全南",
      "code": "QN·15",
      "group": "specialty",
      "role": "湾区配套服务",
      "title": "电子信息 · 光电显示 · 氟新材料",
      "tagline": "承接珠三角转移，客户买的不只是产能，更是交期、可靠性和合规。",
      "industries": [
        "电子信息",
        "光电显示",
        "氟新材料",
        "智能装备"
      ],
      "coordinate": {
        "x": 69,
        "y": 78,
        "size": 16
      },
      "signals": [
        {
          "value": "电子信息",
          "label": "首位产业方向",
          "kind": "direction",
          "note": "产业方向初筛 · 电子元器件与光电显示"
        },
        {
          "value": "氟新材料",
          "label": "特色材料方向",
          "kind": "direction",
          "note": "高安全环保门槛的细分材料"
        },
        {
          "value": "智能装备",
          "label": "延伸方向",
          "kind": "direction",
          "note": "与电子制造自动化配套"
        }
      ],
      "baseline": "全南位于赣州对接粤港澳大湾区的前沿，制造业以电子信息、光电显示、氟新材料及智能装备配套为方向。承接产业转移后，企业竞争焦点从“能不能生产”转向“能否稳定交付、通过认证、控制环保风险”。",
      "contradiction": "湾区客户愿意为确定性支付溢价，但全南大量中小企业缺少独立实验室、仓储和专职合规团队。服务机会应直接绑定企业接单与交付能力，而不是泛泛提供数字化或管理咨询。",
      "opportunities": [
        {
          "id": "qn-01",
          "name": "光电与电子元器件可靠性检测",
          "track": "trust",
          "priority": "A",
          "headline": "让本地配套厂在厂门口完成客户要求的可靠性验证，缩短接单周期。",
          "why": "光电显示与电子元器件客户对寿命、环境适应、电性能与批次一致性要求高。检测样本要频繁外送，周期和沟通成本高；共享检测 + 驻厂预测试可显著缩短送样和工程反馈。",
          "payer": "光电显示与电子元器件企业、湾区品牌客户、园区平台",
          "offer": "预测试 + 可靠性检测 + 失效分析 + 客户认证资料支持",
          "model": "单项目费 + 年度测试包 + 合作实验室分成",
          "moat": "检测资源、客户标准库、工程师与快速响应",
          "validation": "盘点 15 家企业高频外送项目，与 2 家实验室形成驻点或合作排期。",
          "kpi": "送样到反馈周期 · 年度框架数 · 客户认证通过率",
          "serviceCategories": [
            "testing"
          ],
          "primaryServiceCategory": "testing",
          "previousPriority": "A",
          "priorityRationale": "需求刚性 + 付费方可识别 + 可在 90 天内形成可量化验证",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "lab-testing"
          ],
          "primarySolutionId": "lab-testing"
        },
        {
          "id": "qn-02",
          "name": "氟新材料安全环保与合规托管",
          "track": "trust",
          "priority": "B",
          "headline": "对氟材料企业，安全环保不是后台成本，而是能不能持续拿到订单的前置条件。",
          "why": "氟新材料工艺涉及危化、排放与安全管理，监管和企业客户审核严格。县域企业专职团队不足，年度化安全环保诊断、培训、应急与合规档案服务具有强刚需和高续约。",
          "payer": "氟新材料及精细化工企业、园区平台、下游客户",
          "offer": "安全环保诊断 + 制度与培训 + 隐患排查 + 应急演练 + 合规档案",
          "model": "年度托管费 + 专项整改项目费 + 园区平台服务费",
          "moat": "行业专家、法规与隐患数据库、园区长期合同",
          "validation": "为 3 家企业做免费差距诊断，形成年度托管清单并签下 1 家。",
          "kpi": "隐患整改闭环率 · 审核通过率 · 年度续约 · 事故为零",
          "serviceCategories": [
            "green",
            "legal",
            "consulting",
            "hr"
          ],
          "primaryServiceCategory": "green",
          "previousPriority": "A",
          "priorityRationale": "场景成立，但需要联合试点、资源整合或更长的销售周期",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "compliance-trace",
            "energy-ai",
            "hr-training"
          ],
          "primarySolutionId": "compliance-trace"
        },
        {
          "id": "qn-03",
          "name": "园区电子企业集采、共享仓储与 VMI",
          "track": "supply",
          "priority": "B",
          "headline": "多品类、小批量电子配套厂最怕缺料、压库和急单，共享仓配能把不确定性降下来。",
          "why": "园区电子企业采购的阻容、结构件、包材等存在共性与交期波动。集采与 VMI 共享仓可提高议价、降低安全库存，并通过库存数据提升齐套率和交付承诺。",
          "payer": "电子与智能装备企业、材料供应商、园区平台",
          "offer": "共性物料集采 + VMI 共享仓 + 齐套与交期看板 + 物流配送",
          "model": "集采服务费 + 仓储操作费 + 系统订阅费",
          "moat": "订单聚合、供应商网络、库存数据与仓配能力",
          "validation": "选 2 类共性物料、10 家企业，比较集采价、库存天数与缺料频次。",
          "kpi": "采购降本 · 库存周转 · 齐套率 · 缺料停线下降",
          "serviceCategories": [
            "logistics",
            "supplyChain",
            "software"
          ],
          "primaryServiceCategory": "logistics",
          "previousPriority": "B",
          "priorityRationale": "场景成立，但需要联合试点、资源整合或更长的销售周期",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "logistics-vmi",
            "supply-collab"
          ],
          "primarySolutionId": "logistics-vmi"
        }
      ],
      "roadmap": [
        {
          "period": "0–4 个月",
          "title": "围绕湾区客户标准做服务",
          "text": "收集 20 家企业的客户认证、安全环保和交付要求，形成高频缺口清单。"
        },
        {
          "period": "4–12 个月",
          "title": "用合作网络减轻重投入",
          "text": "检测采用合作实验室 + 驻点工程师，仓储从两类共性物料试点。"
        },
        {
          "period": "12–36 个月",
          "title": "成为湾区配套的服务门户",
          "text": "将检测、安环、VMI 与数据服务打包，向定南、信丰等南部县区延伸。"
        }
      ],
      "risks": [
        "安全环保托管必须有对应资质与专业团队，不能用通用咨询方式承接高风险事项。",
        "VMI 共享仓会占用现金流，应先做集采与库存数据服务，谨慎承担库存所有权。"
      ],
      "leadIndustry": "电子信息与光电显示",
      "characteristicIndustries": [
        "电子信息",
        "光电显示",
        "氟新材料",
        "智能装备"
      ],
      "parks": [
        {
          "id": "quannan-park-todo",
          "name": "TODO-待核实",
          "level": "TODO-待核实",
          "note": "待以园区名录、政府工作报告或自然资源/发改部门资料核验。",
          "verificationStatus": "TODO-待核实"
        }
      ],
      "parkStatus": "TODO-待核实",
      "representativeEntities": [
        {
          "id": "quannan-entity-todo",
          "name": "TODO-待核实",
          "role": "代表企业 / 项目 / 关键平台",
          "verificationStatus": "TODO-待核实",
          "sourceId": "public-official-todo"
        }
      ],
      "representativeEntitiesNote": "代表企业待补充；以承接转移和湾区配套环节识别链条。",
      "chainLinks": [
        "光电显示",
        "电子元器件",
        "氟新材料",
        "智能装备配套"
      ],
      "fifteenthFive": "承接粤港澳大湾区产业转移，提升电子信息、光电显示、氟新材料与智能装备配套能力。",
      "fifteenthFiveStatus": "研究梳理，待以正式规划原文核验；TODO-待核实",
      "keyMetrics": [
        {
          "id": "gdp",
          "label": "地区生产总值（GDP）",
          "display": "118.85 亿元",
          "value": 118.85,
          "unit": "亿元",
          "scope": "地区生产总值（现价，初步核算）",
          "periodYear": "2024年",
          "sourceId": "official-quannan-2024",
          "sourceTitle": "全南县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "全南县人民政府",
          "sourceUrl": "https://www.quannan.gov.cn/qnxxxgk/qn53464/202506/670caf8320964ac08ca489f79777c690.shtml",
          "sourcePublishedAt": "2025-06-09",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "公报口径，比上年增长4.5%。",
          "originStatus": "官方公报"
        },
        {
          "id": "industrialAddedValue",
          "label": "全部工业增加值",
          "display": "TODO-待核实",
          "value": null,
          "unit": "亿元",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "规上工业增加值增长13.7%；未披露全部工业增加值绝对额。"
        },
        {
          "id": "aboveScaleIndustrialGrowth",
          "label": "规上工业增加值增速",
          "display": "增长 13.7%",
          "value": 13.7,
          "unit": "%",
          "scope": "规模以上工业增加值同比增速（可比价）",
          "periodYear": "2024年",
          "sourceId": "official-quannan-2024",
          "sourceTitle": "全南县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "全南县人民政府",
          "sourceUrl": "https://www.quannan.gov.cn/qnxxxgk/qn53464/202506/670caf8320964ac08ca489f79777c690.shtml",
          "sourcePublishedAt": "2025-06-09",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "规上工业增加值增长13.7%；未披露全部工业增加值绝对额。",
          "originStatus": "官方公报"
        },
        {
          "id": "scale",
          "label": "规上工业营业收入",
          "display": "109.32 亿元",
          "value": 109.32,
          "unit": "亿元",
          "scope": "规模以上工业企业营业收入（现价）",
          "periodYear": "2024年",
          "sourceId": "official-quannan-2024",
          "sourceTitle": "全南县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "全南县人民政府",
          "sourceUrl": "https://www.quannan.gov.cn/qnxxxgk/qn53464/202506/670caf8320964ac08ca489f79777c690.shtml",
          "sourcePublishedAt": "2025-06-09",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "规上工业企业营业收入109.32亿元，增长1.5%。",
          "originStatus": "官方公报"
        },
        {
          "id": "industrialStructure",
          "label": "官方产业结构",
          "display": "15.5 : 42.2 : 42.3",
          "value": [
            15.5,
            42.2,
            42.3
          ],
          "unit": "%",
          "scope": "三次产业结构（GDP占比，%）",
          "periodYear": "2024年",
          "sourceId": "official-quannan-2024",
          "sourceTitle": "全南县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "全南县人民政府",
          "sourceUrl": "https://www.quannan.gov.cn/qnxxxgk/qn53464/202506/670caf8320964ac08ca489f79777c690.shtml",
          "sourcePublishedAt": "2025-06-09",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "公报口径三次产业结构；并非工业内部行业结构。",
          "structure": null,
          "originStatus": "官方公报"
        },
        {
          "id": "enterpriseCount",
          "label": "规上工业企业数",
          "display": "TODO-待核实",
          "value": null,
          "unit": "亿元",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "尚未取得可追溯的官方数字；不得以编辑推算替代。"
        },
        {
          "id": "parkCount",
          "label": "园区数量",
          "display": "TODO-待核实",
          "value": null,
          "unit": "个",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "尚未取得可追溯的官方数字；不得以编辑推算替代。"
        }
      ],
      "sources": [
        {
          "sourceId": "supplied-material",
          "use": "产业方向、部分企业与量化信号",
          "status": "TODO-待核实"
        },
        {
          "sourceId": "public-official-todo",
          "use": "GDP、规上工业增加值、园区、企业名录、产业结构与年份口径",
          "status": "TODO-待核实"
        },
        {
          "sourceId": "official-quannan-2024",
          "use": "GDP、产业结构、工业增加值、规上工业增速/营收、企业数与园区",
          "status": "已核验（官方公开资料）",
          "url": "https://www.quannan.gov.cn/qnxxxgk/qn53464/202506/670caf8320964ac08ca489f79777c690.shtml",
          "publishedAt": "2025-06-09",
          "periodYear": "2024年"
        }
      ],
      "narrativeEvidence": {
        "sourceId": "supplied-material",
        "verificationStatus": "TODO-待核实",
        "note": "结构化关键指标已按官方公报（2024年）更新并注明口径；区县现状文字中的其他数字仍作为委托材料线索保留，未逐项核验的部分继续标记 TODO-待核实。"
      },
      "mapIndustryIds": [
        "electronics",
        "newMaterials",
        "equipment"
      ],
      "mapGeometryMode": "boundary",
      "mapCoordinates": [
        114.511631,
        24.842917
      ]
    },
    {
      "id": "dingnan",
      "order": 16,
      "name": "定南县",
      "shortName": "定南",
      "code": "DN·16",
      "group": "specialty",
      "role": "赣粤门户履约节点",
      "title": "电子信息 · 新材料 · 智能制造配套",
      "tagline": "把毗邻大湾区的区位优势，做成企业愿意付费的交付确定性。",
      "industries": [
        "电子信息",
        "新材料",
        "智能制造配套",
        "绿色食品"
      ],
      "coordinate": {
        "x": 88,
        "y": 55,
        "size": 15
      },
      "signals": [
        {
          "value": "赣粤门户",
          "label": "区位特征",
          "kind": "direction",
          "note": "对接粤港澳大湾区的南部节点"
        },
        {
          "value": "电子信息",
          "label": "主导方向",
          "kind": "direction",
          "note": "电子元器件、模组与配套制造"
        },
        {
          "value": "新材料 / 绿食",
          "label": "特色方向",
          "kind": "direction",
          "note": "新材料与绿色食品加工"
        }
      ],
      "baseline": "定南位于赣州南部、毗邻粤港澳大湾区，县域制造业以电子信息、新材料、智能制造配套和绿色食品为方向。区位条件使“快交付、强合规、低库存”成为承接湾区订单的核心能力。",
      "contradiction": "高铁、高速和邻近市场并不自动变成订单。企业需要把物流时间优势转化为准交率、库存周转与客户审核通过率，这中间缺少共享仓储、检测认证与供应链协同服务。",
      "opportunities": [
        {
          "id": "dn-01",
          "name": "电子元器件与模组检测认证",
          "track": "trust",
          "priority": "B",
          "headline": "把客户要求的认证周期压短，就是最直接的接单服务。",
          "why": "湾区电子客户对可靠性、环保合规、批次一致性和资料完整度要求严格。定南企业多为中小配套厂，缺少完整测试与法规团队，共享预测试、认证辅导和报告管理有明确需求。",
          "payer": "电子元器件与模组厂、湾区客户、园区平台",
          "offer": "预测试 + 可靠性验证 + 环保合规 + 认证资料与客户审核辅导",
          "model": "项目检测费 + 年度合规包 + 客户审核辅导费",
          "moat": "合作实验室、客户标准库、认证经验与响应速度",
          "validation": "访谈 12 家电子企业，选 3 类高频认证项目形成标准报价。",
          "kpi": "认证周期 · 一次通过率 · 年度框架续签",
          "serviceCategories": [
            "testing",
            "legal"
          ],
          "primaryServiceCategory": "testing",
          "previousPriority": "A",
          "priorityRationale": "场景成立，但需要联合试点、资源整合或更长的销售周期",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "lab-testing",
            "compliance-trace"
          ],
          "primarySolutionId": "lab-testing"
        },
        {
          "id": "dn-02",
          "name": "园区共享仓储与 VMI 供应链",
          "track": "supply",
          "priority": "B",
          "headline": "做湾区客户的“前置车间仓”，让交期更短、库存更轻。",
          "why": "定南的区位适合承接湾区客户的小批量、多频次交付。共享仓、VMI 与集拼配送可以降低单个企业库存和物流成本，同时提供齐套、批次与库存可视化。",
          "payer": "电子与装备配套企业、湾区品牌客户、物料供应商",
          "offer": "VMI 管理 + 共享仓储 + 集拼配送 + 库存与齐套看板",
          "model": "仓储操作费 + 订单履约费 + 系统订阅费",
          "moat": "客户订单密度、仓配数据、供应商协同与区位",
          "validation": "与 1 个园区、10 家企业、2 家湾区客户试点两类物料 VMI。",
          "kpi": "库存周转 · 湾区交付时效 · 齐套率 · 单票成本",
          "serviceCategories": [
            "logistics",
            "supplyChain",
            "software"
          ],
          "primaryServiceCategory": "logistics",
          "previousPriority": "A",
          "priorityRationale": "场景成立，但需要联合试点、资源整合或更长的销售周期",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "logistics-vmi",
            "supply-collab"
          ],
          "primarySolutionId": "logistics-vmi"
        },
        {
          "id": "dn-03",
          "name": "新材料碳足迹与出口合规",
          "track": "trust",
          "priority": "C",
          "headline": "面向湾区与海外客户，把环保合规从成本表变成销售资料。",
          "why": "新材料企业面对客户碳足迹、有害物质限制、环境管理和供应链审核要求。县域企业缺少专门团队，可将核算、检测、体系与客户问卷响应产品化。",
          "payer": "新材料企业、出口型制造企业、下游品牌客户",
          "offer": "碳足迹核算 + 有害物质合规 + 体系辅导 + 客户问卷与审核响应",
          "model": "年度合规包 + 单产品核算费 + 审核辅导项目费",
          "moat": "法规数据库、核算方法、审核经验和客户标准模板",
          "validation": "为 5 家新材料企业做合规差距矩阵，选 2 个产品完成碳足迹核算。",
          "kpi": "问卷响应时长 · 产品核算数 · 客户审核通过率",
          "serviceCategories": [
            "legal",
            "green",
            "consulting"
          ],
          "primaryServiceCategory": "legal",
          "previousPriority": "B",
          "priorityRationale": "依赖政策、重资产、跨界数据或长周期客户教育，先小额验证",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "compliance-trace",
            "export-compliance"
          ],
          "primarySolutionId": "compliance-trace"
        }
      ],
      "roadmap": [
        {
          "period": "0–4 个月",
          "title": "把区位翻译成服务清单",
          "text": "围绕湾区客户审核、交付、库存三类要求，盘点 20 家企业缺口。"
        },
        {
          "period": "4–12 个月",
          "title": "跑通一个前置仓样板",
          "text": "以两类物料试点 VMI，同时建立高频检测认证合作网络。"
        },
        {
          "period": "12–36 个月",
          "title": "形成赣粤门户服务包",
          "text": "将 VMI、检测、碳合规打包，为沿赣深通道的县区企业提供服务。"
        }
      ],
      "risks": [
        "共享仓与 VMI 需明确库存所有权、损耗与呆滞责任，避免服务商变成重资产贸易商。",
        "认证检测要与有资质实验室合作，本页建议的“预测试 + 辅导”不能替代法定检测报告。"
      ],
      "leadIndustry": "电子信息与新材料",
      "characteristicIndustries": [
        "电子信息",
        "新材料",
        "智能制造配套",
        "绿色食品"
      ],
      "parks": [
        {
          "id": "dingnan-park-todo",
          "name": "TODO-待核实",
          "level": "TODO-待核实",
          "note": "待以园区名录、政府工作报告或自然资源/发改部门资料核验。",
          "verificationStatus": "TODO-待核实"
        }
      ],
      "parkStatus": "TODO-待核实",
      "representativeEntities": [
        {
          "id": "dingnan-entity-todo",
          "name": "TODO-待核实",
          "role": "代表企业 / 项目 / 关键平台",
          "verificationStatus": "TODO-待核实",
          "sourceId": "public-official-todo"
        }
      ],
      "representativeEntitiesNote": "代表企业待补充；重点先看湾区配套与履约环节。",
      "chainLinks": [
        "电子元器件/模组",
        "新材料",
        "智能制造配套",
        "绿色食品"
      ],
      "fifteenthFive": "依托赣粤门户区位，提升电子信息、新材料、智能制造配套和绿色食品的交付与合规能力。",
      "fifteenthFiveStatus": "研究梳理，待以正式规划原文核验；TODO-待核实",
      "keyMetrics": [
        {
          "id": "gdp",
          "label": "地区生产总值（GDP）",
          "display": "140.27 亿元",
          "value": 140.27,
          "unit": "亿元",
          "scope": "地区生产总值（现价，初步核算）",
          "periodYear": "2024年",
          "sourceId": "official-dingnan-2024",
          "sourceTitle": "定南县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "定南县人民政府",
          "sourceUrl": "https://www.dingnan.gov.cn/dnxxxgk/gjxx/202509/6e1779a77dcf4a3191d66c83c4285c4b.shtml",
          "sourcePublishedAt": "2025-09-26",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "初步核算，按不变价增长7.2%。",
          "originStatus": "官方公报"
        },
        {
          "id": "industrialAddedValue",
          "label": "全部工业增加值",
          "display": "TODO-待核实",
          "value": null,
          "unit": "亿元",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "规上工业增加值同比增长18.6%；未披露全部工业增加值绝对额。"
        },
        {
          "id": "aboveScaleIndustrialGrowth",
          "label": "规上工业增加值增速",
          "display": "增长 18.6%",
          "value": 18.6,
          "unit": "%",
          "scope": "规模以上工业增加值同比增速（可比价）",
          "periodYear": "2024年",
          "sourceId": "official-dingnan-2024",
          "sourceTitle": "定南县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "定南县人民政府",
          "sourceUrl": "https://www.dingnan.gov.cn/dnxxxgk/gjxx/202509/6e1779a77dcf4a3191d66c83c4285c4b.shtml",
          "sourcePublishedAt": "2025-09-26",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "规上工业增加值同比增长18.6%；未披露全部工业增加值绝对额。",
          "originStatus": "官方公报"
        },
        {
          "id": "scale",
          "label": "规上工业营业收入",
          "display": "TODO-待核实",
          "value": null,
          "unit": "亿元",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "尚未取得可追溯的官方数字；不得以编辑推算替代。"
        },
        {
          "id": "industrialStructure",
          "label": "官方产业结构",
          "display": "10.1 : 44.85 : 45.05",
          "value": [
            10.1,
            44.85,
            45.05
          ],
          "unit": "%",
          "scope": "三次产业结构（GDP占比，%）",
          "periodYear": "2024年",
          "sourceId": "official-dingnan-2024",
          "sourceTitle": "定南县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "定南县人民政府",
          "sourceUrl": "https://www.dingnan.gov.cn/dnxxxgk/gjxx/202509/6e1779a77dcf4a3191d66c83c4285c4b.shtml",
          "sourcePublishedAt": "2025-09-26",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "公报口径三次产业结构；并非工业内部行业结构。",
          "structure": null,
          "originStatus": "官方公报"
        },
        {
          "id": "enterpriseCount",
          "label": "规上工业企业数",
          "display": "95 家",
          "value": 95,
          "unit": "家",
          "scope": "年末规模以上工业企业数",
          "periodYear": "2024年",
          "sourceId": "official-dingnan-2024",
          "sourceTitle": "定南县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "定南县人民政府",
          "sourceUrl": "https://www.dingnan.gov.cn/dnxxxgk/gjxx/202509/6e1779a77dcf4a3191d66c83c4285c4b.shtml",
          "sourcePublishedAt": "2025-09-26",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "年末规上工业企业95家。",
          "originStatus": "官方公报"
        },
        {
          "id": "parkCount",
          "label": "园区数量",
          "display": "TODO-待核实",
          "value": null,
          "unit": "个",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "尚未取得可追溯的官方数字；不得以编辑推算替代。"
        }
      ],
      "sources": [
        {
          "sourceId": "supplied-material",
          "use": "产业方向、部分企业与量化信号",
          "status": "TODO-待核实"
        },
        {
          "sourceId": "public-official-todo",
          "use": "GDP、规上工业增加值、园区、企业名录、产业结构与年份口径",
          "status": "TODO-待核实"
        },
        {
          "sourceId": "official-dingnan-2024",
          "use": "GDP、产业结构、工业增加值、规上工业增速/营收、企业数与园区",
          "status": "已核验（官方公开资料）",
          "url": "https://www.dingnan.gov.cn/dnxxxgk/gjxx/202509/6e1779a77dcf4a3191d66c83c4285c4b.shtml",
          "publishedAt": "2025-09-26",
          "periodYear": "2024年"
        }
      ],
      "narrativeEvidence": {
        "sourceId": "supplied-material",
        "verificationStatus": "TODO-待核实",
        "note": "结构化关键指标已按官方公报（2024年）更新并注明口径；区县现状文字中的其他数字仍作为委托材料线索保留，未逐项核验的部分继续标记 TODO-待核实。"
      },
      "mapIndustryIds": [
        "electronics",
        "newMaterials",
        "equipment",
        "greenFood"
      ],
      "mapGeometryMode": "boundary",
      "mapCoordinates": [
        115.088378,
        24.819702
      ]
    },
    {
      "id": "xingguo",
      "order": 17,
      "name": "兴国县",
      "shortName": "兴国",
      "code": "XG·17",
      "group": "specialty",
      "role": "多产业公共底座",
      "title": "电子信息 · 新材料 · 轻工食品",
      "tagline": "多产业并存时，最稳的机会是共建集采、合规、设计与电商的公共底座。",
      "industries": [
        "电子信息",
        "新材料",
        "轻工纺织",
        "绿色食品"
      ],
      "coordinate": {
        "x": 86,
        "y": 46,
        "size": 16
      },
      "signals": [
        {
          "value": "电子信息",
          "label": "工业主方向",
          "kind": "direction",
          "note": "产业方向初筛 · 承接电子制造配套"
        },
        {
          "value": "新材料",
          "label": "延伸方向",
          "kind": "direction",
          "note": "园区材料与精细制造配套"
        },
        {
          "value": "轻工 / 绿食",
          "label": "特色产业",
          "kind": "direction",
          "note": "纺织轻工与绿色食品加工"
        }
      ],
      "baseline": "兴国制造业呈现多产业并存格局，以电子信息、新材料为工业升级方向，同时拥有轻工纺织与绿色食品等特色产业。单个产业的县域密度未必最大，但跨产业的公共需求清晰。",
      "contradiction": "产业多意味着服务需求分散，如果每个产业各自建平台，很难形成经济规模。把采购、仓储、环保合规、设计电商等共性能力平台化，反而更容易降低边际成本。",
      "opportunities": [
        {
          "id": "xg-01",
          "name": "电子供应链集采与共享仓储",
          "track": "supply",
          "priority": "C",
          "headline": "把分散的小采购单合成有议价能力的大订单，把重复库存变成共享库存。",
          "why": "电子信息配套企业需要多品类、小批量的阻容、结构件、包材与辅料，单个企业议价弱、库存高。园区级集采和共享仓储可降低采购价格、缺料和资金占用。",
          "payer": "电子与智能装备企业、物料供应商、园区平台",
          "offer": "共性物料集采 + 共享仓 + VMI + 齐套配送",
          "model": "集采服务费 + 仓储操作费 + 数字化订阅",
          "moat": "订单聚合、供应商网络、库存与消耗数据",
          "validation": "从 2 类共性物料、10 家企业起步，做 90 天价格与库存对照。",
          "kpi": "集采降本 · 库存周转 · 缺料停线 · 供应商覆盖",
          "serviceCategories": [
            "supplyChain",
            "logistics",
            "software"
          ],
          "primaryServiceCategory": "supplyChain",
          "previousPriority": "A",
          "priorityRationale": "依赖政策、重资产、跨界数据或长周期客户教育，先小额验证",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "supply-collab",
            "logistics-vmi"
          ],
          "primarySolutionId": "supply-collab"
        },
        {
          "id": "xg-02",
          "name": "新材料企业清洁生产与碳足迹服务",
          "track": "trust",
          "priority": "C",
          "headline": "把环保、能耗与碳数据合成一份能用于降本、审核和接单的年度档案。",
          "why": "新材料企业面对安全环保、能耗与客户碳要求，但缺少专职团队。将清洁生产诊断、碳核算、整改项目管理与年度数据维护结合，可持续服务并形成高转换成本。",
          "payer": "新材料与精细制造企业、园区平台、下游客户",
          "offer": "清洁生产诊断 + 碳足迹核算 + 整改项目管理 + 年度数据维护",
          "model": "诊断费 + 年度顾问费 + 专项整改项目费",
          "moat": "行业数据、专家网络、审核经验与长期档案",
          "validation": "为 5 家企业做差距诊断，选择 1 个产品做完整碳足迹核算。",
          "kpi": "年度合同数 · 整改完成率 · 能耗下降 · 续约率",
          "serviceCategories": [
            "green",
            "consulting",
            "testing"
          ],
          "primaryServiceCategory": "green",
          "previousPriority": "B",
          "priorityRationale": "依赖政策、重资产、跨界数据或长周期客户教育，先小额验证",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "compliance-trace",
            "energy-ai"
          ],
          "primarySolutionId": "compliance-trace"
        },
        {
          "id": "xg-03",
          "name": "轻纺企业共享设计与内容电商",
          "track": "rd",
          "priority": "C",
          "headline": "复制于都已验证的轻纺服务包，让兴国企业以更低获客成本获得品牌能力。",
          "why": "轻工纺织企业普遍面临设计弱、渠道旧、品牌溢价低。共享设计、打样、内容电商和达人分销可按项目或年费提供，并可直接复用于都、宁都、石城的服务网络。",
          "payer": "轻纺与服装企业、园区平台、电商渠道",
          "offer": "款式与包装设计 + 内容短视频 + 店铺运营 + 小单打样",
          "model": "项目费 + 月度服务费 + 销售分成",
          "moat": "跨县设计师网络、爆款数据、共享打样与渠道",
          "validation": "联合于都服务商，为 5 家兴国企业做 10 个 SKU 与 60 天内容测试。",
          "kpi": "新品售罄率 · 线上 GMV · 设计转单 · 续约",
          "serviceCategories": [
            "brand",
            "rd",
            "consulting"
          ],
          "primaryServiceCategory": "brand",
          "previousPriority": "B",
          "priorityRationale": "依赖政策、重资产、跨界数据或长周期客户教育，先小额验证",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "design-cloud",
            "brand-cmi"
          ],
          "primarySolutionId": "design-cloud"
        }
      ],
      "roadmap": [
        {
          "period": "0–4 个月",
          "title": "从最共性的采购切入",
          "text": "盘点园区电子企业共性物料与库存，同时调研轻纺企业品牌需求。"
        },
        {
          "period": "4–12 个月",
          "title": "接入成熟网络而非重复建设",
          "text": "轻纺直接联动于都服务商，新材料合规与赣县、会昌专家协同。"
        },
        {
          "period": "12–36 个月",
          "title": "沉淀多产业公共底座",
          "text": "形成集采仓储 + 合规 + 品牌设计的园区级服务组合。"
        }
      ],
      "risks": [
        "多产业意味着资源容易分散，首年应只抓一项高频集采和一个可复制品牌项目。",
        "共享仓储需要真实订单密度支撑，不宜先建大仓再招商。"
      ],
      "leadIndustry": "电子信息与新材料",
      "characteristicIndustries": [
        "电子信息",
        "新材料",
        "轻工纺织",
        "绿色食品"
      ],
      "parks": [
        {
          "id": "xingguo-park-todo",
          "name": "TODO-待核实",
          "level": "TODO-待核实",
          "note": "待以园区名录、政府工作报告或自然资源/发改部门资料核验。",
          "verificationStatus": "TODO-待核实"
        }
      ],
      "parkStatus": "TODO-待核实",
      "representativeEntities": [
        {
          "id": "xingguo-entity-todo",
          "name": "TODO-待核实",
          "role": "代表企业 / 项目 / 关键平台",
          "verificationStatus": "TODO-待核实",
          "sourceId": "public-official-todo"
        }
      ],
      "representativeEntitiesNote": "代表企业待补充；先按多产业公共底座识别服务机会。",
      "chainLinks": [
        "电子信息配套",
        "新材料",
        "轻工纺织",
        "绿色食品"
      ],
      "fifteenthFive": "提升电子信息、新材料工业能级，推动轻工纺织与绿色食品品牌化、标准化。",
      "fifteenthFiveStatus": "研究梳理，待以正式规划原文核验；TODO-待核实",
      "keyMetrics": [
        {
          "id": "gdp",
          "label": "地区生产总值（GDP）",
          "display": "268.95 亿元",
          "value": 268.95,
          "unit": "亿元",
          "scope": "地区生产总值（现价，初步核算）",
          "periodYear": "2025年",
          "sourceId": "official-xingguo-2025",
          "sourceTitle": "兴国县2025年国民经济和社会发展统计公报",
          "sourcePublisher": "兴国县人民政府",
          "sourceUrl": "https://www.xingguo.gov.cn/xgxxxgk/c130288/202605/83ac0e25ff1443b5a48d948ce6dc8ee2.shtml",
          "sourcePublishedAt": "2026-05-18",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "2025年公报；按可比价增长5.8%。",
          "originStatus": "官方公报"
        },
        {
          "id": "industrialAddedValue",
          "label": "全部工业增加值",
          "display": "67.5 亿元",
          "value": 67.5,
          "unit": "亿元",
          "scope": "全部工业增加值（现价）",
          "periodYear": "2025年",
          "sourceId": "official-xingguo-2025",
          "sourceTitle": "兴国县2025年国民经济和社会发展统计公报",
          "sourcePublisher": "兴国县人民政府",
          "sourceUrl": "https://www.xingguo.gov.cn/xgxxxgk/c130288/202605/83ac0e25ff1443b5a48d948ce6dc8ee2.shtml",
          "sourcePublishedAt": "2026-05-18",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "全部工业增加值67.5亿元，增速9%（公报可比价口径）。",
          "originStatus": "官方公报"
        },
        {
          "id": "aboveScaleIndustrialGrowth",
          "label": "规上工业增加值增速",
          "display": "增长 13.4%",
          "value": 13.4,
          "unit": "%",
          "scope": "规模以上工业增加值同比增速（可比价）",
          "periodYear": "2025年",
          "sourceId": "official-xingguo-2025",
          "sourceTitle": "兴国县2025年国民经济和社会发展统计公报",
          "sourcePublisher": "兴国县人民政府",
          "sourceUrl": "https://www.xingguo.gov.cn/xgxxxgk/c130288/202605/83ac0e25ff1443b5a48d948ce6dc8ee2.shtml",
          "sourcePublishedAt": "2026-05-18",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "全部工业增加值67.5亿元，增长9.0%；规上工业增加值增长13.4%。",
          "originStatus": "官方公报"
        },
        {
          "id": "scale",
          "label": "规上工业营业收入",
          "display": "121.58 亿元",
          "value": 121.58,
          "unit": "亿元",
          "scope": "规模以上工业企业营业收入（现价）",
          "periodYear": "2025年",
          "sourceId": "official-xingguo-2025",
          "sourceTitle": "兴国县2025年国民经济和社会发展统计公报",
          "sourcePublisher": "兴国县人民政府",
          "sourceUrl": "https://www.xingguo.gov.cn/xgxxxgk/c130288/202605/83ac0e25ff1443b5a48d948ce6dc8ee2.shtml",
          "sourcePublishedAt": "2026-05-18",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "规上工业企业营业收入121.58亿元，增长7.9%。",
          "originStatus": "官方公报"
        },
        {
          "id": "industrialStructure",
          "label": "官方产业结构",
          "display": "15.4 : 30.3 : 54.3",
          "value": [
            15.4,
            30.3,
            54.3
          ],
          "unit": "%",
          "scope": "三次产业结构（GDP占比，%）",
          "periodYear": "2025年",
          "sourceId": "official-xingguo-2025",
          "sourceTitle": "兴国县2025年国民经济和社会发展统计公报",
          "sourcePublisher": "兴国县人民政府",
          "sourceUrl": "https://www.xingguo.gov.cn/xgxxxgk/c130288/202605/83ac0e25ff1443b5a48d948ce6dc8ee2.shtml",
          "sourcePublishedAt": "2026-05-18",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "公报口径三次产业结构；并非工业内部行业结构。",
          "structure": null,
          "originStatus": "官方公报"
        },
        {
          "id": "enterpriseCount",
          "label": "规上工业企业数",
          "display": "TODO-待核实",
          "value": null,
          "unit": "亿元",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "尚未取得可追溯的官方数字；不得以编辑推算替代。"
        },
        {
          "id": "parkCount",
          "label": "园区数量",
          "display": "TODO-待核实",
          "value": null,
          "unit": "个",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "尚未取得可追溯的官方数字；不得以编辑推算替代。"
        }
      ],
      "sources": [
        {
          "sourceId": "supplied-material",
          "use": "产业方向、部分企业与量化信号",
          "status": "TODO-待核实"
        },
        {
          "sourceId": "public-official-todo",
          "use": "GDP、规上工业增加值、园区、企业名录、产业结构与年份口径",
          "status": "TODO-待核实"
        },
        {
          "sourceId": "official-xingguo-2025",
          "use": "GDP、产业结构、工业增加值、规上工业增速/营收、企业数与园区",
          "status": "已核验（官方公开资料）",
          "url": "https://www.xingguo.gov.cn/xgxxxgk/c130288/202605/83ac0e25ff1443b5a48d948ce6dc8ee2.shtml",
          "publishedAt": "2026-05-18",
          "periodYear": "2025年"
        }
      ],
      "narrativeEvidence": {
        "sourceId": "supplied-material",
        "verificationStatus": "TODO-待核实",
        "note": "结构化关键指标已按官方公报（2025年）更新并注明口径；区县现状文字中的其他数字仍作为委托材料线索保留，未逐项核验的部分继续标记 TODO-待核实。"
      },
      "mapIndustryIds": [
        "electronics",
        "newMaterials",
        "textile",
        "greenFood"
      ],
      "mapGeometryMode": "boundary",
      "mapCoordinates": [
        115.439495,
        26.419303
      ]
    },
    {
      "id": "ningdu",
      "order": 18,
      "name": "宁都县",
      "shortName": "宁都",
      "code": "ND·18",
      "group": "specialty",
      "role": "轻纺标准品复制",
      "title": "轻纺服装 · 电子信息 · 绿色食品",
      "tagline": "接住于都外溢的成熟服务包，是宁都轻纺升级的最短路径。",
      "industries": [
        "轻纺服装",
        "电子信息",
        "绿色食品",
        "新材料配套"
      ],
      "coordinate": {
        "x": 89,
        "y": 48,
        "size": 16
      },
      "signals": [
        {
          "value": "轻纺服装",
          "label": "特色产业集群方向",
          "kind": "direction",
          "note": "产业方向初筛 · 承接服装制造与配套"
        },
        {
          "value": "电子信息",
          "label": "工业增量",
          "kind": "direction",
          "note": "电子元器件与制造配套"
        },
        {
          "value": "绿色食品",
          "label": "特色消费产业",
          "kind": "direction",
          "note": "依托地方农特产品加工"
        }
      ],
      "baseline": "宁都制造业以轻纺服装为鲜明特色，并发展电子信息、绿色食品与新材料配套。对于轻纺，宁都无需重复走一遍从零建服务能力的路，可直接接入于都已验证的设计、打样、内容与供应链标准品。",
      "contradiction": "产业升级的瓶颈不在工厂数量，而在款式、交期、渠道与质量标准。单个县自建设计和品牌团队成本高，跨县服务网络可以显著降低边际获客与交付成本。",
      "opportunities": [
        {
          "id": "nd-01",
          "name": "服装共享设计、打样与柔性供应",
          "track": "rd",
          "priority": "A",
          "headline": "不重复造平台，把于都的设计与快反能力接到宁都工厂。",
          "why": "宁都轻纺企业有制造基础，却同样面临设计与品牌短板。共享设计、样衣打样、面辅料寻源与小单快反可按订单使用，避免每家工厂养完整团队。",
          "payer": "服装与轻纺企业、电商卖家、区域公共品牌",
          "offer": "款式企划 + 样衣打样 + 面辅料寻源 + 小单快反 + 内容素材",
          "model": "设计打样项目费 + 供应链服务费 + 年度会员",
          "moat": "跨县设计师、面辅料与产能网络、履约数据",
          "validation": "联动于都 2 家服务商，为宁都 10 家企业完成 30 个款式打样。",
          "kpi": "打样转量产 · 开发周期 · 单款起订量 · 复购",
          "serviceCategories": [
            "rd",
            "supplyChain",
            "brand"
          ],
          "primaryServiceCategory": "rd",
          "previousPriority": "A",
          "priorityRationale": "需求刚性 + 付费方可识别 + 可在 90 天内形成可量化验证",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "design-cloud",
            "aps-light",
            "shared-mfg-mes"
          ],
          "primarySolutionId": "design-cloud"
        },
        {
          "id": "nd-02",
          "name": "食品安全检测与区域公用品牌",
          "track": "trust",
          "priority": "B",
          "headline": "把地方特色食品做成统一标准、统一检测、统一渠道的区域品牌。",
          "why": "地方食品品质有特色，但企业规模小、检测与品牌能力弱。以区域公用品牌为抓手，建立原料、加工、检测、溯源和包装标准，可打开商超、电商与礼品渠道。",
          "payer": "食品加工企业、合作社、区域平台、渠道商",
          "offer": "食品检测 + 质量标准 + 溯源标签 + 包装内容 + 渠道对接",
          "model": "检测费 + 品牌授权服务费 + 渠道销售分成",
          "moat": "区域品牌、质检与溯源数据、渠道资源",
          "validation": "联合 5 家企业与 1 个区域平台，先跑 1 个公共品牌系列。",
          "kpi": "授权企业数 · 检测合格率 · 品牌溢价 · 渠道复购",
          "serviceCategories": [
            "testing",
            "brand"
          ],
          "primaryServiceCategory": "testing",
          "previousPriority": "A",
          "priorityRationale": "场景成立，但需要联合试点、资源整合或更长的销售周期",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "lab-testing",
            "brand-cmi"
          ],
          "primarySolutionId": "lab-testing"
        },
        {
          "id": "nd-03",
          "name": "电子与新材料配套企业数字化品控",
          "track": "digital",
          "priority": "C",
          "headline": "用可负担的轻工具，帮县域配套厂通过大客户的质量审核。",
          "why": "电子、新材料配套企业需要来料、首件、巡检、追溯与异常闭环记录，但难以承担重实施。轻量 SaaS + 共享检测 + 链主标准模板，可提升接单资质和交付一致性。",
          "payer": "电子与新材料配套中小企业、链主、园区平台",
          "offer": "轻量 MES / 品控 + 追溯 + 共享检测撮合 + 审核辅导",
          "model": "SaaS 年费 + 实施费 + 检测撮合费",
          "moat": "链主模板、低实施成本与跨县服务网络",
          "validation": "服务 10 家配套企业，验证记录完整度、客诉与审核通过率。",
          "kpi": "上线周期 · 客诉下降 · 审核通过率 · 续费率",
          "serviceCategories": [
            "software",
            "testing"
          ],
          "primaryServiceCategory": "software",
          "previousPriority": "B",
          "priorityRationale": "依赖政策、重资产、跨界数据或长周期客户教育，先小额验证",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "lab-testing",
            "compliance-trace"
          ],
          "primarySolutionId": "lab-testing"
        }
      ],
      "roadmap": [
        {
          "period": "0–4 个月",
          "title": "接入于都服务网络",
          "text": "与于都品牌、打样、面辅料服务商建立跨县分成与交付机制。"
        },
        {
          "period": "4–12 个月",
          "title": "轻纺与食品双线打样板",
          "text": "轻纺完成 30 个款式打样，食品跑通 1 个公共品牌系列。"
        },
        {
          "period": "12–36 个月",
          "title": "成为跨县网络的南部节点",
          "text": "在宁都设共享打样与品控服务点，降低本地企业使用成本。"
        }
      ],
      "risks": [
        "跨县服务需要明确客户归属与分成，否则于都服务商缺少本地投入动力。",
        "公共品牌应避免只授权不管理，需要动态退出机制保障品质。"
      ],
      "leadIndustry": "轻纺服装与电子信息",
      "characteristicIndustries": [
        "轻纺服装",
        "电子信息",
        "绿色食品",
        "新材料配套"
      ],
      "parks": [
        {
          "id": "ningdu-park-todo",
          "name": "TODO-待核实",
          "level": "TODO-待核实",
          "note": "待以园区名录、政府工作报告或自然资源/发改部门资料核验。",
          "verificationStatus": "TODO-待核实"
        }
      ],
      "parkStatus": "TODO-待核实",
      "representativeEntities": [
        {
          "id": "ningdu-entity-todo",
          "name": "TODO-待核实",
          "role": "代表企业 / 项目 / 关键平台",
          "verificationStatus": "TODO-待核实",
          "sourceId": "public-official-todo"
        }
      ],
      "representativeEntitiesNote": "代表企业待补充；轻纺、食品品牌运营主体需以县级名录核验。",
      "chainLinks": [
        "轻纺服装",
        "面辅料与打样",
        "电子信息",
        "绿色食品"
      ],
      "fifteenthFive": "推动轻纺服装品牌化与柔性化，延伸电子信息、绿色食品及新材料配套。",
      "fifteenthFiveStatus": "研究梳理，待以正式规划原文核验；TODO-待核实",
      "keyMetrics": [
        {
          "id": "gdp",
          "label": "地区生产总值（GDP）",
          "display": "302.73 亿元",
          "value": 302.73,
          "unit": "亿元",
          "scope": "地区生产总值（现价，初步核算）",
          "periodYear": "2025年",
          "sourceId": "official-ningdu-2025",
          "sourceTitle": "宁都县2025年国民经济和社会发展统计公报",
          "sourcePublisher": "宁都县人民政府",
          "sourceUrl": "https://www.ningdu.gov.cn/ndxxxgk/c100943tjxx/202607/d5222bd87ad24ba7969e5908345221ed.shtml",
          "sourcePublishedAt": "2026-07-10",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "2025年公报；初步核算，比上年增长5.6%。",
          "originStatus": "官方公报"
        },
        {
          "id": "industrialAddedValue",
          "label": "全部工业增加值",
          "display": "74.22 亿元",
          "value": 74.22,
          "unit": "亿元",
          "scope": "全部工业增加值（现价）",
          "periodYear": "2025年",
          "sourceId": "official-ningdu-2025",
          "sourceTitle": "宁都县2025年国民经济和社会发展统计公报",
          "sourcePublisher": "宁都县人民政府",
          "sourceUrl": "https://www.ningdu.gov.cn/ndxxxgk/c100943tjxx/202607/d5222bd87ad24ba7969e5908345221ed.shtml",
          "sourcePublishedAt": "2026-07-10",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "全部工业增加值74.22亿元，增速8.1%（公报可比价口径）。",
          "originStatus": "官方公报"
        },
        {
          "id": "aboveScaleIndustrialGrowth",
          "label": "规上工业增加值增速",
          "display": "增长 12.8%",
          "value": 12.8,
          "unit": "%",
          "scope": "规模以上工业增加值同比增速（可比价）",
          "periodYear": "2025年",
          "sourceId": "official-ningdu-2025",
          "sourceTitle": "宁都县2025年国民经济和社会发展统计公报",
          "sourcePublisher": "宁都县人民政府",
          "sourceUrl": "https://www.ningdu.gov.cn/ndxxxgk/c100943tjxx/202607/d5222bd87ad24ba7969e5908345221ed.shtml",
          "sourcePublishedAt": "2026-07-10",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "全部工业增加值74.22亿元，增长8.1%；规上工业增加值增长12.8%。",
          "originStatus": "官方公报"
        },
        {
          "id": "scale",
          "label": "规上工业营业收入",
          "display": "108.3 亿元",
          "value": 108.3,
          "unit": "亿元",
          "scope": "规模以上工业企业营业收入（现价）",
          "periodYear": "2025年",
          "sourceId": "official-ningdu-2025",
          "sourceTitle": "宁都县2025年国民经济和社会发展统计公报",
          "sourcePublisher": "宁都县人民政府",
          "sourceUrl": "https://www.ningdu.gov.cn/ndxxxgk/c100943tjxx/202607/d5222bd87ad24ba7969e5908345221ed.shtml",
          "sourcePublishedAt": "2026-07-10",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "规上工业企业营业收入108.3亿元，增长27.5%。",
          "originStatus": "官方公报"
        },
        {
          "id": "industrialStructure",
          "label": "官方产业结构",
          "display": "18.7 : 33.5 : 47.8",
          "value": [
            18.7,
            33.5,
            47.8
          ],
          "unit": "%",
          "scope": "三次产业结构（GDP占比，%）",
          "periodYear": "2025年",
          "sourceId": "official-ningdu-2025",
          "sourceTitle": "宁都县2025年国民经济和社会发展统计公报",
          "sourcePublisher": "宁都县人民政府",
          "sourceUrl": "https://www.ningdu.gov.cn/ndxxxgk/c100943tjxx/202607/d5222bd87ad24ba7969e5908345221ed.shtml",
          "sourcePublishedAt": "2026-07-10",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "公报口径三次产业结构；并非工业内部行业结构。",
          "structure": null,
          "originStatus": "官方公报"
        },
        {
          "id": "enterpriseCount",
          "label": "规上工业企业数",
          "display": "120 家",
          "value": 120,
          "unit": "家",
          "scope": "年末规模以上工业企业数",
          "periodYear": "2025年",
          "sourceId": "official-ningdu-2025",
          "sourceTitle": "宁都县2025年国民经济和社会发展统计公报",
          "sourcePublisher": "宁都县人民政府",
          "sourceUrl": "https://www.ningdu.gov.cn/ndxxxgk/c100943tjxx/202607/d5222bd87ad24ba7969e5908345221ed.shtml",
          "sourcePublishedAt": "2026-07-10",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "年末规上工业企业120家。",
          "originStatus": "官方公报"
        },
        {
          "id": "parkCount",
          "label": "园区数量",
          "display": "TODO-待核实",
          "value": null,
          "unit": "个",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "尚未取得可追溯的官方数字；不得以编辑推算替代。"
        }
      ],
      "sources": [
        {
          "sourceId": "supplied-material",
          "use": "产业方向、部分企业与量化信号",
          "status": "TODO-待核实"
        },
        {
          "sourceId": "public-official-todo",
          "use": "GDP、规上工业增加值、园区、企业名录、产业结构与年份口径",
          "status": "TODO-待核实"
        },
        {
          "sourceId": "official-ningdu-2025",
          "use": "GDP、产业结构、工业增加值、规上工业增速/营收、企业数与园区",
          "status": "已核验（官方公开资料）",
          "url": "https://www.ningdu.gov.cn/ndxxxgk/c100943tjxx/202607/d5222bd87ad24ba7969e5908345221ed.shtml",
          "publishedAt": "2026-07-10",
          "periodYear": "2025年"
        }
      ],
      "narrativeEvidence": {
        "sourceId": "supplied-material",
        "verificationStatus": "TODO-待核实",
        "note": "结构化关键指标已按官方公报（2025年）更新并注明口径；区县现状文字中的其他数字仍作为委托材料线索保留，未逐项核验的部分继续标记 TODO-待核实。"
      },
      "mapIndustryIds": [
        "textile",
        "electronics",
        "greenFood",
        "newMaterials"
      ],
      "mapGeometryMode": "boundary",
      "mapCoordinates": [
        116.005963,
        26.58449
      ]
    },
    {
      "id": "huichang",
      "order": 19,
      "name": "会昌县",
      "shortName": "会昌",
      "code": "HC·19",
      "group": "specialty",
      "role": "化工服务包深耕",
      "title": "氟盐新材料 · 食品加工",
      "tagline": "会昌需要的是高门槛“化工服务包”，而不是泛泛的生产性服务清单。",
      "industries": [
        "氟盐新材料",
        "有色金属",
        "食品加工",
        "电子信息配套"
      ],
      "coordinate": {
        "x": 57,
        "y": 80,
        "size": 17
      },
      "signals": [
        {
          "value": "氟盐新材料",
          "label": "首位产业方向",
          "kind": "direction",
          "note": "产业方向初筛 · 依托萤石与盐卤资源"
        },
        {
          "value": "有色金属",
          "label": "资源型配套",
          "kind": "direction",
          "note": "矿业与材料加工基础"
        },
        {
          "value": "特色食品",
          "label": "消费产业补充",
          "kind": "direction",
          "note": "以地方米粉、酱干等加工为代表"
        }
      ],
      "baseline": "会昌制造业以氟盐新材料为最鲜明的工业方向，依托萤石、盐卤等资源延伸精细化工与新材料，并配套有色金属加工及地方特色食品产业。化工属性决定了安全、环保、检测和中试服务的强绑定。",
      "contradiction": "化工企业愿意为合规、安全和工艺稳定性付费，但普通县域服务商很难达到门槛。检测、安全环保、中试放大彼此强关联，一旦建立信任就能形成长合同；食品品牌则是另一条消费曲线。",
      "opportunities": [
        {
          "id": "hc-01",
          "name": "氟盐新材料公共检测与安全环保托管",
          "track": "trust",
          "priority": "A",
          "headline": "把检测、安环、培训与应急做成一张年度服务合同。",
          "why": "氟盐与精细化工对原料纯度、杂质、排放、危化管理和应急要求高。县域企业缺少完整专业团队，园区也需统一提升管理，独立第三方年度托管有稳定刚需。",
          "payer": "氟盐与精细化工企业、园区平台、下游客户",
          "offer": "原料与产品检测 + 隐患排查 + 安全环保培训 + 应急演练 + 合规档案",
          "model": "年度托管费 + 检测费 + 专项整改项目费",
          "moat": "专业资质、行业专家、法规与隐患数据库、园区入口",
          "validation": "联合专业机构为 3 家企业做诊断，形成年度托管报价并签下 1 家。",
          "kpi": "隐患闭环率 · 检测批次 · 客户审核通过 · 年度续约",
          "serviceCategories": [
            "testing",
            "green",
            "legal",
            "hr"
          ],
          "primaryServiceCategory": "testing",
          "previousPriority": "A",
          "priorityRationale": "需求刚性 + 付费方可识别 + 可在 90 天内形成可量化验证",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "lab-testing",
            "energy-ai",
            "hr-training"
          ],
          "primarySolutionId": "lab-testing"
        },
        {
          "id": "hc-02",
          "name": "氟盐产业链中试与工艺放大",
          "track": "rd",
          "priority": "C",
          "headline": "把资源端的原料优势，延伸到高附加值精细化学品的工艺能力。",
          "why": "氟盐产业链向含氟精细化学品、新材料延伸，需要在安全受控环境做小试、中试和工艺放大。企业自建中试装置成本高，园区级共享中试与工程团队可降低创新门槛。",
          "payer": "氟盐与精细化工企业、研发团队、产业链链主",
          "offer": "工艺可行性评估 + 安全评估 + 中试放大 + 稳定性验证",
          "model": "中试项目费 + 设备机时 + 成果转化分成",
          "moat": "安全资质、工程团队、工艺包与中试装置",
          "validation": "形成 5 个企业技术需求清单，选 1 个低风险工艺做联合立项。",
          "kpi": "中试项目数 · 良率 / 纯度 · 放大周期 · 转产率",
          "serviceCategories": [
            "rd",
            "testing",
            "green"
          ],
          "primaryServiceCategory": "rd",
          "previousPriority": "B",
          "priorityRationale": "依赖政策、重资产、跨界数据或长周期客户教育，先小额验证",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "pilot-shared",
            "rnd-materials",
            "lab-testing"
          ],
          "primarySolutionId": "pilot-shared"
        },
        {
          "id": "hc-03",
          "name": "特色食品品牌与内容电商",
          "track": "rd",
          "priority": "B",
          "headline": "用区域故事和统一标准，把地方小吃从“土特产”做成可复购品牌。",
          "why": "米粉、酱干等地方食品有特色与故事，但企业小、包装旧、渠道弱。将食品安全、产品标准、包装设计、内容短视频和电商分销整合，可打开年轻消费与礼品市场。",
          "payer": "特色食品加工企业、合作社、区域平台、渠道商",
          "offer": "产品与包装升级 + 食品检测 + 内容电商 + 渠道分销",
          "model": "品牌项目费 + 销售分成 + 渠道服务费",
          "moat": "区域故事、产品标准、内容与渠道数据",
          "validation": "选 3 家食品企业、10 个 SKU 做 90 天内容电商测试。",
          "kpi": "线上 GMV · 复购率 · 客单价 · 包装 / 产品升级数",
          "serviceCategories": [
            "brand",
            "consulting"
          ],
          "primaryServiceCategory": "brand",
          "previousPriority": "B",
          "priorityRationale": "场景成立，但需要联合试点、资源整合或更长的销售周期",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "brand-cmi"
          ],
          "primarySolutionId": "brand-cmi"
        }
      ],
      "roadmap": [
        {
          "period": "0–4 个月",
          "title": "先用安环诊断建立信任",
          "text": "联动专业化工机构进园区，以免费诊断、合规培训打开企业大门。"
        },
        {
          "period": "4–12 个月",
          "title": "签年度合同并孵化中试项目",
          "text": "把安环、检测与整改打包，同时选 1 个工艺做中试可行性研究。"
        },
        {
          "period": "12–36 个月",
          "title": "形成氟盐化工服务品牌",
          "text": "沉淀安全、检测、中试能力，服务赣南及周边精细化工园区。"
        }
      ],
      "risks": [
        "安全环保与中试均属强监管领域，必须以有资质主体承接，服务商定位为运营与整合方更稳妥。",
        "食品品牌与化工服务能力差异大，建议独立团队或独立品牌运营，避免资源与认知冲突。"
      ],
      "leadIndustry": "氟盐新材料",
      "characteristicIndustries": [
        "氟盐新材料",
        "有色金属",
        "食品加工",
        "电子信息配套"
      ],
      "parks": [
        {
          "id": "huichang-park-official",
          "name": "会昌工业园区（公报口径）",
          "level": "TODO-待核实",
          "note": "2024年园区工业主营业务收入129.78亿元。 园区级别与完整边界仍为 TODO-待核实。",
          "sourceId": "official-huichang-2024",
          "verificationStatus": "已核验（官方公开资料）",
          "periodYear": "2024年"
        }
      ],
      "parkStatus": "园区名称已核验；级别待核实",
      "representativeEntities": [
        {
          "id": "huichang-entity-todo",
          "name": "TODO-待核实",
          "role": "代表企业 / 项目 / 关键平台",
          "verificationStatus": "TODO-待核实",
          "sourceId": "public-official-todo"
        }
      ],
      "representativeEntitiesNote": "代表企业待补充；化工企业与食品加工主体需分别核验。",
      "chainLinks": [
        "萤石/盐卤原料",
        "氟盐新材料",
        "精细化工",
        "米粉/酱干等特色食品"
      ],
      "fifteenthFive": "做强氟盐新材料首位产业，推动精细化工与新材料延伸，提升地方特色食品品牌。",
      "fifteenthFiveStatus": "研究梳理，待以正式规划原文核验；TODO-待核实",
      "keyMetrics": [
        {
          "id": "gdp",
          "label": "地区生产总值（GDP）",
          "display": "174.53 亿元",
          "value": 174.53,
          "unit": "亿元",
          "scope": "地区生产总值（现价，初步核算）",
          "periodYear": "2024年",
          "sourceId": "official-huichang-2024",
          "sourceTitle": "会昌县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "会昌县人民政府",
          "sourceUrl": "https://www.huichang.gov.cn/hcxxxgk/hc1380/202504/002d0478bc06461cbd2fc31ea936163a.shtml",
          "sourcePublishedAt": "2025-04-27",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "按可比价增长5.3%。",
          "originStatus": "官方公报"
        },
        {
          "id": "industrialAddedValue",
          "label": "全部工业增加值",
          "display": "TODO-待核实",
          "value": null,
          "unit": "亿元",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "规上工业增加值增长9.6%；公报未披露全部工业增加值绝对额。"
        },
        {
          "id": "aboveScaleIndustrialGrowth",
          "label": "规上工业增加值增速",
          "display": "增长 9.6%",
          "value": 9.6,
          "unit": "%",
          "scope": "规模以上工业增加值同比增速（可比价）",
          "periodYear": "2024年",
          "sourceId": "official-huichang-2024",
          "sourceTitle": "会昌县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "会昌县人民政府",
          "sourceUrl": "https://www.huichang.gov.cn/hcxxxgk/hc1380/202504/002d0478bc06461cbd2fc31ea936163a.shtml",
          "sourcePublishedAt": "2025-04-27",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "规上工业增加值增长9.6%；公报未披露全部工业增加值绝对额。",
          "originStatus": "官方公报"
        },
        {
          "id": "scale",
          "label": "规上工业营业收入",
          "display": "132.28 亿元",
          "value": 132.28,
          "unit": "亿元",
          "scope": "规模以上工业企业营业收入（现价）",
          "periodYear": "2024年",
          "sourceId": "official-huichang-2024",
          "sourceTitle": "会昌县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "会昌县人民政府",
          "sourceUrl": "https://www.huichang.gov.cn/hcxxxgk/hc1380/202504/002d0478bc06461cbd2fc31ea936163a.shtml",
          "sourcePublishedAt": "2025-04-27",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "规上工业企业主营业务收入132.28亿元，下降5.6%。",
          "originStatus": "官方公报"
        },
        {
          "id": "industrialStructure",
          "label": "官方产业结构",
          "display": "17.1 : 35.8 : 47.1",
          "value": [
            17.1,
            35.8,
            47.1
          ],
          "unit": "%",
          "scope": "三次产业结构（GDP占比，%）",
          "periodYear": "2024年",
          "sourceId": "official-huichang-2024",
          "sourceTitle": "会昌县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "会昌县人民政府",
          "sourceUrl": "https://www.huichang.gov.cn/hcxxxgk/hc1380/202504/002d0478bc06461cbd2fc31ea936163a.shtml",
          "sourcePublishedAt": "2025-04-27",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "公报口径三次产业结构；并非工业内部行业结构。",
          "structure": null,
          "originStatus": "官方公报"
        },
        {
          "id": "enterpriseCount",
          "label": "规上工业企业数",
          "display": "TODO-待核实",
          "value": null,
          "unit": "亿元",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "尚未取得可追溯的官方数字；不得以编辑推算替代。"
        },
        {
          "id": "parkCount",
          "label": "园区数量",
          "display": "1 个（公报口径）",
          "value": 1,
          "unit": "个",
          "scope": "官方公报明确提及的工业园区/开发区",
          "periodYear": "2024年",
          "sourceId": "official-huichang-2024",
          "sourceTitle": "会昌县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "会昌县人民政府",
          "sourceUrl": "https://www.huichang.gov.cn/hcxxxgk/hc1380/202504/002d0478bc06461cbd2fc31ea936163a.shtml",
          "sourcePublishedAt": "2025-04-27",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "公报明确提及会昌工业园区（公报口径）；不推断其他未披露园区。",
          "originStatus": "官方公报"
        }
      ],
      "sources": [
        {
          "sourceId": "supplied-material",
          "use": "产业方向、部分企业与量化信号",
          "status": "TODO-待核实"
        },
        {
          "sourceId": "public-official-todo",
          "use": "GDP、规上工业增加值、园区、企业名录、产业结构与年份口径",
          "status": "TODO-待核实"
        },
        {
          "sourceId": "official-huichang-2024",
          "use": "GDP、产业结构、工业增加值、规上工业增速/营收、企业数与园区",
          "status": "已核验（官方公开资料）",
          "url": "https://www.huichang.gov.cn/hcxxxgk/hc1380/202504/002d0478bc06461cbd2fc31ea936163a.shtml",
          "publishedAt": "2025-04-27",
          "periodYear": "2024年"
        }
      ],
      "narrativeEvidence": {
        "sourceId": "supplied-material",
        "verificationStatus": "TODO-待核实",
        "note": "结构化关键指标已按官方公报（2024年）更新并注明口径；区县现状文字中的其他数字仍作为委托材料线索保留，未逐项核验的部分继续标记 TODO-待核实。"
      },
      "mapIndustryIds": [
        "newMaterials",
        "greenFood"
      ],
      "mapGeometryMode": "boundary",
      "mapCoordinates": [
        115.75834,
        25.500701
      ]
    },
    {
      "id": "shicheng",
      "order": 20,
      "name": "石城县",
      "shortName": "石城",
      "code": "SC·20",
      "group": "specialty",
      "role": "小体量网络嵌入",
      "title": "鞋服制造 · 绿色食品 · 矿产品加工",
      "tagline": "小体量、强标签产业，不必自建重平台，关键是接入成熟服务网络。",
      "industries": [
        "鞋服制造",
        "绿色食品",
        "硅石及矿产品加工",
        "文旅消费"
      ],
      "coordinate": {
        "x": 87,
        "y": 44,
        "size": 16
      },
      "signals": [
        {
          "value": "鞋服制造",
          "label": "特色产业集群方向",
          "kind": "direction",
          "note": "产业方向初筛 · 承接沿海鞋服产业转移"
        },
        {
          "value": "白莲等绿食",
          "label": "强区域标签",
          "kind": "direction",
          "note": "特色农产品加工与区域品牌"
        },
        {
          "value": "硅石及矿产品",
          "label": "资源型配套",
          "kind": "direction",
          "note": "非金属矿加工与材料延伸"
        }
      ],
      "baseline": "石城制造业以鞋服制造和绿色食品为鲜明特色，并拥有硅石及矿产品加工等资源型产业。文旅消费带来品牌曝光，但制造业升级仍需通过共享设计、内容电商、检测溯源和柔性供应链实现。",
      "contradiction": "县域体量不足以支撑每个环节都自建平台。更聪明的路径是“网络嵌入”：接入于都、南康等成熟服务网络，在石城设轻量触点，把设计、打样、检测与渠道能力送到企业门口。",
      "opportunities": [
        {
          "id": "sc-01",
          "name": "鞋服共享设计、打样与内容电商",
          "track": "rd",
          "priority": "A",
          "headline": "把沿海转移来的制造能力，升级成能直接面对消费者的产品与品牌能力。",
          "why": "鞋服企业擅长生产、弱于款式、视觉与渠道。共享设计与打样降低新品开发成本，内容电商与达人分销帮助工厂直接验证市场，形成从代工向品牌的小步升级。",
          "payer": "鞋服工厂、电商卖家、区域品牌与文旅文创主体",
          "offer": "鞋服款式与包装设计 + 样件打样 + 短视频内容 + 店铺运营",
          "model": "设计打样费 + 月度服务费 + 销售分成",
          "moat": "跨县设计师网络、爆款数据、共享打样与渠道",
          "validation": "接入于都 / 沿海设计资源，为 8 家工厂开发 20 个款式并测试内容。",
          "kpi": "打样转量产 · 线上 GMV · 售罄率 · 年度续约",
          "serviceCategories": [
            "brand",
            "rd",
            "consulting"
          ],
          "primaryServiceCategory": "brand",
          "previousPriority": "A",
          "priorityRationale": "需求刚性 + 付费方可识别 + 可在 90 天内形成可量化验证",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "design-cloud",
            "brand-cmi"
          ],
          "primarySolutionId": "design-cloud"
        },
        {
          "id": "sc-02",
          "name": "白莲等绿色食品检测与区域品牌",
          "track": "trust",
          "priority": "B",
          "headline": "用检测、标准和溯源守住区域标签，再用统一品牌去拿更高价渠道。",
          "why": "白莲等特色食品有强区域认知，但分散经营容易导致标准不一、真假混杂。建立检测、分级、溯源、包装与授权标准，可保护区域品牌并提高渠道溢价。",
          "payer": "食品与农产品加工企业、合作社、区域平台、渠道商",
          "offer": "食品检测 + 分级标准 + 溯源标签 + 包装内容 + 渠道对接",
          "model": "检测费 + 品牌授权服务费 + 渠道销售分成",
          "moat": "区域品牌、检测与溯源数据、稳定渠道",
          "validation": "联合 5 家主体建立 1 套白莲标准与检测清单，跑首批授权产品。",
          "kpi": "授权主体数 · 抽检合格率 · 品牌溢价 · 渠道复购",
          "serviceCategories": [
            "testing",
            "brand",
            "software"
          ],
          "primaryServiceCategory": "testing",
          "previousPriority": "A",
          "priorityRationale": "场景成立，但需要联合试点、资源整合或更长的销售周期",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "lab-testing",
            "brand-cmi",
            "compliance-trace"
          ],
          "primarySolutionId": "lab-testing"
        },
        {
          "id": "sc-03",
          "name": "鞋服小单快反供应链协同",
          "track": "supply",
          "priority": "B",
          "headline": "不建大平台，先把面辅料寻源、产能排期与统一验货接入跨县网络。",
          "why": "石城鞋服企业需要小单、多款、快返，但单厂面辅料议价与产能弹性有限。接入宁都、于都及沿海供应链网络，共享寻源、排产与验货，可降低起订量和等待时间。",
          "payer": "鞋服工厂、电商与品牌客户、面辅料供应商",
          "offer": "面辅料寻源 + 小单排产 + 统一验货 + 跨县产能调度",
          "model": "供应链服务费 + 集采价差 + 验货费",
          "moat": "跨县产能网络、履约数据与品控标准",
          "validation": "接入 20 家石城工厂，选 2 类面辅料与 5 个外协工序试点。",
          "kpi": "起订量下降 · 返单周期 · 准交率 · 外协成本",
          "serviceCategories": [
            "supplyChain",
            "software",
            "logistics"
          ],
          "primaryServiceCategory": "supplyChain",
          "previousPriority": "B",
          "priorityRationale": "场景成立，但需要联合试点、资源整合或更长的销售周期",
          "evidenceStatus": "TODO-待核实",
          "economicsStatus": "产品形态、付费逻辑与 90 天验证为编辑研判，需企业访谈验证",
          "solutionIds": [
            "aps-light",
            "supply-collab"
          ],
          "primarySolutionId": "aps-light"
        }
      ],
      "roadmap": [
        {
          "period": "0–4 个月",
          "title": "做轻量服务触点",
          "text": "与于都、宁都及沿海服务商合作，在石城设客户经理与共享打样点。"
        },
        {
          "period": "4–12 个月",
          "title": "双线跑样板",
          "text": "鞋服完成 20 个款式开发，白莲完成标准、检测与首批授权产品。"
        },
        {
          "period": "12–36 个月",
          "title": "嵌入赣州轻纺服务网络",
          "text": "与南康、于都、宁都形成跨县设计、供应链与品牌协作网络。"
        }
      ],
      "risks": [
        "石城不应重复建设大型设计、检测或仓储平台，首年重点是接入网络与培养本地客户经理。",
        "区域食品品牌需防范贴牌滥用，应设置检测、抽检与退出机制。"
      ],
      "leadIndustry": "鞋服制造与绿色食品",
      "characteristicIndustries": [
        "鞋服制造",
        "绿色食品",
        "硅石及矿产品加工",
        "文旅消费"
      ],
      "parks": [
        {
          "id": "shicheng-park-todo",
          "name": "TODO-待核实",
          "level": "TODO-待核实",
          "note": "待以园区名录、政府工作报告或自然资源/发改部门资料核验。",
          "verificationStatus": "TODO-待核实"
        }
      ],
      "parkStatus": "TODO-待核实",
      "representativeEntities": [
        {
          "id": "shicheng-entity-todo",
          "name": "TODO-待核实",
          "role": "代表企业 / 项目 / 关键平台",
          "verificationStatus": "TODO-待核实",
          "sourceId": "public-official-todo"
        }
      ],
      "representativeEntitiesNote": "代表企业待补充；鞋服工厂、白莲主体与矿业企业需分类核验。",
      "chainLinks": [
        "鞋服制造",
        "面辅料/打样",
        "白莲等绿色食品",
        "硅石及矿产品加工"
      ],
      "fifteenthFive": "推动鞋服制造与绿色食品品牌化，提升硅石及矿产品加工附加值，承接文旅消费流量。",
      "fifteenthFiveStatus": "研究梳理，待以正式规划原文核验；TODO-待核实",
      "keyMetrics": [
        {
          "id": "gdp",
          "label": "地区生产总值（GDP）",
          "display": "117.6233 亿元",
          "value": 117.6233,
          "unit": "亿元",
          "scope": "地区生产总值（现价，初步核算）",
          "periodYear": "2024年",
          "sourceId": "official-shicheng-2024",
          "sourceTitle": "石城县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "石城县人民政府",
          "sourceUrl": "https://www.shicheng.gov.cn/scxxxgk/tjgb/202504/4fb261873e12441b9fefadc04551f0c8.shtml",
          "sourcePublishedAt": "2025-04-29",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "公报原值1176233万元，按不变价增长5.6%。",
          "originStatus": "官方公报"
        },
        {
          "id": "industrialAddedValue",
          "label": "全部工业增加值",
          "display": "39.9401 亿元",
          "value": 39.9401,
          "unit": "亿元",
          "scope": "全部工业增加值（现价）",
          "periodYear": "2024年",
          "sourceId": "official-shicheng-2024",
          "sourceTitle": "石城县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "石城县人民政府",
          "sourceUrl": "https://www.shicheng.gov.cn/scxxxgk/tjgb/202504/4fb261873e12441b9fefadc04551f0c8.shtml",
          "sourcePublishedAt": "2025-04-29",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "全部工业增加值39.9401亿元，增速10.4%（公报可比价口径）。",
          "originStatus": "官方公报"
        },
        {
          "id": "aboveScaleIndustrialGrowth",
          "label": "规上工业增加值增速",
          "display": "增长 18.3%",
          "value": 18.3,
          "unit": "%",
          "scope": "规模以上工业增加值同比增速（可比价）",
          "periodYear": "2024年",
          "sourceId": "official-shicheng-2024",
          "sourceTitle": "石城县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "石城县人民政府",
          "sourceUrl": "https://www.shicheng.gov.cn/scxxxgk/tjgb/202504/4fb261873e12441b9fefadc04551f0c8.shtml",
          "sourcePublishedAt": "2025-04-29",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "工业增加值399401万元，增长10.4%；规上工业增加值增长18.3%。",
          "originStatus": "官方公报"
        },
        {
          "id": "scale",
          "label": "规上工业营业收入",
          "display": "112.6 亿元",
          "value": 112.6,
          "unit": "亿元",
          "scope": "规模以上工业企业营业收入（现价）",
          "periodYear": "2024年",
          "sourceId": "official-shicheng-2024",
          "sourceTitle": "石城县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "石城县人民政府",
          "sourceUrl": "https://www.shicheng.gov.cn/scxxxgk/tjgb/202504/4fb261873e12441b9fefadc04551f0c8.shtml",
          "sourcePublishedAt": "2025-04-29",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "规上工业营业收入112.60亿元，增长4.3%。",
          "originStatus": "官方公报"
        },
        {
          "id": "industrialStructure",
          "label": "官方产业结构",
          "display": "18.5 : 37.6 : 43.9",
          "value": [
            18.5,
            37.6,
            43.9
          ],
          "unit": "%",
          "scope": "三次产业结构（GDP占比，%）",
          "periodYear": "2024年",
          "sourceId": "official-shicheng-2024",
          "sourceTitle": "石城县2024年国民经济和社会发展统计公报",
          "sourcePublisher": "石城县人民政府",
          "sourceUrl": "https://www.shicheng.gov.cn/scxxxgk/tjgb/202504/4fb261873e12441b9fefadc04551f0c8.shtml",
          "sourcePublishedAt": "2025-04-29",
          "sourceAccessedAt": "2026-12-23",
          "verificationStatus": "已核验（官方公开资料）",
          "note": "公报口径三次产业结构；并非工业内部行业结构。",
          "structure": null,
          "originStatus": "官方公报"
        },
        {
          "id": "enterpriseCount",
          "label": "规上工业企业数",
          "display": "TODO-待核实",
          "value": null,
          "unit": "亿元",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "尚未取得可追溯的官方数字；不得以编辑推算替代。"
        },
        {
          "id": "parkCount",
          "label": "园区数量",
          "display": "TODO-待核实",
          "value": null,
          "unit": "个",
          "scope": "TODO-待核实",
          "periodYear": "TODO-待核实",
          "sourceId": "public-official-todo",
          "sourceTitle": "官方统计公报 / 政府工作报告 / 园区或部门名录",
          "sourcePublisher": "TODO-待核实",
          "sourceUrl": null,
          "sourcePublishedAt": null,
          "sourceAccessedAt": null,
          "verificationStatus": "TODO-待核实",
          "note": "尚未取得可追溯的官方数字；不得以编辑推算替代。"
        }
      ],
      "sources": [
        {
          "sourceId": "supplied-material",
          "use": "产业方向、部分企业与量化信号",
          "status": "TODO-待核实"
        },
        {
          "sourceId": "public-official-todo",
          "use": "GDP、规上工业增加值、园区、企业名录、产业结构与年份口径",
          "status": "TODO-待核实"
        },
        {
          "sourceId": "official-shicheng-2024",
          "use": "GDP、产业结构、工业增加值、规上工业增速/营收、企业数与园区",
          "status": "已核验（官方公开资料）",
          "url": "https://www.shicheng.gov.cn/scxxxgk/tjgb/202504/4fb261873e12441b9fefadc04551f0c8.shtml",
          "publishedAt": "2025-04-29",
          "periodYear": "2024年"
        }
      ],
      "narrativeEvidence": {
        "sourceId": "supplied-material",
        "verificationStatus": "TODO-待核实",
        "note": "结构化关键指标已按官方公报（2024年）更新并注明口径；区县现状文字中的其他数字仍作为委托材料线索保留，未逐项核验的部分继续标记 TODO-待核实。"
      },
      "mapIndustryIds": [
        "textile",
        "greenFood",
        "newMaterials"
      ],
      "mapGeometryMode": "boundary",
      "mapCoordinates": [
        116.365656,
        26.300598
      ]
    }
  ]
};
