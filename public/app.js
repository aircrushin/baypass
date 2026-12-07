const STR = {
  'zh-Hans': {
    html: 'zh-Hans',
    skip: '跳到主要内容',
    title: '双城通',
    tagline: '把一件湾区的事，拆成有出处的步骤',
    subtitle: '每条结论绑定粤港澳官网或知乎原文，标注 18 个月时效与两地口径差异。',
    newMatter: '新事务',
    savedNav: '清单',
    guideNav: '使用指南',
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
    footGuide: '产品介绍',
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
    onboard: {
      badge: '新手引导',
      title: '第一次用双城通？30 秒看懂怎么查',
      dismiss: '不再显示',
      desc: '专为粤港澳大湾区跨境办事打造：输入你要办的事，系统会对照三地官网与知乎实操，整理出每一步都有链接出处的办事路线图。',
      steps: [
        ['01', '选身份与路径', '在输入框下方选好身份与往返方向，自动锁定对应官方入口。'],
        ['02', '写下具体事务', '像问朋友一样描述问题，或直接点上方示例词试查。'],
        ['03', '按图核对追问', '拿到可勾选的步骤与材料清单，点编号直达原文或继续追问。'],
      ],
      tryDemo: '试跑示例（回乡证续签）',
      openGuide: '查看完整产品介绍与适用场景',
    },
    guide: {
      backToHome: '返回查路线',
      topbarLabel: '产品介绍与使用指南',
      eyebrow: '粤港澳大湾区跨境办事 · 可核验路线图',
      heroTitle: '不知道去哪办、怕攻略过时？把一件湾区的事，拆成有出处的步骤',
      heroLead: '双城通 BayPass 面向往返香港、澳门与广东的居民、通勤在职人士、在读学生、跨境家庭及企业经办人。你不用再翻几十个零散网页或真假难辨的旧帖——写下具体事务，系统会检索官方白名单与知乎实操，生成可勾选、可溯源的办事路线图。',
      startBtn: '立即开始查路线',
      demoBtn: '一键体验示例路线',
      coverageLabel: '覆盖来源：',
      coverageTags: [
        ['hk', '香港 HK · gov.hk / immd.gov.hk'],
        ['gd', '广东 GD · gdzwfw.gov.cn / sz.gov.cn'],
        ['mo', '澳门 MO · gov.mo / dsat.gov.mo'],
        ['cn', '国家部委 · nia.gov.cn'],
      ],
      howTitle: '三步上手：怎么用双城通？',
      howSub: '不需要懂专业术语，按实际情况填写，几秒内就能拿到结构化路线。',
      howSteps: [
        ['01', '选好你的身份与跨境方向', '在首页输入框左下角选择身份（香港居民、深圳在职、澳门居民等）与路径（如香港 → 广东/深圳），系统会优先检索对应司法辖区的官方政务站。'],
        ['02', '写清一件具体要办的事', '例如「人在香港，想给回乡证续签」或「港人在深圳上班如何查社保」。没头绪时，直接点输入框下方的快捷示例或「湾区热问」即可试跑。'],
        ['03', '勾选进度、核对原文与追问', '结果页提供行前材料核对表与分步清单，点击句子后的 [1] 编号直达来源原文；有遗漏可在底部继续追问，默认仅基于已核验来源回答。'],
      ],
      anatomyTitle: '路线图长什么样？为什么比普通搜索更省心',
      anatomySub: '所有结论都经过出处校验与时效标注，不替你猜政策，也不编造费用和办理时长。',
      anatomy: {
        caption: '结果页结构示意（静态预览）',
        title: '港澳居民来往内地通行证（回乡证）续签',
        pills: [
          ['fresh', '18 个月内', 'clock'],
          ['official', '官网 3', 'shield'],
          ['zhihu', '知乎 1', null],
          ['conflict', '口径对照 1', 'conflict'],
        ],
        stepNum: '1',
        stepTitle: '确认受理窗口并在线预约',
        stepJurisdiction: ['hk', '香港 HK'],
        claimText: '换领或续签通行证需先通过指定受理机构预约时段，并核对最新相片与原证件要求。',
        citeNum: '1',
        materialsKey: '材料',
        materialsVal: '现持回乡证、香港居民身份证、预约确认回执',
        conflictCallout: '口径对照：不同窗口规定有差异时，并排列出双方原文',
        auditCallout: '已拦截无出处句子 (2) · 未检索到依据的结论自动丢弃',
      },
      pillars: [
        ['shield', '句句有出处，无依据自动拦截', '服务端会逐条检查模型整理的结论是否匹配本次检索到的 URL；没有来源支撑的句子会被自动过滤，并记录在校验日志里，不凭空编造费用和时限。'],
        ['clock', '18 个月时效标尺，防踩旧帖坑', '自动识别页面发布时间，标注「18 个月内」「早于 18 个月」或「页面未给日期」。一旦知乎经验帖早于 18 个月，会自动提醒优先以官网为准。'],
        ['conflict', '两地口径不同？并排给你核对', '跨境办事常涉及两地不同部门分工。遇到不同窗口口径差异时，系统不会强行合并或拍板，而是并排呈现双方原文链接由你核实。'],
        ['chat', '基于来源追问 + 知乎直答', '对路线中的某一步还有疑问，可以直接在结果页底部追问：默认只从当前已核验来源中作答；需要补充背景时也可点「直答一次」并明确标注模型文本。'],
      ],
      scenariosTitle: '常见跨境场景，点一下直接试跑',
      scenariosSub: '不知道怎么提问？挑一个贴近你情况的场景，点击立即查看完整路线图。',
      scenarioAction: '点击生成路线',
      scenarios: [
        ['证件签注', 'hk-resident', 'hk-gd', '回乡证续签与换领', '人在香港，想给港澳居民来往内地通行证续签。'],
        ['就业社保', 'sz-worker', 'hk-gd', '港人在深圳上班查社保', '香港人在深圳上班，想了解社保该看哪个政务入口。'],
        ['跨境用车', 'mo-resident', 'hk-mo', '澳门牌与三地交通分工', '澳门牌想搞清楚和香港运输署、广东办事网各管什么。'],
        ['在读求学', 'gd-student', 'gd-hk', '广东在读与跨境升学核对', '在广东读书的学生，想了解去香港交流或升学需要核对哪些出入境与教育政务入口。'],
        ['跨境家庭', 'cross-border-family', 'hk-gd', '深港婚姻登记与家事入口', '跨境家庭想确认在香港和深圳办理婚姻登记或证明认证分别要看哪个官方页面。'],
        ['企业经办', 'company-admin', 'mo-gd', '横琴与广东跨境政务入口', '澳门企业经办想在横琴办理登记与税务，应该先核对哪些广东及澳门官方入口。'],
      ],
      faqTitle: '新手常见疑问',
      faqSub: '关于数据来源、运行模式与隐私的透明说明。',
      faqs: [
        ['双城通是官方受理机关吗？', '不是。双城通以第一人称帮你检索并整理粤港澳公开政务页面与知乎实操讨论，本身不代表任何受理机关。所有指引仅供参考，正式办理前请务必点击出处链接，以受理窗口最新公告为准。'],
        ['右上角的「实时检索」和「示例模式」有什么区别？', '当服务配置了知乎检索与模型密钥时，会显示「实时检索」，实时查询最新公开网页与知乎内容；未配置密钥时会以「示例模式」运行，使用内置公开政府页面演示完整路线图功能，并诚实标明当前为示例，不会伪造实时数据。'],
        ['我保存的「本机清单」和材料勾选会上传吗？', '不会。你在网站里保存的事务清单、语言偏好与行前材料勾选进度全部只存储在你当前浏览器的本地存储（localStorage）中，刷新页面不丢失，也不会同步或上传到第三方。'],
      ],
      bottomTitle: '准备好查你要办的事了吗？',
      bottomSub: '回到首页输入你的跨境事务，几秒生成可核验路线图。',
      bottomBtn: '回到首页开始查询',
    },
  },
  'zh-Hant': {
    html: 'zh-Hant',
    skip: '跳到主要內容',
    title: '雙城通',
    tagline: '把一件灣區的事，拆成有出處的步驟',
    subtitle: '每條結論綁定粵港澳官網或知乎原文，標註 18 個月時效與兩地口徑差異。',
    newMatter: '新事務',
    savedNav: '清單',
    guideNav: '使用指南',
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
    footGuide: '產品介紹',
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
    onboard: {
      badge: '新手引導',
      title: '第一次用雙城通？30 秒看懂怎麼查',
      dismiss: '不再顯示',
      desc: '專為粵港澳大灣區跨境辦事打造：輸入你要辦的事，系統會對照三地官網與知乎實操，整理出每一步都有連結出處的辦事路線圖。',
      steps: [
        ['01', '選身份與路徑', '在輸入框下方選好身份與往返方向，自動鎖定對應官方入口。'],
        ['02', '寫下具體事務', '像問朋友一樣描述問題，或直接點上方示例詞試查。'],
        ['03', '按圖核對追問', '拿到可勾選的步驟與材料清單，點編號直達原文或繼續追問。'],
      ],
      tryDemo: '試跑示例（回鄉證續簽）',
      openGuide: '查看完整產品介紹與適用場景',
    },
    guide: {
      backToHome: '返回查路線',
      topbarLabel: '產品介紹與使用指南',
      eyebrow: '粵港澳大灣區跨境辦事 · 可核驗路線圖',
      heroTitle: '不知道去哪辦、怕攻略過時？把一件灣區的事，拆成有出處的步驟',
      heroLead: '雙城通 BayPass 面向往返香港、澳門與廣東的居民、通勤在職人士、在讀學生、跨境家庭及企業經辦人。你不用再翻幾十個零散網頁或真假難辨的舊帖——寫下具體事務，系統會檢索官方白名單與知乎實操，生成可勾選、可溯源的辦事路線圖。',
      startBtn: '立即開始查路線',
      demoBtn: '一鍵體驗示例路線',
      coverageLabel: '覆蓋來源：',
      coverageTags: [
        ['hk', '香港 HK · gov.hk / immd.gov.hk'],
        ['gd', '廣東 GD · gdzwfw.gov.cn / sz.gov.cn'],
        ['mo', '澳門 MO · gov.mo / dsat.gov.mo'],
        ['cn', '國家部委 · nia.gov.cn'],
      ],
      howTitle: '三步上手：怎麼用雙城通？',
      howSub: '不需要懂專業術語，按實際情況填寫，幾秒內就能拿到結構化路線。',
      howSteps: [
        ['01', '選好你的身份與跨境方向', '在首頁輸入框左下角選擇身份（香港居民、深圳在職、澳門居民等）與路徑（如香港 → 廣東/深圳），系統會優先檢索對應司法轄區的官方政務站。'],
        ['02', '寫清一件具體要辦的事', '例如「人在香港，想給回鄉證續簽」或「港人在深圳上班如何查社保」。沒頭緒時，直接點輸入框下方的快捷示例或「灣區熱問」即可試跑。'],
        ['03', '勾選進度、核對原文與追問', '結果頁提供行前材料核對表與分步清單，點擊句子後的 [1] 編號直達來源原文；有遺漏可在底部繼續追問，預設僅根據已核驗來源回答。'],
      ],
      anatomyTitle: '路線圖長什麼樣？為什麼比普通搜尋更省心',
      anatomySub: '所有結論都經過出處校驗與時效標註，不替你猜政策，也不編造費用和辦理時長。',
      anatomy: {
        caption: '結果頁結構示意（靜態預覽）',
        title: '港澳居民來往內地通行證（回鄉證）續簽',
        pills: [
          ['fresh', '18 個月內', 'clock'],
          ['official', '官網 3', 'shield'],
          ['zhihu', '知乎 1', null],
          ['conflict', '口徑對照 1', 'conflict'],
        ],
        stepNum: '1',
        stepTitle: '確認受理視窗並線上預約',
        stepJurisdiction: ['hk', '香港 HK'],
        claimText: '換領或續簽通行證需先透過指定受理機構預約時段，並核對最新相片與原證件要求。',
        citeNum: '1',
        materialsKey: '材料',
        materialsVal: '現持回鄉證、香港居民身份證、預約確認回執',
        conflictCallout: '口徑對照：不同視窗規定有差異時，並排列出雙方原文',
        auditCallout: '已攔截無出處句子 (2) · 未檢索到依據的結論自動丟棄',
      },
      pillars: [
        ['shield', '句句有出處，無依據自動攔截', '服務端會逐條檢查模型整理的結論是否符合本次檢索到的 URL；沒有來源支撐的句子會被自動過濾，並記錄在校驗紀錄裡，不憑空編造費用和時限。'],
        ['clock', '18 個月時效標尺，防踩舊帖坑', '自動識別頁面發佈時間，標註「18 個月內」「早於 18 個月」或「頁面未給日期」。一旦知乎經驗帖早於 18 個月，會自動提醒優先以官網為準。'],
        ['conflict', '兩地口徑不同？並排給你核對', '跨境辦事常涉及兩地不同部門分工。遇到不同視窗口徑差異時，系統不會強行合併或拍板，而是並排呈現雙方原文連結由你核實。'],
        ['chat', '基於來源追問 + 知乎直答', '對路線中的某一步還有疑問，可以直接在結果頁底部追問：預設只從目前已核驗來源中作答；需要補充背景時也可點「直答一次」並明確標註模型文字。'],
      ],
      scenariosTitle: '常見跨境場景，點一下直接試跑',
      scenariosSub: '不知道怎麼提問？挑一個貼近你情況的場景，點擊立即查看完整路線圖。',
      scenarioAction: '點擊生成路線',
      scenarios: [
        ['證件簽註', 'hk-resident', 'hk-gd', '回鄉證續簽與換領', '人在香港，想給港澳居民來往內地通行證續簽。'],
        ['就業社保', 'sz-worker', 'hk-gd', '港人在深圳上班查社保', '香港人在深圳上班，想了解社保該看哪個政務入口。'],
        ['跨境用車', 'mo-resident', 'hk-mo', '澳門牌與三地交通分工', '澳門牌想搞清楚和香港運輸署、廣東辦事網各管什麼。'],
        ['在讀求學', 'gd-student', 'gd-hk', '廣東在讀與跨境升學核對', '在廣東讀書的學生，想了解去香港交流或升學需要核對哪些出入境與教育政務入口。'],
        ['跨境家庭', 'cross-border-family', 'hk-gd', '深港婚姻登記與家事入口', '跨境家庭想確認在香港和深圳辦理婚姻登記或證明認證分別要看哪個官方頁面。'],
        ['企業經辦', 'company-admin', 'mo-gd', '橫琴與廣東跨境政務入口', '澳門企業經辦想在橫琴辦理登記與稅務，應該先核對哪些廣東及澳門官方入口。'],
      ],
      faqTitle: '新手常見疑問',
      faqSub: '關於資料來源、執行模式與隱私的透明說明。',
      faqs: [
        ['雙城通是官方受理機關嗎？', '不是。雙城通以第一人稱幫你檢索並整理粵港澳公開政務頁面與知乎實操討論，本身不代表任何受理機關。所有指引僅供參考，正式辦理前請務必點擊出處連結，以受理視窗最新公告為準。'],
        ['右上角的「即時檢索」和「示例模式」有什麼區別？', '當服務設定了知乎檢索與模型金鑰時，會顯示「即時檢索」，即時查詢最新公開網頁與知乎內容；未設定金鑰時會以「示例模式」執行，使用內置公開政府頁面演示完整路線圖功能，並誠實標明目前為示例，不會偽造即時資料。'],
        ['我儲存的「本機清單」和材料勾選會上傳嗎？', '不會。你在網站裡儲存的事務清單、語言偏好與行前材料勾選進度全部只儲存在你目前瀏覽器的本地儲存（localStorage）中，重新整理頁面不遺失，也不會同步或上傳到第三方。'],
      ],
      bottomTitle: '準備好查你要辦的事了嗎？',
      bottomSub: '回到首頁輸入你的跨境事務，幾秒生成可核驗路線圖。',
      bottomBtn: '回到首頁開始查詢',
    },
  },
  en: {
    html: 'en',
    skip: 'Skip to main content',
    title: 'BayPass',
    tagline: 'Turn a Greater Bay Area errand into sourced steps',
    subtitle: 'Every claim cites a whitelisted HK, Guangdong, Macao portal or Zhihu thread, with freshness and desk cross-checks.',
    newMatter: 'New matter',
    savedNav: 'Saved',
    guideNav: 'Guide',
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
    footGuide: 'About & Guide',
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
    onboard: {
      badge: 'Quick start',
      title: 'First time on BayPass? How it works in 30s',
      dismiss: 'Dismiss',
      desc: 'Built for real Greater Bay Area cross-border errands: describe what you need to do, and BayPass pulls whitelisted HK, Guangdong & Macao portals plus Zhihu notes into a sourced step-by-step roadmap.',
      steps: [
        ['01', 'Pick role & corridor', 'Select your residency role and travel corridor below the input to target the right desks.'],
        ['02', 'Describe the errand', 'Write a concrete task in plain language, or click one of the example chips above.'],
        ['03', 'Verify & follow up', 'Check off steps and materials, click [1] citations to inspect originals, or ask follow-ups.'],
      ],
      tryDemo: 'Try an example (Permit renewal)',
      openGuide: 'Read full introduction & scenarios',
    },
    guide: {
      backToHome: 'Back to search',
      topbarLabel: 'Product Introduction & User Guide',
      eyebrow: 'Greater Bay Area Cross-Border Errands · Sourced Roadmaps',
      heroTitle: 'Unsure which office applies or whether old forum posts still hold? Turn any Bay Area errand into sourced steps',
      heroLead: 'BayPass helps Hong Kong, Macao, and Mainland residents, commuters, students, cross-border families, and company admins navigate real bureaucracy without piecing together dozens of scattered portals. Describe your errand and get a checkable roadmap where every surviving claim links to a retrieved page.',
      startBtn: 'Start planning now',
      demoBtn: 'Run live example roadmap',
      coverageLabel: 'Sources covered:',
      coverageTags: [
        ['hk', 'Hong Kong · gov.hk / immd.gov.hk'],
        ['gd', 'Guangdong · gdzwfw.gov.cn / sz.gov.cn'],
        ['mo', 'Macao · gov.mo / dsat.gov.mo'],
        ['cn', 'National · nia.gov.cn'],
      ],
      howTitle: 'How to use BayPass in 3 steps',
      howSub: 'No bureaucratic jargon needed — write your real situation and get a structured, link-backed checklist.',
      howSteps: [
        ['01', 'Choose your role & corridor', 'Pick your role (Hong Kong resident, working in Shenzhen, Macao resident, etc.) and corridor below the search box so retrieval focuses on the relevant official portals.'],
        ['02', 'Describe one concrete errand', 'For example, renewing a Mainland Travel Permit or finding the Shenzhen social-insurance desk. Not sure what to type? Click any example chip or Bay Area trending topic.'],
        ['03', 'Check off items & ask follow-ups', 'Track materials and step progress right on the page, jump to original pages via [1] citations, and use Follow-up to query strictly within verified sources or make one Zhida call.'],
      ],
      anatomyTitle: 'What a roadmap looks like — and why it stays grounded',
      anatomySub: 'Every claim is checked against retrieved URLs, dated on an 18-month window, and never averages conflicting offices.',
      anatomy: {
        caption: 'Roadmap anatomy (static preview)',
        title: 'Mainland Travel Permit Renewal from Hong Kong',
        pills: [
          ['fresh', 'Within 18 months', 'clock'],
          ['official', 'Official 3', 'shield'],
          ['zhihu', 'Zhihu 1', null],
          ['conflict', 'Cross-check 1', 'conflict'],
        ],
        stepNum: '1',
        stepTitle: 'Confirm the accepting desk & book an appointment',
        stepJurisdiction: ['hk', 'HK'],
        claimText: 'Permit renewal requires booking an appointment slot with the designated accepting office and checking current photo and ID rules.',
        citeNum: '1',
        materialsKey: 'Materials',
        materialsVal: 'Current permit, Hong Kong ID card, appointment confirmation',
        conflictCallout: 'Cross-check: When two offices disagree, both pages are shown side by side',
        auditCallout: 'Unsourced claims dropped (2) · Claims without a retrieved URL are discarded',
      },
      pillars: [
        ['shield', 'Every claim cited, unsourced lines dropped', 'The server validates every drafted sentence against the URLs actually retrieved in that run. Anything without a source is dropped and logged — no invented fees, timelines, or checklists.'],
        ['clock', '18-month freshness ruler', 'Pages are marked Within 18 months, Older than 18 months, or No date on page. Stale Zhihu threads trigger an alert to double-check against official desks first.'],
        ['conflict', 'Side-by-side desk cross-checks', 'Cross-border errands often split across two jurisdictions. Instead of guessing or averaging, BayPass displays both offices side by side with direct links.'],
        ['chat', 'Source-locked follow-ups & Zhida', 'Ask follow-up questions anchored strictly to the verified sources on screen, or opt into “One Zhida call” clearly labeled as model output.'],
      ],
      scenariosTitle: 'Common Bay Area scenarios — click to try',
      scenariosSub: 'Pick a realistic cross-border scenario below to see BayPass build a sourced roadmap immediately.',
      scenarioAction: 'Build this roadmap',
      scenarios: [
        ['Permits', 'hk-resident', 'hk-gd', 'Mainland Travel Permit renewal', 'I live in Hong Kong and need to renew a Mainland Travel Permit.'],
        ['Social Insurance', 'sz-worker', 'hk-gd', 'Hong Kong worker in Shenzhen', 'A Hong Kong person working in Shenzhen wants the right desk for social insurance.'],
        ['Driving', 'mo-resident', 'hk-mo', 'Macao vehicle & three licensing desks', 'A Macao vehicle, and which of Transport Department, DSAT, and Guangdong actually applies.'],
        ['Education', 'gd-student', 'gd-hk', 'Studying in Guangdong & HK exchange', 'A student studying in Guangdong wants to check which immigration and education portals apply for studying in Hong Kong.'],
        ['Family', 'cross-border-family', 'hk-gd', 'Cross-border marriage & family desks', 'A cross-border family wants to check official portals for marriage registration across Hong Kong and Shenzhen.'],
        ['Business', 'company-admin', 'mo-gd', 'Macao company admin in Hengqin', 'A Macao company admin wants to check official Guangdong and Macao portals for registration and tax in Hengqin.'],
      ],
      faqTitle: 'Frequently asked questions',
      faqSub: 'Plain-language answers on accuracy, sample mode, and local privacy.',
      faqs: [
        ['Is BayPass an official government desk?', 'No. BayPass writes in the first person to help you search and organize public HK, Guangdong, Macao portals and Zhihu discussions. Guidance is for reference only — always verify with the accepting office before acting.'],
        ['What is the difference between Live and Sample mode?', 'When Zhihu and LLM API keys are configured, BayPass runs live retrieval and synthesis. Without keys, it runs in Sample mode using built-in public government pages so you can try the full interface honestly labeled as a sample.'],
        ['Is my saved list or materials progress uploaded anywhere?', 'No. Your saved matters, locale choice, and material checkboxes stay strictly in your browser’s localStorage and are never uploaded to third parties.'],
      ],
      bottomTitle: 'Ready to map out your Bay Area errand?',
      bottomSub: 'Head back to the search box and get a sourced, checkable roadmap in seconds.',
      bottomBtn: 'Back to search',
    },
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
  arrowLeft: '<path d="M12.5 5.5 8 10l4.5 4.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
  arrowRight: '<path d="M7.5 5.5 12 10l-4.5 4.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
  chevronDown: '<path d="m5.5 7.8 4.5 4.5 4.5-4.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
  chat: '<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h9A1.5 1.5 0 0 1 16 5.5v6A1.5 1.5 0 0 1 14.5 13H9l-3.2 2.6c-.4.3-1 0-1-.5V13h-.3A1.5 1.5 0 0 1 4 11.5v-6Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>',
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
let guideDismissed = localStorage.getItem('baypass.guideDismissed') === '1';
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

function syncViewUrl(view) {
  try {
    const url = new URL(window.location.href);
    if (view === 'guide') {
      url.searchParams.set('view', 'guide');
      url.searchParams.delete('matter');
      url.hash = '';
    } else if (view === 'home') {
      url.searchParams.delete('view');
      if (url.hash === '#guide') url.hash = '';
    }
    window.history.replaceState({}, '', url.toString());
  } catch {
    // ignore history errors
  }
}

function setView(view, { syncUrl = false } = {}) {
  activeView = view;
  document.body.dataset.view = view;
  const isHome = view === 'home';
  const isResult = view === 'result';
  const isGuide = view === 'guide';
  $('home-stage').hidden = !isHome;
  $('result-stage').hidden = !isResult;
  $('guide-stage').hidden = !isGuide;
  $('new-matter').hidden = !isResult;
  $('saved-drawer-trigger').hidden = !isResult;
  const guideBtn = $('guide-trigger');
  if (guideBtn) {
    guideBtn.classList.toggle('is-active', isGuide);
    if (isGuide) guideBtn.setAttribute('aria-current', 'page');
    else guideBtn.removeAttribute('aria-current');
  }
  closePickers();
  closeDrawer();
  if (syncUrl) syncViewUrl(view);
  if (isResult) {
    renderQueryContext();
    window.scrollTo({ top: 0, behavior: 'instant' });
  } else if (isGuide) {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
}

function runScenario(id, routeId, text) {
  identity = id;
  corridor = routeId;
  localStorage.setItem('baypass.identity', id);
  localStorage.setItem('baypass.corridor', routeId);
  $('matter').value = text;
  updateCharCount();
  renderChrome();
  submit();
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
  $('guide-nav-label').textContent = s.guideNav;
  $('guide-trigger').setAttribute('aria-label', s.guideNav);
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
  $('foot-guide').textContent = s.footGuide;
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

  renderOnboardCard();
  renderGuidePage();
}

function renderOnboardCard() {
  const card = $('onboard-card');
  if (!card) return;
  if (guideDismissed) {
    card.hidden = true;
    return;
  }
  const s = t();
  const ob = s.onboard;
  const demo = s.examples[0];
  card.hidden = false;
  clear(card);

  const head = el('div', { class: 'onboard-head' }, [
    el('div', { class: 'onboard-title-wrap' }, [
      el('span', { class: 'onboard-badge' }, [ob.badge]),
      el('h2', { class: 'onboard-title', id: 'onboard-title' }, [ob.title]),
    ]),
    el('button', {
      type: 'button',
      class: 'onboard-dismiss',
      onclick: () => {
        guideDismissed = true;
        localStorage.setItem('baypass.guideDismissed', '1');
        card.hidden = true;
      },
    }, [el('span', {}, [ob.dismiss]), svgIcon('x')]),
  ]);

  const stepsList = el('ol', { class: 'onboard-steps' }, ob.steps.map(([num, title, desc]) => (
    el('li', { class: 'onboard-step' }, [
      el('div', { class: 'onboard-step-top' }, [
        el('span', { class: 'onboard-num' }, [num]),
        el('strong', {}, [title]),
      ]),
      el('p', {}, [desc]),
    ])
  )));

  const actions = el('div', { class: 'onboard-actions' }, [
    el('button', {
      type: 'button',
      class: 'onboard-demo-btn',
      onclick: () => runScenario(demo[0], demo[1], demo[3]),
    }, [el('span', {}, [ob.tryDemo]), svgIcon('arrowRight')]),
    el('button', {
      type: 'button',
      class: 'onboard-more-btn',
      onclick: () => setView('guide', { syncUrl: true }),
    }, [el('span', {}, [ob.openGuide]), svgIcon('arrowRight')]),
  ]);

  card.append(head, el('p', { class: 'onboard-desc' }, [ob.desc]), stepsList, actions);
}

function renderGuidePage() {
  const root = $('guide-stage');
  if (!root) return;
  const s = t();
  const g = s.guide;
  const demo = s.examples[0];
  const idLabelMap = new Map(s.identities);
  const corLabelMap = new Map(s.corridors);
  clear(root);

  // Top return strip
  root.append(el('div', { class: 'guide-topbar' }, [
    el('button', {
      type: 'button',
      class: 'back-btn',
      onclick: () => {
        setView('home', { syncUrl: true });
        $('matter').focus();
      },
    }, [svgIcon('arrowLeft'), el('span', {}, [g.backToHome])]),
    el('span', { class: 'guide-topbar-label' }, [g.topbarLabel]),
  ]));

  // Hero introduction
  const hero = el('div', { class: 'guide-hero' }, [
    el('span', { class: 'guide-eyebrow' }, [g.eyebrow]),
    el('h1', { id: 'guide-hero-title' }, [g.heroTitle]),
    el('p', { class: 'guide-lead' }, [g.heroLead]),
    el('div', { class: 'guide-cta-row' }, [
      el('button', {
        type: 'button',
        class: 'primary-btn',
        onclick: () => {
          setView('home', { syncUrl: true });
          $('matter').focus();
        },
      }, [el('span', {}, [g.startBtn]), svgIcon('arrowRight')]),
      el('button', {
        type: 'button',
        class: 'ghost-btn',
        onclick: () => runScenario(demo[0], demo[1], demo[3]),
      }, [el('span', {}, [g.demoBtn])]),
    ]),
    el('div', { class: 'guide-coverage' }, [
      el('span', { class: 'guide-coverage-label' }, [g.coverageLabel]),
      ...g.coverageTags.map(([code, label]) => el('span', { class: `jtag ${code}` }, [label])),
    ]),
  ]);
  root.append(hero);

  // Section 1: 3-step how-to
  const howSec = el('section', { class: 'guide-section' }, [
    el('div', { class: 'guide-section-head' }, [
      el('h2', {}, [g.howTitle]),
      el('p', {}, [g.howSub]),
    ]),
    el('div', { class: 'guide-steps-grid' }, g.howSteps.map(([num, title, desc]) => (
      el('div', { class: 'guide-step-card' }, [
        el('div', { class: 'guide-step-card-head' }, [
          el('span', { class: 'onboard-num' }, [num]),
          el('h3', {}, [title]),
        ]),
        el('p', {}, [desc]),
      ])
    ))),
  ]);
  root.append(howSec);

  // Section 2: Anatomy preview + 4 trust pillars
  const an = g.anatomy;
  const anatomyPreview = el('div', { class: 'anatomy-preview', 'aria-hidden': 'false' }, [
    el('div', { class: 'anatomy-caption' }, [
      el('strong', {}, [an.title]),
      el('span', {}, [an.caption]),
    ]),
    el('div', { class: 'anatomy-pills' }, an.pills.map(([kind, label, icon]) => statusPill(kind, label, icon))),
    el('div', { class: 'anatomy-step' }, [
      el('div', { class: 'anatomy-step-num' }, [an.stepNum]),
      el('div', {}, [
        el('div', { class: 'anatomy-step-head' }, [
          el('strong', {}, [an.stepTitle]),
          el('span', { class: `jtag ${an.stepJurisdiction[0]}` }, [an.stepJurisdiction[1]]),
        ]),
        el('p', { class: 'anatomy-claim' }, [
          an.claimText,
          el('span', { class: 'cite-ref' }, [an.citeNum]),
        ]),
        el('div', { class: 'step-facts', style: 'margin-bottom:0' }, [
          el('div', { class: 'fact-row' }, [
            el('span', { class: 'fact-key' }, [an.materialsKey]),
            el('span', { class: 'fact-val' }, [an.materialsVal]),
          ]),
        ]),
      ]),
    ]),
    el('div', { class: 'anatomy-foot' }, [
      el('span', { class: 'anatomy-callout' }, [svgIcon('conflict'), el('span', {}, [an.conflictCallout])]),
      el('span', { class: 'anatomy-callout is-audit' }, [svgIcon('shield'), el('span', {}, [an.auditCallout])]),
    ]),
  ]);

  const pillarsGrid = el('div', { class: 'guide-pillars' }, g.pillars.map(([icon, title, desc]) => (
    el('div', { class: 'guide-pillar' }, [
      el('div', { class: 'guide-pillar-head' }, [
        el('span', { class: 'guide-pillar-icon' }, [svgIcon(icon)]),
        el('h3', {}, [title]),
      ]),
      el('p', {}, [desc]),
    ])
  )));

  root.append(el('section', { class: 'guide-section' }, [
    el('div', { class: 'guide-section-head' }, [
      el('h2', {}, [g.anatomyTitle]),
      el('p', {}, [g.anatomySub]),
    ]),
    anatomyPreview,
    pillarsGrid,
  ]));

  // Section 3: 6 clickable scenarios
  const scenariosGrid = el('div', { class: 'guide-scenarios-grid' }, g.scenarios.map(([cat, id, routeId, title, matter]) => (
    el('button', {
      type: 'button',
      class: 'scenario-card',
      onclick: () => runScenario(id, routeId, matter),
    }, [
      el('div', {}, [
        el('div', { class: 'scenario-tags' }, [
          el('span', { class: 'scenario-tag is-cat' }, [cat]),
          el('span', { class: 'scenario-tag' }, [idLabelMap.get(id) || id]),
          el('span', { class: 'scenario-tag' }, [corLabelMap.get(routeId) || routeId]),
        ]),
        el('h3', { style: 'margin-top:10px' }, [title]),
        el('p', {}, [matter]),
      ]),
      el('span', { class: 'scenario-go' }, [el('span', {}, [g.scenarioAction]), svgIcon('arrowRight')]),
    ])
  )));

  root.append(el('section', { class: 'guide-section' }, [
    el('div', { class: 'guide-section-head' }, [
      el('h2', {}, [g.scenariosTitle]),
      el('p', {}, [g.scenariosSub]),
    ]),
    scenariosGrid,
  ]));

  // Section 4: FAQ
  const faqList = el('div', { class: 'guide-faq-list' }, g.faqs.map(([q, a], idx) => (
    el('details', { class: 'faq-item', open: idx === 0 ? '' : null }, [
      el('summary', {}, [
        el('span', {}, [q]),
        svgIcon('chevronDown', 'faq-chevron'),
      ]),
      el('div', { class: 'faq-body' }, [el('p', {}, [a])]),
    ])
  )));

  root.append(el('section', { class: 'guide-section' }, [
    el('div', { class: 'guide-section-head' }, [
      el('h2', {}, [g.faqTitle]),
      el('p', {}, [g.faqSub]),
    ]),
    faqList,
  ]));

  // Bottom CTA
  root.append(el('div', { class: 'guide-bottom-cta' }, [
    el('div', {}, [
      el('h3', {}, [g.bottomTitle]),
      el('p', {}, [g.bottomSub]),
    ]),
    el('button', {
      type: 'button',
      class: 'primary-btn',
      onclick: () => {
        setView('home', { syncUrl: true });
        $('matter').focus();
      },
    }, [el('span', {}, [g.bottomBtn]), svgIcon('arrowRight')]),
  ]));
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
      url.searchParams.delete('view');
      url.hash = '';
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
  setView('home', { syncUrl: true });
  $('matter').focus();
});
$('guide-trigger').addEventListener('click', () => {
  if (activeView === 'guide') {
    setView('home', { syncUrl: true });
    $('matter').focus();
  } else {
    setView('guide', { syncUrl: true });
  }
});
$('foot-guide').addEventListener('click', (event) => {
  event.preventDefault();
  setView('guide', { syncUrl: true });
});
$('new-matter').addEventListener('click', () => {
  $('matter').value = '';
  lastRoadmap = null;
  updateCharCount();
  setView('home', { syncUrl: true });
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
  setView('home', { syncUrl: true });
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
    if (params.get('view') === 'guide' || window.location.hash === '#guide') {
      setView('guide');
    }
    loadQuestions('大湾区');
  }
})();
