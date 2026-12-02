export interface ProductItem {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  status: 'GA' | 'BETA' | 'ROADMAP';
  statusLabel: string;
  tagline: string;
  description: string;
  highlights: string[];
  standards: string[];
  metrics: { label: string; value: string }[];
  featured?: boolean;
}

export interface IndustryCase {
  id: string;
  name: string;
  enName: string;
  standard: string;
  headline: string;
  painPoints: string[];
  solutions: string[];
  outcomes: { value: string; label: string }[];
  typicalDocs: string[];
}

export const BRAND_CONFIG = {
  companyName: '质枢智造',
  companyNameEn: 'Q-AXIS INDUSTRIAL',
  domain: 'q-axis.tech',
  slogan: '以工程级数字化，重塑中国制造的质量底座',
  subSlogan:
    '专注先进制造业的新一代轻量化工业质量软件平台。以 QMS-DMS 合规文控为起点，融合产线扫码防错、不可篡改审计链与密级隔离工业 AI，10 分钟私有化交付，让每一道工序零差错执行、每一次外审从容过关。',
  email: 'contact@q-axis.tech',
  phone: '400-889-1694',
  location: '中国 · 苏州工业园区 / 上海张江研发中心',
  qmsDmsUrls: {
    devFrontend: 'http://localhost:5173',
    dockerFrontend: 'http://localhost:8080',
    swaggerDocs: 'http://localhost:3000/api/docs',
  },
  demoAccounts: [
    { username: 'dcc_li', name: '李梅', role: '文控员 (DCC)', scope: '受控台账、模板、批量导入、发布与作废' },
    { username: 'qm_wang', name: '王磊', role: '质量经理', scope: '复审监管、批准同步、外审取证' },
    { username: 'auditor_zhou', name: '周审核', role: '外审员 (只读)', scope: '水印查阅、哈希链验真、一键导出 ZIP 证据包' },
    { username: 'emp_liu', name: '刘芳', role: '产线班长', scope: '一人一版隔离：仅看当前有效版 + 随堂考核' },
    { username: 'admin', name: '系统管理员', role: 'ADMIN', scope: '企微同步、RBAC 授权、AI Ops Copilot' },
  ],
};

export const HERO_METRICS = [
  { value: '100%', label: '内网私有化数据主权', sub: '客户图纸与工艺零外发' },
  { value: 'SHA-256', label: '不可篡改哈希审计链', sub: 'PostgreSQL 触发器级防护' },
  { value: '10 秒', label: '外审 ZIP 证据包一键导出', sub: '直面 ISO 9001 / IATF 16949' },
  { value: '< 10min', label: 'Docker Compose 一键交付', sub: '零改造融入企业微信生态' },
];

export const PRODUCT_MATRIX: ProductItem[] = [
  {
    id: 'qms-dms',
    code: 'Q-01',
    name: 'QMS-DMS 质量体系文件文控系统',
    subtitle: 'ISO 9001 / IATF 16949 全生命周期受控文控引擎',
    status: 'GA',
    statusLabel: '旗舰发布 · 立即可交付',
    tagline: '把严苛的体系合规红线，写进不可绕过的软件状态机',
    description:
      '专为 100–500 人制造企业打造的轻量化受控文件平台。打通企业微信扫码登录、站内 A4 受控编辑、工位二维码防错核验、培训合格才生效闭环与密级隔离 AI 助手，彻底消灭车间误用旧版图纸与外审突击补资料难题。',
    highlights: [
      '严格状态机：草稿 → 评审中 → 已批准 → 已生效 → 修订/作废',
      '双合规红线：职责分离（SoD）硬拦截 + 普通员工一人一版物理隔离',
      'ScanDoc 工位扫码端：扫码秒级判定有效/作废，旧版瞬间红屏警报',
      '不可篡改 SHA-256 哈希链审计追踪 + 外审一键导出 ZIP 证据包',
      '密级隔离 AI 差异影响分析、冲突查重 + 自然语言 Ops Copilot 智能运维',
      '支持存量 Excel 台账批量导入与 Docker Compose 10 分钟私有化部署',
    ],
    standards: ['ISO 9001:2015 §7.5', 'IATF 16949 §7.5.3', '21 CFR Part 11 电子签名理念'],
    metrics: [
      { label: '外审取证耗时', value: '3天 → 10秒' },
      { label: '旧版误用风险', value: '降至 0%' },
      { label: '全厂上线周期', value: '7 天交付' },
    ],
    featured: true,
  },
  {
    id: 'qms-capa',
    code: 'Q-02',
    name: 'QMS-CAPA 不合格品与 8D 闭环',
    subtitle: '从客诉异常到根因消除的端到端质量闭环',
    status: 'BETA',
    statusLabel: '行业共创中',
    tagline: '将每一次质量异常沉淀为产线防错知识资产',
    description:
      '覆盖 IQC 来料、IPQC 制程、OQC 出货与客户投诉全环节。内置标准 8D / 5Why / 鱼骨图工作流，自动联动 QMS-DMS 触发 FMEA、控制计划与作业指导书（WI）修订，杜绝同类不良重复发生。',
    highlights: [
      '扫码提报异常，企微消息秒级推送责任人并倒计时督办',
      '内置 8D 标准化模板与 D3 围堵 / D4 根因 / D5 纠正措施强校验',
      '与 QMS-DMS 无缝联动：纠正措施自动发起受控文件升版与培训',
      '质量成本（COPQ）与 Top 不良柏拉图实时驾驶舱',
    ],
    standards: ['IATF 16949 §10.2', 'VDA 8D 规范', 'APQP 闭环联动'],
    metrics: [
      { label: '8D 按时关闭率', value: '98.5%' },
      { label: '重复客诉下降', value: '-64%' },
      { label: '追溯定位速度', value: '< 30秒' },
    ],
  },
  {
    id: 'qms-spc',
    code: 'Q-03',
    name: 'QMS-SPC 制程统计与良率预警',
    subtitle: '面向关键特殊特性的实时过程能力监控',
    status: 'ROADMAP',
    statusLabel: '2026 Q4 规划',
    tagline: '在不良品产出之前，捕捉工艺漂移的毫米级信号',
    description:
      '支持三坐标、影像仪、PLC 与电子数显卡尺数据直采，实时绘制 Xbar-R / P / C 控制图与 CPK/PPK 过程能力指数，自动识别八大判异准则并触发工位预警停线。',
    highlights: [
      'IATF 16949 特殊特性（SC/CC）专属看板与 CPK 自动预警',
      '支持串口/OPC-UA/Excel 批量采集，兼容老旧检测设备改造',
      '异常趋势自动生成改善工单，与 CAPA 模块无缝衔接',
    ],
    standards: ['AIAG SPC 第2版', 'IATF 16949 §9.1.1'],
    metrics: [
      { label: '关键工序 CPK', value: '≥ 1.67' },
      { label: '报废率降低', value: '-32%' },
      { label: '采样实时性', value: '毫秒级' },
    ],
  },
  {
    id: 'qms-msa',
    code: 'Q-04',
    name: 'QMS-MSA 计量器具与校验台账',
    subtitle: '全厂量检具生命周期、外校预警与 MSA 分析',
    status: 'ROADMAP',
    statusLabel: '2027 Q1 规划',
    tagline: '每一把卡尺与传感器，都在受控精度内运行',
    description:
      '为每一台量检具生成唯一激光/二维码身份卡，实现领用、归还、周检预警、外校证书归档及 GR&R 重复性与再现性分析自动化，彻底告别逾期漏检开具外审不符合项。',
    highlights: [
      '校准到期前 30/15/7 天多级自动预警，逾期仪器扫码锁定',
      '一键生成 GR&R、偏倚、线性与稳定性 MSA 审核报告',
      '扫码即可查看器具历史校准证书与使用产线履历',
    ],
    standards: ['AIAG MSA 第4版', 'ISO 10012', 'IATF 16949 §7.1.5'],
    metrics: [
      { label: '漏检率', value: '0%' },
      { label: 'MSA 报告耗时', value: '2小时 → 3分钟' },
      { label: '资产盘点效率', value: '+400%' },
    ],
  },
  {
    id: 'q-ai',
    code: 'Q-05',
    name: 'Q-AI 制造合规私有大模型中枢',
    subtitle: '数据零出厂的工业质量知识引擎与 Ops Copilot',
    status: 'BETA',
    statusLabel: '已内嵌至 QMS-DMS',
    tagline: '让私有部署的大模型成为永不离职的资深体系经理',
    description:
      '基于密级隔离网关构建的工业级 AI 中枢。严格禁止客户图纸与特殊特性外发公有云，支持企业本地 Ollama / DeepSeek / 通义私有化接入，提供版本差异风险分析、条款合规自检与自然语言智能运维。',
    highlights: [
      '密级隔离红线引擎：高密/机密级文件自动阻断公有云外发',
      'AI 建议严格“建议档”机制：人工复核确认后留痕入库，全程可审计',
      '内建 Ops Copilot：自然语言诊断系统健康度，写操作先出执行计划卡',
    ],
    standards: ['内网零外发合规', 'AI 提示词/模型版本可追溯存证'],
    metrics: [
      { label: '文档审查提速', value: '5x' },
      { label: '数据外泄风险', value: '0 字节外发' },
      { label: '运维响应速度', value: '秒级诊断' },
    ],
  },
];

export const INDUSTRY_CASES: IndustryCase[] = [
  {
    id: 'auto',
    name: '汽车零部件制造',
    enName: 'AUTOMOTIVE TIER-1 / TIER-2',
    standard: 'IATF 16949 强制合规',
    headline: '应对主机厂高频二方审核，守住特殊特性与受控文件生命线',
    painPoints: [
      '主机厂随时突击二方审核，纸质受控章与签收单散落各车间，翻找证据动辄数天',
      'ECN 工程变更频繁，产线工位极易残留旧版 WI 作业指导书导致批量返工',
      '涉及主机厂图纸与特殊特性（CC/SC）严禁上传公有云，传统 SaaS 无法通过信息安全审查',
    ],
    solutions: [
      'Docker 100% 厂内私有化部署，叠加密级隔离网关，特殊特性文档零外发',
      '工位张贴动态受控二维码，班组长与审核员企微扫码 1 秒核验唯一有效版',
      '外审员专属只读账号，10 秒一键导出包含台账、电子签名、培训与 SHA-256 哈希链的 ZIP 证据包',
    ],
    outcomes: [
      { value: '10秒', label: '外审全套证据打包' },
      { value: '0项', label: '文控类严重不符合项' },
      { value: '100%', label: 'ECN 换版产线同步率' },
    ],
    typicalDocs: ['QM-01 质量手册', 'QP-753 文件控制程序', 'CP-A04 压铸件控制计划', 'WI-PD-042 装配作业指导书'],
  },
  {
    id: 'precision',
    name: '精密机加工与装备制造',
    enName: 'PRECISION CNC & EQUIPMENT',
    standard: 'ISO 9001:2015',
    headline: '多品种小批量高频改图，让每一台 CNC 机台都执行最新工艺版次',
    painPoints: [
      '工艺图纸与 CNC 加工指导书改版频繁，文件命名靠“最终版_V3_改2”，文控员苦不堪言',
      '工艺变更后口头通知车间，操作工未读未签收，出现加工报废责任难以界定',
      '老牌 ERP/PLM 文控过于笨重，百人规模工厂买不起也推不动',
    ],
    solutions: [
      '系统强制编码规则与版本状态机，新版生效瞬间自动作废旧版并覆盖红色斜水印',
      '关键工艺文件开启“培训合格才生效”强卡控，机台员工在线阅读并通过随堂测验自动留痕',
      '支持存量 Excel 台账一键校验导入，结合企微组织架构 7 天轻量化全厂上线',
    ],
    outcomes: [
      { value: '-85%', label: '文控员台账整理耗时' },
      { value: '0起', label: '旧图纸加工报废事故' },
      { value: '7天', label: '存量迁移到全厂上线' },
    ],
    typicalDocs: ['WI-CNC-108 五轴加工工艺卡', 'WI-QC-019 三坐标检测规范', 'FM-PD-033 首件检验记录表'],
  },
  {
    id: 'electronics',
    name: '电子装配与新能源电池',
    enName: 'ELECTRONICS & NEW ENERGY',
    standard: 'ISO 9001 / ESD / 强追溯',
    headline: '应对产线快速换线与高流动率上岗，构建数字化 SOP 培训与防错闭环',
    painPoints: [
      'SMT / PACK 产线工位多、SOP 数量动辄上千份，年度复审全靠人工记日期，极易逾期',
      '新员工上岗与工艺升级频繁，纸质签到培训流于形式，无法证明员工真正理解变更点',
      '多部门联合编制文件时，审批流与文控系统脱节，常常“审批过了但文控没发布”',
    ],
    solutions: [
      '复审到期前 30 天橙色预警、逾期标红，自动触发修订升版而不影响现行有效版执行',
      'AI 差异影响分析自动提炼新旧 SOP 变更点与风险等级，辅助生成产线随堂考核题目',
      '无缝对接企业微信审批流 Webhook，审批通过自动写回防篡改电子签名并流转至待生效',
    ],
    outcomes: [
      { value: '30天', label: '复审提前自动预警' },
      { value: '100%', label: '关键工位考核留痕率' },
      { value: '5倍', label: 'SOP 修订差异审查提速' },
    ],
    typicalDocs: ['WI-SMT-012 回流焊炉温曲线规范', 'WI-ESD-005 静电防护作业标准', 'QP-830 不合格品隔离程序'],
  },
  {
    id: 'medical',
    name: '医疗器械与高端材料',
    enName: 'MEDTECH & ADVANCED MATERIALS',
    standard: 'ISO 13485 / 严苛审计追踪',
    headline: '金融级防篡改审计追踪，经得起药监与国际公告机构逐条核查',
    painPoints: [
      '监管机构对文件审批电子签名、历史作废版本留存及操作日志防篡改要求极高',
      '起草人兼任审核/批准等越权行为在人工管理下难以彻底杜绝',
      '作废文件销毁与电子归档边界模糊，员工误删或误看作废版风险大',
    ],
    solutions: [
      '数据库底层内建 PostgreSQL 审计表防篡改触发器与 SHA-256 哈希链，后台随时一键验真',
      '系统内核级职责分离（SoD）硬拦截：起草人永不可批准自己起草的文档',
      '普通员工接口层物理隔离草稿与作废版；外审员与文控员可随时查阅带作废红印的完整历史档案',
    ],
    outcomes: [
      { value: '0篡改', label: 'SHA-256 哈希链可验证' },
      { value: '100%', label: '职责分离 SoD 硬拦截' },
      { value: '永久', label: '版本与 AI 建议合规存证' },
    ],
    typicalDocs: ['DHF-009 设计历史文档规范', 'SOP-QA-021 洁净室环境监测', 'WI-PKG-008 无菌包装封口确认'],
  },
];

export const COMPARISON_ROWS = [
  {
    dimension: '部署周期与实施成本',
    traditional: '6–12 个月重度定制，几十万至上百万投入，需专职 IT 驻场',
    qaxis: 'Docker Compose 10 分钟私有化交付，7 天完成存量 Excel 迁移全厂上线',
  },
  {
    dimension: '车间防错与旧版拦截',
    traditional: '仅存网盘或静态附件，车间纸质文件过期全靠文控员人工巡检回收',
    qaxis: 'ScanDoc 工位二维码实时核验，旧版扫码红屏强警报 + 一人一版接口级隔离',
  },
  {
    dimension: '外审取证与防篡改证明',
    traditional: '审核前全员加班翻找签收单与邮件，日志可被管理员直接改库',
    qaxis: 'PostgreSQL 防篡改触发器 + SHA-256 哈希链，外审 10 秒一键导出 ZIP 证据包',
  },
  {
    dimension: '日常办公融合度',
    traditional: '独立孤岛账号密码，审批流割裂，一线主管和产线员工普遍抵触',
    qaxis: '原生企微扫码登录、通讯录同步、外部 OA/企微审批 Webhook 回调',
  },
  {
    dimension: '数据主权与 AI 赋能',
    traditional: '公有云 SaaS 担忧图纸外泄；或完全无智能化，人工逐字核对差异',
    qaxis: '100% 内网私有部署 + 密级隔离 AI 差异分析与 Ops Copilot，图纸零外发',
  },
];
