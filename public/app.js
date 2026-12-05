const STR = {
  'zh-Hans': {
    html: 'zh-Hans',
    title: '双城通',
    tagline: '把一件湾区的事，拆成有出处的步骤。',
    form: '你是谁，要办什么',
    matter: '这件事',
    placeholder: '例如：人在香港，想给港澳居民来往内地通行证续签。',
    go: '生成路线',
    save: '保存到本机',
    result: '路线',
    idle: '选一个身份，写下过关、证件、入学、开户或报税这类具体的事。',
    askTitle: '就这条路线追问',
    askPh: '还想核对哪一句？',
    ask: '用已有来源回答',
    deep: '直答一次',
    hot: '湾区正在被问到',
    saved: '本机清单',
    jump: '回到知乎',
    foot: '密钥只放在服务器环境变量里。复制 .env.example 为 .env 后再接真实接口。',
    debug: '接口调试',
    emptySaved: '还没有保存。清单只存在这台浏览器里。',
    loadingHot: '正在读热榜…',
    phases: {
      decompose: '正在把这件事拆成几个小问题',
      search: '正在查官网白名单和知乎',
      synthesize: '正在把来源整理成步骤',
      validate: '正在丢掉没有出处的句子',
    },
    materials: '材料',
    cost: '费用',
    time: '时间',
    basis: '依据',
    dropped: '未写入路线',
    sources: '来源',
    fresh: '18 个月内',
    stale: '早于 18 个月',
    unknown: '页面未给日期',
    conflict: '说法要对照',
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
      ['hk-resident', '人在香港，想给港澳居民来往内地通行证续签。'],
      ['sz-worker', '香港人在深圳上班，想了解社保该看哪个政务入口。'],
      ['mo-resident', '澳门牌想搞清楚和香港运输署、广东办事网各管什么。'],
    ],
  },
  'zh-Hant': {
    html: 'zh-Hant',
    title: '雙城通',
    tagline: '把一件灣區的事，拆成有出處的步驟。',
    form: '你是誰，要辦什麼',
    matter: '這件事',
    placeholder: '例如：人在香港，想給港澳居民來往內地通行證續簽。',
    go: '生成路線',
    save: '儲存到本機',
    result: '路線',
    idle: '選一個身份，寫下過關、證件、入學、開戶或報稅這類具體的事。',
    askTitle: '就這條路線追問',
    askPh: '還想核對哪一句？',
    ask: '用已有來源回答',
    deep: '直答一次',
    hot: '灣區正在被問到',
    saved: '本機清單',
    jump: '回到知乎',
    foot: '金鑰只放在伺服器環境變數裡。複製 .env.example 為 .env 後再接真實介面。',
    debug: '介面除錯',
    emptySaved: '還沒有儲存。清單只存在這台瀏覽器裡。',
    loadingHot: '正在讀熱榜…',
    phases: {
      decompose: '正在把這件事拆成幾個小問題',
      search: '正在查官網白名單和知乎',
      synthesize: '正在把來源整理成步驟',
      validate: '正在丟掉沒有出處的句子',
    },
    materials: '材料',
    cost: '費用',
    time: '時間',
    basis: '依據',
    dropped: '未寫入路線',
    sources: '來源',
    fresh: '18 個月內',
    stale: '早於 18 個月',
    unknown: '頁面未給日期',
    conflict: '說法要對照',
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
      ['hk-resident', '人在香港，想給港澳居民來往內地通行證續簽。'],
      ['sz-worker', '香港人在深圳上班，想了解社保該看哪個政務入口。'],
      ['mo-resident', '澳門牌想搞清楚和香港運輸署、廣東辦事網各管什麼。'],
    ],
  },
  en: {
    html: 'en',
    title: 'BayPass',
    tagline: 'Turn one Greater Bay Area matter into steps that cite a source.',
    form: 'Who you are, and the matter',
    matter: 'The matter',
    placeholder: 'Example: I live in Hong Kong and need to renew a Mainland Travel Permit.',
    go: 'Build the roadmap',
    save: 'Save on this device',
    result: 'Roadmap',
    idle: 'Pick an identity and describe a concrete crossing, permit, school, account, or tax matter.',
    askTitle: 'Ask about this roadmap',
    askPh: 'Which sentence should be checked?',
    ask: 'Answer from sources',
    deep: 'One Zhida call',
    hot: 'What the Bay is asking',
    saved: 'On this device',
    jump: 'Back to Zhihu',
    foot: 'Keys stay in server environment variables. Copy .env.example to .env before using live APIs.',
    debug: 'API console',
    emptySaved: 'Nothing saved. The list stays in this browser.',
    loadingHot: 'Loading the hot list…',
    phases: {
      decompose: 'Splitting the matter into questions',
      search: 'Searching official domains and Zhihu',
      synthesize: 'Turning sources into steps',
      validate: 'Dropping sentences without a source',
    },
    materials: 'Materials',
    cost: 'Cost',
    time: 'Time',
    basis: 'Basis',
    dropped: 'Left out',
    sources: 'Sources',
    fresh: 'Within 18 months',
    stale: 'Older than 18 months',
    unknown: 'No date on the page',
    conflict: 'Cross-check',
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
      ['hk-resident', 'I live in Hong Kong and need to renew a Mainland Travel Permit.'],
      ['sz-worker', 'A Hong Kong person working in Shenzhen wants the right desk for social insurance.'],
      ['mo-resident', 'A Macao vehicle, and which of Transport Department, DSAT, and Guangdong actually applies.'],
    ],
  },
};

const $ = (id) => document.getElementById(id);
let locale = localStorage.getItem('baypass.locale') || 'zh-Hans';
if (!STR[locale]) locale = 'zh-Hans';
let identity = localStorage.getItem('baypass.identity') || 'hk-resident';
let planId = null;
let lastRoadmap = null;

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

function renderChrome() {
  const s = t();
  document.documentElement.lang = s.html;
  document.title = locale === 'en' ? 'BayPass' : `${s.title} BayPass`;
  $('title').textContent = s.title;
  $('tagline').textContent = s.tagline;
  $('form-title').textContent = s.form;
  $('matter-label').textContent = s.matter;
  $('matter').placeholder = s.placeholder;
  $('go').textContent = s.go;
  $('save').textContent = s.save;
  $('result-title').textContent = s.result;
  $('ask-title').textContent = s.askTitle;
  $('ask-input').placeholder = s.askPh;
  $('ask-go').textContent = s.ask;
  $('ask-deep').textContent = s.deep;
  $('hot-title').textContent = s.hot;
  $('saved-title').textContent = s.saved;
  $('jump-title').textContent = s.jump;
  $('foot-note').textContent = s.foot;
  $('debug-link').textContent = s.debug;
  const idle = $('idle');
  if (idle) idle.textContent = s.idle;

  const locales = $('locales');
  clear(locales);
  for (const [code, label] of [['zh-Hans', '简体'], ['zh-Hant', '繁體'], ['en', 'English']]) {
    locales.append(el('button', {
      type: 'button',
      role: 'radio',
      'aria-pressed': String(code === locale),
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

  const identities = $('identities');
  clear(identities);
  for (const [id, label] of s.identities) {
    identities.append(el('button', {
      type: 'button',
      role: 'radio',
      'aria-pressed': String(id === identity),
      onclick: () => {
        identity = id;
        localStorage.setItem('baypass.identity', id);
        renderChrome();
      },
    }, [label]));
  }

  const examples = $('examples');
  clear(examples);
  for (const [id, text] of s.examples) {
    examples.append(el('button', {
      type: 'button',
      class: 'example',
      onclick: () => {
        identity = id;
        localStorage.setItem('baypass.identity', id);
        $('matter').value = text;
        renderChrome();
      },
    }, [text]));
  }
}

function badge(kind, label) {
  return el('span', { class: `badge ${kind}` }, [label]);
}

function linkCard(source) {
  const a = el('a', { class: 'source', href: source.url, target: '_blank', rel: 'noopener noreferrer' });
  a.append(el('strong', {}, [source.title || source.url]));
  a.append(el('small', {}, [`${source.kind === 'zhihu' ? t().zhihu : t().official} · ${source.host || ''}`]));
  return a;
}

function renderRoadmap(roadmap) {
  lastRoadmap = roadmap;
  planId = roadmap.id || planId;
  const s = t();
  $('result-title').textContent = roadmap.title || s.result;
  const root = resultBody();
  clear(root);
  if (roadmap.degradedMessage) root.append(el('p', { class: 'banner' }, [roadmap.degradedMessage]));
  const fresh = roadmap.freshness || {};
  root.append(el('div', { class: 'meta' }, [
    badge(fresh.status || 'unknown', s[fresh.status] || s.unknown),
    badge('conflict', `${s.conflict} ${roadmap.conflicts?.length || 0}`),
  ]));
  if (!roadmap.steps?.length) {
    root.append(el('p', { class: 'empty' }, [roadmap.degradedMessage || s.noSteps]));
  }
  for (const step of roadmap.steps || []) {
    const body = el('div');
    body.append(el('h3', {}, [step.title]));
    for (const claim of step.claims || []) body.append(el('p', { class: 'claim' }, [claim.text]));
    if (step.materials?.length) {
      body.append(el('p', { class: 'claim' }, [`${s.materials}：${step.materials.map((item) => item.name).join('；')}`]));
    }
    if (step.cost) body.append(el('p', { class: 'claim' }, [`${s.cost}：${step.cost.text}`]));
    if (step.time) body.append(el('p', { class: 'claim' }, [`${s.time}：${step.time.text}`]));
    const basis = el('div', { class: 'meta' });
    for (const item of step.basis || []) {
      basis.append(el('a', {
        class: 'chip',
        href: item.url,
        target: '_blank',
        rel: 'noopener noreferrer',
      }, [`${item.kind === 'zhihu' ? s.zhihu : s.official} · ${item.host || item.title}`]));
    }
    body.append(basis);
    root.append(el('article', { class: 'step' }, [el('div', { class: 'num' }, [String(step.order)]), body]));
  }
  for (const conflict of roadmap.conflicts || []) {
    const box = el('div', { class: 'conflict' });
    box.append(badge('conflict', s.conflict));
    box.append(el('h3', {}, [conflict.topic]));
    if (conflict.note) box.append(el('p', {}, [conflict.note]));
    for (const position of conflict.positions || []) {
      box.append(el('p', { class: 'claim' }, [position.text]));
    }
    root.append(box);
  }
  if (roadmap.droppedClaims?.length) {
    root.append(el('p', { class: 'disclaimer' }, [`${s.dropped}：${roadmap.droppedClaims.length}`]));
  }
  root.append(el('h3', {}, [s.sources]));
  const list = el('div', { class: 'sources' });
  for (const source of roadmap.sources || []) list.append(linkCard(source));
  root.append(list);
  if (roadmap.disclaimer) root.append(el('p', { class: 'disclaimer' }, [roadmap.disclaimer]));
  $('ask-box').hidden = false;
}

function resultBody() {
  return $('result-body');
}

function setStatus(text) {
  const root = resultBody();
  clear(root);
  root.append(el('p', { class: 'status' }, [text]));
}

function setError(text) {
  const root = resultBody();
  clear(root);
  root.append(el('p', { class: 'banner error' }, [text]));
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
    return;
  }
  $('go').disabled = true;
  setStatus(t().working);
  try {
    const response = await fetch('/api/plan', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identity, matter, locale }),
    });
    if (!response.ok) {
      const payload = await response.json().catch(() => ({}));
      setError(payload.message || t().need);
      return;
    }
    await readSse(response, (event, data) => {
      if (event === 'status' && t().phases[data.phase]) setStatus(t().phases[data.phase]);
      if (event === 'roadmap') renderRoadmap(data);
      if (event === 'error') setError(data.message || t().need);
    });
    loadQuestions(matter);
  } catch {
    setError(t().need);
  } finally {
    $('go').disabled = false;
  }
}

function loadSaved() {
  try { return JSON.parse(localStorage.getItem('baypass.saved') || '[]'); }
  catch { return []; }
}

function renderSaved() {
  const root = $('saved');
  clear(root);
  const items = loadSaved();
  if (!items.length) {
    root.append(el('p', { class: 'empty' }, [t().emptySaved]));
    return;
  }
  for (const item of items) {
    root.append(el('button', {
      type: 'button',
      onclick: () => {
        identity = item.identity;
        $('matter').value = item.matter;
        renderChrome();
      },
    }, [`${item.label} · ${item.matter}`]));
  }
}

function saveLocal() {
  const matter = $('matter').value.trim();
  if (!matter) return;
  const label = t().identities.find(([id]) => id === identity)?.[1] || identity;
  const items = [{ id: Date.now(), identity, label, matter, at: new Date().toISOString() }, ...loadSaved()].slice(0, 12);
  localStorage.setItem('baypass.saved', JSON.stringify(items));
  renderSaved();
}

let hotGen = 0;
let questionGen = 0;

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
    if (payload.degradedMessage) root.append(el('p', { class: 'disclaimer' }, [payload.degradedMessage]));
    if (payload.message && !payload.items) root.append(el('p', { class: 'banner' }, [payload.message]));
    for (const item of payload.items || []) {
      root.append(el('a', { href: item.url, target: '_blank', rel: 'noopener noreferrer' }, [
        item.title,
        el('small', {}, [item.host || 'zhihu.com']),
      ]));
    }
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
  const response = await fetch(`/api/questions?locale=${encodeURIComponent(locale)}&q=${encodeURIComponent(query || $('matter').value || '大湾区')}`);
  const payload = await response.json();
  if (gen !== questionGen) return;
  clear(root);
  if (payload.degradedMessage) root.append(el('p', { class: 'disclaimer' }, [payload.degradedMessage]));
  for (const item of payload.items || []) {
    root.append(el('a', { class: 'source', href: item.url, target: '_blank', rel: 'noopener noreferrer' }, [item.title]));
  }
}

async function ask(deep) {
  const question = $('ask-input').value.trim();
  const out = $('ask-out');
  clear(out);
  if (!question || !planId) return;
  const response = await fetch('/api/ask', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ planId, question, deep, locale }),
  });
  const payload = await response.json();
  if (!response.ok) {
    out.append(el('p', { class: 'banner error' }, [payload.message || t().need]));
    return;
  }
  if (payload.degradedMessage) out.append(el('p', { class: 'banner' }, [payload.degradedMessage]));
  if (payload.answer) out.append(el('p', { class: 'claim' }, [payload.answer]));
  for (const url of payload.citations || []) {
    out.append(el('a', { href: url, target: '_blank', rel: 'noopener noreferrer' }, [url]));
  }
}

$('go').addEventListener('click', submit);
$('save').addEventListener('click', saveLocal);
$('ask-go').addEventListener('click', () => ask(false));
$('ask-deep').addEventListener('click', () => ask(true));
$('matter').addEventListener('keydown', (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') submit();
});

renderChrome();
renderSaved();
loadHot();
loadQuestions('大湾区');
