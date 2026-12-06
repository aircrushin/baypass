const STR = {
  'zh-Hans': {
    html: 'zh-Hans',
    skip: '跳到主要内容',
    title: '双城通',
    tagline: '把一件湾区的事，拆成有出处的步骤',
    subtitle: '每条结论绑定粤港澳官网或知乎原文，标注 18 个月时效与两地口径差异。',
    newMatter: '新事务',
    savedNav: '清单',
    backLabel: '修改事务',
    identityPrefix: '身份',
    corridors: [
      ['auto', '自动识别路径'],
      ['hk-gd', '香港 → 广东 / 深圳'],
      ['gd-hk', '内地 → 香港'],
      ['mo-gd', '澳门 → 广东 / 横琴'],
      ['hk-mo', '香港 ⇄ 澳门'],
    ],
    matter: '描述要办的事',
    placeholder: '描述你想办的具体跨境事务，例如：人在香港，想给港澳居民来往内地通行证续签…',
    clear: '清空',
    examplesLabel: '试试：',
    go: '生成路线',
    goWorking: '核验中…',
    save: '保存',
    savedBtn: '已保存',
    result: '路线',
    sourcesShelf: '参考来源',
    allSourcesBtn: (n) => `全部 ${n} 条来源`,
    askTitle: '继续追问',
    askSub: '默认只基于上方已核验来源回答；「直答一次」会调用知乎直答并标明为模型文本。',
    askPh: '还想核对哪一句？例如：材料以哪一页为准…',
    ask: '用已有来源回答',
    deep: '直答一次',
    asking: '正在核对来源…',
    askingDeep: '正在调用知乎直答…',
    hot: '湾区热问',
    hotTry: '查路线',
    saved: '本机清单',
    removeSaved: '删除此记录',
    jump: '回到知乎',
    foot: '双城通 BayPass · 指引仅供参考，办理前请以受理机关最新口径为准。',
    footNav: '页脚链接',
    footZhihu: '知乎',
    footDebug: '接口调试',
    emptySaved: '还没有保存记录。清单仅保存在当前浏览器中。',
    loadingHot: '正在读取湾区热榜…',
    loadingJump: '正在匹配相关知乎讨论…',
    modeLive: '实时检索',
    modeSample: '示例模式',
    modePartial: '部分接入',
    copyBtn: '复制',
    copiedBtn: '已复制',
    shareBtn: '分享',
    sharedBtn: '已复制链接',
    printBtn: '打印',
    oauthLogin: '知乎登录',
    oauthLogout: '退出',
    materialsBoardTitle: '行前材料核对清单',
    zhihuRealityTitle: '知乎社区参考',
    loadAnswersBtn: '展开高赞回答',
    loadingAnswers: '读取中…',
    noAnswers: '暂无可展示的回答摘要。',
    votes: (n) => `${n >= 1000 ? `${(n / 1000).toFixed(1)}k` : n} 赞同`,
    staleAlertTitle: '发现早于 18 个月的知乎旧帖，建议以最新官网口径为准',
    staleAlertDesc: '以下社区来源发布时间已超过 18 个月，办理前请优先核对同一步骤中的官方页面：',
    discussOnZhihu: '去知乎核对或补充讨论',
    jurisdictions: { hk: '香港 HK', gd: '广东 GD', mo: '澳门 MO', cn: '国家部委' },
    progressLabel: (done, total) => `已完成 ${done} / ${total}`,
    toggleStepLabel: (n) => `标记第 ${n} 步完成状态`,
    phaseLabels: [
      ['decompose', '拆解问题'],
      ['search', '检索来源'],
      ['synthesize', '整理步骤'],
      ['validate', '核验引用'],
    ],
    phases: {
      decompose: '正在把这件事拆成可核对的子问题…',
      search: '正在检索粤港澳官网白名单与知乎…',
      synthesize: '正在将检索来源整理为办理步骤…',
      validate: '正在核验每条引用并拦截无出处句子…',
    },
    subqFound: (n) => `已拆解 ${n} 个子问题`,
    sourcesFound: (n) => `已检索 ${n} 条候选来源`,
    materials: '材料',
    cost: '费用',
    time: '时间',
    dropped: '已拦截无出处句子',
    droppedHint: '展开查看校验记录',
    sources: '已核验来源',
    fresh: '18 个月内',
    stale: '早于 18 个月',
    unknown: '页面未给日期',
    conflict: '口径对照',
    positionLabel: (i) => `口径 ${String.fromCharCode(65 + i)}`,
    viewSource: '查看原文',
    official: '官网',
    zhihu: '知乎',
    need: '请先输入一件具体的跨境事务。',
    working: '正在处理…',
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
    tagline: '把一件灣區的事，拆成有出處的步驟',
    subtitle: '每條結論綁定粵港澳官網或知乎原文，標註 18 個月時效與兩地口徑差異。',
    newMatter: '新事務',
    savedNav: '清單',
    backLabel: '修改事務',
    identityPrefix: '身份',
    corridors: [
      ['auto', '自動識別路徑'],
      ['hk-gd', '香港 → 廣東 / 深圳'],
      ['gd-hk', '內地 → 香港'],
      ['mo-gd', '澳門 → 廣東 / 橫琴'],
      ['hk-mo', '香港 ⇄ 澳門'],
    ],
    matter: '描述要辦的事',
    placeholder: '描述你想辦的具體跨境事務，例如：人在香港，想給港澳居民來往內地通行證續簽…',
    clear: '清空',
    examplesLabel: '試試：',
    go: '生成路線',
    goWorking: '核驗中…',
    save: '儲存',
    savedBtn: '已儲存',
    result: '路線',
    sourcesShelf: '參考來源',
    allSourcesBtn: (n) => `全部 ${n} 條來源`,
    askTitle: '繼續追問',
    askSub: '預設只根據上方已核驗來源回答；「直答一次」會呼叫知乎直答並標明為模型文字。',
    askPh: '還想核對哪一句？例如：材料以哪一頁為準…',
    ask: '用已有來源回答',
    deep: '直答一次',
    asking: '正在核對來源…',
    askingDeep: '正在呼叫知乎直答…',
    hot: '灣區熱問',
    hotTry: '查路線',
    saved: '本機清單',
    removeSaved: '刪除此紀錄',
    jump: '回到知乎',
    foot: '雙城通 BayPass · 指引僅供參考，辦理前請以受理機關最新口徑為準。',
    footNav: '頁腳連結',
    footZhihu: '知乎',
    footDebug: '介面偵錯',
    emptySaved: '還沒有儲存紀錄。清單僅儲存在目前瀏覽器中。',
    loadingHot: '正在讀取灣區熱榜…',
    loadingJump: '正在比對相關知乎討論…',
    modeLive: '即時檢索',
    modeSample: '示例模式',
    modePartial: '部分接入',
    copyBtn: '複製',
    copiedBtn: '已複製',
    shareBtn: '分享',
    sharedBtn: '已複製連結',
    printBtn: '列印',
    oauthLogin: '知乎登入',
    oauthLogout: '登出',
    materialsBoardTitle: '行前材料核對清單',
    zhihuRealityTitle: '知乎社群參考',
    loadAnswersBtn: '展開高讚回答',
    loadingAnswers: '讀取中…',
    noAnswers: '暫無可展示的回答摘要。',
    votes: (n) => `${n >= 1000 ? `${(n / 1000).toFixed(1)}k` : n} 贊同`,
    staleAlertTitle: '發現早於 18 個月的知乎舊帖，建議以最新官網口徑為準',
    staleAlertDesc: '以下社群來源發佈時間已超過 18 個月，辦理前請優先核對同一步驟中的官方頁面：',
    discussOnZhihu: '去知乎核對或補充討論',
    jurisdictions: { hk: '香港 HK', gd: '廣東 GD', mo: '澳門 MO', cn: '國家部委' },
    progressLabel: (done, total) => `已完成 ${done} / ${total}`,
    toggleStepLabel: (n) => `標記第 ${n} 步完成狀態`,
    phaseLabels: [
      ['decompose', '拆解問題'],
      ['search', '檢索來源'],
      ['synthesize', '整理步驟'],
      ['validate', '核驗引用'],
    ],
    phases: {
      decompose: '正在把這件事拆成可核對的子問題…',
      search: '正在檢索粵港澳官網白名單與知乎…',
      synthesize: '正在將檢索來源整理為辦理步驟…',
      validate: '正在核驗每條引用並攔截無出處句子…',
    },
    subqFound: (n) => `已拆解 ${n} 個子問題`,
    sourcesFound: (n) => `已檢索 ${n} 條候選來源`,
    materials: '材料',
    cost: '費用',
    time: '時間',
    dropped: '已攔截無出處句子',
    droppedHint: '展開查看校驗紀錄',
    sources: '已核驗來源',
    fresh: '18 個月內',
    stale: '早於 18 個月',
    unknown: '頁面未給日期',
    conflict: '口徑對照',
    positionLabel: (i) => `口徑 ${String.fromCharCode(65 + i)}`,
    viewSource: '查看原文',
    official: '官網',
    zhihu: '知乎',
    need: '請先輸入一件具體的跨境事務。',
    working: '正在處理…',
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
    tagline: 'Turn a Greater Bay Area errand into sourced steps',
    subtitle: 'Every claim cites a whitelisted HK, Guangdong, Macao portal or Zhihu thread, with freshness and desk cross-checks.',
    newMatter: 'New matter',
    savedNav: 'Saved',
    backLabel: 'Edit query',
    identityPrefix: 'Role',
    corridors: [
      ['auto', 'Auto corridor'],
      ['hk-gd', 'HK → GD / SZ'],
      ['gd-hk', 'Mainland → HK'],
      ['mo-gd', 'MO → GD / Hengqin'],
      ['hk-mo', 'HK ⇄ Macao'],
    ],
    matter: 'Describe the matter',
    placeholder: 'Describe a concrete cross-border errand, e.g. I live in Hong Kong and need to renew a Mainland Travel Permit…',
    clear: 'Clear',
    examplesLabel: 'Try:',
    go: 'Build roadmap',
    goWorking: 'Verifying…',
    save: 'Save',
    savedBtn: 'Saved',
    result: 'Roadmap',
    sourcesShelf: 'Sources',
    allSourcesBtn: (n) => `All ${n} sources`,
    askTitle: 'Follow-up',
    askSub: 'Answers strictly from verified sources above by default. “One Zhida call” queries Zhihu Zhida and labels model output.',
    askPh: 'Ask a follow-up about a specific requirement or desk…',
    ask: 'Answer from sources',
    deep: 'One Zhida call',
    asking: 'Checking sources…',
    askingDeep: 'Querying Zhida…',
    hot: 'Bay Area trending',
    hotTry: 'Plan',
    saved: 'Saved on device',
    removeSaved: 'Remove saved item',
    jump: 'On Zhihu',
    foot: 'BayPass · Guidance only — confirm with the accepting office before you act.',
    footNav: 'Footer links',
    footZhihu: 'Zhihu',
    footDebug: 'API console',
    emptySaved: 'Nothing saved yet. Items stay in this browser only.',
    loadingHot: 'Loading Bay Area topics…',
    loadingJump: 'Matching Zhihu discussions…',
    modeLive: 'Live',
    modeSample: 'Sample',
    modePartial: 'Partial',
    copyBtn: 'Copy',
    copiedBtn: 'Copied',
    shareBtn: 'Share',
    sharedBtn: 'Link copied',
    printBtn: 'Print',
    oauthLogin: 'Zhihu sign in',
    oauthLogout: 'Sign out',
    materialsBoardTitle: 'Pre-departure materials checklist',
    zhihuRealityTitle: 'Zhihu notes',
    loadAnswersBtn: 'Load top answers',
    loadingAnswers: 'Loading…',
    noAnswers: 'No answer summaries returned.',
    votes: (n) => `${n >= 1000 ? `${(n / 1000).toFixed(1)}k` : n} upvotes`,
    staleAlertTitle: 'Zhihu posts older than 18 months detected',
    staleAlertDesc: 'Verify these older community threads against the official desk pages above before acting:',
    discussOnZhihu: 'Discuss on Zhihu',
    jurisdictions: { hk: 'HK', gd: 'GD', mo: 'MO', cn: 'National' },
    progressLabel: (done, total) => `${done} / ${total} done`,
    toggleStepLabel: (n) => `Toggle step ${n} completion`,
    phaseLabels: [
      ['decompose', 'Decompose'],
      ['search', 'Retrieve'],
      ['synthesize', 'Draft steps'],
      ['validate', 'Verify'],
    ],
    phases: {
      decompose: 'Splitting the matter into checkable questions…',
      search: 'Searching official portals and Zhihu…',
      synthesize: 'Drafting grounded steps from retrieved sources…',
      validate: 'Checking citations and dropping unsourced claims…',
    },
    subqFound: (n) => `${n} sub-questions`,
    sourcesFound: (n) => `${n} candidate sources retrieved`,
    materials: 'Materials',
    cost: 'Cost',
    time: 'Time',
    dropped: 'Unsourced claims dropped',
    droppedHint: 'Inspect verification log',
    sources: 'Verified sources',
    fresh: 'Within 18 months',
    stale: 'Older than 18 months',
    unknown: 'No date on page',
    conflict: 'Cross-check',
    positionLabel: (i) => `Position ${String.fromCharCode(65 + i)}`,
    viewSource: 'Open page',
    official: 'Official',
    zhihu: 'Zhihu',
    need: 'Describe one concrete cross-border matter first.',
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
      ['hk-resident', 'hk-gd', 'Permit renewal', 'I live in Hong Kong and need to renew a Mainland Travel Permit.'],
      ['sz-worker', 'hk-gd', 'Shenzhen social ins.', 'A Hong Kong person working in Shenzhen wants the right desk for social insurance.'],
      ['mo-resident', 'hk-mo', 'Macao vehicle desks', 'A Macao vehicle, and which of Transport Department, DSAT, and Guangdong actually applies.'],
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
  arrowUpRight: '<path d="M6 14 14 6M7.5 6H14v6.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
  check: '<path d="M4.5 10.5 8.2 14.2 15.5 6" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>',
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
  bookmark: '<path d="M5.5 3.5h9a1 1 0 0 1 1 1v12l-5.5-3.2-5.5 3.2v-12a1 1 0 0 1 1-1Z" stroke="currentColor" stroke-width="1.55" stroke-linejoin="round"/>',
  route: '<path d="M4 14.5h3.5a2.5 2.5 0 0 0 0-5h-1a2.5 2.5 0 0 1 0-5H15" stroke="currentColor" stroke-width="1.55" stroke-linecap="round"/><path d="m12.8 2.5 2.5 2-2.5 2" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"/>',
};

function svgIcon(name, cls = 'icon-sm') {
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
let activeView = 'home';
let activeTab = 'hot';
let planId = null;
let lastRoadmap = null;
let healthState = null;
let oauthState = null;
let checkedSteps = new Set();
let saveTimer = null;
let activePipeline = null;
let lastQuestionItems = [];
let lastQuestionNote = '';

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

function closePickers() {
  $('identities').hidden = true;
  $('corridors').hidden = true;
  $('identity-trigger').setAttribute('aria-expanded', 'false');
  $('corridor-trigger').setAttribute('aria-expanded', 'false');
}

function togglePicker(which) {
  const isIdentity = which === 'identity';
  const menu = $(isIdentity ? 'identities' : 'corridors');
  const trigger = $(isIdentity ? 'identity-trigger' : 'corridor-trigger');
  const wasOpen = !menu.hidden;
  closePickers();
  if (!wasOpen) {
    menu.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    const selected = menu.querySelector('[aria-checked="true"]') || menu.querySelector('[role="radio"]');
    if (selected) selected.focus();
  }
}

function openDrawer() {
  renderSaved();
  $('drawer-backdrop').hidden = false;
  $('saved-drawer').hidden = false;
  $('drawer-close').focus();
}

function closeDrawer() {
  $('drawer-backdrop').hidden = true;
  $('saved-drawer').hidden = true;
}

function setView(view) {
  activeView = view;
  document.body.dataset.view = view;
  const isResult = view === 'result';
  $('home-stage').hidden = isResult;
  $('result-stage').hidden = !isResult;
  $('new-matter').hidden = !isResult;
  $('saved-drawer-trigger').hidden = !isResult;
  closePickers();
  closeDrawer();
  if (isResult) {
    renderQueryContext();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
}

function setHomeError(msg) {
  const box = $('home-error');
  if (!msg) {
    box.hidden = true;
    box.textContent = '';
  } else {
    box.hidden = false;
    box.textContent = msg;
  }
}

function autoGrowTextarea() {
  const ta = $('matter');
  ta.style.height = 'auto';
  ta.style.height = `${Math.min(Math.max(ta.scrollHeight, 92), 260)}px`;
}

function updateCharCount() {
  const len = $('matter').value.length;
  const counter = $('char-count');
  counter.textContent = `${len} / 2000`;
  counter.hidden = len < 1400;
  $('clear-matter').hidden = len === 0;
  if (len > 0) setHomeError('');
  autoGrowTextarea();
}

function setActiveTab(tabName) {
  activeTab = tabName;
  for (const name of ['hot', 'saved', 'jump']) {
    const selected = name === tabName;
    $(`tab-${name}`).setAttribute('aria-selected', String(selected));
    $(`panel-${name}`).hidden = !selected;
  }
}

function renderModePill() {
  const pill = $('mode-pill');
  if (!healthState || !pill) return;
  const s = t();
  const liveBoth = healthState.zhihu === 'live' && healthState.llm === 'live';
  const mockBoth = healthState.zhihu === 'mock' && healthState.llm === 'mock';
  pill.hidden = false;
  pill.className = `mode-indicator ${liveBoth ? 'live' : 'sample'}`;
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
      svgIcon('user'),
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

function renderQueryContext() {
  const s = t();
  const ctx = $('query-context');
  clear(ctx);
  const idLabel = s.identities.find(([id]) => id === identity)?.[1] || identity;
  const corLabel = s.corridors.find(([id]) => id === corridor)?.[1] || corridor;
  ctx.append(el('span', { class: 'context-tag' }, [idLabel]));
  if (corridor && corridor !== 'auto') {
    ctx.append(el('span', { class: 'context-tag' }, [corLabel]));
  }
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
  $('new-matter-label').textContent = s.newMatter;
  $('saved-nav-label').textContent = s.savedNav;
  $('back-label').textContent = s.backLabel;
  $('tagline').textContent = s.tagline;
  $('subtitle').textContent = s.subtitle;
  $('identity-prefix').textContent = s.identityPrefix;
  $('matter-label').textContent = s.matter;
  $('matter').placeholder = s.placeholder;
  $('clear-matter').setAttribute('aria-label', s.clear);
  $('examples-label').textContent = s.examplesLabel;
  $('go-label').textContent = $('go').disabled ? s.goWorking : s.go;
  $('save-label').textContent = s.save;
  $('ask-title').textContent = s.askTitle;
  $('ask-sub').textContent = s.askSub;
  $('ask-input').placeholder = s.askPh;
  $('ask-go').textContent = s.ask;
  $('ask-deep').textContent = s.deep;
  $('hot-title').textContent = s.hot;
  $('saved-title').textContent = s.saved;
  $('drawer-title').textContent = s.saved;
  $('jump-title').textContent = s.jump;
  $('result-zhihu-title').textContent = s.jump;
  $('foot-note').textContent = s.foot;
  $('foot-nav').setAttribute('aria-label', s.footNav);
  $('foot-zhihu').textContent = s.footZhihu;
  $('foot-debug').textContent = s.footDebug;

  // Update picker trigger labels
  const currentId = s.identities.find(([id]) => id === identity) || s.identities[0];
  identity = currentId[0];
  $('identity-value').textContent = currentId[1];
  const iconWrap = $('identity-trigger-icon');
  clear(iconWrap);
  iconWrap.append(svgIcon(identity, ''));

  const currentCor = s.corridors.find(([id]) => id === corridor) || s.corridors[0];
  corridor = currentCor[0];
  $('corridor-value').textContent = currentCor[1];

  if (activeView === 'result') renderQueryContext();
  if (!lastRoadmap && activePipeline) renderPipeline(activePipeline);
  renderModePill();
  renderOAuthSlot();

  // Locales
  const locales = $('locales');
  clear(locales);
  for (const [code, label] of [['zh-Hans', '简'], ['zh-Hant', '繁'], ['en', 'EN']]) {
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
        if (activeView === 'result' && lastRoadmap) submit();
        else loadQuestions($('matter').value);
      },
    }, [label]));
  }
  bindRadioGroupNav(locales);

  // Identity menu
  const identities = $('identities');
  clear(identities);
  for (const [id, label] of s.identities) {
    const selected = id === identity;
    identities.append(el('button', {
      type: 'button',
      class: 'picker-option',
      role: 'radio',
      'aria-checked': String(selected),
      tabindex: selected ? '0' : '-1',
      onclick: () => {
        identity = id;
        localStorage.setItem('baypass.identity', id);
        closePickers();
        renderChrome();
        $('identity-trigger').focus();
      },
    }, [
      svgIcon(id, ''),
      el('span', {}, [label]),
      selected ? svgIcon('check', 'picker-option-check') : null,
    ].filter(Boolean)));
  }
  bindRadioGroupNav(identities);

  // Corridor menu
  const corridors = $('corridors');
  clear(corridors);
  for (const [id, label] of s.corridors) {
    const selected = id === corridor;
    corridors.append(el('button', {
      type: 'button',
      class: 'picker-option',
      role: 'radio',
      'aria-checked': String(selected),
      tabindex: selected ? '0' : '-1',
      onclick: () => {
        corridor = id;
        localStorage.setItem('baypass.corridor', id);
        closePickers();
        renderChrome();
        $('corridor-trigger').focus();
      },
    }, [
      svgIcon('route', ''),
      el('span', {}, [label]),
      selected ? svgIcon('check', 'picker-option-check') : null,
    ].filter(Boolean)));
  }
  bindRadioGroupNav(corridors);

  // Quick example chips
  const examples = $('examples');
  clear(examples);
  for (const [id, routeId, shortTitle, text] of s.examples) {
    examples.append(el('button', {
      type: 'button',
      class: 'example-chip',
      title: text,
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
    }, [shortTitle]));
  }
}

function statusPill(kind, label, iconName = null) {
  const children = [];
  if (iconName) children.push(svgIcon(iconName, ''));
  children.push(label);
  return el('span', { class: `status-pill is-${kind}` }, children);
}

function linkCard(source, index) {
  const isZhihu = source.kind === 'zhihu';
  const s = t();
  const a = el('a', {
    class: 'source-item',
    id: index != null ? `source-${index}` : null,
    href: source.url,
    target: '_blank',
    rel: 'noopener noreferrer',
  });
  a.append(el('div', { class: 'source-top' }, [
    index != null ? el('span', { class: `source-idx${isZhihu ? ' zhihu' : ''}` }, [`${index}`]) : null,
    el('strong', {}, [source.title || source.url]),
    svgIcon('arrowUpRight'),
  ].filter(Boolean)));

  const metaParts = [isZhihu ? s.zhihu : s.official];
  if (source.host) metaParts.push(source.host);
  if (source.author) metaParts.push(source.author);
  if (typeof source.voteUpCount === 'number' && source.voteUpCount > 0) metaParts.push(s.votes(source.voteUpCount));

  const metaRow = el('div', { class: 'source-meta-row' }, [
    el('span', {}, [metaParts.join(' · ')]),
    (source.freshness === 'fresh' || source.freshness === 'stale')
      ? statusPill(source.freshness, s[source.freshness])
      : null,
  ].filter(Boolean));
  a.append(metaRow);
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
    lines.push(`## ${step.order}. ${step.title}`);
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
  activePipeline = state;
  setView('result');
  $('result-actions').hidden = true;
  $('ask-box').hidden = true;
  $('result-zhihu').hidden = true;
  $('result-title').textContent = state.matter || s.result;
  $('result-query').hidden = true;

  const root = $('result-body');
  clear(root);

  const phaseIndex = { decompose: 0, search: 1, synthesize: 2, validate: 3 };
  const activeIdx = phaseIndex[state.phase] ?? 0;

  const stepList = el('ol', { class: 'trace-steps' });
  s.phaseLabels.forEach(([key, label], idx) => {
    const done = idx < activeIdx;
    const active = idx === activeIdx;
    stepList.append(el('li', { class: `trace-step${done ? ' is-done' : ''}${active ? ' is-active' : ''}` }, [
      done ? svgIcon('check') : el('span', { class: 'trace-dot' }),
      el('span', {}, [label]),
    ]));
  });

  const panel = el('div', { class: 'trace-panel' }, [
    el('div', { class: 'trace-status' }, [
      el('span', { class: 'trace-spinner', 'aria-hidden': 'true' }),
      el('span', {}, [s.phases[state.phase] || s.working]),
    ]),
    stepList,
  ]);

  if (state.subquestions.length) {
    panel.append(el('div', { class: 'trace-detail' }, [
      el('span', { class: 'trace-detail-label' }, [s.subqFound(state.subquestions.length)]),
      el('div', { class: 'trace-chips' }, state.subquestions.map((item) => el('span', { class: 'trace-chip' }, [item.question]))),
    ]));
  }

  if (state.sourceCount > 0) {
    const hosts = [...new Set((state.sourceItems || []).map((item) => item.host || item.title).filter(Boolean))].slice(0, 6);
    panel.append(el('div', { class: 'trace-detail' }, [
      el('span', { class: 'trace-detail-label' }, [s.sourcesFound(state.sourceCount)]),
      hosts.length ? el('div', { class: 'trace-chips' }, hosts.map((h) => el('span', { class: 'trace-chip' }, [h]))) : null,
    ].filter(Boolean)));
  }

  root.append(panel);
}

function renderRoadmap(roadmap) {
  activePipeline = null;
  lastRoadmap = roadmap;
  planId = roadmap.id || planId;
  checkedSteps = new Set();
  const s = t();
  setView('result');

  $('result-title').textContent = roadmap.title || s.result;
  const rawMatter = (roadmap.matter || $('matter').value || '').trim();
  const queryEl = $('result-query');
  if (rawMatter && rawMatter !== roadmap.title) {
    queryEl.textContent = rawMatter;
    queryEl.hidden = false;
  } else {
    queryEl.hidden = true;
  }

  // Action buttons in query bar
  const actions = $('result-actions');
  clear(actions);
  const saveResultBtn = el('button', {
    type: 'button',
    class: 'ghost-btn btn-sm',
    onclick: () => {
      saveLocal(saveResultBtn);
    },
  }, [svgIcon('bookmark'), el('span', {}, [s.save])]);
  const copyBtn = el('button', {
    type: 'button',
    class: 'ghost-btn btn-sm',
    onclick: async () => {
      try {
        await navigator.clipboard.writeText(roadmapToMarkdown(roadmap));
        copyBtn.classList.add('is-done');
        copyBtn.replaceChildren(svgIcon('check'), el('span', {}, [s.copiedBtn]));
        setTimeout(() => {
          copyBtn.classList.remove('is-done');
          copyBtn.replaceChildren(svgIcon('copy'), el('span', {}, [s.copyBtn]));
        }, 1800);
      } catch {
        // ignore
      }
    },
  }, [svgIcon('copy'), el('span', {}, [s.copyBtn])]);
  const shareBtn = el('button', {
    type: 'button',
    class: 'ghost-btn btn-sm',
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
        shareBtn.replaceChildren(svgIcon('check'), el('span', {}, [s.sharedBtn]));
        setTimeout(() => {
          shareBtn.classList.remove('is-done');
          shareBtn.replaceChildren(svgIcon('share'), el('span', {}, [s.shareBtn]));
        }, 1800);
      } catch {
        // ignore
      }
    },
  }, [svgIcon('share'), el('span', {}, [s.shareBtn])]);
  const printBtn = el('button', {
    type: 'button',
    class: 'ghost-btn btn-sm',
    onclick: () => window.print(),
  }, [svgIcon('print'), el('span', {}, [s.printBtn])]);
  actions.append(saveResultBtn, shareBtn, copyBtn, printBtn);
  actions.hidden = false;

  const root = $('result-body');
  clear(root);

  const sources = roadmap.sources || [];
  const sourceIndex = new Map();
  sources.forEach((src, i) => sourceIndex.set(src.url, { index: i + 1, source: src }));
  const officialCount = sources.filter((src) => src.kind === 'official').length;
  const zhihuCount = sources.filter((src) => src.kind === 'zhihu').length;
  const fresh = roadmap.freshness || {};
  const totalSteps = (roadmap.steps || []).length;
  const progressNode = totalSteps > 0
    ? el('span', { class: 'progress-text', id: 'step-progress' }, [s.progressLabel(0, totalSteps)])
    : null;

  // Compact metadata strip
  const metaPills = el('div', { class: 'doc-meta-pills' }, [
    statusPill(fresh.status || 'unknown', s[fresh.status] || s.unknown, 'clock'),
    officialCount > 0 ? statusPill('official', `${s.official} ${officialCount}`, 'shield') : null,
    zhihuCount > 0 ? statusPill('zhihu', `${s.zhihu} ${zhihuCount}`) : null,
    (roadmap.conflicts?.length || 0) > 0
      ? statusPill('conflict', `${s.conflict} ${roadmap.conflicts.length}`, 'conflict')
      : null,
  ].filter(Boolean));
  root.append(el('div', { class: 'doc-meta' }, [metaPills, progressNode].filter(Boolean)));

  if (roadmap.degradedMessage) {
    root.append(el('div', { class: 'notice' }, [
      svgIcon('info'),
      el('span', {}, [roadmap.degradedMessage]),
    ]));
  }

  // Perplexity-style horizontal source shelf
  if (sources.length) {
    const shelf = el('section', { class: 'source-shelf', 'aria-label': s.sourcesShelf });
    shelf.append(el('h2', { class: 'section-label' }, [s.sourcesShelf]));
    const grid = el('div', { class: 'shelf-grid' });
    const showCount = sources.length > 4 ? 3 : sources.length;
    sources.slice(0, showCount).forEach((src, i) => {
      const isZhihu = src.kind === 'zhihu';
      grid.append(el('a', {
        class: 'shelf-card',
        href: src.url,
        target: '_blank',
        rel: 'noopener noreferrer',
      }, [
        el('span', { class: 'shelf-card-title' }, [src.title || src.url]),
        el('span', { class: 'shelf-card-foot' }, [
          el('span', { class: 'shelf-host' }, [src.host || (isZhihu ? s.zhihu : s.official)]),
          el('span', { class: `shelf-idx${isZhihu ? ' is-zhihu' : ''}` }, [`[${i + 1}]`]),
        ]),
      ]));
    });
    if (sources.length > 4) {
      grid.append(el('button', {
        type: 'button',
        class: 'shelf-more',
        onclick: () => {
          const dir = $('sources-directory');
          if (dir) dir.scrollIntoView({ behavior: 'smooth', block: 'start' });
        },
      }, [
        el('span', {}, [s.allSourcesBtn(sources.length)]),
      ]));
    }
    shelf.append(grid);
    root.append(shelf);
  }

  // Collapsible pre-departure materials checklist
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
    const panel = el('details', { class: 'materials-panel', open: '' });
    const matCount = el('span', { class: 'progress-text' }, []);
    const updateMatCount = () => {
      const done = allMaterials.filter((m) => checkedMap[m.name]).length;
      matCount.textContent = `${done} / ${allMaterials.length}`;
    };
    updateMatCount();
    panel.append(el('summary', {}, [
      el('span', { class: 'materials-summary-left' }, [svgIcon('checklist'), el('span', {}, [s.materialsBoardTitle])]),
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
          class: `cite-ref${hit.source.kind === 'zhihu' ? ' zhihu' : ''}`,
          href: `#source-${hit.index}`,
          onclick: (e) => { e.preventDefault(); pingSource(hit.index); },
        }, [`${hit.index}`]) : null,
      );
      mList.append(li);
    }
    panel.append(mList);
    root.append(panel);
  }

  // Step-by-step roadmap
  if (!totalSteps) {
    root.append(el('p', { class: 'feed-empty' }, [roadmap.degradedMessage || s.noSteps]));
  } else {
    const list = el('div', { class: 'roadmap-list' });
    roadmap.steps.forEach((step) => {
      const orderStr = String(step.order);
      const article = el('article', { class: 'step' });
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
          toggleBtn.replaceChildren(done ? svgIcon('check') : document.createTextNode(orderStr));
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
            }, [`${hit.index}`]));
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

      // Zhihu community notes
      const zhihuNotes = (step.basis || []).filter(
        (item) => item.kind === 'zhihu' && (item.author || (typeof item.voteUpCount === 'number' && item.voteUpCount > 0) || (item.snippet && item.snippet !== item.title)),
      );
      if (zhihuNotes.length) {
        const notesWrap = el('div', { class: 'zhihu-notes' });
        for (const item of zhihuNotes.slice(0, 2)) {
          const metaNodes = [el('span', { class: 'zhihu-note-tag' }, [s.zhihuRealityTitle])];
          if (item.author) metaNodes.push(el('span', {}, [item.author]));
          if (typeof item.voteUpCount === 'number' && item.voteUpCount > 0) {
            metaNodes.push(el('span', {}, [s.votes(item.voteUpCount)]));
          }
          if (item.freshness === 'stale') metaNodes.push(statusPill('stale', s.stale));

          const noteCard = el('div', { class: 'zhihu-note' });
          const head = el('div', { class: 'zhihu-note-head' }, [el('div', { class: 'zhihu-note-meta' }, metaNodes)]);
          const isQuestionUrl = /zhihu\.com\/question\/\d+/i.test(item.url || '');
          let answersBox = null;
          if (isQuestionUrl) {
            const loadBtn = el('button', {
              type: 'button',
              class: 'text-link-btn',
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
                  const items = (data.items || []).slice(0, 3);
                  if (!items.length) {
                    answersBox.append(el('span', { class: 'feed-note' }, [data.degradedMessage || s.noAnswers]));
                  } else {
                    for (const ans of items) {
                      answersBox.append(el('a', {
                        class: 'zhihu-answer-row',
                        href: ans.url,
                        target: '_blank',
                        rel: 'noopener noreferrer',
                      }, [ans.summary || ans.url]));
                    }
                  }
                } catch {
                  answersBox.append(el('span', { class: 'feed-note' }, [s.noAnswers]));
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

      const links = el('div', { class: 'step-links' });
      for (const item of step.basis || []) {
        const isZhihu = item.kind === 'zhihu';
        links.append(el('a', {
          class: `source-chip${isZhihu ? ' is-zhihu' : ''}`,
          href: item.url,
          target: '_blank',
          rel: 'noopener noreferrer',
        }, [
          el('span', { class: 'source-chip-kind' }, [isZhihu ? s.zhihu : s.official]),
          el('span', {}, [item.host || item.title]),
          svgIcon('arrowUpRight', ''),
        ]));
      }
      body.append(links);
      article.append(rail, body);
      list.append(article);
    });
    root.append(list);
  }

  // Conflicts
  if (roadmap.conflicts?.length) {
    const conflictsWrap = el('section', { class: 'conflicts-section' });
    for (const conflict of roadmap.conflicts) {
      const box = el('div', { class: 'conflict-box' });
      box.append(el('div', { class: 'conflict-head' }, [
        statusPill('conflict', s.conflict, 'conflict'),
        el('h3', {}, [conflict.topic]),
      ]));
      if (conflict.note) box.append(el('p', { class: 'conflict-note' }, [conflict.note]));
      const grid = el('div', { class: 'conflict-grid' });
      (conflict.positions || []).forEach((position, idx) => {
        const hit = sourceIndex.get(position.sourceUrl);
        grid.append(el('div', { class: 'conflict-card' }, [
          el('div', {}, [
            el('span', { class: 'conflict-side-label' }, [s.positionLabel(idx)]),
            el('p', {}, [position.text]),
          ]),
          position.sourceUrl ? el('a', {
            class: 'source-chip',
            href: position.sourceUrl,
            target: '_blank',
            rel: 'noopener noreferrer',
          }, [
            el('span', {}, [hit?.source?.host || s.viewSource]),
            svgIcon('arrowUpRight', ''),
          ]) : null,
        ].filter(Boolean)));
      });
      box.append(grid);
      conflictsWrap.append(box);
    }
    root.append(conflictsWrap);
  }

  // Stale warnings
  if (roadmap.staleWarnings?.length) {
    const staleBox = el('div', { class: 'stale-panel' });
    staleBox.append(el('h3', {}, [s.staleAlertTitle]));
    staleBox.append(el('p', {}, [s.staleAlertDesc]));
    const chips = el('div', { class: 'step-links' });
    for (const warn of roadmap.staleWarnings) {
      chips.append(el('a', {
        class: 'source-chip is-zhihu',
        href: warn.url,
        target: '_blank',
        rel: 'noopener noreferrer',
      }, [
        el('span', { class: 'source-chip-kind' }, [s.stale]),
        el('span', {}, [warn.title]),
        svgIcon('arrowUpRight', ''),
      ]));
    }
    staleBox.append(chips);
    root.append(staleBox);
  }

  // Dropped claims audit
  if (roadmap.droppedClaims?.length) {
    const details = el('details', { class: 'audit-drawer' });
    details.append(el('summary', {}, [
      el('span', {}, [`${s.dropped} (${roadmap.droppedClaims.length})`]),
      el('span', { class: 'audit-hint' }, [s.droppedHint]),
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

  // Verified sources directory
  const sourcesDir = el('section', { class: 'sources-directory', id: 'sources-directory' });
  sourcesDir.append(el('h2', { class: 'section-label' }, [
    el('span', {}, [s.sources]),
    el('span', { class: 'tab-count' }, [String(sources.length)]),
  ]));
  const grid = el('div', { class: 'sources-grid' });
  sources.forEach((source, i) => grid.append(linkCard(source, i + 1)));
  sourcesDir.append(grid);
  root.append(sourcesDir);

  // Disclaimer + discuss on Zhihu
  const discussUrl = `https://www.zhihu.com/search?type=content&q=${encodeURIComponent(roadmap.matter || roadmap.title || '大湾区')}`;
  root.append(el('div', { class: 'loop-row' }, [
    roadmap.disclaimer ? el('p', { class: 'disclaimer' }, [roadmap.disclaimer]) : el('span'),
    el('a', {
      class: 'ghost-btn btn-sm',
      href: discussUrl,
      target: '_blank',
      rel: 'noopener noreferrer',
    }, [el('span', {}, [s.discussOnZhihu]), svgIcon('arrowUpRight')]),
  ]));

  $('ask-box').hidden = false;
  clear($('ask-out'));
  renderResultZhihu();
}

function setError(text) {
  activePipeline = null;
  if (activeView === 'home') {
    setHomeError(text);
    return;
  }
  const root = $('result-body');
  clear(root);
  $('result-actions').hidden = true;
  root.append(el('div', { class: 'notice is-error' }, [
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
    setHomeError(t().need);
    if (activeView !== 'home') setView('home');
    $('matter').focus();
    return;
  }
  setHomeError('');
  $('go').disabled = true;
  $('go-label').textContent = t().goWorking;
  lastRoadmap = null;
  const pipeline = { phase: 'decompose', matter, subquestions: [], sourceCount: 0, sourceItems: [] };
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
      const remaining = 420 - (performance.now() - runStartedAt);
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

function buildSavedList(container) {
  clear(container);
  const items = loadSaved();
  if (!items.length) {
    container.append(el('p', { class: 'feed-empty' }, [t().emptySaved]));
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
        closeDrawer();
        submit();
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
    container.append(el('div', { class: 'saved-row' }, [loadBtn, delBtn]));
  }
}

function renderSaved() {
  const items = loadSaved();
  const count = items.length;
  for (const id of ['saved-count', 'saved-nav-count']) {
    const badgeEl = $(id);
    if (!badgeEl) continue;
    badgeEl.hidden = count === 0;
    badgeEl.textContent = String(count);
  }
  buildSavedList($('saved'));
  buildSavedList($('drawer-saved'));
}

function saveLocal(buttonEl = $('save')) {
  const matter = (lastRoadmap?.matter || $('matter').value || '').trim();
  if (!matter) {
    setHomeError(t().need);
    $('matter').focus();
    return;
  }
  const label = t().identities.find(([id]) => id === identity)?.[1] || identity;
  const prev = loadSaved().filter((item) => !(item.identity === identity && item.matter === matter));
  const items = [{ id: Date.now(), identity, label, matter, at: new Date().toISOString() }, ...prev].slice(0, 12);
  localStorage.setItem('baypass.saved', JSON.stringify(items));
  renderSaved();
  if (buttonEl) {
    buttonEl.classList.add('is-done');
    const labelSpan = buttonEl.querySelector('span');
    if (labelSpan) labelSpan.textContent = t().savedBtn;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      buttonEl.classList.remove('is-done');
      if (labelSpan) labelSpan.textContent = t().save;
    }, 1600);
  }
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
    // optional
  }
}

async function loadOAuth() {
  try {
    const response = await fetch(`/api/oauth/status?locale=${encodeURIComponent(locale)}`);
    if (!response.ok) return;
    oauthState = await response.json();
    renderOAuthSlot();
  } catch {
    // optional
  }
}

async function loadHot() {
  const gen = ++hotGen;
  const root = $('hot');
  clear(root);
  root.append(el('p', { class: 'feed-empty' }, [t().loadingHot]));
  try {
    const response = await fetch(`/api/hot-bay?locale=${encodeURIComponent(locale)}`);
    const payload = await response.json();
    if (gen !== hotGen) return;
    clear(root);
    if (payload.degradedMessage) root.append(el('p', { class: 'feed-note' }, [payload.degradedMessage]));
    const s = t();
    (payload.items || []).forEach((item) => {
      const row = el('div', { class: 'feed-row' }, [
        el('a', {
          class: 'feed-row-main',
          href: item.url,
          target: '_blank',
          rel: 'noopener noreferrer',
        }, [
          el('span', { class: 'feed-row-title' }, [item.title]),
        ]),
        el('div', { class: 'feed-row-meta' }, [
          el('span', { class: 'feed-row-host' }, [item.host || 'zhihu.com']),
          el('button', {
            type: 'button',
            class: 'feed-row-action',
            onclick: () => {
              $('matter').value = item.title;
              updateCharCount();
              submit();
            },
          }, [s.hotTry]),
        ]),
      ]);
      root.append(row);
    });
  } catch {
    if (gen !== hotGen) return;
    clear(root);
    root.append(el('p', { class: 'feed-empty' }, [t().loadingHot]));
  }
}

function renderQuestionList(container, items, note) {
  clear(container);
  if (note) container.append(el('p', { class: 'feed-note' }, [note]));
  for (const item of items) {
    container.append(el('a', {
      class: 'feed-row',
      href: item.url,
      target: '_blank',
      rel: 'noopener noreferrer',
    }, [
      el('span', { class: 'feed-row-title' }, [item.title]),
      el('span', { class: 'feed-row-meta' }, [svgIcon('arrowUpRight')]),
    ]));
  }
}

function renderResultZhihu() {
  const section = $('result-zhihu');
  if (!lastRoadmap || !lastQuestionItems.length) {
    section.hidden = true;
    return;
  }
  section.hidden = false;
  renderQuestionList($('jump-result'), lastQuestionItems.slice(0, 4), lastQuestionNote);
}

async function loadQuestions(query) {
  const gen = ++questionGen;
  const root = $('jump');
  clear(root);
  root.append(el('p', { class: 'feed-empty' }, [t().loadingJump]));
  try {
    const response = await fetch(`/api/questions?locale=${encodeURIComponent(locale)}&q=${encodeURIComponent(query || $('matter').value || '大湾区')}`);
    const payload = await response.json();
    if (gen !== questionGen) return;
    lastQuestionItems = payload.items || [];
    lastQuestionNote = payload.degradedMessage || '';
    renderQuestionList(root, lastQuestionItems, lastQuestionNote);
    renderResultZhihu();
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
  out.append(el('div', { class: 'trace-panel' }, [
    el('div', { class: 'trace-status', style: 'margin-bottom:0' }, [
      el('span', { class: 'trace-spinner', 'aria-hidden': 'true' }),
      el('span', {}, [deep ? t().askingDeep : t().asking]),
    ]),
  ]));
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
      out.append(el('div', { class: 'notice is-error', style: 'margin-top:14px;margin-bottom:0' }, [
        svgIcon('conflict'),
        el('span', {}, [payload.message || t().need]),
      ]));
      return;
    }
    const box = el('div', { class: 'ask-answer' });
    if (payload.degradedMessage) {
      box.append(el('div', { class: 'notice' }, [svgIcon('info'), el('span', {}, [payload.degradedMessage])]));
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
          class: `source-chip${hit?.kind === 'zhihu' ? ' is-zhihu' : ''}`,
          href: url,
          target: '_blank',
          rel: 'noopener noreferrer',
        }, [
          el('span', {}, [label]),
          svgIcon('arrowUpRight', ''),
        ]));
      }
      box.append(cites);
    }
    out.append(box);
  } catch {
    clear(out);
    out.append(el('div', { class: 'notice is-error', style: 'margin-top:14px;margin-bottom:0' }, [
      svgIcon('conflict'),
      el('span', {}, [t().need]),
    ]));
  } finally {
    $('ask-go').disabled = false;
    $('ask-deep').disabled = false;
  }
}

// Event bindings
$('go').addEventListener('click', submit);
$('save').addEventListener('click', () => saveLocal($('save')));
$('clear-matter').addEventListener('click', () => {
  $('matter').value = '';
  updateCharCount();
  $('matter').focus();
});
$('matter').addEventListener('input', updateCharCount);
$('matter').addEventListener('keydown', (event) => {
  if (event.isComposing || event.keyCode === 229) return;
  if (event.key === 'Enter' && (!event.shiftKey || event.metaKey || event.ctrlKey)) {
    event.preventDefault();
    submit();
  }
});

$('identity-trigger').addEventListener('click', (e) => {
  e.stopPropagation();
  togglePicker('identity');
});
$('corridor-trigger').addEventListener('click', (e) => {
  e.stopPropagation();
  togglePicker('corridor');
});
document.addEventListener('click', (e) => {
  if (!e.target.closest('.picker')) closePickers();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closePickers();
    closeDrawer();
  }
});

$('brand-home').addEventListener('click', () => {
  setView('home');
  $('matter').focus();
});
$('new-matter').addEventListener('click', () => {
  $('matter').value = '';
  lastRoadmap = null;
  updateCharCount();
  setView('home');
  try {
    const url = new URL(window.location.href);
    url.searchParams.delete('matter');
    window.history.replaceState({}, '', url.toString());
  } catch {
    // ignore
  }
  $('matter').focus();
});
$('back-home').addEventListener('click', () => {
  setView('home');
  $('matter').focus();
});

$('saved-drawer-trigger').addEventListener('click', openDrawer);
$('drawer-close').addEventListener('click', closeDrawer);
$('drawer-backdrop').addEventListener('click', closeDrawer);

for (const tabName of ['hot', 'saved', 'jump']) {
  $(`tab-${tabName}`).addEventListener('click', () => setActiveTab(tabName));
}

$('ask-go').addEventListener('click', () => ask(false));
$('ask-deep').addEventListener('click', () => ask(true));
$('ask-input').addEventListener('keydown', (event) => {
  if (event.isComposing || event.keyCode === 229) return;
  if (event.key === 'Enter') ask(false);
});

window.addEventListener('scroll', () => {
  document.body.classList.toggle('is-scrolled', window.scrollY > 8);
}, { passive: true });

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
