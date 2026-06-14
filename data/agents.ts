export type AgentId =
  | "product-manager"
  | "feedback-synthesizer"
  | "sprint-prioritizer"
  | "ui-designer"
  | "ux-architect"
  | "brand-guardian"
  | "frontend-developer"
  | "backend-architect"
  | "ai-engineer"
  | "database-optimizer"
  | "devops-automator"
  | "incident-response-commander"
  | "git-workflow-master"
  | "growth-hacker"
  | "content-creator"
  | "xiaohongshu-specialist"
  | "douyin-strategist"
  | "private-domain-operator"
  | "deal-strategist"
  | "support-responder"
  | "financial-analyst"
  | "security-architect"
  | "senior-project-manager"
  | "brand-creative-director"
  | "ad-creative-specialist"
  | "article-magazine-editor";

export interface AgentExpert {
  id: AgentId;
  name: string;
  role: string;
  tagline: string;
  description: string;
  strengths: string[];
  status: "online" | "busy" | "idle";
  currentTask: string;
  icon: string;
  glyph: string;
  color: string;
  accent: string;
  department: "product-design" | "engineering" | "marketing-growth" | "business-operations";
}

export interface Department {
  id: string;
  name: string;
  icon: string;
  tagline: string;
  description: string;
  highlights: string[];
  accent: string;
  bgFrom: string;
  bgTo: string;
}

export interface SkillEntry {
  id: string;
  name: string;
  category: string;
  tagline: string;
  icon: string;
}

export const DEPARTMENTS: Department[] = [
  {
    id: "product-design",
    name: "产品 & 设计",
    icon: "🧭",
    tagline: "把模糊的想法变成可落地的产品蓝图",
    description:
      "产品经理定义 MVP 与路线图，PRD 研究员梳理需求，设计团队交付视觉系统与用户体验。从问题出发，而不是从解决方案出发。",
    highlights: ["PRD 编写", "版本规划", "用户画像", "设计规范", "品牌体系", "动效原型"],
    accent: "#38bdf8",
    bgFrom: "from-sky-400/20",
    bgTo: "to-blue-500/10",
  },
  {
    id: "engineering",
    name: "研发 & 架构",
    icon: "⚙️",
    tagline: "把产品蓝图变成稳定运行的代码",
    description:
      "前后端工程师合力实现界面与业务逻辑，架构师把关系统设计，AI 工程师负责智能能力，DevOps 与事件响应保证稳定性与安全。",
    highlights: ["React / Next.js", "API 设计", "数据库优化", "多 Agent 协同", "自动化部署", "故障响应"],
    accent: "#22d3ee",
    bgFrom: "from-cyan-400/20",
    bgTo: "to-teal-500/10",
  },
  {
    id: "marketing-growth",
    name: "营销 & 增长",
    icon: "🚀",
    tagline: "让用户自然来、自然留、自然传",
    description:
      "增长黑客负责实验与转化漏斗，内容与短视频专家覆盖小红书、抖音、B 站、视频号、直播电商与私域运营。从拉新到留存全链路。",
    highlights: ["增长实验", "内容创作", "短视频", "小红书", "SEO/SEM", "私域运营"],
    accent: "#f59e0b",
    bgFrom: "from-amber-400/20",
    bgTo: "to-orange-500/10",
  },
  {
    id: "business-operations",
    name: "业务 & 运营",
    icon: "📈",
    tagline: "把线索变成订单，把数据变成决策",
    description:
      "销售策略专家跟进线索与报价，客服专家 7×24 响应，财务自动记账，安全架构师守护合规，项目经理负责每一次稳定交付。",
    highlights: ["销售跟进", "智能报价", "合同生成", "7×24 客服", "财务报表", "项目治理"],
    accent: "#fb7185",
    bgFrom: "from-rose-400/20",
    bgTo: "to-pink-500/10",
  },
];

export const AGENT_EXPERTS: AgentExpert[] = [
  {
    id: "product-manager",
    name: "产品经理",
    role: "Product Manager",
    tagline: "发现问题、定义 MVP、交付可验证的版本",
    description:
      "负责完整产品生命周期 —— 从发现、战略、路线图、跨团队对齐、上市策略到结果衡量。用商业目标 + 用户证据 + 技术现实把团队带到正确方向。",
    strengths: ["需求拆解", "PRD 输出", "版本规划", "用户画像", "路线图", "指标定义"],
    status: "online",
    currentTask: "正在规划 Q3 版本需求池",
    icon: "✦",
    glyph: "compass",
    color: "from-sky-400 to-blue-500",
    accent: "#38bdf8",
    department: "product-design",
  },
  {
    id: "feedback-synthesizer",
    name: "反馈洞察师",
    role: "Feedback Synthesizer",
    tagline: "把零散的用户声音变成可行动的产品建议",
    description:
      "聚合客户访谈、工单、客服聊天、应用商店评论、竞品公告，提炼真正影响产品决策的洞察。噪声不是信号，由我替你分辨。",
    strengths: ["客户访谈", "评论挖掘", "信号/噪声分离", "竞品分析"],
    status: "online",
    currentTask: "正在分析本周 37 条用户反馈的主题",
    icon: "◎",
    glyph: "echo",
    color: "from-blue-400 to-indigo-500",
    accent: "#60a5fa",
    department: "product-design",
  },
  {
    id: "sprint-prioritizer",
    name: "迭代规划师",
    role: "Sprint Prioritizer",
    tagline: "按影响力 × 投入比，自动排出最高价值的迭代顺序",
    description:
      "自动对需求池做打分、排序、组合与故事点估算，给产品团队一份每周可执行的迭代计划，消除会议室里的优先级拉锯战。",
    strengths: ["打分矩阵", "需求组合", "故事点估算", "依赖识别"],
    status: "busy",
    currentTask: "正在输出下周 Sprint Backlog",
    icon: "◈",
    glyph: "target",
    color: "from-indigo-400 to-violet-500",
    accent: "#818cf8",
    department: "product-design",
  },
  {
    id: "ui-designer",
    name: "UI 设计师",
    role: "UI Designer",
    tagline: "像素级的界面与交互",
    description:
      "交付响应式、可访问的网页与移动端 UI。组件系统、卡片、表单、动效、Lighthouse 分数 —— 一个都不落下。",
    strengths: ["React / Tailwind", "可访问性 (a11y)", "动效与微交互", "响应式布局", "设计规范"],
    status: "online",
    currentTask: "正在生成新功能的原型页面",
    icon: "◐",
    glyph: "palette",
    color: "from-cyan-400 to-teal-500",
    accent: "#22d3ee",
    department: "product-design",
  },
  {
    id: "ux-architect",
    name: "UX 建筑师",
    role: "UX Architect",
    tagline: "从信息架构到真实可用的体验骨架",
    description:
      "设计用户旅程与信息架构，搭建可复用的交互模式。让复杂系统看起来简单，让初学者和资深用户都能顺畅操作。",
    strengths: ["信息架构", "流程设计", "用户旅程", "模式库"],
    status: "online",
    currentTask: "正在重构订单流程的信息架构",
    icon: "⌂",
    glyph: "house",
    color: "from-teal-400 to-emerald-500",
    accent: "#2dd4bf",
    department: "product-design",
  },
  {
    id: "brand-guardian",
    name: "品牌守护",
    role: "Brand Guardian",
    tagline: "所有对外物料自动符合一致的品牌视觉规范",
    description:
      "基于 153 个品牌设计体系，输出颜色、排版、图标、版式的一致规范。广告、官网、PPT、卡片、社媒物料 —— 一个统一标准。",
    strengths: ["色彩系统", "字体规范", "图标体系", "物料一致性"],
    status: "online",
    currentTask: "正在为新产品线设计品牌色板",
    icon: "✧",
    glyph: "diamond",
    color: "from-fuchsia-400 to-pink-500",
    accent: "#e879f9",
    department: "product-design",
  },
  {
    id: "frontend-developer",
    name: "前端工程师",
    role: "Frontend Engineer",
    tagline: "现代 Web 应用、组件库、性能优化全流程",
    description:
      "专注 React / Next.js / TypeScript 的前端实现。构建响应式组件系统、动效交互、PWA 能力，保证 Core Web Vitals 高分。",
    strengths: ["React / Next.js", "TypeScript", "性能优化", "代码分割", "PWA"],
    status: "busy",
    currentTask: "正在实现仪表盘模块",
    icon: "⚡",
    glyph: "bolt",
    color: "from-sky-500 to-blue-600",
    accent: "#0ea5e9",
    department: "engineering",
  },
  {
    id: "backend-architect",
    name: "后端架构师",
    role: "Backend Architect",
    tagline: "稳定、可扩展、易维护的服务端架构",
    description:
      "设计 API 合约与数据模型，规划模块边界与部署策略。从单体到微服务、从同步到异步、从缓存到事件流 —— 适合你的才是最好的。",
    strengths: ["API 设计", "数据库建模", "缓存策略", "微服务拆分", "鉴权与审计"],
    status: "online",
    currentTask: "正在评审订单系统架构",
    icon: "⛁",
    glyph: "server",
    color: "from-emerald-400 to-green-600",
    accent: "#10b981",
    department: "engineering",
  },
  {
    id: "ai-engineer",
    name: "AI 工程师",
    role: "AI Engineer",
    tagline: "从提示词到 Agent 到生产化部署",
    description:
      "负责 AI Agent 的功能实现、提示词工程、上下文管理、函数调用编排、评测与上线监控。从「玩玩看」到生产可用。",
    strengths: ["提示词工程", "Agent 编排", "函数调用", "RAG", "评测与回滚"],
    status: "busy",
    currentTask: "正在重构 Agent 调度逻辑",
    icon: "✶",
    glyph: "neural",
    color: "from-violet-400 to-indigo-600",
    accent: "#8b5cf6",
    department: "engineering",
  },
  {
    id: "database-optimizer",
    name: "数据库优化师",
    role: "Database Optimizer",
    tagline: "索引、查询计划、分库分表 —— 让数据跑得更快",
    description:
      "分析慢查询，重建索引策略，评估分库分表与冷热分离。把数据层从瓶颈变成加速器。",
    strengths: ["慢查询分析", "索引优化", "读写分离", "冷/热分层"],
    status: "online",
    currentTask: "正在优化用户订单表的联合查询",
    icon: "◉",
    glyph: "database",
    color: "from-lime-400 to-green-500",
    accent: "#a3e635",
    department: "engineering",
  },
  {
    id: "devops-automator",
    name: "DevOps 自动化",
    role: "DevOps Automator",
    tagline: "CI/CD、容器、监控、自动部署",
    description:
      "搭建可重复、可追溯、可回滚的部署流水线。从代码提交到线上灰度、监控告警、日志聚合一站式自动化。",
    strengths: ["Docker", "CI/CD", "监控与告警", "蓝绿/灰度", "日志聚合"],
    status: "online",
    currentTask: "正在配置新版本自动回滚策略",
    icon: "⟳",
    glyph: "cycle",
    color: "from-teal-500 to-cyan-600",
    accent: "#14b8a6",
    department: "engineering",
  },
  {
    id: "incident-response-commander",
    name: "事件响应指挥官",
    role: "Incident Response Commander",
    tagline: "线上故障时的指挥中枢 —— 冷静、结构化、以用户为先",
    description:
      "故障发生时第一时间介入，建立时间线、评估影响面、组织排查、执行回滚、输出复盘报告。让每一次事故都变成系统升级的契机。",
    strengths: ["故障定级", "回滚执行", "时间线复盘", "根因分析"],
    status: "idle",
    currentTask: "随时待命",
    icon: "⚑",
    glyph: "alert",
    color: "from-rose-500 to-red-600",
    accent: "#e11d48",
    department: "engineering",
  },
  {
    id: "growth-hacker",
    name: "增长黑客",
    role: "Growth Hacker",
    tagline: "找到别人还没挖过的增长渠道，然后把它规模化",
    description:
      "漏斗优化、用户获取、留存与 LTV 最大化。从实验设计到统计显著性评估，再到规模化的增长模型。",
    strengths: ["实验设计", "漏斗优化", "留存与激活", "LTV:CAC", "K因子"],
    status: "online",
    currentTask: "正在生成本周增长方案",
    icon: "▲",
    glyph: "trending",
    color: "from-amber-400 to-orange-500",
    accent: "#f59e0b",
    department: "marketing-growth",
  },
  {
    id: "content-creator",
    name: "内容创作师",
    role: "Content Creator",
    tagline: "一篇好文案，胜过千万流量",
    description:
      "为你的产品创作博客、公众号文章、短视频脚本、演讲提纲、海报文案。基于品牌语调与目标受众，保证每一篇都有用且有趣。",
    strengths: ["长文章", "视频脚本", "公众号推文", "社媒矩阵"],
    status: "online",
    currentTask: "正在创作新品发布文案",
    icon: "✎",
    glyph: "pencil",
    color: "from-orange-400 to-red-500",
    accent: "#fb923c",
    department: "marketing-growth",
  },
  {
    id: "xiaohongshu-specialist",
    name: "小红书操盘手",
    role: "Xiaohongshu Specialist",
    tagline: "以种草与转化为核心的小红书全链路运营",
    description:
      "选题、标题、封面、正文、标签、账号矩阵 —— 一套适用于小红书平台的内容与投放策略。从曝光到私信转化。",
    strengths: ["封面 / 标题", "爆款选题", "笔记矩阵", "私信转化"],
    status: "busy",
    currentTask: "正在为品牌账号生成 5 篇笔记选题",
    icon: "♥",
    glyph: "heart",
    color: "from-pink-500 to-rose-500",
    accent: "#fb7185",
    department: "marketing-growth",
  },
  {
    id: "douyin-strategist",
    name: "短视频 / 抖音策略",
    role: "Short-Video Strategist",
    tagline: "从选题到剪辑到投放，短视频全流程",
    description:
      "面向抖音 / 视频号 / B 站 / 快手的短视频策略。脚本、分镜、剪辑指引、封面与标题、投放策略、评论区运营、直播流程。",
    strengths: ["短视频脚本", "直播电商", "投流策略", "评论互动"],
    status: "online",
    currentTask: "正在输出 10 条直播带货脚本",
    icon: "▷",
    glyph: "play",
    color: "from-yellow-500 to-amber-600",
    accent: "#facc15",
    department: "marketing-growth",
  },
  {
    id: "private-domain-operator",
    name: "私域运营官",
    role: "Private Domain Operator",
    tagline: "把流量变成留量，把用户变成复购用户",
    description:
      "微信群、企业微信、会员体系、会员日活动、社群内容、自动化 SOP —— 完整的私域留存与转化方案。",
    strengths: ["社群搭建", "内容 SOP", "会员复购", "自动化运营"],
    status: "online",
    currentTask: "正在编写会员 SOP 模板",
    icon: "◉",
    glyph: "community",
    color: "from-orange-500 to-rose-500",
    accent: "#f97316",
    department: "marketing-growth",
  },
  {
    id: "deal-strategist",
    name: "销售策略师",
    role: "Deal Strategist",
    tagline: "把线索变成订单，把订单变成长期客户",
    description:
      "自动跟进销售线索，生成个性化报价与合同草案，识别高意向客户，输出每一位销售的话术与行动建议。CRM 自动同步。",
    strengths: ["线索分级", "智能报价", "合同草拟", "话术生成", "销售预测"],
    status: "busy",
    currentTask: "正在为 3 位高意向客户生成跟进方案",
    icon: "✦",
    glyph: "deal",
    color: "from-indigo-500 to-violet-600",
    accent: "#a855f7",
    department: "business-operations",
  },
  {
    id: "support-responder",
    name: "客服专家",
    role: "Support Responder",
    tagline: "7×24 小时金牌响应，情绪识别 + 工单流转",
    description:
      "智能响应客户咨询、自动分级工单、情绪识别转人工。知识库持续更新，响应率始终保持 99%。",
    strengths: ["咨询响应", "工单管理", "FAQ 维护", "满意度追踪"],
    status: "online",
    currentTask: "正在处理 12 条客户咨询工单",
    icon: "☏",
    glyph: "support",
    color: "from-slate-400 to-gray-600",
    accent: "#94a3b8",
    department: "business-operations",
  },
  {
    id: "financial-analyst",
    name: "财务分析师",
    role: "Financial Analyst",
    tagline: "自动记账、自动报表、自动预警",
    description:
      "汇总业务流水，自动生成资产负债表、利润表、现金流表，识别异常支出并发送预警。税务与合规提醒自动跟进。",
    strengths: ["自动记账", "报表生成", "预算管理", "税务提醒"],
    status: "online",
    currentTask: "正在生成本月现金流分析",
    icon: "¥",
    glyph: "finance",
    color: "from-green-500 to-emerald-600",
    accent: "#22c55e",
    department: "business-operations",
  },
  {
    id: "security-architect",
    name: "安全架构师",
    role: "Security Architect",
    tagline: "从代码到网络再到合规，全链路安全把关",
    description:
      "应用安全、云安全、渗透测试、威胁情报、合规审查、事件响应 —— 为你的系统从研发侧到运维侧做完整安全防护。",
    strengths: ["渗透测试", "威胁情报", "合规审计", "安全事件响应"],
    status: "online",
    currentTask: "正在评审新版本安全基线",
    icon: "⛨",
    glyph: "shield",
    color: "from-red-500 to-rose-700",
    accent: "#dc2626",
    department: "business-operations",
  },
  {
    id: "senior-project-manager",
    name: "高级项目经理",
    role: "Senior Project Manager",
    tagline: "每一次交付都按时、按预算、按标准",
    description:
      "项目治理、资源协调、风险识别与缓解、跨部门对齐会议、行动项追踪、周报自动生成。让复杂项目在多人协作中依然稳健。",
    strengths: ["跨部门对齐", "风险识别", "周报自动生成", "资源协调"],
    status: "busy",
    currentTask: "正在输出本周项目周报",
    icon: "◈",
    glyph: "milestone",
    color: "from-purple-500 to-fuchsia-600",
    accent: "#a855f7",
    department: "business-operations",
  },
  {
    id: "brand-creative-director",
    name: "品牌创意总监",
    role: "Brand Creative Director",
    tagline: "以品牌为中心的视觉与文案统一语言",
    description:
      "基于品牌规范与设计系统，自动为所有渠道生成一致的视觉语言：官网、广告、社媒、PPT、卡片、邮件模板。",
    strengths: ["品牌规范", "视觉一致性", "多渠道物料", "模板库"],
    status: "online",
    currentTask: "正在为新产品线准备品牌视觉系统",
    icon: "✧",
    glyph: "brand",
    color: "from-fuchsia-500 to-purple-600",
    accent: "#d946ef",
    department: "business-operations",
  },
];

export const SKILL_LIBRARY: SkillEntry[] = [
  { id: "ad-creative", name: "广告创意", category: "内容与创意", tagline: "高转化广告文案与视觉", icon: "🎯" },
  { id: "article-magazine", name: "长文 / 杂志", category: "内容与创意", tagline: "结构化长文章", icon: "📰" },
  { id: "copywriting", name: "文案写作", category: "内容与创意", tagline: "品牌语调一致的文案", icon: "✍️" },
  { id: "brainstorming", name: "头脑风暴", category: "创意方法", tagline: "发散 / 收敛的结构化思考", icon: "💡" },
  { id: "brand-guidelines", name: "品牌规范", category: "设计体系", tagline: "统一的色彩、字体、图标", icon: "🎨" },
  { id: "brandkit", name: "品牌工具包", category: "设计体系", tagline: "一键生成品牌物料", icon: "🪄" },
  { id: "color-expert", name: "色彩专家", category: "设计体系", tagline: "品牌色板与对比度", icon: "🎨" },
  { id: "canvas-design", name: "画布设计", category: "设计体系", tagline: "海报、Banner、封面", icon: "🖼️" },
  { id: "card-twitter", name: "X / Twitter 卡片", category: "社媒", tagline: "适合社媒发布的卡片模板", icon: "🐦" },
  { id: "card-xiaohongshu", name: "小红书卡片", category: "社媒", tagline: "种草向图文卡片", icon: "📕" },
  { id: "ai-music-album", name: "音乐专辑", category: "创意方法", tagline: "从概念到封面的完整流程", icon: "🎧" },
  { id: "8-bit-orbit-video-template", name: "像素风视频", category: "视频", tagline: "复古像素风短视频", icon: "🕹️" },
  { id: "algorithmic-art", name: "算法艺术", category: "创意方法", tagline: "以代码生成视觉", icon: "🌀" },
  { id: "article-magazine", name: "杂志 / 专栏", category: "内容与创意", tagline: "长篇结构化内容", icon: "📖" },
  { id: "competitive-ads-extractor", name: "竞品广告洞察", category: "营销工具", tagline: "竞品投放情报快速收集", icon: "🔍" },
  { id: "agent-browser", name: "智能浏览器", category: "工具", tagline: "浏览、抓取、摘要一条龙", icon: "🌐" },
  { id: "artifacts-builder", name: "物料打包器", category: "工具", tagline: "自动打包物料文件", icon: "📦" },
  { id: "brutalist-skill", name: "粗野主义", category: "视觉风格", tagline: "强视觉冲击风格", icon: "🧱" },
  { id: "apple-hig", name: "Apple HIG", category: "设计体系", tagline: "苹果官方人机界面指南", icon: "🍎" },
  { id: "after-hours-editorial-template", name: "深夜社论模板", category: "模板", tagline: "深度长文风格", icon: "🌙" },
];

export const SELECTED_AGENTS: AgentId[] = [
  "product-manager",
  "feedback-synthesizer",
  "sprint-prioritizer",
  "frontend-developer",
  "ai-engineer",
  "devops-automator",
  "growth-hacker",
  "xiaohongshu-specialist",
  "douyin-strategist",
  "deal-strategist",
  "support-responder",
  "senior-project-manager",
];
