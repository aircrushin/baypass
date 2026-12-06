const STR = {
  'zh-Hans': {
    html: 'zh-Hans',
    skip: '跳到主要内容',
    title: '双城通',
    eyebrow: '大湾区跨境事务溯源指南',
    tagline: '把一件湾区的事，拆成有出处的步骤。',
    pillars: [
      ['0 编造', '每句结论绑定本次检索来源'],
      ['18 个月', '标注来源时效与跨部门对照'],
      ['三地官网', '覆盖粤港澳官网白名单与知乎'],
    ],
    formKicker: 'STEP 01 · 事务建档',
    form: '你是谁，要办什么',
    identityLabel: '选择你的身份',
    corridorLabel: '双城路径（缩小辖区白名单，更快更准）',
    corridors: [
      ['auto', '自动识别'],
      ['hk-gd', '香港 → 广东 / 深圳'],
      ['gd-hk', '内地 → 香港'],
      ['mo-gd', '澳门 → 广东 / 横琴'],
      ['hk-mo', '香港 ⇄ 澳门'],
    ],
    matter: '这件事',
    placeholder: '例如：人在香港，想给港澳居民来往内地通行证续签…',
    kbdHint: 'Ctrl + Enter 快速生成',
    clear: '清空',
    examplesLabel: '常见示例（点击填入）',
    go: '生成路线',
    goWorking: '正在核验…',
    agentTitle: 'Agent 正在构建你的路线',
    agentEyebrow: 'AGENT RUN · 溯源工作流',
    agentDone: '路线已完成',
    agentDoneDetail: (steps, sources) => `已完成 ${steps} 个办理步骤，核验 ${sources} 条来源。`,
    agentTools: { intake: 'context', decompose: 'reasoning', search: 'retrieval', synthesize: 'drafting', validate: 'citation check' },
    agentStages: {
      intake: ['读取上下文', '先确认身份、路径和事项边界'],
      decompose: ['拆解问题', '把一件事拆成可逐条核对的小问题'],
      search: ['检索来源', '在官网白名单与知乎之间建立证据链'],
      synthesize: ['组织回答', '把来源压缩成可以照着走的步骤'],
      validate: ['核验引用', '丢掉没有出处的句子，标出仍需对照的口径'],
    },
    save: '保存到本机',
    savedBtn: '已保存',
    resultKicker: 'STEP 02 · 溯源路线',
    result: '路线',
    idle: '选一个身份，写下过关、证件、入学、开户或报税这类具体的事。',
    idleFlow: [
      ['01 / 拆解', '拆成 3–6 个具体子问题', '把模糊的跨境诉求转为可核对的官方检索项。'],
      ['02 / 检索', '查三地官网白名单与知乎', '优先定位受理机关页面与近 18 个月的实务讨论。'],
      ['03 / 核验', '丢弃无出处句子并标冲突', '两地口径不同时并排对照，不擅自替机关折中。'],
    ],
    askKicker: 'STEP 03 · 核对追问',
    askTitle: '就这条路线追问',
    askSub: '默认只基于上方已检索来源核对；「直答一次」会消耗一次知乎直答调用并标明为模型文本。',
    askPh: '还想核对哪一句？例如：材料以哪一页为准…',
    ask: '用已有来源回答',
    deep: '直答一次',
    asking: '正在核对来源…',
    askingDeep: '正在调用知乎直答…',
    hot: '湾区正在被问到',
    saved: '本机清单',
    removeSaved: '删除此记录',
    jump: '回到知乎',
    footCopy: '© 2026 双城通 BayPass',
    foot: '指引仅供参考，办理前请以受理机关最新口径为准。',
    footNav: '页脚链接',
    footZhihu: '知乎',
    footTop: '回到顶部',
    emptySaved: '还没有保存。清单只存在这台浏览器里。',
    loadingHot: '正在读热榜…',
    loadingJump: '正在匹配知乎问题…',
    modeLive: '实时检索模式',
    modeSample: '示例模式（未配密钥）',
    modePartial: '部分接入模式',
    copyBtn: '复制路线',
    copiedBtn: '已复制',
    shareBtn: '分享链接',
    sharedBtn: '已复制链接',
    printBtn: '打印',
    oauthLogin: '知乎登录',
    oauthLogout: '退出',
    materialsBoardTitle: '行前材料核对清单',
    zhihuRealityTitle: '知乎社区实操参考',
    loadAnswersBtn: '展开高赞回答摘要',
    loadingAnswers: '读取回答中…',
    noAnswers: '暂无可展示的回答摘要。',
    votes: (n) => `${n >= 1000 ? `${(n / 1000).toFixed(1)}k` : n} 赞同`,
    staleAlertTitle: '发现早于 18 个月的知乎旧帖，建议以最新官网口径为准',
    staleAlertDesc: '以下社区来源发布时间已超过 18 个月，办理前请优先核对同一步骤中的官方受理机关页面：',
    discussOnZhihu: '去知乎核对或补充讨论',
    jurisdictions: { hk: '香港 HK', gd: '广东 GD', mo: '澳门 MO', cn: '国家部委' },
    progressLabel: (done, total) => `进度 ${done} / ${total}`,
    toggleStepLabel: (n) => `标记第 ${n} 步完成状态`,
    phaseLabels: [
      ['decompose', '问题拆解'],
      ['search', '官网与知乎检索'],
      ['synthesize', '步骤整理'],
      ['validate', '溯源核验'],
    ],
    phases: {
      decompose: '正在把这件事拆成几个小问题',
      search: '正在查官网白名单和知乎',
      synthesize: '正在把来源整理成步骤',
      validate: '正在丢掉没有出处的句子',
    },
    subqFound: (n) => `已拆解 ${n} 个核对子问题`,
    sourcesFound: (n) => `已命中 ${n} 条候选来源，正在核验引用…`,
    materials: '材料',
    cost: '费用',
    time: '时间',
    basis: '依据',
    dropped: '已拦截无出处句子',
    droppedHint: '点击查看被溯源校验丢弃的句子',
    sources: '已核验来源',
    fresh: '18 个月内',
    stale: '早于 18 个月',
    unknown: '页面未给日期',
    conflict: '说法要对照',
    positionLabel: (i) => `口径 ${String.fromCharCode(65 + i)}`,
    viewSource: '查看原文',
    official: '官网',
    zhihu: '知乎',
    savedOk: '已记在这台浏览器。',
    need: '先选择身份，并写下一件具体的事。',
    working: '正在整理…',
    noSteps: '没有可展示的步骤。',
    identities: [
      ['hk-resident', '香港居民'],
      ['sz-worker', '深圳在职'],
      ['gd-student', '广东在读'],
      ['mo-resident', '澳门居民'],
      ['cross-border-family', '跨境家庭'],
      ['company-admin', '企业经办'],
    ],
    examples: [
      ['hk-resident', 'hk-gd', '回乡证续签', '人在香港，想给港澳居民来往内地通行证续签。'],
      ['sz-worker', 'hk-gd', '深港社保入口', '香港人在深圳上班，想了解社保该看哪个政务入口。'],
      ['mo-resident', 'hk-mo', '澳门牌三地管辖', '澳门牌想搞清楚和香港运输署、广东办事网各管什么。'],
    ],
  },
  'zh-Hant': {
    html: 'zh-Hant',
    skip: '跳到主要內容',
    title: '雙城通',
    eyebrow: '大灣區跨境事務溯源指南',
    tagline: '把一件灣區的事，拆成有出處的步驟。',
    pillars: [
      ['0 編造', '每句結論綁定本次檢索來源'],
      ['18 個月', '標註來源時效與跨部門對照'],
      ['三地官網', '涵蓋粵港澳官網白名單與知乎'],
    ],
    formKicker: 'STEP 01 · 事務建檔',
    form: '你是誰，要辦什麼',
    identityLabel: '選擇你的身份',
    corridorLabel: '雙城路徑（縮小轄區白名單，更快更準）',
    corridors: [
      ['auto', '自動識別'],
      ['hk-gd', '香港 → 廣東 / 深圳'],
      ['gd-hk', '內地 → 香港'],
      ['mo-gd', '澳門 → 廣東 / 橫琴'],
      ['hk-mo', '香港 ⇄ 澳門'],
    ],
    matter: '這件事',
    placeholder: '例如：人在香港，想給港澳居民來往內地通行證續簽…',
    kbdHint: 'Ctrl + Enter 快速生成',
    clear: '清空',
    examplesLabel: '常見示例（點擊填入）',
    go: '生成路線',
    goWorking: '正在核驗…',
    agentTitle: 'Agent 正在建立你的路線',
    agentEyebrow: 'AGENT RUN · 溯源工作流',
    agentDone: '路線已完成',
    agentDoneDetail: (steps, sources) => `已完成 ${steps} 個辦理步驟，核驗 ${sources} 條來源。`,
    agentTools: { intake: 'context', decompose: 'reasoning', search: 'retrieval', synthesize: 'drafting', validate: 'citation check' },
    agentStages: {
      intake: ['讀取上下文', '先確認身份、路徑和事項邊界'],
      decompose: ['拆解問題', '把一件事拆成可逐條核對的小問題'],
      search: ['檢索來源', '在官網白名單與知乎之間建立證據鏈'],
      synthesize: ['組織回答', '把來源壓縮成可以照著走的步驟'],
      validate: ['核驗引用', '丟掉沒有出處的句子，標出仍需對照的口徑'],
    },
    save: '儲存到本機',
    savedBtn: '已儲存',
    resultKicker: 'STEP 02 · 溯源路線',
    result: '路線',
    idle: '選一個身份，寫下過關、證件、入學、開戶或報稅這類具體的事。',
    idleFlow: [
      ['01 / 拆解', '拆成 3–6 個具體子問題', '把模糊的跨境訴求轉為可核對的官方檢索項。'],
      ['02 / 檢索', '查三地官網白名單與知乎', '優先定位受理機關頁面與近 18 個月的實務討論。'],
      ['03 / 核驗', '丟棄無出處句子並標衝突', '兩地口徑不同時並排對照，不擅自替機關折中。'],
    ],
    askKicker: 'STEP 03 · 核對追問',
    askTitle: '就這條路線追問',
    askSub: '預設只根據上方已檢索來源核對；「直答一次」會消耗一次知乎直答呼叫並標明為模型文字。',
    askPh: '還想核對哪一句？例如：材料以哪一頁為準…',
    ask: '用已有來源回答',
    deep: '直答一次',
    asking: '正在核對來源…',
    askingDeep: '正在呼叫知乎直答…',
    hot: '灣區正在被問到',
    saved: '本機清單',
    removeSaved: '刪除此紀錄',
    jump: '回到知乎',
    footCopy: '© 2026 雙城通 BayPass',
    foot: '指引僅供參考，辦理前請以受理機關最新口徑為準。',
    footNav: '頁腳連結',
    footZhihu: '知乎',
    footTop: '回到頂部',
    emptySaved: '還沒有儲存。清單只存在這台瀏覽器裡。',
    loadingHot: '正在讀熱榜…',
    loadingJump: '正在匹配知乎問題…',
    modeLive: '即時檢索模式',
    modeSample: '示例模式（未配金鑰）',
    modePartial: '部分接入模式',
    copyBtn: '複製路線',
    copiedBtn: '已複製',
    shareBtn: '分享連結',
    sharedBtn: '已複製連結',
    printBtn: '列印',
    oauthLogin: '知乎登入',
    oauthLogout: '登出',
    materialsBoardTitle: '行前材料核對清單',
    zhihuRealityTitle: '知乎社群實操參考',
    loadAnswersBtn: '展開高讚回答摘要',
    loadingAnswers: '讀取回答中…',
    noAnswers: '暫無可展示的回答摘要。',
    votes: (n) => `${n >= 1000 ? `${(n / 1000).toFixed(1)}k` : n} 贊同`,
    staleAlertTitle: '發現早於 18 個月的知乎舊帖，建議以最新官網口徑為準',
    staleAlertDesc: '以下社群來源發佈時間已超過 18 個月，辦理前請優先核對同一步驟中的官方受理機關頁面：',
    discussOnZhihu: '去知乎核對或補充討論',
    jurisdictions: { hk: '香港 HK', gd: '廣東 GD', mo: '澳門 MO', cn: '國家部委' },
    progressLabel: (done, total) => `進度 ${done} / ${total}`,
    toggleStepLabel: (n) => `標記第 ${n} 步完成狀態`,
    phaseLabels: [
      ['decompose', '問題拆解'],
      ['search', '官網與知乎檢索'],
      ['synthesize', '步驟整理'],
      ['validate', '溯源核驗'],
    ],
    phases: {
      decompose: '正在把這件事拆成幾個小問題',
      search: '正在查官網白名單和知乎',
      synthesize: '正在把來源整理成步驟',
      validate: '正在丟掉沒有出處的句子',
    },
    subqFound: (n) => `已拆解 ${n} 個核對子問題`,
    sourcesFound: (n) => `已命中 ${n} 條候選來源，正在核驗引用…`,
    materials: '材料',
    cost: '費用',
    time: '時間',
    basis: '依據',
    dropped: '已攔截無出處句子',
    droppedHint: '點擊查看被溯源校驗丟棄的句子',
    sources: '已核驗來源',
    fresh: '18 個月內',
    stale: '早於 18 個月',
    unknown: '頁面未給日期',
    conflict: '說法要對照',
    positionLabel: (i) => `口徑 ${String.fromCharCode(65 + i)}`,
    viewSource: '查看原文',
    official: '官網',
    zhihu: '知乎',
    savedOk: '已記在這台瀏覽器。',
    need: '先選擇身份，並寫下一件具體的事。',
    working: '正在整理…',
    noSteps: '沒有可展示的步驟。',
    identities: [
      ['hk-resident', '香港居民'],
      ['sz-worker', '深圳在職'],
      ['gd-student', '廣東在讀'],
      ['mo-resident', '澳門居民'],
      ['cross-border-family', '跨境家庭'],
      ['company-admin', '企業經辦'],
    ],
    examples: [
      ['hk-resident', 'hk-gd', '回鄉證續簽', '人在香港，想給港澳居民來往內地通行證續簽。'],
      ['sz-worker', 'hk-gd', '深港社保入口', '香港人在深圳上班，想了解社保該看哪個政務入口。'],
      ['mo-resident', 'hk-mo', '澳門牌三地管轄', '澳門牌想搞清楚和香港運輸署、廣東辦事網各管什麼。'],
    ],
  },
  en: {
    html: 'en',
    skip: 'Skip to main content',
    title: 'BayPass',
    eyebrow: 'Sourced Greater Bay Area Cross-Border Dossier',
    tagline: 'Turn one Greater Bay Area matter into steps that cite a source.',
    pillars: [
      ['0 Invented', 'Every sentence binds to a retrieved URL'],
      ['18 Months', 'Freshness window & desk cross-checks'],
      ['HK · GD · MO', 'Whitelisted official portals & Zhihu'],
    ],
    formKicker: 'STEP 01 · MATTER INTAKE',
    form: 'Who you are, and the matter',
    identityLabel: 'Select your role',
    corridorLabel: 'Cross-border corridor (focuses official portals)',
    corridors: [
      ['auto', 'Auto-detect'],
      ['hk-gd', 'HK → GD / SZ'],
      ['gd-hk', 'Mainland → HK'],
      ['mo-gd', 'MO → GD / Hengqin'],
      ['hk-mo', 'HK ⇄ Macao'],
    ],
    matter: 'The matter',
    placeholder: 'Example: I live in Hong Kong and need to renew a Mainland Travel Permit…',
    kbdHint: 'Ctrl + Enter to build',
    clear: 'Clear',
    examplesLabel: 'Common scenarios',
    go: 'Build the roadmap',
    goWorking: 'Verifying…',
    agentTitle: 'Agent is building your roadmap',
    agentEyebrow: 'AGENT RUN · SOURCED WORKFLOW',
    agentDone: 'Roadmap complete',
    agentDoneDetail: (steps, sources) => `${steps} steps assembled from ${sources} verified sources.`,
    agentTools: { intake: 'context', decompose: 'reasoning', search: 'retrieval', synthesize: 'drafting', validate: 'citation check' },
    agentStages: {
      intake: ['Read context', 'Confirm identity, corridor, and the matter boundary'],
      decompose: ['Decompose', 'Turn one errand into checkable questions'],
      search: ['Retrieve sources', 'Build an evidence chain across official desks and Zhihu'],
      synthesize: ['Draft answer', 'Compress sources into steps you can follow'],
      validate: ['Verify citations', 'Drop unsourced claims and flag desk conflicts'],
    },
    save: 'Save on this device',
    savedBtn: 'Saved',
    resultKicker: 'STEP 02 · SOURCED ROADMAP',
    result: 'Roadmap',
    idle: 'Pick an identity and describe a concrete crossing, permit, school, account, or tax matter.',
    idleFlow: [
      ['01 / Split', 'Decompose into 3–6 sub-questions', 'Turns a broad cross-border errand into checkable desk queries.'],
      ['02 / Search', 'Query official portals & Zhihu', 'Checks whitelisted HK, Guangdong, Macao domains and Zhihu discussions.'],
      ['03 / Verify', 'Drop unsourced claims & flag conflicts', 'Side-by-side desk comparisons when rules diverge across borders.'],
    ],
    askKicker: 'STEP 03 · FOLLOW-UP CHECK',
    askTitle: 'Ask about this roadmap',
    askSub: 'Defaults to answering strictly from sources retrieved above. “One Zhida call” invokes Zhihu Zhida and labels model output.',
    askPh: 'Which sentence or requirement should be checked?…',
    ask: 'Answer from sources',
    deep: 'One Zhida call',
    asking: 'Checking sources…',
    askingDeep: 'Querying Zhida…',
    hot: 'What the Bay is asking',
    saved: 'On this device',
    removeSaved: 'Remove saved item',
    jump: 'Back to Zhihu',
    footCopy: '© 2026 BayPass',
    foot: 'Guidance only — always confirm with the accepting office before you act.',
    footNav: 'Footer links',
    footZhihu: 'Zhihu',
    footTop: 'Back to top',
    emptySaved: 'Nothing saved. The list stays in this browser.',
    loadingHot: 'Loading the hot list…',
    loadingJump: 'Matching Zhihu threads…',
    modeLive: 'Live Verified Mode',
    modeSample: 'Sample Mode (No Keys)',
    modePartial: 'Partial Mode',
    copyBtn: 'Copy Markdown',
    copiedBtn: 'Copied',
    shareBtn: 'Share Link',
    sharedBtn: 'Link Copied',
    printBtn: 'Print',
    oauthLogin: 'Sign in with Zhihu',
    oauthLogout: 'Sign out',
    materialsBoardTitle: 'Pre-Departure Materials Checklist',
    zhihuRealityTitle: 'Zhihu Community Notes',
    loadAnswersBtn: 'Load top answers',
    loadingAnswers: 'Loading answers…',
    noAnswers: 'No answer summaries returned.',
    votes: (n) => `${n >= 1000 ? `${(n / 1000).toFixed(1)}k` : n} upvotes`,
    staleAlertTitle: 'Zhihu posts older than 18 months detected',
    staleAlertDesc: 'Cross-check these older community threads against the official desk pages above before acting:',
    discussOnZhihu: 'Discuss on Zhihu',
    jurisdictions: { hk: 'HK Desk', gd: 'GD Desk', mo: 'MO Desk', cn: 'National' },
    progressLabel: (done, total) => `Done ${done} / ${total}`,
    toggleStepLabel: (n) => `Toggle step ${n} completion`,
    phaseLabels: [
      ['decompose', 'Decompose'],
      ['search', 'Search Desks'],
      ['synthesize', 'Draft Steps'],
      ['validate', 'Verify Citations'],
    ],
    phases: {
      decompose: 'Splitting the matter into questions',
      search: 'Searching official domains and Zhihu',
      synthesize: 'Turning sources into steps',
      validate: 'Dropping sentences without a source',
    },
    subqFound: (n) => `Split into ${n} verification questions`,
    sourcesFound: (n) => `Retrieved ${n} candidate sources, validating citations…`,
    materials: 'Materials',
    cost: 'Cost',
    time: 'Time',
    basis: 'Basis',
    dropped: 'Unsourced claims dropped',
    droppedHint: 'Inspect sentences removed by citation check',
    sources: 'Verified sources',
    fresh: 'Within 18 months',
    stale: 'Older than 18 months',
    unknown: 'No date on the page',
    conflict: 'Cross-check',
    positionLabel: (i) => `Position ${String.fromCharCode(65 + i)}`,
    viewSource: 'Open page',
    official: 'Official',
    zhihu: 'Zhihu',
    savedOk: 'Saved in this browser.',
    need: 'Pick an identity and describe one concrete matter.',
    working: 'Working…',
    noSteps: 'There are no steps to show.',
    identities: [
      ['hk-resident', 'Hong Kong resident'],
      ['sz-worker', 'Working in Shenzhen'],
      ['gd-student', 'Studying in Guangdong'],
      ['mo-resident', 'Macao resident'],
      ['cross-border-family', 'Cross-border family'],
      ['company-admin', 'Company admin'],
    ],
    examples: [
      ['hk-resident', 'hk-gd', 'Permit Renewal', 'I live in Hong Kong and need to renew a Mainland Travel Permit.'],
      ['sz-worker', 'hk-gd', 'Shenzhen Social Ins.', 'A Hong Kong person working in Shenzhen wants the right desk for social insurance.'],
      ['mo-resident', 'hk-mo', 'Macao Vehicle Desks', 'A Macao vehicle, and which of Transport Department, DSAT, and Guangdong actually applies.'],
    ],
  },
};

const ICONS = {
  'hk-resident': '<rect x="3.5" y="4.5" width="13" height="11" rx="2" stroke="currentColor" stroke-width="1.6"/><circle cx="7.5" cy="9" r="1.5" stroke="currentColor" stroke-width="1.4"/><path d="M11 8.5h3.5M11 11.5h2.5M6 13c.5-1.1 2.5-1.1 3 0" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
  'sz-worker': '<rect x="3" y="6.5" width="14" height="9.5" rx="2" stroke="currentColor" stroke-width="1.6"/><path d="M7 6.5V5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 13 5v1.5M3 10.5h14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
  'gd-student': '<path d="M2.5 8 10 4.5 17.5 8 10 11.5 2.5 8Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M5.5 9.8v3.7c0 1.2 2 2.2 4.5 2.2s4.5-1 4.5-2.2V9.8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
  'mo-resident': '<path d="M3.5 16h13M5.5 16V9.5c0-2.5 2-4.5 4.5-4.5s4.5 2 4.5 4.5V16" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M8 16v-3.2a2 2 0 1 1 4 0V16" stroke="currentColor" stroke-width="1.5"/>',
  'cross-border-family': '<path d="M3.5 9.5 10 4l6.5 5.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.5 8.5V16h9V8.5" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
  'company-admin': '<path d="M4.5 16.5V4.5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v12M12.5 8.5h3a1 1 0 0 1 1 1v7M2.5 16.5h15" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M7.5 7h2M7.5 10h2M7.5 13h2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
  arrowUpRight: '<path d="M6 14 14 6M7.5 6H14v6.5" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/>',
  check: '<path d="M4.5 10.5 8.2 14.2 15.5 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  copy: '<rect x="7" y="7" width="9" height="9" rx="1.8" stroke="currentColor" stroke-width="1.5"/><path d="M5 13H4.5A1.5 1.5 0 0 1 3 11.5v-7A1.5 1.5 0 0 1 4.5 3h7A1.5 1.5 0 0 1 13 4.5V5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
  print: '<path d="M6 7V3.8h8V7M5 13.5H3.8a1.3 1.3 0 0 1-1.3-1.3V9a1.8 1.8 0 0 1 1.8-1.8h11.4A1.8 1.8 0 0 1 17.5 9v3.2a1.3 1.3 0 0 1-1.3 1.3H15" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><rect x="6" y="11.2" width="8" height="5" rx="1" stroke="currentColor" stroke-width="1.5"/>',
  info: '<circle cx="10" cy="10" r="7.2" stroke="currentColor" stroke-width="1.6"/><path d="M10 9.2v4.3M10 6.7h.01" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
  shield: '<path d="M10 3 16 5.4v4.3c0 3.7-2.6 6.4-6 7.4-3.4-1-6-3.7-6-7.4V5.4L10 3Z" stroke="currentColor" stroke-width="1.55" stroke-linejoin="round"/>',
  clock: '<circle cx="10" cy="10" r="7" stroke="currentColor" stroke-width="1.55"/><path d="M10 6.3V10l2.6 1.5" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"/>',
  conflict: '<path d="M10 3.8 17 15.8H3L10 3.8Z" stroke="currentColor" stroke-width="1.55" stroke-linejoin="round"/><path d="M10 8.2v3.3M10 13.7h.01" stroke="currentColor" stroke-width="1.65" stroke-linecap="round"/>',
  x: '<path d="M6 6l8 8M14 6l-8 8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
  share: '<circle cx="14.5" cy="5" r="2.2" stroke="currentColor" stroke-width="1.5"/><circle cx="5.5" cy="10" r="2.2" stroke="currentColor" stroke-width="1.5"/><circle cx="14.5" cy="15" r="2.2" stroke="currentColor" stroke-width="1.5"/><path d="M7.5 9l5-3M7.5 11l5 3" stroke="currentColor" stroke-width="1.5"/>',
  checklist: '<path d="M4.5 6.5 6.2 8.2 9 5.2M11 7h5M4.5 13.5 6.2 15.2 9 12.2M11 14h5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
  user: '<circle cx="10" cy="7.2" r="3" stroke="currentColor" stroke-width="1.6"/><path d="M4.5 16c.8-2.6 2.8-4 5.5-4s4.7 1.4 5.5 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
  route: '<path d="M4 14.5h3.5a2.5 2.5 0 0 0 0-5h-1a2.5 2.5 0 0 1 0-5H15" stroke="currentColor" stroke-width="1.55" stroke-linecap="round"/><path d="m12.8 2.5 2.5 2-2.5 2" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"/>',
};

function svgIcon(name, cls = '') {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 20 20');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('aria-hidden', 'true');
  if (cls) svg.setAttribute('class', cls);
  svg.innerHTML = ICONS[name] || '';
  return svg;
}

const $ = (id) => document.getElementById(id);
let locale = localStorage.getItem('baypass.locale') || 'zh-Hans';
if (!STR[locale]) locale = 'zh-Hans';
let identity = localStorage.getItem('baypass.identity') || 'hk-resident';
let corridor = localStorage.getItem('baypass.corridor') || 'auto';
let planId = null;
let lastRoadmap = null;
let healthState = null;
let oauthState = null;
let checkedSteps = new Set();
let saveTimer = null;
let activePipeline = null;

function t() { return STR[locale]; }

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (key === 'class') node.className = value;
    else if (key.startsWith('on') && typeof value === 'function') node.addEventListener(key.slice(2), value);
    else if (value != null) node.setAttribute(key, value);
  }
  for (const child of children) {
    node.append(child && child.nodeType ? child : document.createTextNode(child == null ? '' : String(child)));
  }
  return node;
}

function clear(node) { node.replaceChildren(); }

function updateCharCount() {
  const len = $('matter').value.length;
  $('char-count').textContent = `${len} / 2000`;
  $('clear-matter').hidden = len === 0;
}

function renderModePill() {
  const pill = $('mode-pill');
  if (!healthState || !pill) return;
  const s = t();
  const liveBoth = healthState.zhihu === 'live' && healthState.llm === 'live';
  const mockBoth = healthState.zhihu === 'mock' && healthState.llm === 'mock';
  pill.hidden = false;
  pill.className = `mode-pill ${liveBoth ? 'live' : 'sample'}`;
  $('mode-label').textContent = liveBoth ? s.modeLive : (mockBoth ? s.modeSample : s.modePartial);
}

function renderOAuthSlot() {
  const slot = $('oauth-slot');
  if (!slot) return;
  clear(slot);
  if (!oauthState || !oauthState.enabled) {
    slot.hidden = true;
    return;
  }
  const s = t();
  slot.hidden = false;
  if (!oauthState.loggedIn || !oauthState.user) {
    slot.append(el('a', { class: 'oauth-btn', href: '/oauth/zhihu/start' }, [
      svgIcon('user', 'btn-icon'),
      el('span', {}, [s.oauthLogin]),
    ]));
    return;
  }
  const user = oauthState.user;
  const avatarNode = user.avatarPath
    ? el('img', {
        class: 'oauth-avatar',
        src: user.avatarPath,
        alt: '',
        width: '24',
        height: '24',
        referrerpolicy: 'no-referrer',
      })
    : el('span', { class: 'oauth-avatar', 'aria-hidden': 'true' }, [(user.fullname || 'Z').slice(0, 1)]);
  const logoutBtn = el('button', {
    type: 'button',
    class: 'oauth-logout',
    onclick: async () => {
      await fetch('/oauth/zhihu/logout', { method: 'POST' }).catch(() => {});
      oauthState = { ...oauthState, loggedIn: false, user: null };
      renderOAuthSlot();
    },
  }, [s.oauthLogout]);
  slot.append(el('div', { class: 'oauth-user' }, [
    avatarNode,
    el('span', { class: 'oauth-name', title: user.headline || user.fullname }, [user.fullname || 'Zhihu']),
    logoutBtn,
  ]));
}

function renderIdle() {
  const s = t();
  const root = resultBody();
  clear(root);
  $('result-actions').hidden = true;
  $('ask-box').hidden = true;
  const flow = el('ol', { class: 'idle-flow', id: 'idle-flow' });
  for (const [num, title, desc] of s.idleFlow) {
    flow.append(el('li', { class: 'idle-step' }, [
      el('span', { class: 'idle-step-num' }, [num]),
      el('strong', {}, [title]),
      el('span', {}, [desc]),
    ]));
  }
  root.append(el('div', { class: 'idle-stage', id: 'idle-stage' }, [
    el('p', { class: 'idle-copy', id: 'idle' }, [s.idle]),
    flow,
  ]));
}

function bindRadioGroupNav(container) {
  container.onkeydown = (event) => {
    if (!['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].includes(event.key)) return;
    const buttons = [...container.querySelectorAll('[role="radio"]')];
    const index = buttons.indexOf(document.activeElement);
    if (index < 0) return;
    event.preventDefault();
    const delta = (event.key === 'ArrowRight' || event.key === 'ArrowDown') ? 1 : -1;
    const next = buttons[(index + delta + buttons.length) % buttons.length];
    next.focus();
    next.click();
  };
}

function renderChrome() {
  const s = t();
  document.documentElement.lang = s.html;
  document.title = locale === 'en' ? 'BayPass' : `${s.title} BayPass`;
  $('skip-link').textContent = s.skip;
  $('title').textContent = s.title;
  const wordmark = $('wordmark');
  if (wordmark) wordmark.hidden = locale === 'en';
  $('eyebrow').textContent = s.eyebrow;
  $('tagline').textContent = s.tagline;
  $('form-kicker').textContent = s.formKicker;
  $('form-title').textContent = s.form;
  $('identity-label').textContent = s.identityLabel;
  $('corridor-label').textContent = s.corridorLabel;
  $('matter-label').textContent = s.matter;
  $('matter').placeholder = s.placeholder;
  $('kbd-hint').textContent = s.kbdHint;
  $('clear-matter').textContent = s.clear;
  $('examples-label').textContent = s.examplesLabel;
  $('go-label').textContent = $('go').disabled ? s.goWorking : s.go;
  $('save-label').textContent = s.save;
  $('result-kicker').textContent = s.resultKicker;
  if (!lastRoadmap) $('result-title').textContent = s.result;
  $('ask-kicker').textContent = s.askKicker;
  $('ask-title').textContent = s.askTitle;
  $('ask-sub').textContent = s.askSub;
  $('ask-input').placeholder = s.askPh;
  $('ask-go').textContent = s.ask;
  $('ask-deep').textContent = s.deep;
  $('hot-title').textContent = s.hot;
  $('saved-title').textContent = s.saved;
  $('jump-title').textContent = s.jump;
  $('foot-copy').textContent = s.footCopy;
  $('foot-note').textContent = s.foot;
  $('foot-nav').setAttribute('aria-label', s.footNav);
  $('foot-zhihu').textContent = s.footZhihu;
  $('foot-top').textContent = s.footTop;

  const pillars = $('pillars');
  clear(pillars);
  for (const [k, v] of s.pillars) {
    pillars.append(el('div', { class: 'pillar' }, [el('dt', {}, [k]), el('dd', {}, [v])]));
  }

  if (!lastRoadmap && activePipeline) renderPipeline(activePipeline);
  else if (!lastRoadmap && $('idle-stage')) renderIdle();
  renderModePill();
  renderOAuthSlot();

  const locales = $('locales');
  clear(locales);
  for (const [code, label] of [['zh-Hans', '简体'], ['zh-Hant', '繁體'], ['en', 'English']]) {
    const selected = code === locale;
    locales.append(el('button', {
      type: 'button',
      role: 'radio',
      'aria-checked': String(selected),
      tabindex: selected ? '0' : '-1',
      onclick: () => {
        locale = code;
        localStorage.setItem('baypass.locale', code);
        renderChrome();
        renderSaved();
        loadHot();
        if (lastRoadmap) submit();
        else loadQuestions($('matter').value);
      },
    }, [label]));
  }
  bindRadioGroupNav(locales);

  const identities = $('identities');
  clear(identities);
  for (const [id, label] of s.identities) {
    const selected = id === identity;
    identities.append(el('button', {
      type: 'button',
      class: 'identity-btn',
      role: 'radio',
      'aria-checked': String(selected),
      tabindex: selected ? '0' : '-1',
      onclick: () => {
        identity = id;
        localStorage.setItem('baypass.identity', id);
        renderChrome();
      },
    }, [svgIcon(id), el('span', {}, [label])]));
  }
  bindRadioGroupNav(identities);

  const corridors = $('corridors');
  clear(corridors);
  for (const [id, label] of s.corridors) {
    const selected = id === corridor;
    corridors.append(el('button', {
      type: 'button',
      class: 'corridor-btn',
      role: 'radio',
      'aria-checked': String(selected),
      tabindex: selected ? '0' : '-1',
      onclick: () => {
        corridor = id;
        localStorage.setItem('baypass.corridor', id);
        renderChrome();
      },
    }, [svgIcon('route'), el('span', {}, [label])]));
  }
  bindRadioGroupNav(corridors);

  const examples = $('examples');
  clear(examples);
  for (const [id, routeId, shortTitle, text] of s.examples) {
    examples.append(el('button', {
      type: 'button',
      class: 'example',
      onclick: () => {
        identity = id;
        corridor = routeId;
        localStorage.setItem('baypass.identity', id);
        localStorage.setItem('baypass.corridor', routeId);
        $('matter').value = text;
        updateCharCount();
        renderChrome();
        $('matter').focus();
      },
    }, [
      el('span', { class: 'example-tag' }, [shortTitle]),
      el('span', { class: 'example-text' }, [text]),
    ]));
  }
}

function badge(kind, label, iconName = null) {
  const children = [];
  if (iconName) children.push(svgIcon(iconName));
  children.push(label);
  return el('span', { class: `badge ${kind}` }, children);
}

function linkCard(source, index) {
  const isZhihu = source.kind === 'zhihu';
  const s = t();
  const a = el('a', {
    class: 'source',
    id: index != null ? `source-${index}` : null,
    href: source.url,
    target: '_blank',
    rel: 'noopener noreferrer',
  });
  const top = el('div', { class: 'source-top' }, [
    index != null ? el('span', { class: `source-idx ${isZhihu ? 'zhihu' : ''}` }, [`[${index}]`]) : null,
    el('strong', {}, [source.title || source.url]),
    svgIcon('arrowUpRight', 'source-arrow'),
  ].filter(Boolean));
  a.append(top);
  const stats = [];
  if (source.author) stats.push(el('span', { class: 'source-stat-pill' }, [source.author]));
  if (typeof source.voteUpCount === 'number' && source.voteUpCount > 0) {
    stats.push(el('span', { class: 'source-stat-pill' }, [s.votes(source.voteUpCount)]));
  }
  if (source.freshness === 'fresh' || source.freshness === 'stale') {
    stats.push(el('span', { class: `badge ${source.freshness}` }, [s[source.freshness]]));
  }
  if (stats.length) a.append(el('div', { class: 'source-stats' }, stats));
  a.append(el('small', {}, [
    `${isZhihu ? s.zhihu : s.official} · ${source.host || ''}`,
  ]));
  return a;
}

function pingSource(index) {
  const target = $(`source-${index}`);
  if (!target) return;
  target.scrollIntoView({ behavior: 'smooth', block: 'center' });
  target.classList.remove('is-ping');
  void target.offsetWidth;
  target.classList.add('is-ping');
}

function roadmapToMarkdown(roadmap) {
  const s = t();
  const lines = [`# ${roadmap.title || s.result}`, ''];
  for (const step of roadmap.steps || []) {
    lines.push(`## ${String(step.order).padStart(2, '0')}. ${step.title}`);
    for (const c of step.claims || []) lines.push(`- ${c.text} (${c.sourceUrl})`);
    if (step.materials?.length) lines.push(`- ${s.materials}: ${step.materials.map((m) => m.name).join(' / ')}`);
    if (step.cost) lines.push(`- ${s.cost}: ${step.cost.text}`);
    if (step.time) lines.push(`- ${s.time}: ${step.time.text}`);
    lines.push('');
  }
  if (roadmap.sources?.length) {
    lines.push(`## ${s.sources}`);
    roadmap.sources.forEach((src, i) => lines.push(`${i + 1}. [${src.title || src.url}](${src.url})`));
    lines.push('');
  }
  if (roadmap.disclaimer) lines.push(`> ${roadmap.disclaimer}`);
  return lines.join('\n');
}

function renderPipeline(state) {
  const s = t();
  const root = resultBody();
  clear(root);
  $('result-actions').hidden = true;
  $('ask-box').hidden = true;
  activePipeline = state;
  $('result-title').textContent = s.agentTitle;

  const stageOrder = ['intake', 'decompose', 'search', 'synthesize', 'validate'];
  const phaseIndex = { decompose: 1, search: 2, synthesize: 3, validate: 4 };
  const activeIdx = phaseIndex[state.phase] || 1;
  const identityLabel = s.identities.find(([id]) => id === identity)?.[1] || identity;
  const corridorLabel = s.corridors.find(([id]) => id === corridor)?.[1] || corridor;
  const stageList = el('ol', { class: 'agent-thread' });

  stageOrder.forEach((key, idx) => {
    const done = idx < activeIdx;
    const active = idx === activeIdx;
    const [label, description] = s.agentStages[key];
    const marker = done ? svgIcon('check', 'agent-marker-icon') : (active ? el('span', { class: 'agent-pulse' }) : el('span', { class: 'agent-queue' }));
    const stage = el('li', { class: `agent-stage${done ? ' is-done' : ''}${active ? ' is-active' : ''}` }, [
      el('div', { class: 'agent-stage-marker' }, [marker]),
      el('div', { class: 'agent-stage-body' }, [
        el('div', { class: 'agent-stage-top' }, [
          el('span', { class: 'agent-stage-label' }, [label]),
          el('span', { class: 'agent-tool' }, [s.agentTools[key]]),
        ]),
        el('p', { class: 'agent-stage-desc' }, [description]),
      ]),
    ]);

    const body = stage.querySelector('.agent-stage-body');
    if (key === 'intake') {
      body.append(el('div', { class: 'agent-output agent-context-output' }, [
        el('span', {}, [identityLabel]),
        el('span', {}, [corridorLabel]),
      ]));
    }
    if (key === 'decompose' && state.subquestions.length) {
      body.append(el('div', { class: 'agent-output' }, [
        el('span', { class: 'agent-output-label' }, [s.subqFound(state.subquestions.length)]),
        el('div', { class: 'agent-chip-row' }, state.subquestions.map((item) => el('span', { class: 'subq-chip' }, [item.question]))),
      ]));
    }
    if (key === 'search' && state.sourceCount > 0) {
      const sources = (state.sourceItems || []).slice(0, 3);
      body.append(el('div', { class: 'agent-output' }, [
        el('span', { class: 'agent-output-label' }, [s.sourcesFound(state.sourceCount)]),
        sources.length ? el('div', { class: 'agent-retrieval-list' }, sources.map((item) => el('span', { class: 'agent-retrieval-item' }, [
          el('span', { class: 'agent-retrieval-dot' }),
          el('span', {}, [item.host || item.title || item.url]),
        ]))) : null,
      ].filter(Boolean)));
    }
    stageList.append(stage);
  });

  const wrap = el('div', { class: 'agent-run' }, [
    el('div', { class: 'agent-run-head' }, [
      el('div', { class: 'agent-orb', 'aria-hidden': 'true' }, [el('span')]),
      el('div', { class: 'agent-run-copy' }, [
        el('span', { class: 'agent-eyebrow' }, [s.agentEyebrow]),
        el('strong', {}, [s.phases[state.phase] || s.working]),
      ]),
      el('span', { class: 'agent-live' }, [el('span', { class: 'agent-live-dot' }), 'LIVE']),
    ]),
    stageList,
  ]);
  root.append(wrap);
}

function renderRoadmap(roadmap) {
  activePipeline = null;
  lastRoadmap = roadmap;
  planId = roadmap.id || planId;
  checkedSteps = new Set();
  const s = t();
  $('result-title').textContent = roadmap.title || s.result;

  const actions = $('result-actions');
  clear(actions);
  const copyBtn = el('button', {
    type: 'button',
    class: 'ghost btn-sm',
    onclick: async () => {
      try {
        await navigator.clipboard.writeText(roadmapToMarkdown(roadmap));
        copyBtn.classList.add('is-done');
        copyBtn.replaceChildren(svgIcon('check', 'btn-icon'), el('span', {}, [s.copiedBtn]));
        setTimeout(() => {
          copyBtn.classList.remove('is-done');
          copyBtn.replaceChildren(svgIcon('copy', 'btn-icon'), el('span', {}, [s.copyBtn]));
        }, 1800);
      } catch {
        // ignore clipboard unavailability
      }
    },
  }, [svgIcon('copy', 'btn-icon'), el('span', {}, [s.copyBtn])]);
  const shareBtn = el('button', {
    type: 'button',
    class: 'ghost btn-sm',
    onclick: async () => {
      const url = new URL(window.location.href);
      url.search = '';
      url.searchParams.set('locale', locale);
      url.searchParams.set('identity', roadmap.identity || identity);
      if (corridor && corridor !== 'auto') url.searchParams.set('corridor', corridor);
      url.searchParams.set('matter', roadmap.matter || $('matter').value.trim());
      try {
        await navigator.clipboard.writeText(url.toString());
        shareBtn.classList.add('is-done');
        shareBtn.replaceChildren(svgIcon('check', 'btn-icon'), el('span', {}, [s.sharedBtn]));
        setTimeout(() => {
          shareBtn.classList.remove('is-done');
          shareBtn.replaceChildren(svgIcon('share', 'btn-icon'), el('span', {}, [s.shareBtn]));
        }, 1800);
      } catch {
        // ignore
      }
    },
  }, [svgIcon('share', 'btn-icon'), el('span', {}, [s.shareBtn])]);
  const printBtn = el('button', {
    type: 'button',
    class: 'ghost btn-sm',
    onclick: () => window.print(),
  }, [svgIcon('print', 'btn-icon'), el('span', {}, [s.printBtn])]);
  actions.append(shareBtn, copyBtn, printBtn);
  actions.hidden = false;

  const root = resultBody();
  clear(root);

  root.append(el('div', { class: 'agent-handoff' }, [
    el('div', { class: 'agent-handoff-mark' }, [svgIcon('check', 'btn-icon')]),
    el('div', {}, [
      el('span', { class: 'agent-eyebrow' }, [s.agentDone]),
      el('p', {}, [s.agentDoneDetail((roadmap.steps || []).length, (roadmap.sources || []).length)]),
    ]),
  ]));

  if (roadmap.degradedMessage) {
    root.append(el('div', { class: 'banner' }, [
      svgIcon('info'),
      el('span', {}, [roadmap.degradedMessage]),
    ]));
  }

  const sourceIndex = new Map();
  (roadmap.sources || []).forEach((src, i) => sourceIndex.set(src.url, { index: i + 1, source: src }));
  const officialCount = (roadmap.sources || []).filter((src) => src.kind === 'official').length;
  const zhihuCount = (roadmap.sources || []).filter((src) => src.kind === 'zhihu').length;
  const fresh = roadmap.freshness || {};
  const totalSteps = (roadmap.steps || []).length;
  const progressNode = totalSteps > 0
    ? el('span', { class: 'progress-pill', id: 'step-progress' }, [s.progressLabel(0, totalSteps)])
    : null;

  const telemetryBadges = el('div', { class: 'telemetry-badges' }, [
    badge(fresh.status || 'unknown', s[fresh.status] || s.unknown, 'clock'),
    officialCount > 0 ? badge('official', `${s.official} ${officialCount}`, 'shield') : null,
    zhihuCount > 0 ? badge('zhihu', `${s.zhihu} ${zhihuCount}`) : null,
    badge(
      (roadmap.conflicts?.length || 0) > 0 ? 'conflict' : 'unknown',
      `${s.conflict} ${roadmap.conflicts?.length || 0}`,
      (roadmap.conflicts?.length || 0) > 0 ? 'conflict' : null,
    ),
  ].filter(Boolean));

  root.append(el('div', { class: 'telemetry' }, [
    telemetryBadges,
    progressNode,
  ].filter(Boolean)));

  // Aggregated pre-departure materials checklist across all steps
  const allMaterials = [];
  const seenMat = new Set();
  for (const step of roadmap.steps || []) {
    for (const mat of step.materials || []) {
      const key = `${mat.name}|${mat.sourceUrl}`;
      if (seenMat.has(key)) continue;
      seenMat.add(key);
      allMaterials.push(mat);
    }
  }
  if (allMaterials.length) {
    const storageKey = `baypass.mat.${(roadmap.title || '').slice(0, 60)}`;
    let checkedMap = {};
    try { checkedMap = JSON.parse(localStorage.getItem(storageKey) || '{}'); } catch { checkedMap = {}; }
    const board = el('div', { class: 'materials-board' });
    const matCount = el('span', { class: 'progress-pill' }, []);
    const updateMatCount = () => {
      const done = allMaterials.filter((m) => checkedMap[m.name]).length;
      matCount.textContent = `${done} / ${allMaterials.length}`;
    };
    updateMatCount();
    board.append(el('div', { class: 'materials-board-head' }, [
      el('span', { class: 'materials-board-title' }, [svgIcon('checklist'), el('span', {}, [s.materialsBoardTitle])]),
      matCount,
    ]));
    const mList = el('ul', { class: 'materials-list' });
    for (const mat of allMaterials) {
      const checked = Boolean(checkedMap[mat.name]);
      const li = el('li', { class: `materials-item${checked ? ' is-done' : ''}` });
      const cb = el('input', { type: 'checkbox' });
      cb.checked = checked;
      cb.addEventListener('change', () => {
        checkedMap[mat.name] = cb.checked;
        li.classList.toggle('is-done', cb.checked);
        try { localStorage.setItem(storageKey, JSON.stringify(checkedMap)); } catch { /* ignore */ }
        updateMatCount();
      });
      const hit = sourceIndex.get(mat.sourceUrl);
      li.append(
        el('label', { class: 'materials-check-label' }, [cb, el('span', {}, [mat.name])]),
        hit ? el('a', {
          class: 'cite-ref',
          href: `#source-${hit.index}`,
          onclick: (e) => { e.preventDefault(); pingSource(hit.index); },
        }, [`[${hit.index}]`]) : null,
      );
      mList.append(li);
    }
    board.append(mList);
    root.append(board);
  }

  if (!totalSteps) {
    root.append(el('p', { class: 'empty' }, [roadmap.degradedMessage || s.noSteps]));
  } else {
    const timeline = el('div', { class: 'timeline' });
    roadmap.steps.forEach((step, idx) => {
      const orderStr = String(step.order).padStart(2, '0');
      const article = el('article', { class: 'step', style: `--i: ${Math.min(idx, 6)}` });
      const toggleBtn = el('button', {
        type: 'button',
        class: 'step-toggle',
        'aria-pressed': 'false',
        'aria-label': s.toggleStepLabel(step.order),
        onclick: () => {
          const done = !checkedSteps.has(step.order);
          if (done) checkedSteps.add(step.order);
          else checkedSteps.delete(step.order);
          article.classList.toggle('is-checked', done);
          toggleBtn.setAttribute('aria-pressed', String(done));
          toggleBtn.replaceChildren(done ? svgIcon('check', 'btn-icon') : document.createTextNode(orderStr));
          if (progressNode) progressNode.textContent = s.progressLabel(checkedSteps.size, totalSteps);
        },
      }, [orderStr]);

      const rail = el('div', { class: 'step-rail' }, [
        toggleBtn,
        el('div', { class: 'step-line', 'aria-hidden': 'true' }),
      ]);

      const body = el('div', { class: 'step-body' });
      const jTags = (step.jurisdictions || []).length
        ? el('div', { class: 'jurisdiction-tags' }, step.jurisdictions.map((j) => (
            el('span', { class: `jtag ${j}` }, [s.jurisdictions[j] || j.toUpperCase()])
          )))
        : null;
      body.append(el('div', { class: 'step-head' }, [el('h3', {}, [step.title]), jTags].filter(Boolean)));

      if (step.claims?.length) {
        const ul = el('ul', { class: 'claim-list' });
        for (const claim of step.claims) {
          const li = el('li', { class: 'claim-item' }, [claim.text]);
          const hit = sourceIndex.get(claim.sourceUrl);
          if (hit) {
            li.append(el('a', {
              class: `cite-ref${hit.source.kind === 'zhihu' ? ' zhihu' : ''}`,
              href: `#source-${hit.index}`,
              title: hit.source.title || hit.source.host,
              onclick: (event) => {
                event.preventDefault();
                pingSource(hit.index);
              },
            }, [`[${hit.index}]`]));
          }
          ul.append(li);
        }
        body.append(ul);
      }

      const hasFacts = Boolean(step.materials?.length || step.cost || step.time);
      if (hasFacts) {
        const facts = el('div', { class: 'step-facts' });
        if (step.materials?.length) {
          facts.append(el('div', { class: 'fact-row' }, [
            el('span', { class: 'fact-key' }, [s.materials]),
            el('span', { class: 'fact-val' }, [step.materials.map((item) => item.name).join('；')]),
          ]));
        }
        if (step.cost) {
          facts.append(el('div', { class: 'fact-row' }, [
            el('span', { class: 'fact-key' }, [s.cost]),
            el('span', { class: 'fact-val' }, [step.cost.text]),
          ]));
        }
        if (step.time) {
          facts.append(el('div', { class: 'fact-row' }, [
            el('span', { class: 'fact-key' }, [s.time]),
            el('span', { class: 'fact-val' }, [step.time.text]),
          ]));
        }
        body.append(facts);
      }

      // Surface Zhihu community reality notes (author, upvotes, snippet, optional live answer expansion)
      const zhihuNotes = (step.basis || []).filter(
        (item) => item.kind === 'zhihu' && (item.author || (typeof item.voteUpCount === 'number' && item.voteUpCount > 0) || (item.snippet && item.snippet !== item.title)),
      );
      if (zhihuNotes.length) {
        const notesWrap = el('div', { class: 'zhihu-notes' });
        for (const item of zhihuNotes.slice(0, 2)) {
          const metaNodes = [el('span', {}, [s.zhihuRealityTitle])];
          if (item.author) metaNodes.push(el('span', { class: 'source-stat-pill' }, [item.author]));
          if (typeof item.voteUpCount === 'number' && item.voteUpCount > 0) {
            metaNodes.push(el('span', { class: 'source-stat-pill' }, [s.votes(item.voteUpCount)]));
          }
          if (item.freshness === 'stale') metaNodes.push(badge('stale', s.stale));

          const noteCard = el('div', { class: 'zhihu-note' });
          const head = el('div', { class: 'zhihu-note-head' }, [el('div', { class: 'zhihu-note-meta' }, metaNodes)]);
          const isQuestionUrl = /zhihu\.com\/question\/\d+/i.test(item.url || '');
          let answersBox = null;
          if (isQuestionUrl) {
            const loadBtn = el('button', {
              type: 'button',
              class: 'text-btn',
              onclick: async () => {
                loadBtn.disabled = true;
                loadBtn.textContent = s.loadingAnswers;
                if (!answersBox) {
                  answersBox = el('div', { class: 'zhihu-answers-box' });
                  noteCard.append(answersBox);
                }
                clear(answersBox);
                try {
                  const resp = await fetch(`/api/answers?questionUrl=${encodeURIComponent(item.url)}`);
                  const data = await resp.json();
                  clear(answersBox);
                  const list = (data.items || []).slice(0, 3);
                  if (!list.length) {
                    answersBox.append(el('span', { class: 'rail-note' }, [data.degradedMessage || s.noAnswers]));
                  } else {
                    for (const ans of list) {
                      answersBox.append(el('a', {
                        class: 'zhihu-answer-row',
                        href: ans.url,
                        target: '_blank',
                        rel: 'noopener noreferrer',
                      }, [ans.summary || ans.url]));
                    }
                  }
                } catch {
                  answersBox.append(el('span', { class: 'rail-note' }, [s.noAnswers]));
                } finally {
                  loadBtn.disabled = false;
                  loadBtn.textContent = s.loadAnswersBtn;
                }
              },
            }, [s.loadAnswersBtn]);
            head.append(loadBtn);
          }
          noteCard.append(head);
          if (item.snippet) noteCard.append(el('p', { class: 'zhihu-note-excerpt' }, [item.snippet]));
          notesWrap.append(noteCard);
        }
        body.append(notesWrap);
      }

      const basis = el('div', { class: 'meta' });
      for (const item of step.basis || []) {
        const isZhihu = item.kind === 'zhihu';
        basis.append(el('a', {
          class: `chip${isZhihu ? ' is-zhihu' : ''}`,
          href: item.url,
          target: '_blank',
          rel: 'noopener noreferrer',
        }, [
          el('span', { class: 'chip-kind' }, [isZhihu ? s.zhihu : s.official]),
          el('span', {}, [item.host || item.title]),
          svgIcon('arrowUpRight'),
        ]));
      }
      body.append(basis);
      article.append(rail, body);
      timeline.append(article);
    });
    root.append(timeline);
  }

  if (roadmap.conflicts?.length) {
    const conflictsWrap = el('div', { class: 'conflicts-block' });
    for (const conflict of roadmap.conflicts) {
      const box = el('div', { class: 'conflict' });
      box.append(el('div', { class: 'conflict-head' }, [
        badge('conflict', s.conflict, 'conflict'),
        el('h3', {}, [conflict.topic]),
      ]));
      if (conflict.note) box.append(el('p', { class: 'conflict-note' }, [conflict.note]));
      const grid = el('div', { class: 'conflict-grid' });
      (conflict.positions || []).forEach((position, idx) => {
        const hit = sourceIndex.get(position.sourceUrl);
        const card = el('div', { class: 'conflict-card' }, [
          el('div', {}, [
            el('span', { class: 'conflict-side-label' }, [s.positionLabel(idx)]),
            el('p', {}, [position.text]),
          ]),
          position.sourceUrl ? el('a', {
            class: 'chip',
            href: position.sourceUrl,
            target: '_blank',
            rel: 'noopener noreferrer',
          }, [
            el('span', {}, [hit?.source?.host || s.viewSource]),
            svgIcon('arrowUpRight'),
          ]) : null,
        ].filter(Boolean));
        grid.append(card);
      });
      box.append(grid);
      conflictsWrap.append(box);
    }
    root.append(conflictsWrap);
  }

  if (roadmap.staleWarnings?.length) {
    const staleBox = el('div', { class: 'stale-alert' });
    staleBox.append(el('h3', {}, [s.staleAlertTitle]));
    staleBox.append(el('p', {}, [s.staleAlertDesc]));
    const chips = el('div', { class: 'meta' });
    for (const warn of roadmap.staleWarnings) {
      chips.append(el('a', {
        class: 'chip is-zhihu',
        href: warn.url,
        target: '_blank',
        rel: 'noopener noreferrer',
      }, [
        el('span', { class: 'chip-kind' }, [s.stale]),
        el('span', {}, [warn.title]),
        svgIcon('arrowUpRight'),
      ]));
    }
    staleBox.append(chips);
    root.append(staleBox);
  }

  if (roadmap.droppedClaims?.length) {
    const details = el('details', { class: 'audit-drawer' });
    details.append(el('summary', {}, [
      el('span', {}, [`${s.dropped} · ${roadmap.droppedClaims.length}`]),
      el('span', { class: 'mono-meta' }, [s.droppedHint]),
    ]));
    const ul = el('ul', { class: 'audit-list' });
    for (const item of roadmap.droppedClaims.slice(0, 10)) {
      ul.append(el('li', {}, [
        el('span', {}, [item.text]),
        el('span', { class: 'audit-reason' }, [item.reason]),
      ]));
    }
    details.append(ul);
    root.append(details);
  }

  const sourcesSection = el('div', { class: 'sources-section' });
  sourcesSection.append(el('h3', {}, [
    el('span', {}, [s.sources]),
    el('span', { class: 'rail-count' }, [String((roadmap.sources || []).length)]),
  ]));
  const list = el('div', { class: 'sources-grid' });
  (roadmap.sources || []).forEach((source, i) => list.append(linkCard(source, i + 1)));
  sourcesSection.append(list);
  root.append(sourcesSection);

  const discussUrl = `https://www.zhihu.com/search?type=content&q=${encodeURIComponent(roadmap.matter || roadmap.title || '大湾区')}`;
  const loopBar = el('div', { class: 'loop-bar' }, [
    roadmap.disclaimer ? el('p', { class: 'disclaimer' }, [roadmap.disclaimer]) : el('span'),
    el('a', {
      class: 'ghost btn-sm',
      href: discussUrl,
      target: '_blank',
      rel: 'noopener noreferrer',
    }, [el('span', {}, [s.discussOnZhihu]), svgIcon('arrowUpRight', 'btn-icon')]),
  ]);
  root.append(loopBar);
  $('ask-box').hidden = false;
  clear($('ask-out'));
}

function resultBody() {
  return $('result-body');
}

function setError(text) {
  activePipeline = null;
  const root = resultBody();
  clear(root);
  $('result-actions').hidden = true;
  root.append(el('div', { class: 'banner error' }, [
    svgIcon('conflict'),
    el('span', {}, [text]),
  ]));
}

async function readSse(response, onEvent) {
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const chunks = buffer.split('\n\n');
    buffer = chunks.pop() || '';
    for (const chunk of chunks) {
      let event = 'message';
      const data = [];
      for (const line of chunk.split('\n')) {
        if (line.startsWith('event:')) event = line.slice(6).trim();
        else if (line.startsWith('data:')) data.push(line.slice(5).trim());
      }
      if (!data.length) continue;
      onEvent(event, JSON.parse(data.join('\n')));
    }
  }
}

async function submit() {
  const matter = $('matter').value.trim();
  if (!identity || !matter) {
    setError(t().need);
    $('matter').focus();
    return;
  }
  $('go').disabled = true;
  $('go-label').textContent = t().goWorking;
  lastRoadmap = null;
  const pipeline = { phase: 'decompose', subquestions: [], sourceCount: 0, sourceItems: [] };
  const runStartedAt = performance.now();
  let pendingRoadmap = null;
  renderPipeline(pipeline);
  try {
    const response = await fetch('/api/plan', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identity, matter, locale, corridor }),
    });
    if (!response.ok) {
      const payload = await response.json().catch(() => ({}));
      setError(payload.message || t().need);
      return;
    }
    await readSse(response, (event, data) => {
      if (event === 'status' && data?.phase) {
        pipeline.phase = data.phase;
        renderPipeline(pipeline);
      }
      if (event === 'subquestions' && Array.isArray(data?.items)) {
        pipeline.subquestions = data.items;
        renderPipeline(pipeline);
      }
      if (event === 'sources' && typeof data?.count === 'number') {
        pipeline.sourceCount = data.count;
        pipeline.sourceItems = Array.isArray(data.items) ? data.items : [];
        renderPipeline(pipeline);
      }
      if (event === 'roadmap') pendingRoadmap = data;
      if (event === 'error') setError(data.message || t().need);
    });
    if (pendingRoadmap) {
      const remaining = 720 - (performance.now() - runStartedAt);
      if (remaining > 0) await new Promise((resolve) => setTimeout(resolve, remaining));
      renderRoadmap(pendingRoadmap);
    }
    loadQuestions(matter);
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('locale', locale);
      url.searchParams.set('identity', identity);
      if (corridor && corridor !== 'auto') url.searchParams.set('corridor', corridor);
      else url.searchParams.delete('corridor');
      url.searchParams.set('matter', matter);
      window.history.replaceState({}, '', url.toString());
    } catch {
      // ignore history errors
    }
  } catch {
    setError(t().need);
  } finally {
    $('go').disabled = false;
    $('go-label').textContent = t().go;
  }
}

function loadSaved() {
  try { return JSON.parse(localStorage.getItem('baypass.saved') || '[]'); }
  catch { return []; }
}

function renderSaved() {
  const root = $('saved');
  const countEl = $('saved-count');
  clear(root);
  const items = loadSaved();
  countEl.hidden = items.length === 0;
  countEl.textContent = String(items.length);
  if (!items.length) {
    root.append(el('p', { class: 'empty' }, [t().emptySaved]));
    return;
  }
  for (const item of items) {
    const loadBtn = el('button', {
      type: 'button',
      class: 'saved-main',
      onclick: () => {
        identity = item.identity;
        $('matter').value = item.matter;
        updateCharCount();
        renderChrome();
      },
    }, [
      el('span', { class: 'saved-id' }, [item.label]),
      el('span', { class: 'saved-text' }, [item.matter]),
    ]);
    const delBtn = el('button', {
      type: 'button',
      class: 'saved-del',
      'aria-label': t().removeSaved,
      onclick: () => {
        const next = loadSaved().filter((entry) => entry.id !== item.id);
        localStorage.setItem('baypass.saved', JSON.stringify(next));
        renderSaved();
      },
    }, [svgIcon('x')]);
    root.append(el('div', { class: 'saved-row' }, [loadBtn, delBtn]));
  }
}

function saveLocal() {
  const matter = $('matter').value.trim();
  if (!matter) {
    $('matter').focus();
    return;
  }
  const label = t().identities.find(([id]) => id === identity)?.[1] || identity;
  const prev = loadSaved().filter((item) => !(item.identity === identity && item.matter === matter));
  const items = [{ id: Date.now(), identity, label, matter, at: new Date().toISOString() }, ...prev].slice(0, 12);
  localStorage.setItem('baypass.saved', JSON.stringify(items));
  renderSaved();
  const saveBtn = $('save');
  saveBtn.classList.add('is-done');
  $('save-label').textContent = t().savedBtn;
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    saveBtn.classList.remove('is-done');
    $('save-label').textContent = t().save;
  }, 1600);
}

let hotGen = 0;
let questionGen = 0;

async function loadHealth() {
  try {
    const response = await fetch('/api/health');
    if (!response.ok) return;
    healthState = await response.json();
    renderModePill();
  } catch {
    // optional telemetry
  }
}

async function loadOAuth() {
  try {
    const response = await fetch(`/api/oauth/status?locale=${encodeURIComponent(locale)}`);
    if (!response.ok) return;
    oauthState = await response.json();
    renderOAuthSlot();
  } catch {
    // optional oauth
  }
}

async function loadHot() {
  const gen = ++hotGen;
  const root = $('hot');
  clear(root);
  root.append(el('p', { class: 'empty' }, [t().loadingHot]));
  try {
    const response = await fetch(`/api/hot-bay?locale=${encodeURIComponent(locale)}`);
    const payload = await response.json();
    if (gen !== hotGen) return;
    clear(root);
    if (payload.degradedMessage) root.append(el('p', { class: 'rail-note' }, [payload.degradedMessage]));
    if (payload.message && !payload.items) root.append(el('p', { class: 'banner' }, [payload.message]));
    (payload.items || []).forEach((item, idx) => {
      root.append(el('a', {
        class: 'hot-item',
        href: item.url,
        target: '_blank',
        rel: 'noopener noreferrer',
      }, [
        el('span', { class: 'hot-rank' }, [String(idx + 1).padStart(2, '0')]),
        el('span', {}, [
          el('span', { class: 'hot-title' }, [item.title]),
          el('small', {}, [item.host || 'zhihu.com']),
        ]),
        svgIcon('arrowUpRight', 'source-arrow'),
      ]));
    });
  } catch {
    if (gen !== hotGen) return;
    clear(root);
    root.append(el('p', { class: 'empty' }, [t().loadingHot]));
  }
}

async function loadQuestions(query) {
  const gen = ++questionGen;
  const root = $('jump');
  clear(root);
  root.append(el('p', { class: 'empty' }, [t().loadingJump]));
  try {
    const response = await fetch(`/api/questions?locale=${encodeURIComponent(locale)}&q=${encodeURIComponent(query || $('matter').value || '大湾区')}`);
    const payload = await response.json();
    if (gen !== questionGen) return;
    clear(root);
    if (payload.degradedMessage) root.append(el('p', { class: 'rail-note' }, [payload.degradedMessage]));
    for (const item of payload.items || []) {
      root.append(el('a', {
        class: 'source',
        href: item.url,
        target: '_blank',
        rel: 'noopener noreferrer',
      }, [
        el('div', { class: 'source-top' }, [
          el('strong', {}, [item.title]),
          svgIcon('arrowUpRight', 'source-arrow'),
        ]),
      ]));
    }
  } catch {
    if (gen !== questionGen) return;
    clear(root);
  }
}

async function ask(deep) {
  const question = $('ask-input').value.trim();
  const out = $('ask-out');
  clear(out);
  if (!question || !planId) {
    $('ask-input').focus();
    return;
  }
  $('ask-go').disabled = true;
  $('ask-deep').disabled = true;
  out.append(el('p', { class: 'status', style: 'margin-top:14px;margin-bottom:0' }, [deep ? t().askingDeep : t().asking]));
  try {
    const compactRoadmap = lastRoadmap
      ? {
          title: lastRoadmap.title,
          sources: lastRoadmap.sources,
          steps: lastRoadmap.steps,
          conflicts: lastRoadmap.conflicts,
        }
      : undefined;
    const response = await fetch('/api/ask', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ planId, question, deep, locale, roadmap: compactRoadmap }),
    });
    const payload = await response.json();
    clear(out);
    if (!response.ok) {
      out.append(el('div', { class: 'banner error', style: 'margin-top:14px;margin-bottom:0' }, [
        svgIcon('conflict'),
        el('span', {}, [payload.message || t().need]),
      ]));
      return;
    }
    const box = el('div', { class: 'ask-answer' });
    if (payload.degradedMessage) {
      box.append(el('div', { class: 'banner' }, [svgIcon('info'), el('span', {}, [payload.degradedMessage])]));
    }
    if (payload.answer) box.append(el('p', { class: 'ask-answer-text' }, [payload.answer]));
    if (payload.citations?.length) {
      const cites = el('div', { class: 'ask-cites' });
      const byUrl = new Map((lastRoadmap?.sources || []).map((src) => [src.url, src]));
      for (const url of payload.citations) {
        const hit = byUrl.get(url);
        let label = hit?.title || url;
        if (!hit) {
          try { label = new URL(url).hostname; } catch { /* keep url */ }
        }
        cites.append(el('a', {
          class: `chip${hit?.kind === 'zhihu' ? ' is-zhihu' : ''}`,
          href: url,
          target: '_blank',
          rel: 'noopener noreferrer',
        }, [
          el('span', {}, [label]),
          svgIcon('arrowUpRight'),
        ]));
      }
      box.append(cites);
    }
    out.append(box);
  } catch {
    clear(out);
    out.append(el('div', { class: 'banner error', style: 'margin-top:14px;margin-bottom:0' }, [
      svgIcon('conflict'),
      el('span', {}, [t().need]),
    ]));
  } finally {
    $('ask-go').disabled = false;
    $('ask-deep').disabled = false;
  }
}

$('go').addEventListener('click', submit);
$('save').addEventListener('click', saveLocal);
$('clear-matter').addEventListener('click', () => {
  $('matter').value = '';
  updateCharCount();
  $('matter').focus();
});
$('matter').addEventListener('input', updateCharCount);
$('ask-go').addEventListener('click', () => ask(false));
$('ask-deep').addEventListener('click', () => ask(true));
$('ask-input').addEventListener('keydown', (event) => {
  if (event.key === 'Enter') ask(false);
});
$('matter').addEventListener('keydown', (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') submit();
});

renderChrome();
updateCharCount();
renderSaved();
loadHealth();
loadOAuth();
loadHot();

// Restore shared deep-link query params (?locale=&identity=&matter=) or clean ?oauth=ok
(() => {
  const params = new URLSearchParams(window.location.search);
  if (params.has('oauth')) {
    params.delete('oauth');
    const clean = `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ''}`;
    window.history.replaceState({}, '', clean);
  }
  const qLocale = params.get('locale');
  const qIdentity = params.get('identity');
  const qCorridor = params.get('corridor');
  const qMatter = params.get('matter');
  let changed = false;
  if (qLocale && STR[qLocale]) {
    locale = qLocale;
    localStorage.setItem('baypass.locale', locale);
    changed = true;
  }
  if (qIdentity && STR[locale].identities.some(([id]) => id === qIdentity)) {
    identity = qIdentity;
    localStorage.setItem('baypass.identity', identity);
    changed = true;
  }
  if (qCorridor && STR[locale].corridors.some(([id]) => id === qCorridor)) {
    corridor = qCorridor;
    localStorage.setItem('baypass.corridor', corridor);
    changed = true;
  }
  if (qMatter) {
    $('matter').value = qMatter.slice(0, 2000);
    updateCharCount();
    changed = true;
  }
  if (changed) renderChrome();
  if (qMatter && qMatter.trim()) {
    submit();
  } else {
    loadQuestions('大湾区');
  }
})();
