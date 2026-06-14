export type ChannelKey = "founder" | "enterprise";

export interface Channel {
  key: ChannelKey;
  label: string;
  sublabel: string;
  badge: string;
  hero: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    promise: string;
    ctaPrimary: string;
    ctaSecondary: string;
    stats: { label: string; value: string; accent: string }[];
  };
  pain: {
    title: string;
    subtitle: string;
    items: { pain: string; solution: string; metric: string }[];
  };
  scenarios: {
    title: string;
    subtitle: string;
    items: { id: string; icon: string; color: string; title: string; subtitle: string; bullets: string[]; result: string }[];
  };
  workflow: {
    title: string;
    subtitle: string;
    steps: { step: string; title: string; description: string; deliverable: string }[];
  };
  pricing: {
    title: string;
    subtitle: string;
    tiers: { id: string; name: string; price: string; unit: string; highlight: boolean; features: string[]; cta: string; accent: string; included: string }[];
  };
  modules: {
    title: string;
    subtitle: string;
    items: { name: string; description: string; icon: string; color: string }[];
  };
  finalCta: {
    title: string;
    titleAccent: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    footnote: string;
  };
}

export const CHANNELS: Record<ChannelKey, Channel> = {
  founder: {
    key: "founder",
    label: "我是创业者",
    sublabel: "一个人，也能拥有一家公司的执行能力",
    badge: "Founder · 0→1",
    hero: {
      eyebrow: "LifeOS for Founders",
      title: "一个人，也能拥有",
      titleAccent: "一家公司的执行能力",
      subtitle:
        "想法停在朋友圈、招聘招不起、上线等到下个月 —— 这些都不该阻止你。LifeOS 把产品、研发、营销、运营四套团队压缩成一个你能随时呼叫的系统。",
      promise: "说出你的目标，48 小时内交付第一版可用的成果。",
      ctaPrimary: "免费启动我的 AI 公司",
      ctaSecondary: "看一份成果示例",
      stats: [
        { label: "AI 部门协同", value: "4", accent: "#22d3ee" },
        { label: "AI 专家为你工作", value: "23+", accent: "#34d399" },
        { label: "最快交付时间", value: "48 小时", accent: "#e879f9" },
        { label: "品牌设计体系", value: "153 套", accent: "#fbbf24" },
      ],
    },
    pain: {
      title: "创业路上，最耗你的不是思考 —— 是执行",
      subtitle: "下面 5 件事，你至少被一件卡住过。LifeOS 替你落地。",
      items: [
        {
          pain: "有好想法，但不知道值不值得做",
          solution: "产品经理 48 小时内交付一份 PRD + MVP 定义 + 用户画像",
          metric: "验证成本 ↓ 80%",
        },
        {
          pain: "招一个人太贵，外包又拖不起",
          solution: "前后端工程师 + UI 设计师 + 增长黑客同时开工，按月订阅",
          metric: "人力成本 ↓ 70%",
        },
        {
          pain: "小红书/视频投了没效果，钱打水漂",
          solution: "内容 + 投流专家一起跑：选题 → 脚本 → 文案 → 数据复盘",
          metric: "转化率 ↑ 3–5x",
        },
        {
          pain: "客户私信回不完，客服话术不统一",
          solution: "7×24 智能客服 + 情绪识别 + 自动转线索跟进",
          metric: "首次响应 < 30 秒",
        },
        {
          pain: "财务一团乱，不知道赚了还是亏了",
          solution: "自动记账 + 现金流预测 + 周报自动生成",
          metric: "财务决策提速 10x",
        },
      ],
    },
    scenarios: {
      title: "你现在卡在哪个环节？",
      subtitle: "选一个最像你的场景，LifeOS 会自动匹配对应的 AI 部门组合。",
      items: [
        {
          id: "validate",
          icon: "✦",
          color: "#22d3ee",
          title: "我有一个想法，想验证它",
          subtitle: "从一个念货到一份可执行的商业蓝图",
          bullets: ["市场调研 + 竞品分析", "商业模式画布自动生成", "品牌命名 + Slogan 方案", "首版 MVP 产品规划"],
          result: "48 小时内交付：商业计划书 × 1 + MVP PRD × 1",
        },
        {
          id: "build",
          icon: "⬢",
          color: "#34d399",
          title: "我要做一个网站/产品",
          subtitle: "把想法直接变成可点击的东西",
          bullets: ["PRD + 技术方案自动编写", "前后端代码协同开发", "UI 设计稿同步生成", "部署上线一条龙"],
          result: "7 天内交付：可运行的 MVP × 1 + 设计规范 × 1 套",
        },
        {
          id: "users",
          icon: "◆",
          color: "#e879f9",
          title: "我要拉第一批 100 个用户",
          subtitle: "冷启动到品牌破圈",
          bullets: ["小红书/公众号全渠道内容策略", "视频脚本 + 广告文案", "投放预算与渠道组合", "营销数据自动复盘"],
          result: "30 天内交付：内容矩阵 + 投放优化建议 × 1 份",
        },
        {
          id: "customers",
          icon: "▲",
          color: "#fb7185",
          title: "我要把线索变成订单",
          subtitle: "从陌生用户到付费客户",
          bullets: ["目标客户画像生成", "销售线索自动挖掘", "个性化跟进话术", "报价与合同自动生成"],
          result: "自动交付：线索池 + 跟进剧本 + 合同模板",
        },
        {
          id: "run",
          icon: "◉",
          color: "#818cf8",
          title: "我要让公司自动运转",
          subtitle: "把你自己从执行里解放出来",
          bullets: ["目标拆解与 OKR 落地", "内部协作流程自动化", "财务数据自动记账与报表", "经营周报/月报一键生成"],
          result: "持续交付：每周一早上一份经营周报到你邮箱",
        },
        {
          id: "automate",
          icon: "∞",
          color: "#fbbf24",
          title: "我要自动化重复的事",
          subtitle: "让重复的工作自动发生",
          bullets: ["自定义工作流编排", "多 Agent 协同调度", "定时任务 + 触发条件", "与你的现有系统打通"],
          result: "你只做决策 —— 其余的 LifeOS 帮你执行",
        },
      ],
    },
    workflow: {
      title: "从你说出一句话，到成果到手",
      subtitle: "5 步流程，你只做第一步。剩下的交给 AI。",
      steps: [
        {
          step: "STEP 1",
          title: "你说出目标",
          description: "用一句话告诉 LifeOS 你想做什么 —— 做一个网站、验证一个想法、写 30 篇小红书，都可以。",
          deliverable: "目标声明 → LifeOS 自动匹配需要哪些 AI 部门",
        },
        {
          step: "STEP 2",
          title: "产品定方案",
          description: "AI 产品经理拆解需求、定义 MVP、写 PRD、规划版本路线、给出用户画像。",
          deliverable: "一份可执行的 PRD + 版本路线图",
        },
        {
          step: "STEP 3",
          title: "研发 & 创意 落地",
          description: "研发部交付可运行的代码和 API；创意部输出统一的品牌色、字体、视觉规范。",
          deliverable: "可运行代码 × 1 + 设计规范 × 1 套",
        },
        {
          step: "STEP 4",
          title: "营销 & 运营 放大",
          description: "增长黑客、内容创作、小红书操盘手、短视频策略 —— 全渠道推进，自动复盘数据。",
          deliverable: "内容日历 × 1 + 投流优化建议 × 1 份",
        },
        {
          step: "STEP 5",
          title: "交付成果",
          description: "PRD、代码、设计稿、营销文案、销售话术、运营报告 —— 全部打包交付到你手上。",
          deliverable: "一份完整的成果包 + 持续迭代建议",
        },
      ],
    },
    pricing: {
      title: "按你的阶段付费，不需要的不买",
      subtitle: "从免费试用到全量 Agent，随时升级随时停。",
      tiers: [
        {
          id: "free",
          name: "免费试用",
          price: "¥0",
          unit: "永久免费",
          highlight: false,
          features: ["体验全部 23 位 AI 专家", "每月 5 次完整任务执行", "4 大部门协同预览", "社区支持"],
          cta: "免费启动",
          accent: "#64748b",
          included: "= 约 1 份 PRD + 5 篇内容",
        },
        {
          id: "starter",
          name: "起步包",
          price: "¥299",
          unit: "/ 月",
          highlight: true,
          features: ["解锁全部 23 位 AI 专家", "每月 100 次任务执行", "4 大部门自动协同", "自定义工作流", "数据看板 + 周报"],
          cta: "立即开始",
          accent: "#22d3ee",
          included: "= 10 份 PRD 或 100 篇文案",
        },
        {
          id: "growth",
          name: "成长包",
          price: "¥999",
          unit: "/ 月",
          highlight: false,
          features: ["无限次任务执行", "3 个工作区 + 团队协作", "自定义 Agent 训练", "API 与系统集成", "专属客户成功经理"],
          cta: "开始使用",
          accent: "#8b5cf6",
          included: "= 月跑 10+ 项目不成问题",
        },
        {
          id: "project",
          name: "项目包",
          price: "¥1,999",
          unit: "/ 项目",
          highlight: false,
          features: ["一次付费，一个完整项目", "48 小时出首版方案", "产品 + 研发 + 设计 + 营销全链路", "30 天内交付可用成果", "一次买多项可叠加折扣"],
          cta: "联系我们",
          accent: "#f59e0b",
          included: "= 做一个完整产品 / 一次完整市场活动",
        },
      ],
    },
    modules: {
      title: "你的创业工具箱",
      subtitle: "不需要一堆账号，LifeOS 把你创业会用到的能力都装进来了。",
      items: [
        { name: "产品蓝图", description: "从一个念货到一份可执行 PRD", icon: "✦", color: "#22d3ee" },
        { name: "开发工作台", description: "前后端代码 + 部署上线一条龙", icon: "⬢", color: "#34d399" },
        { name: "内容工厂", description: "小红书/公众号/视频脚本批量生成", icon: "◆", color: "#e879f9" },
        { name: "投放助手", description: "预算、素材、数据复盘一体化", icon: "▲", color: "#fb7185" },
        { name: "客户管家", description: "7×24 智能客服 + 线索自动跟进", icon: "◎", color: "#38bdf8" },
        { name: "经营看板", description: "自动周报 + 现金流 + OKR 追踪", icon: "◉", color: "#818cf8" },
        { name: "品牌规范", description: "品牌色/字体/视觉规范统一管理", icon: "◈", color: "#fbbf24" },
        { name: "工作流编排", description: "自定义触发条件，让事自动发生", icon: "∞", color: "#f97316" },
      ],
    },
    finalCta: {
      title: "今天就把",
      titleAccent: "你的想法",
      subtitle: "投入执行。不需要招聘，不需要预算大战，只需要你真正想把它做出来。",
      ctaPrimary: "免费启动我的 AI 公司",
      ctaSecondary: "预约一次成果展示",
      footnote: "前 30 天免费，不需要信用卡，随时可停。",
    },
  },

  enterprise: {
    key: "enterprise",
    label: "我是企业管理者",
    sublabel: "把 AI 部署到每一个业务岗位",
    badge: "Enterprise · 1→100",
    hero: {
      eyebrow: "LifeOS for Teams",
      title: "把 AI 部署到",
      titleAccent: "每一个业务岗位",
      subtitle:
        "招聘慢、销售话术不统一、客服响应慢、数据散在 10 个系统里 —— 企业的真正瓶颈是执行速度。LifeOS 把产品/研发/营销/客服/财务 5 条业务线一次性交给 AI 来跑。",
      promise: "一个决策 → 一套 AI 部门 → 一份可执行的方案。72 小时内完成您一个月的工作量。",
      ctaPrimary: "预约一次企业版演示",
      ctaSecondary: "下载企业版白皮书",
      stats: [
        { label: "可部署的 AI 部门", value: "5", accent: "#22d3ee" },
        { label: "专家 Agent 数量", value: "23+", accent: "#34d399" },
        { label: "平均决策提速", value: "10x", accent: "#e879f9" },
        { label: "支持系统集成", value: "200+", accent: "#fbbf24" },
      ],
    },
    pain: {
      title: "企业经营中，最大的成本是 —— 慢",
      subtitle: "下面 5 件事，至少一件正在消耗您团队的精力。LifeOS 让 AI 先跑一遍。",
      items: [
        {
          pain: "销售线索躺在表格里，没人跟进",
          solution: "销售策略师自动跟进每一条线索，生成个性化话术，销售只做最后一步成交。",
          metric: "线索转化率 ↑ 3–5x",
        },
        {
          pain: "客服工单堆积，用户等待 1 小时",
          solution: "7×24 智能客服 + 情绪识别 + 自动分级 + 知识库持续更新。",
          metric: "首次响应 < 30 秒",
        },
        {
          pain: "市场投放不知道效果，越投越慌",
          solution: "内容 + 投流专家协同：选题 → 文案 → 数据复盘，预算利用率一目了然。",
          metric: "ROAS ↑ 30–80%",
        },
        {
          pain: "财务/周报靠人熬夜整理",
          solution: "自动记账 + 现金流预测 + 周报自动生成，周一早上您的邮箱里已经有报告。",
          metric: "周报产出时间 ↓ 90%",
        },
        {
          pain: "想数字化但每个系统都贵",
          solution: "CRM / 工单 / 知识库 / 项目管理 —— LifeOS 一套订阅全部含了，不用再拼积木。",
          metric: "系统采购成本 ↓ 60%",
        },
      ],
    },
    scenarios: {
      title: "您的团队现在最想解决什么？",
      subtitle: "选一个切入点，LifeOS 会匹配相应的业务 Agent 组合。",
      items: [
        {
          id: "leads",
          icon: "✦",
          color: "#22d3ee",
          title: "把线索变成订单",
          subtitle: "CRM 自动化 + 销售智能跟进",
          bullets: ["客户线索自动挖掘与分级", "个性化跟进话术自动生成", "销售漏斗可视化与成交预测", "报价 / 合同一键生成"],
          result: "上线 2 周内：每一条线索都有 AI 跟进",
        },
        {
          id: "service",
          icon: "◎",
          color: "#38bdf8",
          title: "让客户服务 7×24 不打烊",
          subtitle: "智能客服 + 工单 + 知识库",
          bullets: ["自动回答 80% 常见咨询", "情绪识别 + 智能分级转人工", "FAQ / 知识库持续更新", "客户满意度报告自动产出"],
          result: "首次响应 < 30 秒，满意度 ↑ 20%",
        },
        {
          id: "marketing",
          icon: "◆",
          color: "#e879f9",
          title: "内容与投流全流程自动化",
          subtitle: "从选题到复盘，团队不需要重复劳动",
          bullets: ["多平台内容策略与日历", "小红书 / 公众号 / 视频文案", "投放预算优化建议", "数据复盘报告自动产出"],
          result: "团队内容产出 × 5，人力减半",
        },
        {
          id: "product",
          icon: "⬢",
          color: "#34d399",
          title: "产品开发速度 × 2",
          subtitle: "PRD → 方案 → 代码 → 上线",
          bullets: ["PRD 与技术方案自动编写", "前后端协同开发建议", "UI 设计规范统一输出", "部署与监控一体化"],
          result: "从 2 周一次迭代 → 3 天一次迭代",
        },
        {
          id: "ops",
          icon: "◉",
          color: "#818cf8",
          title: "经营数据自动说话",
          subtitle: "财务 + 项目 + 数据一体",
          bullets: ["目标拆解与 OKR 落地", "财务数据自动记账与报表", "项目进度自动追踪", "经营周报 / 月报一键生成"],
          result: "决策时您手里永远有最新的数据",
        },
        {
          id: "data",
          icon: "◇",
          color: "#f59e0b",
          title: "把数据从 10 个系统里打通",
          subtitle: "自动集成 + 数据中台",
          bullets: ["与您现有的 CRM / ERP / OA 打通", "多源数据自动清洗与汇总", "自定义指标看板", "异常自动预警"],
          result: "一个决策，多套数据同时支撑",
        },
      ],
    },
    workflow: {
      title: "从一个业务目标，到全公司执行",
      subtitle: "5 步流程，管理层只做第一步。剩下的由 LifeOS 驱动各部门。",
      steps: [
        {
          step: "STEP 1",
          title: "您说一句业务目标",
          description: "「下季度把华东区域的线索转化率提升 20%」—— LifeOS 自动识别需要调动哪些 AI 部门。",
          deliverable: "部门协同方案 + 预期指标",
        },
        {
          step: "STEP 2",
          title: "产品 / 数据 定策略",
          description: "AI 产品经理 + 数据分析师拆解：目标用户、路径、关键动作、数据口径。",
          deliverable: "业务方案 × 1 + 指标口径 × 1 份",
        },
        {
          step: "STEP 3",
          title: "销售 / 客服 同时动起来",
          description: "销售 Agent 自动产出跟进话术，客服 Agent 优化话术，内容 Agent 产出市场素材。",
          deliverable: "话术剧本 × 1 套 + 市场素材 × 1 份",
        },
        {
          step: "STEP 4",
          title: "研发 / 创意 落地",
          description: "需要新页面、新系统、新物料时，研发 Agent + 创意 Agent 同时交付代码与设计。",
          deliverable: "可运行代码 × 1 + 视觉规范 × 1 套",
        },
        {
          step: "STEP 5",
          title: "交付经营成果",
          description: "销售数据、客服数据、市场数据、项目进度 —— 全部汇总到经营看板与周报，自动到您邮箱。",
          deliverable: "一份完整的经营周报 + 下一步行动建议",
        },
      ],
    },
    pricing: {
      title: "按您的规模部署，不需要的不买",
      subtitle: "从部门试点到全公司铺开，随时升级随时停。",
      tiers: [
        {
          id: "dept",
          name: "部门试用",
          price: "¥4,999",
          unit: "/ 月 / 部门",
          highlight: false,
          features: ["解锁该部门全部 AI Agent", "每月 500 次任务执行", "标准工作流", "数据看板 + 周报", "9×5 小时客户支持"],
          cta: "申请 14 天试用",
          accent: "#22d3ee",
          included: "= 一个销售 / 客服 / 市场部门跑起来",
        },
        {
          id: "company",
          name: "企业版",
          price: "¥19,999",
          unit: "/ 月",
          highlight: true,
          features: ["解锁全部 23 位 AI Agent + 5 大部门", "无限次任务执行", "10 个工作区 + 团队协作", "自定义 Agent 训练", "API 与系统集成（含飞书/钉钉/企微）", "专属客户成功经理"],
          cta: "预约演示",
          accent: "#8b5cf6",
          included: "= 一家 50–200 人公司可完整替代多个系统",
        },
        {
          id: "industry",
          name: "行业定制版",
          price: "面议",
          unit: "",
          highlight: false,
          features: ["行业知识库定制（电商/教育/医疗/B2B…）", "私有部署 / VPC 隔离", "SSO 登录 + 审计日志", "7×24 专属支持", "SLA 99.9% 保障", "专属顾问 1v1 陪跑 3 个月"],
          cta: "联系顾问",
          accent: "#f59e0b",
          included: "= 适合 200+ 人规模或高合规要求行业",
        },
        {
          id: "project",
          name: "项目包",
          price: "¥9,999",
          unit: "/ 项目",
          highlight: false,
          features: ["一次付费，一个完整项目", "产品 + 研发 + 设计 + 营销全链路", "72 小时出首版方案", "30 天内交付可用成果", "可叠加为全年项目包"],
          cta: "联系我们",
          accent: "#f97316",
          included: "= 做一次完整活动 / 一个完整产品",
        },
      ],
    },
    modules: {
      title: "一套 LifeOS = 您的业务中台",
      subtitle: "不再需要采购 CRM / 工单 / 知识库 / 项目管理 —— LifeOS 一套全部含了。",
      items: [
        { name: "智能 CRM", description: "线索池 + 自动跟进 + 销售漏斗", icon: "◎", color: "#22d3ee" },
        { name: "工单系统", description: "7×24 智能客服 + 人工协同", icon: "◇", color: "#38bdf8" },
        { name: "商机管理", description: "销售漏斗可视化 + 成交预测", icon: "◆", color: "#34d399" },
        { name: "报价 & 合同", description: "智能报价 + 合同模板一键生成", icon: "▲", color: "#fb7185" },
        { name: "订单管理", description: "订单状态追踪 + 自动对账", icon: "●", color: "#fbbf24" },
        { name: "AI 知识库", description: "公司资料一键检索，全员共享", icon: "⬢", color: "#8b5cf6" },
        { name: "项目管理", description: "目标拆解 + 进度追踪 + 自动周报", icon: "◉", color: "#818cf8" },
        { name: "开放 API", description: "飞书 / 钉钉 / 企微 / 自定义系统集成", icon: "∞", color: "#f97316" },
      ],
    },
    finalCta: {
      title: "让 AI 成为您公司的",
      titleAccent: "第 N+1 位员工",
      subtitle: "不需要招聘，不需要培训，不需要付五险一金。72 小时后，它已经在帮您跑线索、写方案、整理周报。",
      ctaPrimary: "预约一次企业版演示",
      ctaSecondary: "下载企业版白皮书",
      footnote: "14 天免费试用 + 专属顾问 1v1 陪跑，不满意不付费。",
    },
  },
};

export const BRAND_PROMPISE = "LifeOS —— 一个人，也能拥有一家公司的执行能力。";
