const L = (hans, hant, en) => ({ 'zh-Hans': hans, 'zh-Hant': hant, en });

export const PAGES = {
  immd: {
    url: 'https://www.immd.gov.hk/eng/services/index.html',
    title: 'Visas / Entry Permits | Immigration Department',
    host: 'www.immd.gov.hk',
    kind: 'official',
  },
  residents: {
    url: 'https://www.gov.hk/en/residents/',
    title: 'GovHK: Residents',
    host: 'www.gov.hk',
    kind: 'official',
  },
  passport: {
    url: 'https://www.gov.hk/en/residents/immigration/traveldoc/hksarpassport/index.htm',
    title: 'Application for HKSAR Passport',
    host: 'www.gov.hk',
    kind: 'official',
  },
  salaries: {
    url: 'https://www.gov.hk/en/residents/taxes/salaries/index.htm',
    title: 'GovHK: Salaries Tax & Personal Assessment',
    host: 'www.gov.hk',
    kind: 'official',
  },
  ird: {
    url: 'https://www.ird.gov.hk/eng/tax/ind_sal.htm',
    title: 'IRD: Salaries Tax — What you need to know as an Employee',
    host: 'www.ird.gov.hk',
    kind: 'official',
  },
  hkma: {
    url: 'https://www.hkma.gov.hk/eng/smart-consumers/account-opening/',
    title: 'HKMA: Account Opening and Maintenance',
    host: 'www.hkma.gov.hk',
    kind: 'official',
  },
  td: {
    url: 'https://www.td.gov.hk/en/public_services/licences_and_permits/vehicle_first_registration/index.html',
    title: 'Transport Department — Vehicle First Registration',
    host: 'www.td.gov.hk',
    kind: 'official',
  },
  gd: {
    url: 'https://www.gd.gov.cn/',
    title: '广东省人民政府门户网站',
    host: 'www.gd.gov.cn',
    kind: 'official',
  },
  gdzwfw: {
    url: 'https://www.gdzwfw.gov.cn/portal/index',
    title: '广东政务服务网',
    host: 'www.gdzwfw.gov.cn',
    kind: 'official',
  },
  sz: {
    url: 'https://www.sz.gov.cn/',
    title: '深圳市人民政府',
    host: 'www.sz.gov.cn',
    kind: 'official',
  },
  mo: {
    url: 'https://www.gov.mo/zh-hant/',
    title: '澳门特别行政区政府入口网站',
    host: 'www.gov.mo',
    kind: 'official',
  },
  dsi: {
    url: 'https://www.dsi.gov.mo/',
    title: '身份证明局',
    host: 'www.dsi.gov.mo',
    kind: 'official',
  },
  dsat: {
    url: 'https://www.dsat.gov.mo/en/home.html',
    title: '交通事务局 DSAT',
    host: 'www.dsat.gov.mo',
    kind: 'official',
  },
  nia: {
    url: 'https://www.nia.gov.cn/',
    title: '国家移民管理局',
    host: 'www.nia.gov.cn',
    kind: 'official',
  },
};

function zhihu(query, title) {
  const url = `https://www.zhihu.com/search?type=content&q=${encodeURIComponent(query)}`;
  return {
    url,
    title,
    host: 'www.zhihu.com',
    kind: 'zhihu',
    snippet: '',
  };
}

function claim(text, page) {
  return { text, sourceUrl: page.url };
}

function step(title, claims, materials = []) {
  return { title, claims, materials, cost: null, time: null };
}

function pack(id, keywords, identities, title, pages, steps, conflicts, subquestions) {
  const sources = pages.map((page) => ({ ...page, snippet: page.snippet || page.title }));
  return { id, keywords, identities, title, sources, steps, conflicts, subquestions };
}

const Z_PERMIT = zhihu('港澳居民来往内地通行证', '知乎搜索：港澳居民来往内地通行证');
const Z_BANK = zhihu('香港居民 内地 银行开户', '知乎搜索：香港居民内地银行开户');
const Z_SCHOOL = zhihu('跨境学童 入学', '知乎搜索：跨境学童入学');
const Z_DRIVE = zhihu('港车北上 驾照', '知乎搜索：港车北上');
const Z_COMMUTE = zhihu('深港口岸 通勤', '知乎搜索：深港口岸通勤');
const Z_TAX = zhihu('香港薪俸税 内地工作', '知乎搜索：跨境工作与薪俸税');
const Z_MARRY = zhihu('内地 结婚登记 港澳居民', '知乎搜索：港澳居民结婚登记');
const Z_SOCIAL = zhihu('港澳居民 深圳 社保', '知乎搜索：港澳居民深圳社保');
const Z_COMPANY = zhihu('前海 注册公司 香港', '知乎搜索：前海注册公司');
const Z_MEDICAL = zhihu('港澳居民 深圳 就医', '知乎搜索：港澳居民深圳就医');

const noteZhihu = L(
  '知乎搜索页汇集居民讨论。示例模式不引用编造的帖子原文，帖子也不能代替受理机关页面。',
  '知乎搜尋頁匯集居民討論。示例模式不引用編造的帖文原文，帖文也不能代替受理機關頁面。',
  'The Zhihu search page collects resident discussions. Sample mode does not invent post quotes, and a post does not replace the office page.',
);

export const FIXTURES = [
  pack(
    'home-return-permit',
    ['回乡证', '回鄉證', '通行证', '通行證', '签注', '簽注', '来往内地', '來往內地', 'home return', 'mainland travel permit'],
    ['hk-resident', 'mo-resident', 'cross-border-family'],
    L('先分清通行证由谁公布', '先分清通行證由誰公布', 'Separate the permit desks before you queue'),
    [PAGES.nia, PAGES.immd, PAGES.gdzwfw, Z_PERMIT],
    [
      step(
        L('看内地出入境的公开入口', '看內地出入境的公開入口', 'Start at the mainland exit-entry site'),
        [claim(L(
          '国家移民管理局网站是内地出入境政策的公开入口，通行证和签注的现行规则以这里和受理机关页面为准。',
          '國家移民管理局網站是內地出入境政策的公開入口，通行證和簽注的現行規則以這裡和受理機關頁面為準。',
          'The National Immigration Administration site is the public entrance for mainland exit-entry policy. Current permit and endorsement rules belong there and on the accepting office page.',
        ), PAGES.nia)],
      ),
      step(
        L('不要把香港入境处目录当成内地证件', '不要把香港入境處目錄當成內地證件', 'Do not treat the Hong Kong visa catalogue as the mainland permit'),
        [claim(L(
          '香港入境事务处公布的是签证与入境许可服务目录，它不是港澳居民来往内地通行证的发证机关。',
          '香港入境事務處公布的是簽證與入境許可服務目錄，它不是港澳居民來往內地通行證的發證機關。',
          'Hong Kong Immigration publishes a visa and entry-permit catalogue. It is not the issuer of the Mainland Travel Permit for Hong Kong and Macao residents.',
        ), PAGES.immd)],
      ),
      step(
        L('到广东政务网找网上办事入口', '到廣東政務網找網上辦事入口', 'Look up the Guangdong service portal'),
        [claim(L(
          '广东政务服务网是广东省网上办事入口，能否在线办理要在该站按事项检索，不要凭记忆填材料。',
          '廣東政務服務網是廣東省網上辦事入口，能否在線辦理要在該站按事項檢索，不要憑記憶填材料。',
          'The Guangdong government service portal is the provincial online desk. Search the matter there instead of relying on a remembered document list.',
        ), PAGES.gdzwfw)],
        [claim(L('材料清单以该办事页面当场列出的为准。', '材料清單以該辦事頁面當場列出的為準。', 'Use the document list printed on that service page.'), PAGES.gdzwfw)],
      ),
      step(
        L('用知乎看居民怎么描述，再回去对官网', '用知乎看居民怎麼描述，再回去對官網', 'Read resident discussions, then return to the office page'),
        [claim(noteZhihu, Z_PERMIT)],
      ),
    ],
    [{
      topic: L('发证机关不同', '發證機關不同', 'Different issuers'),
      note: L(
        '移民管理局和香港入境处各管一摊，不能把一边的页面套到另一边的证件上。',
        '移民管理局和香港入境處各管一攤，不能把一邊的頁面套到另一邊的證件上。',
        'The immigration administration and Hong Kong Immigration cover different documents.',
      ),
      positions: [
        claim(L('内地出入境公开入口在国家移民管理局。', '內地出入境公開入口在國家移民管理局。', 'The mainland exit-entry entrance is the National Immigration Administration.'), PAGES.nia),
        claim(L('香港入境事务处公布的是本港签证与入境许可目录。', '香港入境事務處公布的是本港簽證與入境許可目錄。', 'Hong Kong Immigration publishes the local visa and entry-permit catalogue.'), PAGES.immd),
      ],
    }],
    L(
      [
        { question: '港澳居民来往内地通行证的公开政策入口在哪里', keywords: ['通行证', '国家移民管理局'] },
        { question: '香港入境事务处的服务目录是否受理这种通行证', keywords: ['入境事务处', '签证'] },
        { question: '广东政务服务网有没有这项网上办事入口', keywords: ['广东政务服务网', '签注'] },
        { question: '知乎上居民如何描述续签，哪些说法和官网不一致', keywords: ['回乡证', '续签'] },
      ],
      [
        { question: '港澳居民來往內地通行證的公開政策入口在哪裡', keywords: ['通行證', '國家移民管理局'] },
        { question: '香港入境事務處的服務目錄是否受理這種通行證', keywords: ['入境事務處', '簽證'] },
        { question: '廣東政務服務網有沒有這項網上辦事入口', keywords: ['廣東政務服務網', '簽注'] },
        { question: '知乎上居民如何描述續簽，哪些說法和官網不一致', keywords: ['回鄉證', '續簽'] },
      ],
      [
        { question: 'Where is the public policy entrance for the mainland travel permit', keywords: ['travel permit', 'immigration'] },
        { question: 'Does the Hong Kong Immigration catalogue issue this permit', keywords: ['Immigration Department', 'visa'] },
        { question: 'Does the Guangdong service portal list an online counter', keywords: ['Guangdong', 'endorsement'] },
        { question: 'How do Zhihu residents describe renewal, and where do they disagree with offices', keywords: ['permit', 'renewal'] },
      ],
    ),
  ),
  pack(
    'bank-account',
    ['开户', '開戶', '银行账户', '銀行帳戶', 'account opening', 'bank account', '开银行'],
    ['hk-resident', 'sz-worker', 'mo-resident'],
    L('开户先读金管局的消费者说明', '開戶先讀金管局的消費者說明', 'Read the HKMA account-opening note first'),
    [PAGES.hkma, PAGES.residents, PAGES.sz, Z_BANK],
    [
      step(
        L('先读香港金管局的开户说明', '先讀香港金管局的開戶說明', 'Read the HKMA account-opening page'),
        [claim(L(
          '香港金融管理局公布了开户与账户维持的消费者说明，香港银行账户的公开说明以该页为入口。',
          '香港金融管理局公布了開戶與賬戶維持的消費者說明，香港銀行賬戶的公開說明以該頁為入口。',
          'The Hong Kong Monetary Authority publishes consumer guidance on account opening and maintenance. Use that page as the entrance for Hong Kong bank accounts.',
        ), PAGES.hkma)],
      ),
      step(
        L('深圳的本地安排看市政府入口', '深圳的本地安排看市政府入口', 'Use the Shenzhen government site for local arrangements'),
        [claim(L(
          '深圳市政府门户是深圳本地政务信息的公开入口，内地账户或在深办事不要只凭香港页面推断。',
          '深圳市政府門戶是深圳本地政務信息的公開入口，內地賬戶或在深辦事不要只憑香港頁面推斷。',
          'The Shenzhen government portal is the public entrance for Shenzhen civic information. Do not infer a mainland account from a Hong Kong page alone.',
        ), PAGES.sz)],
      ),
      step(
        L('居民索引和知乎讨论分开看', '居民索引和知乎討論分開看', 'Keep the resident index and Zhihu separate'),
        [
          claim(L('GovHK 居民栏目是香港政府服务索引，不是某一家银行的开户表。', 'GovHK 居民欄目是香港政府服務索引，不是某一家銀行的開戶表。', 'GovHK Residents is an index of Hong Kong government services, not one bank’s application form.'), PAGES.residents),
          claim(noteZhihu, Z_BANK),
        ],
      ),
    ],
    [],
    L(
      [
        { question: '香港银行开户的监管消费者说明在哪一页', keywords: ['金管局', '开户'] },
        { question: '深圳市政府门户是否发布本地办事信息', keywords: ['深圳', '开户'] },
        { question: '知乎居民如何描述跨境开户被拒', keywords: ['香港居民', '银行'] },
      ],
      [
        { question: '香港銀行開戶的監管消費者說明在哪一頁', keywords: ['金管局', '開戶'] },
        { question: '深圳市政府門戶是否發布本地辦事信息', keywords: ['深圳', '開戶'] },
        { question: '知乎居民如何描述跨境開戶被拒', keywords: ['香港居民', '銀行'] },
      ],
      [
        { question: 'Which regulator page explains Hong Kong account opening', keywords: ['HKMA', 'account'] },
        { question: 'Where does Shenzhen publish local civic information', keywords: ['Shenzhen', 'bank'] },
        { question: 'How do Zhihu residents describe cross-border account rejection', keywords: ['account', 'Hong Kong'] },
      ],
    ),
  ),
  pack(
    'school',
    ['入学', '入學', '就读', '就讀', 'school enrollment', '学位', '學位', '跨境学童', '跨境學童'],
    ['gd-student', 'cross-border-family', 'sz-worker'],
    L('入学先找广东和深圳的政务入口', '入學先找廣東和深圳的政務入口', 'Find the Guangdong and Shenzhen desks for school places'),
    [PAGES.gdzwfw, PAGES.gd, PAGES.sz, Z_SCHOOL],
    [
      step(
        L('在广东政务服务网检索入学事项', '在廣東政務服務網檢索入學事項', 'Search the provincial service portal'),
        [claim(L(
          '广东政务服务网提供省级网上办事入口，入学或学籍事项应在站内检索，而不是沿用另一城市的清单。',
          '廣東政務服務網提供省級網上辦事入口，入學或學籍事項應在站內檢索，而不是沿用另一城市的清單。',
          'The Guangdong service portal is the provincial online desk. Search the school-place matter there instead of reusing another city’s checklist.',
        ), PAGES.gdzwfw)],
      ),
      step(
        L('对照省政府和深圳市政府的公开信息', '對照省政府和深圳市政府的公開信息', 'Cross-check the provincial and Shenzhen sites'),
        [
          claim(L('广东省人民政府门户发布省级政务信息。', '廣東省人民政府門戶發布省級政務信息。', 'The Guangdong provincial government site publishes provincial notices.'), PAGES.gd),
          claim(L('深圳市政府门户发布深圳本地政务信息，和全省入口不是同一页。', '深圳市政府門戶發布深圳本地政務信息，和全省入口不是同一頁。', 'The Shenzhen government site publishes Shenzhen notices and is not the same page as the provincial portal.'), PAGES.sz),
        ],
      ),
      step(L('居民经历只作对照', '居民經歷只作對照', 'Use resident stories only as a cross-check'), [claim(noteZhihu, Z_SCHOOL)]),
    ],
    [{
      topic: L('省与市入口不同', '省與市入口不同', 'Province and city differ'),
      note: L('省级门户和深圳门户都要打开，规则可能不是同一份。', '省級門戶和深圳門戶都要打開，規則可能不是同一份。', 'Open both the provincial and Shenzhen sites. The rules may differ.'),
      positions: [
        claim(L('省级政务信息看广东省人民政府门户。', '省級政務信息看廣東省人民政府門戶。', 'Provincial notices are on the Guangdong government site.'), PAGES.gd),
        claim(L('深圳本地信息看深圳市政府门户。', '深圳本地信息看深圳市政府門戶。', 'Shenzhen notices are on the Shenzhen government site.'), PAGES.sz),
      ],
    }],
    L(
      [
        { question: '广东政务服务网如何检索入学或学籍', keywords: ['入学', '广东政务'] },
        { question: '深圳市政府门户是否另有本地入学安排', keywords: ['深圳', '入学'] },
        { question: '知乎如何描述跨境学童的实际材料', keywords: ['跨境学童'] },
      ],
      [
        { question: '廣東政務服務網如何檢索入學或學籍', keywords: ['入學', '廣東政務'] },
        { question: '深圳市政府門戶是否另有本地入學安排', keywords: ['深圳', '入學'] },
        { question: '知乎如何描述跨境學童的實際材料', keywords: ['跨境學童'] },
      ],
      [
        { question: 'How to search school enrolment on the Guangdong service portal', keywords: ['school', 'Guangdong'] },
        { question: 'Does Shenzhen publish a separate local arrangement', keywords: ['Shenzhen', 'school'] },
        { question: 'How Zhihu describes cross-border student paperwork', keywords: ['cross-border', 'student'] },
      ],
    ),
  ),
  pack(
    'driving',
    ['驾照', '駕照', '驾车', '駕車', '北上', 'vehicle registration', 'vehicle', '车牌', '車牌', '港车', '港車', '运输署', '運輸署', 'dsat', 'transport department'],
    ['hk-resident', 'mo-resident'],
    L('三地车辆页面不能混用', '三地車輛頁面不能混用', 'Do not mix the three vehicle desks'),
    [PAGES.td, PAGES.dsat, PAGES.gdzwfw, Z_DRIVE],
    [
      step(
        L('香港车辆登记看运输署', '香港車輛登記看運輸署', 'Hong Kong registration is the Transport Department'),
        [claim(L(
          '香港运输署公布车辆首次登记的公开说明，香港牌照手续以该页为入口。',
          '香港運輸署公布車輛首次登記的公開說明，香港牌照手續以該頁為入口。',
          'The Hong Kong Transport Department publishes vehicle first-registration guidance. That page is the entrance for Hong Kong licensing.',
        ), PAGES.td)],
      ),
      step(
        L('澳门交通看交通事务局', '澳門交通看交通事務局', 'Macao traffic is DSAT'),
        [claim(L(
          '澳门交通事务局是澳门交通事务的公开入口，不能用香港运输署的页面代替。',
          '澳門交通事務局是澳門交通事務的公開入口，不能用香港運輸署的頁面代替。',
          'Macao DSAT is the public entrance for Macao traffic matters. The Hong Kong Transport Department page does not replace it.',
        ), PAGES.dsat)],
      ),
      step(
        L('进入广东后的办事看广东政务网', '進入廣東後的辦事看廣東政務網', 'After you enter Guangdong, use the provincial portal'),
        [claim(L(
          '广东政务服务网是进入广东之后检索相关网上事项的入口。',
          '廣東政務服務網是進入廣東之後檢索相關網上事項的入口。',
          'The Guangdong service portal is where you search related online matters after the Guangdong side is involved.',
        ), PAGES.gdzwfw)],
      ),
      step(L('北上经历回到知乎搜索', '北上經歷回到知乎搜尋', 'Northbound stories stay on Zhihu search'), [claim(noteZhihu, Z_DRIVE)]),
    ],
    [{
      topic: L('牌照属地不同', '牌照屬地不同', 'Licences belong to different places'),
      note: L('运输署、交通事务局和广东政务网各管一地。', '運輸署、交通事務局和廣東政務網各管一地。', 'Transport Department, DSAT, and the Guangdong portal each cover their own place.'),
      positions: [
        claim(L('香港车辆首次登记说明在运输署。', '香港車輛首次登記說明在運輸署。', 'Hong Kong first registration is explained by the Transport Department.'), PAGES.td),
        claim(L('澳门交通事务入口在交通事务局。', '澳門交通事務入口在交通事務局。', 'Macao traffic matters start at DSAT.'), PAGES.dsat),
      ],
    }],
    L(
      [
        { question: '香港车辆首次登记由哪个部门公布', keywords: ['运输署', '登记'] },
        { question: '澳门驾车或交通事项的公开入口是哪一页', keywords: ['交通事务局'] },
        { question: '广东政务服务网能否检索北上相关事项', keywords: ['港车北上', '广东'] },
        { question: '知乎如何对照三地说法', keywords: ['北上', '驾照'] },
      ],
      [
        { question: '香港車輛首次登記由哪個部門公布', keywords: ['運輸署', '登記'] },
        { question: '澳門駕車或交通事項的公開入口是哪一頁', keywords: ['交通事務局'] },
        { question: '廣東政務服務網能否檢索北上相關事項', keywords: ['港車北上', '廣東'] },
        { question: '知乎如何對照三地說法', keywords: ['北上', '駕照'] },
      ],
      [
        { question: 'Which department publishes Hong Kong vehicle first registration', keywords: ['Transport Department'] },
        { question: 'Which page is the Macao traffic entrance', keywords: ['DSAT'] },
        { question: 'Can the Guangdong portal be searched for northbound driving', keywords: ['Guangdong', 'vehicle'] },
        { question: 'How Zhihu compares the three jurisdictions', keywords: ['driving', 'northbound'] },
      ],
    ),
  ),
  pack(
    'commute',
    ['通勤', '口岸', 'commute', '地铁', '地鐵', '公交', '過關', '过关'],
    ['cross-border-family', 'sz-worker', 'hk-resident'],
    L('通勤信息分口岸两边看', '通勤信息分口岸兩邊看', 'Read each side of the crossing separately'),
    [PAGES.residents, PAGES.sz, PAGES.td, Z_COMMUTE],
    [
      step(
        L('香港一侧从 GovHK 和运输署进入', '香港一側從 GovHK 和運輸署進入', 'On the Hong Kong side, start at GovHK and Transport Department'),
        [
          claim(L('GovHK 居民栏目汇总香港政府服务入口。', 'GovHK 居民欄目匯總香港政府服務入口。', 'GovHK Residents collects Hong Kong government service entrances.'), PAGES.residents),
          claim(L('运输署公布香港交通与车辆方面的公开服务。', '運輸署公布香港交通與車輛方面的公開服務。', 'The Transport Department publishes Hong Kong transport and vehicle services.'), PAGES.td),
        ],
      ),
      step(
        L('深圳一侧看市政府门户', '深圳一側看市政府門戶', 'On the Shenzhen side, use the city site'),
        [claim(L('深圳市政府门户发布深圳本地交通与政务信息。', '深圳市政府門戶發布深圳本地交通與政務信息。', 'The Shenzhen government site publishes local transport and civic information.'), PAGES.sz)],
      ),
      step(L('口岸当天的体验看知乎搜索', '口岸當天的體驗看知乎搜尋', 'Same-day crossing stories are on Zhihu search'), [claim(noteZhihu, Z_COMMUTE)]),
    ],
    [],
    L(
      [
        { question: '香港居民服务和交通部门的公开入口', keywords: ['GovHK', '运输署'] },
        { question: '深圳市政府门户里的本地交通信息', keywords: ['深圳', '口岸'] },
        { question: '知乎如何描述深港口岸通勤', keywords: ['通勤', '口岸'] },
      ],
      [
        { question: '香港居民服務和交通部門的公開入口', keywords: ['GovHK', '運輸署'] },
        { question: '深圳市政府門戶裡的本地交通信息', keywords: ['深圳', '口岸'] },
        { question: '知乎如何描述深港口岸通勤', keywords: ['通勤', '口岸'] },
      ],
      [
        { question: 'Where are the Hong Kong resident and transport entrances', keywords: ['GovHK', 'transport'] },
        { question: 'What Shenzhen publishes about local transport', keywords: ['Shenzhen', 'crossing'] },
        { question: 'How Zhihu describes the Shenzhen–Hong Kong commute', keywords: ['commute', 'border'] },
      ],
    ),
  ),
  pack(
    'tax',
    ['薪俸税', '薪俸稅', 'salaries tax', '报税', '報稅', '税务', '稅務'],
    ['hk-resident', 'sz-worker', 'company-admin'],
    L('薪俸税有两个香港入口', '薪俸稅有兩個香港入口', 'Salaries tax has two Hong Kong entrances'),
    [PAGES.ird, PAGES.salaries, PAGES.gd, Z_TAX],
    [
      step(
        L('雇员须知看税务局', '僱員須知看稅務局', 'Employees start at the Inland Revenue Department'),
        [claim(L(
          '香港税务局页面说明雇员需要知道的薪俸税事项，具体口径以该页为准。',
          '香港稅務局頁面說明僱員需要知道的薪俸稅事項，具體口徑以該頁為準。',
          'The Inland Revenue Department page explains what an employee needs to know about salaries tax. Follow that page.',
        ), PAGES.ird)],
      ),
      step(
        L('GovHK 是居民索引', 'GovHK 是居民索引', 'GovHK is the resident index'),
        [claim(L(
          'GovHK 也有薪俸税与个人入息课税栏目，它是居民办事索引，和税务局页面要一起看。',
          'GovHK 也有薪俸稅與個人入息課稅欄目，它是居民辦事索引，和稅務局頁面要一起看。',
          'GovHK also has a salaries tax and personal assessment section. It is a resident index and should be read with the Inland Revenue page.',
        ), PAGES.salaries)],
      ),
      step(
        L('内地税务安排不在香港这两页里', '內地稅務安排不在香港這兩頁裡', 'Mainland tax is not on those Hong Kong pages'),
        [claim(L(
          '广东省人民政府门户发布广东政务信息。人在内地工作的税务事项要另查广东入口，不能从薪俸税页面推导。',
          '廣東省人民政府門戶發布廣東政務信息。人在內地工作的稅務事項要另查廣東入口，不能從薪俸稅頁面推導。',
          'The Guangdong government site publishes Guangdong notices. Tax while working on the mainland needs that entrance, not a deduction from the salaries-tax page.',
        ), PAGES.gd)],
      ),
      step(L('跨境报税的个人经历', '跨境報稅的個人經歷', 'Personal cross-border filing stories'), [claim(noteZhihu, Z_TAX)]),
    ],
    [{
      topic: L('两个香港页面都要打开', '兩個香港頁面都要打開', 'Open both Hong Kong pages'),
      note: L('税务局页面和 GovHK 栏目都谈薪俸税，以税务局雇员须知为细口径。', '稅務局頁面和 GovHK 欄目都談薪俸稅，以稅務局僱員須知為細口徑。', 'Both the Inland Revenue page and GovHK discuss salaries tax. Use the department page for the finer wording.'),
      positions: [
        claim(L('雇员薪俸税须知在税务局网站。', '僱員薪俸稅須知在稅務局網站。', 'The employee salaries-tax note is on the Inland Revenue site.'), PAGES.ird),
        claim(L('GovHK 提供薪俸税居民栏目。', 'GovHK 提供薪俸稅居民欄目。', 'GovHK provides a resident salaries-tax section.'), PAGES.salaries),
      ],
    }],
    L(
      [
        { question: '香港薪俸税的雇员说明在税务局哪一页', keywords: ['薪俸税', '税务局'] },
        { question: 'GovHK 的薪俸税栏目和税务局页面有什么差别', keywords: ['GovHK', 'salaries tax'] },
        { question: '在广东工作的税务信息应该看哪个省级入口', keywords: ['广东', '税务'] },
        { question: '知乎如何描述一边领薪一边报薪俸税', keywords: ['报税', '内地'] },
      ],
      [
        { question: '香港薪俸稅的僱員說明在稅務局哪一頁', keywords: ['薪俸稅', '稅務局'] },
        { question: 'GovHK 的薪俸稅欄目和稅務局頁面有什麼差別', keywords: ['GovHK', 'salaries tax'] },
        { question: '在廣東工作的稅務信息應該看哪個省級入口', keywords: ['廣東', '稅務'] },
        { question: '知乎如何描述一邊領薪一邊報薪俸稅', keywords: ['報稅', '內地'] },
      ],
      [
        { question: 'Which Inland Revenue page explains salaries tax for employees', keywords: ['salaries tax'] },
        { question: 'How does the GovHK section differ from the department page', keywords: ['GovHK', 'tax'] },
        { question: 'Which Guangdong entrance covers tax while working there', keywords: ['Guangdong', 'tax'] },
        { question: 'How Zhihu describes filing salaries tax while paid across the boundary', keywords: ['tax', 'mainland'] },
      ],
    ),
  ),
  pack(
    'marriage',
    ['结婚', '結婚', 'marriage', '婚姻登记', '婚姻登記', '登记结婚'],
    ['cross-border-family', 'hk-resident', 'mo-resident', 'sz-worker'],
    L('结婚登记先分清登记地', '結婚登記先分清登記地', 'Name the place of registration first'),
    [PAGES.immd, PAGES.gdzwfw, PAGES.dsi, Z_MARRY],
    [
      step(
        L('在香港登记，看入境事务处的服务目录', '在香港登記，看入境事務處的服務目錄', 'Registering in Hong Kong starts at Immigration'),
        [claim(L(
          '香港入境事务处公布签证与入境相关服务目录。是否包含婚姻登记事项，要在该目录里核对，不要默认它受理内地登记。',
          '香港入境事務處公布簽證與入境相關服務目錄。是否包含婚姻登記事項，要在該目錄裡核對，不要默認它受理內地登記。',
          'Hong Kong Immigration publishes the visa and entry service catalogue. Check that catalogue before assuming it accepts a mainland marriage registration.',
        ), PAGES.immd)],
      ),
      step(
        L('在广东登记，检索广东政务服务网', '在廣東登記，檢索廣東政務服務網', 'Registering in Guangdong means the provincial portal'),
        [claim(L(
          '广东政务服务网可以按事项检索婚姻登记一类网上入口，材料以检索结果页面为准。',
          '廣東政務服務網可以按事項檢索婚姻登記一類網上入口，材料以檢索結果頁面為準。',
          'The Guangdong service portal can be searched for a marriage-registration counter. The result page is the document list.',
        ), PAGES.gdzwfw)],
      ),
      step(
        L('澳门居民的身份文件看身份证明局', '澳門居民的身份文件看身份證明局', 'Macao identity documents start at DSI'),
        [claim(L(
          '澳门身份证明局公布澳门居民身份证明服务，身份文件的办理入口在这里，而不是在香港或广东的页面上。',
          '澳門身份證明局公布澳門居民身份證明服務，身份文件的辦理入口在這裡，而不是在香港或廣東的頁面上。',
          'Macao DSI publishes identity-document services. That is the entrance for Macao identity papers, not a Hong Kong or Guangdong page.',
        ), PAGES.dsi)],
      ),
      step(L('居民怎么描述现场', '居民怎麼描述現場', 'How residents describe the counter'), [claim(noteZhihu, Z_MARRY)]),
    ],
    [],
    L(
      [
        { question: '香港入境事务处服务目录是否列出婚姻相关服务', keywords: ['婚姻', '入境处'] },
        { question: '广东政务服务网如何检索婚姻登记', keywords: ['婚姻登记', '广东'] },
        { question: '澳门身份证明文件的公开入口', keywords: ['身份证明局'] },
        { question: '知乎如何描述港澳居民在内地登记', keywords: ['结婚', '港澳'] },
      ],
      [
        { question: '香港入境事務處服務目錄是否列出婚姻相關服務', keywords: ['婚姻', '入境處'] },
        { question: '廣東政務服務網如何檢索婚姻登記', keywords: ['婚姻登記', '廣東'] },
        { question: '澳門身份證明文件的公開入口', keywords: ['身份證明局'] },
        { question: '知乎如何描述港澳居民在內地登記', keywords: ['結婚', '港澳'] },
      ],
      [
        { question: 'Does the Hong Kong Immigration catalogue list marriage services', keywords: ['marriage', 'immigration'] },
        { question: 'How to search marriage registration on the Guangdong portal', keywords: ['marriage', 'Guangdong'] },
        { question: 'Where Macao identity documents are published', keywords: ['DSI'] },
        { question: 'How Zhihu describes Hong Kong and Macao residents registering on the mainland', keywords: ['marriage'] },
      ],
    ),
  ),
  pack(
    'social-insurance',
    ['社保', '公积金', '公積金', 'social insurance', '医保', '醫保'],
    ['sz-worker', 'hk-resident', 'mo-resident'],
    L('社保看参保地的政务入口', '社保看參保地的政務入口', 'Social insurance follows the place you are insured'),
    [PAGES.sz, PAGES.gdzwfw, PAGES.residents, Z_SOCIAL],
    [
      step(
        L('在深圳参保，打开深圳市政府门户', '在深圳參保，打開深圳市政府門戶', 'If the cover is in Shenzhen, open the city site'),
        [claim(L(
          '深圳市政府门户是深圳社保、公积金一类本地事项的公开信息入口。',
          '深圳市政府門戶是深圳社保、公積金一類本地事項的公開信息入口。',
          'The Shenzhen government site is the public entrance for local matters such as social insurance and housing funds.',
        ), PAGES.sz)],
      ),
      step(
        L('全省通办的线索看广东政务服务网', '全省通辦的線索看廣東政務服務網', 'Province-wide services are on the Guangdong portal'),
        [claim(L(
          '广东政务服务网提供省级事项检索。是否通办，以该站事项页为准。',
          '廣東政務服務網提供省級事項檢索。是否通辦，以該站事項頁為準。',
          'The Guangdong service portal is where you search provincial matters. Whether a service is available online is decided on that matter page.',
        ), PAGES.gdzwfw)],
      ),
      step(
        L('香港强积金或劳工保障不在深圳页面', '香港強積金或勞工保障不在深圳頁面', 'Hong Kong schemes are not on the Shenzhen page'),
        [claim(L(
          'GovHK 居民栏目索引香港政府服务。香港的保障计划要在这里另找，不能写成深圳社保的一种。',
          'GovHK 居民欄目索引香港政府服務。香港的保障計劃要在這裡另找，不能寫成深圳社保的一種。',
          'GovHK Residents indexes Hong Kong government services. Hong Kong schemes have to be found there, and are not a kind of Shenzhen social insurance.',
        ), PAGES.residents)],
      ),
      step(L('知乎上的参保经历', '知乎上的參保經歷', 'Insurance stories on Zhihu'), [claim(noteZhihu, Z_SOCIAL)]),
    ],
    [],
    L(
      [
        { question: '深圳社保或公积金的市政府入口', keywords: ['深圳', '社保'] },
        { question: '广东政务服务网能否检索社保事项', keywords: ['公积金', '广东政务'] },
        { question: '香港服务索引和内地社保如何区分', keywords: ['GovHK', '社保'] },
        { question: '知乎如何描述港澳居民在深圳参保', keywords: ['社保', '港澳'] },
      ],
      [
        { question: '深圳社保或公積金的市政府入口', keywords: ['深圳', '社保'] },
        { question: '廣東政務服務網能否檢索社保事項', keywords: ['公積金', '廣東政務'] },
        { question: '香港服務索引和內地社保如何區分', keywords: ['GovHK', '社保'] },
        { question: '知乎如何描述港澳居民在深圳參保', keywords: ['社保', '港澳'] },
      ],
      [
        { question: 'Where Shenzhen publishes social insurance and housing-fund information', keywords: ['Shenzhen', 'insurance'] },
        { question: 'Can the Guangdong portal search those matters', keywords: ['Guangdong', 'fund'] },
        { question: 'How to keep Hong Kong schemes separate from mainland insurance', keywords: ['GovHK'] },
        { question: 'How Zhihu describes Hong Kong and Macao residents joining Shenzhen insurance', keywords: ['insurance'] },
      ],
    ),
  ),
  pack(
    'company',
    ['前海', '注册公司', '註冊公司', 'company registration', '商事', '开公司', '開公司'],
    ['company-admin', 'hk-resident', 'sz-worker'],
    L('注册公司先分香港公司和前海主体', '註冊公司先分香港公司和前海主體', 'Separate a Hong Kong company from a Qianhai entity'),
    [PAGES.gdzwfw, PAGES.sz, PAGES.residents, Z_COMPANY],
    [
      step(
        L('广东的商事登记检索政务服务网', '廣東的商事登記檢索政務服務網', 'Search Guangdong registration on the service portal'),
        [claim(L(
          '广东政务服务网是检索广东商事与企业开办事项的网上入口。',
          '廣東政務服務網是檢索廣東商事與企業開辦事項的網上入口。',
          'The Guangdong service portal is the online entrance for searching Guangdong business registration.',
        ), PAGES.gdzwfw)],
      ),
      step(
        L('前海属于深圳的公开信息看市政府', '前海屬於深圳的公開信息看市政府', 'Qianhai notices that Shenzhen publishes are on the city site'),
        [claim(L(
          '深圳市政府门户发布深圳（含前海相关本地信息）的政务公开入口。具体园区政策以该站检索到的页面为准。',
          '深圳市政府門戶發布深圳（含前海相關本地信息）的政務公開入口。具體園區政策以該站檢索到的頁面為準。',
          'The Shenzhen government site is the public entrance for Shenzhen notices, including local Qianhai information you can search there.',
        ), PAGES.sz)],
      ),
      step(
        L('香港公司的政府索引在 GovHK', '香港公司的政府索引在 GovHK', 'A Hong Kong company index lives on GovHK'),
        [claim(L(
          'GovHK 居民栏目是香港政府服务索引。香港公司与内地主体不是同一个登记机关。',
          'GovHK 居民欄目是香港政府服務索引。香港公司與內地主體不是同一個登記機關。',
          'GovHK Residents indexes Hong Kong government services. A Hong Kong company and a mainland entity are not filed at the same registry.',
        ), PAGES.residents)],
      ),
      step(L('创业者的第一手说法', '創業者的第一手說法', 'Founders’ first-hand accounts'), [claim(noteZhihu, Z_COMPANY)]),
    ],
    [],
    L(
      [
        { question: '广东企业开办或商事登记的网上入口', keywords: ['注册公司', '广东政务'] },
        { question: '深圳市政府门户如何检索前海相关公开信息', keywords: ['前海', '深圳'] },
        { question: '香港公司服务索引和内地主体如何区分', keywords: ['GovHK', '公司'] },
        { question: '知乎如何描述香港人在前海开公司', keywords: ['前海', '香港'] },
      ],
      [
        { question: '廣東企業開辦或商事登記的網上入口', keywords: ['註冊公司', '廣東政務'] },
        { question: '深圳市政府門戶如何檢索前海相關公開信息', keywords: ['前海', '深圳'] },
        { question: '香港公司服務索引和內地主體如何區分', keywords: ['GovHK', '公司'] },
        { question: '知乎如何描述香港人在前海開公司', keywords: ['前海', '香港'] },
      ],
      [
        { question: 'Where to search Guangdong business registration online', keywords: ['company', 'Guangdong'] },
        { question: 'How the Shenzhen site surfaces Qianhai notices', keywords: ['Qianhai', 'Shenzhen'] },
        { question: 'How a Hong Kong company index differs from a mainland entity', keywords: ['GovHK', 'company'] },
        { question: 'How Zhihu describes Hong Kong founders incorporating in Qianhai', keywords: ['Qianhai'] },
      ],
    ),
  ),
  pack(
    'medical',
    ['就医', '就醫', '医院', '醫院', 'emergency', '急诊', '急診', '看病'],
    ['cross-border-family', 'hk-resident', 'mo-resident', 'sz-worker'],
    L('就医先确认你人在哪一侧', '就醫先確認你人在哪一側', 'Confirm which side of the boundary you are on'),
    [PAGES.sz, PAGES.gd, PAGES.residents, PAGES.mo, Z_MEDICAL],
    [
      step(
        L('人在深圳，看深圳市政府的公开信息', '人在深圳，看深圳市政府的公開信息', 'In Shenzhen, use the city government site'),
        [claim(L(
          '深圳市政府门户发布深圳本地公共服务信息，就医安排以该站和医院当时的页面为准。',
          '深圳市政府門戶發布深圳本地公共服務信息，就醫安排以該站和醫院當時的頁面為準。',
          'The Shenzhen government site publishes local public-service information. Care arrangements follow that site and the hospital page of the day.',
        ), PAGES.sz)],
      ),
      step(
        L('省级信息看广东省人民政府', '省級信息看廣東省人民政府', 'Provincial notices are on the Guangdong government site'),
        [claim(L('广东省人民政府门户发布省级政务与公共服务信息。', '廣東省人民政府門戶發布省級政務與公共服務信息。', 'The Guangdong government site publishes provincial civic and public-service information.'), PAGES.gd)],
      ),
      step(
        L('人在香港或澳门，分别看两边的政府入口', '人在香港或澳門，分別看兩邊的政府入口', 'In Hong Kong or Macao, use that government’s entrance'),
        [
          claim(L('GovHK 居民栏目是香港公共服务索引。', 'GovHK 居民欄目是香港公共服務索引。', 'GovHK Residents indexes Hong Kong public services.'), PAGES.residents),
          claim(L('澳门特别行政区政府入口网站是澳门政府服务的总入口。', '澳門特別行政區政府入口網站是澳門政府服務的總入口。', 'The Macao SAR government portal is the main entrance to Macao government services.'), PAGES.mo),
        ],
      ),
      step(L('急诊经历不要当成就医资格', '急診經歷不要當成就醫資格', 'An emergency story is not eligibility'), [claim(noteZhihu, Z_MEDICAL)]),
    ],
    [{
      topic: L('就医地决定入口', '就醫地決定入口', 'The place of care decides the desk'),
      note: L('深圳、香港、澳门各有自己的政府入口。', '深圳、香港、澳門各有自己的政府入口。', 'Shenzhen, Hong Kong, and Macao each have their own government entrance.'),
      positions: [
        claim(L('深圳本地公共信息在深圳市政府门户。', '深圳本地公共信息在深圳市政府門戶。', 'Shenzhen public information is on the Shenzhen government site.'), PAGES.sz),
        claim(L('香港公共服务索引在 GovHK。', '香港公共服務索引在 GovHK。', 'The Hong Kong public-service index is GovHK.'), PAGES.residents),
      ],
    }],
    L(
      [
        { question: '深圳就医相关公共信息的市政府入口', keywords: ['深圳', '就医'] },
        { question: '广东省人民政府门户发布哪些省级服务信息', keywords: ['广东', '医院'] },
        { question: '人在香港或澳门时分别看哪个政府入口', keywords: ['GovHK', '澳门'] },
        { question: '知乎如何描述港澳居民在深圳看病', keywords: ['就医', '港澳'] },
      ],
      [
        { question: '深圳就醫相關公共信息的市政府入口', keywords: ['深圳', '就醫'] },
        { question: '廣東省人民政府門戶發布哪些省級服務信息', keywords: ['廣東', '醫院'] },
        { question: '人在香港或澳門時分別看哪個政府入口', keywords: ['GovHK', '澳門'] },
        { question: '知乎如何描述港澳居民在深圳看病', keywords: ['就醫', '港澳'] },
      ],
      [
        { question: 'Where Shenzhen publishes public information about care', keywords: ['Shenzhen', 'hospital'] },
        { question: 'What the Guangdong government site publishes at provincial level', keywords: ['Guangdong'] },
        { question: 'Which entrance to use in Hong Kong versus Macao', keywords: ['GovHK', 'Macao'] },
        { question: 'How Zhihu describes Hong Kong and Macao residents seeking care in Shenzhen', keywords: ['hospital'] },
      ],
    ),
  ),
];

export const GENERIC = pack(
  'desks',
  [],
  [],
  L('先打开三地的政府入口', '先打開三地的政府入口', 'Open the three government entrances'),
  [PAGES.residents, PAGES.gd, PAGES.mo],
  [
    step(L('香港服务从 GovHK 居民栏目进入', '香港服務從 GovHK 居民欄目進入', 'Hong Kong services start at GovHK Residents'), [
      claim(L('GovHK 居民栏目是香港政府服务的总索引。', 'GovHK 居民欄目是香港政府服務的總索引。', 'GovHK Residents is the index of Hong Kong government services.'), PAGES.residents),
    ]),
    step(L('广东事项从省人民政府门户进入', '廣東事項從省人民政府門戶進入', 'Guangdong matters start at the provincial site'), [
      claim(L('广东省人民政府门户发布省级政务信息。', '廣東省人民政府門戶發布省級政務信息。', 'The Guangdong government site publishes provincial notices.'), PAGES.gd),
    ]),
    step(L('澳门事项从特区政府入口进入', '澳門事項從特區政府入口進入', 'Macao matters start at the SAR portal'), [
      claim(L('澳门特别行政区政府入口网站汇总澳门政府服务。', '澳門特別行政區政府入口網站匯總澳門政府服務。', 'The Macao SAR portal collects Macao government services.'), PAGES.mo),
    ]),
  ],
  [],
  L(
    [
      { question: '这件事在香港的政府服务索引里属于哪一类', keywords: ['GovHK'] },
      { question: '这件事在广东省人民政府门户能否检索到', keywords: ['广东'] },
      { question: '这件事在澳门政府入口是否另有页面', keywords: ['澳门'] },
    ],
    [
      { question: '這件事在香港的政府服務索引裡屬於哪一類', keywords: ['GovHK'] },
      { question: '這件事在廣東省人民政府門戶能否檢索到', keywords: ['廣東'] },
      { question: '這件事在澳門政府入口是否另有頁面', keywords: ['澳門'] },
    ],
    [
      { question: 'Which Hong Kong service index covers this matter', keywords: ['GovHK'] },
      { question: 'Can the Guangdong government site be searched for it', keywords: ['Guangdong'] },
      { question: 'Does the Macao government portal have a separate page', keywords: ['Macao'] },
    ],
  ),
);

export function textOf(value, locale) {
  if (value && typeof value === 'object' && (value['zh-Hans'] || value.en)) {
    return value[locale] || value['zh-Hans'];
  }
  return value;
}

export function localizeFixture(fixture, locale) {
  const mapNode = (node) => {
    if (Array.isArray(node)) return node.map(mapNode);
    if (node && typeof node === 'object') {
      if (node['zh-Hans'] && node.en && !node.url && !node.sourceUrl) return textOf(node, locale);
      const out = {};
      for (const [key, value] of Object.entries(node)) out[key] = mapNode(value);
      return out;
    }
    return node;
  };
  return mapNode(fixture);
}

export function matchFixture(identity, matter) {
  const hay = `${identity}\n${matter}`.toLowerCase();
  let best = null;
  let score = 0;
  for (const fixture of FIXTURES) {
    let next = 0;
    for (const keyword of fixture.keywords) {
      if (hay.includes(keyword.toLowerCase())) next += keyword.length;
    }
    if (next > score) {
      score = next;
      best = fixture;
    }
  }
  if (!best || score < 2) return { fixture: GENERIC, loose: true };
  return { fixture: best, loose: false };
}

export const HOT_BAY_SAMPLES = [
  {
    title: L('港澳居民来往内地通行证续办讨论', '港澳居民來往內地通行證續辦討論', 'Renewing a Hong Kong or Macao mainland travel permit'),
    url: Z_PERMIT.url,
    host: 'www.zhihu.com',
    kind: 'zhihu',
  },
  {
    title: L('港车北上的居民经验', '港車北上的居民經驗', 'Residents driving from Hong Kong into Guangdong'),
    url: Z_DRIVE.url,
    host: 'www.zhihu.com',
    kind: 'zhihu',
  },
  {
    title: L('在深圳工作的港澳居民如何问社保', '在深圳工作的港澳居民如何問社保', 'Hong Kong and Macao residents asking about Shenzhen social insurance'),
    url: Z_SOCIAL.url,
    host: 'www.zhihu.com',
    kind: 'zhihu',
  },
];
