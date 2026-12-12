const siteSettings = {
  github: "https://github.com/y-mmm",
  email: "3484055326@qq.com",
  avatar: "素材/个人头像.jpg",
  bio: {
    "zh-CN": "就算结局是平凡，没有答案，写完它",
    en: "Even if the ending is ordinary and there are no answers, finish writing it.",
  },
};

const aboutProfile = {
  introduction: {
    "zh-CN": "我喜欢做游戏原型，也做应用开发、角色设计和界面设计。最近在用 Python 处理模拟观测数据，研究望远镜成像，也会把做项目和画画的过程记在这里。",
    en: "I make game prototypes, build apps, and design characters and interfaces. Lately I’ve been using Python to study telescope imaging through simulated observations. This is where I keep notes from my projects and artwork.",
  },
  experience: [
    {
      period: "2025.10 至今",
      title: {
        "zh-CN": "大学生创新创业训练计划（国家天文台合作项目）",
        en: "Undergraduate Innovation and Entrepreneurship Program with the National Astronomical Observatories",
      },
      role: {
        "zh-CN": "高精度 PSF 建模与 LAMOST 导星框架制作",
        en: "High-precision PSF modeling and LAMOST autoguiding",
      },
      detail: {
        "zh-CN": "针对中国空间站巡天望远镜（CSST）用多高斯函数建模点扩散函数（PSF），改进最小二乘拟合以刻画艾里斑，并探索将模型用于其他望远镜。编写 Python 脚本处理模拟观测数据、分析偏差，为后续仿真提供参考。参与改进 LAMOST 导星框架，扩展相机数量和图像尺寸的支持。一篇相关论文已投稿。",
        en: "I modeled the point-spread function (PSF) of the Chinese Space Station Telescope (CSST) with multiple Gaussians, refined the least-squares fit of the Airy pattern, and explored applying the model to other telescopes. I wrote Python scripts to process simulated observations and analyze deviations, and helped extend the LAMOST autoguiding framework to support more cameras and image sizes. A related paper has been submitted.",
      },
    },
    {
      period: "2026.04–2026.07",
      title: { "zh-CN": "AIGC 创新赛｜语镜（LinguaLens）", en: "AIGC Innovation Competition · LinguaLens" },
      role: { "zh-CN": "省级三等奖", en: "Provincial Third Prize" },
      detail: {
        "zh-CN": "借助 AI 工具独立开发 vivo 快应用。用户拍下日常物品后，后台大模型可以将其重绘为 3D 动画风格或漫画图像，并生成双语对白和角色配音，辅助英语词汇学习。",
        en: "I independently developed a vivo Quick App with AI-assisted tools. The app transforms photos of everyday objects into 3D-styled or comic illustrations and generates bilingual dialogue and character voiceovers to support vocabulary learning.",
      },
      projects: ["lingualens"],
    },
    {
      period: "2026.03–2026.08",
      title: { "zh-CN": "腾讯光核共创营一期", en: "Tencent Guanghe Co-creation Camp · First Cohort" },
      role: { "zh-CN": "优秀实战生 · 高校主理人", en: "Outstanding Participant · Campus Lead" },
      detail: {
        "zh-CN": "参与个人实战和小组值周。完成桌宠沙盒 Demo 的策划与程序原型，撰写 AI 赋能游戏项目管理方案，并研究微恐游戏的体验边界与设计标准。",
        en: "I took part in individual project work and rotating team duties. I designed and programmed a desktop pet sandbox demo, wrote an AI-assisted game project management plan, and researched player experience and design standards for mild horror games.",
      },
      projects: ["desktop-pet-sandbox", "ai-game-project-management", "micro-horror-game-design"],
    },
    {
      period: "2026.10",
      title: { "zh-CN": "聚光灯 Game Jam｜临界行者", en: "Spotlight Game Jam · 临界行者" },
      role: { "zh-CN": "美术设计／程序", en: "Art Design and Programming" },
      detail: {
        "zh-CN": "基于 Unity 实现地图无缝加载，配置混乱度机制并接入辉光管界面。负责角色原画和部分 UI 组件的设计与绘制。",
        en: "I implemented seamless map loading in Unity, configured the chaos mechanic, and integrated its Nixie-tube display. I also designed and drew character concept art and some UI components.",
      },
      projects: ["spotlight-2026"],
    },
    {
      period: "2025.12–2026.04",
      title: {
        "zh-CN": "全国大学生软件创新大赛｜智能场景感知助手（SceneLens）",
        en: "National College Student Software Innovation Competition · SceneLens",
      },
      role: { "zh-CN": "省级二等奖", en: "Provincial Second Prize" },
      detail: {
        "zh-CN": "负责前端核心界面，用 React 和 TypeScript 还原设计稿，并通过 CSS 动画和过渡改善交互。主导可复用 UI 组件的封装，统一页面样式规范。",
        en: "I built the core front-end screens in React and TypeScript, recreated the designs, and improved interactions with CSS transitions and animations. I led the implementation of reusable UI components and shared style conventions.",
      },
      projects: ["scenelens"],
    },
    {
      period: "2026.07–2026.10",
      title: { "zh-CN": "高校黑客松", en: "University Hackathon" },
      role: { "zh-CN": "设计／组织", en: "Design and Organization" },
      detail: {
        "zh-CN": "参与活动设计和赛事组织。",
        en: "I contributed to event design and organization.",
      },
    },
  ],
  skills: ["Unity", "Python", "React", "TypeScript", "C / C++", "SQL", "Photoshop", "UI 设计", "角色原画"],
  campus: [
    {
      title: { "zh-CN": "院宣传部 · 副部", en: "Department Publicity Team · Deputy Lead" },
      detail: { "zh-CN": "用 Photoshop 制作海报、地贴和打卡框等活动物料，组织部门例会。", en: "I used Photoshop to design posters, floor decals, and photo frames, and organized team meetings." },
    },
    {
      title: { "zh-CN": "青年志愿者协会 · 干事", en: "Youth Volunteers Association · Member" },
      detail: { "zh-CN": "参与组织校内外志愿活动，负责前期宣传和现场协调，累计服务 140 小时以上。", en: "I helped organize on- and off-campus volunteer activities, handling publicity and on-site coordination. I logged more than 140 volunteer hours." },
    },
    {
      title: { "zh-CN": "校心理健康协会 · 副部", en: "Campus Mental Health Association · Deputy Lead" },
      detail: { "zh-CN": "运营协会新媒体，撰写 10 篇以上心理科普推文，参与策划和执行主题活动。", en: "I ran the association’s social media, wrote more than 10 posts on mental health, and helped plan and deliver events." },
    },
    {
      title: { "zh-CN": "绘梦社 · 副社长", en: "Art Club · Vice President" },
    },
    {
      title: { "zh-CN": "设计与宣传组 · 组长", en: "Design and Publicity Team · Lead" },
      detail: { "zh-CN": "负责活动前期宣传和现场协调，撰写推文、制作海报。", en: "I coordinated event publicity and on-site work, wrote posts, and designed posters." },
    },
  ],
};

const englishUi = {
  "已上线": "Live", "打开大工刷题": "Open Dagong Practice",
  "首页": "Home", "博客": "Blog", "项目": "Projects", "作品": "Works", "关于": "About",
  "主导航": "Main navigation", "语言选择": "Language", "背景颜色选择": "Paper color", "搜索": "Search",
  "浅蓝": "Light blue", "浅黄": "Light yellow", "夜蓝": "Night blue",
  "搜索内容": "Search the site", "输入关键词": "Enter a keyword", "文章、项目或作品": "Posts, projects, or works",
  "输入关键词开始搜索。": "Enter a keyword to start searching.", "没有找到相关内容。": "No results found.",
  "搜索结果": "Search results", "关闭": "Close", "篇": "posts", "结果": "results",
  "跳过入场": "Skip intro",
  "分类": "Categories", "标签": "Tags", "内容分类": "Filter by category", "清除筛选": "Clear filters",
  "全部文章": "All posts", "全部项目": "All projects", "全部作品": "All works",
  "这个筛选组合里还没有文章。": "No posts match these filters.", "返回博客": "Back to blog",
  "返回项目": "Back to projects", "返回作品": "Back to works", "找不到这篇文章": "Post not found",
  "可以返回博客列表继续浏览。": "Return to the blog to keep browsing.",
  "这里收着开发记录、科研笔记和零散的创作想法。": "Development notes, research journals, and creative ideas.",
  "游戏原型、开发工具和持续探索的问题。": "Game prototypes, development tools, and ongoing explorations.",
  "给绘画、设计和其他创作留一面墙。": "A gallery for illustration, design, and other creations.",
  "关于我，也关于这个星星罐。": "About me and my jar of stars.",
  "游戏开发": "Game dev", "科研笔记": "Research notes", "科研": "Research", "研究": "Research",
  "游戏策划": "Game design",
  "游戏美术": "Game art", "Game Jam 作品": "Game Jam entry",
  "GitHub 地图分支": "GitHub map branch", "TapTap 游戏页": "Game on TapTap", "B 站项目视频": "Project video on Bilibili",
  "查看作品": "View artwork",
  "产品设计": "Product design", "应用开发": "App development", "复赛作品": "Competition entry",
  "下载 vivo 快应用": "Download vivo Quick App", "查看海报原图": "View original poster",
  "查看大图": "View larger image", "播放复赛演示视频": "Play competition demo",
  "打开复赛海报原图": "Open competition poster", "打开复赛演示视频": "Open competition demo",
  "下载复赛核心代码包": "Download competition source package", "打开运行说明原文": "Open original setup guide",
  "创作随笔": "Creative notes", "开发记录": "Dev notes", "开发工具": "Dev tools",
  "绘画": "Illustration", "画画": "Illustration", "设计": "Design", "其他创作": "Other",
  "进行中": "In progress", "已完成": "Finished", "相关文章": "Related posts", "文章": "Post",
  "阅读方案": "Read the case study", "查看项目": "View project", "项目方案": "Case study", "项目管理": "Project management",
  "阅读研究": "Read the research",
  "可试玩 Demo": "Playable demo",
  "项目文章": "Project articles", "原始资料": "Source files",
  "项目文档": "Project documents", "打开原文件": "Open original file", "原文件": "Original file",
  "GitHub 仓库": "GitHub repository",
  "下载原文件": "Download original file", "原文件预览": "Original file preview", "原稿第": "Original page", "页": "page",
  "正在准备下载…": "Preparing the download…", "已交给浏览器保存": "Download sent to your browser",
  "下载未完成，请重试": "Download interrupted. Please try again.",
  "项目列表": "Projects", "作品画廊": "Gallery", "下载无损原图": "Download lossless original",
  "关联项目": "Related project", "开发日志": "Development log",
  "查看原图": "View full image", "代码块": "Code block", "文章封面": "Cover image", "排版": "Layout",
  "你好，我是 y_mmm": "Hi, I’m y_mmm", "这里收集我的文章、项目和创作。": "Here I collect my writing, projects, and artwork.",
  "个人头像": "Profile picture", "天文": "Astronomy",
  "这个栏目还没有项目。": "There are no projects in this category yet.",
  "代表经历": "Selected experience", "2025.10 至今": "Oct 2025–Present", "技能与工具": "Skills and tools",
  "校园活动": "Campus activities", "UI 设计": "UI design", "角色原画": "Character concept art",
  "兴趣": "Interests", "外部链接": "Elsewhere", "联系方式": "Contact",
  "最近文章": "Recent posts", "查看更多": "View all", "记录、创作与探索。": "Notes, making, and exploration.",
  "照料桌宠、外出探索，再为它布置房间。": "Care for a desktop pet, explore, and furnish its room.",
  "写作": "Writing", "原型": "Prototype", "游戏": "Games", "笔记": "Notes", "工具": "Tools", "灵感": "Inspiration",
};
