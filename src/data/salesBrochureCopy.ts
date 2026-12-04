import type { Language } from '../i18n/translations';

export type BrochureDiff = { title: string; text: string };

export type SalesBrochureCopy = {
  reviewHint: string;
  printHint: string;
  documentKindOne: string;
  documentKindFull: string;
  trustLine: string;
  stats: { value: string; label: string }[];
  productsHeading: string;
  commercialTitle: string;
  opsTitle: string;
  commercial: BrochureDiff[];
  ops: BrochureDiff[];
  whyChooseTitle: string;
  whyChoose: BrochureDiff[];
  ctaTitle: string;
  ctaDemo: string;
  downloadOnePager: string;
  downloadFull: string;
  whyOpsTitle: string;
  whyOps: BrochureDiff[];
  apiNote: string;
  walkthroughTitle: string;
  walkShots: { title: string; text: string }[];
  specTitle: string;
  specHighlightsTitle: string;
  contactTitle: string;
  founderName: string;
};

const byLang: Record<Language, SalesBrochureCopy> = {
  en: {
    reviewHint: 'Preview',
    printHint: 'Print or Save as PDF (A4)',
    documentKindOne: 'One-pager',
    documentKindFull: 'Product brochure',
    trustLine: 'Since 1999 · 272 wholesale VoIP clients',
    stats: [
      { value: '1999', label: 'In production' },
      { value: '272', label: 'Wholesale VoIP clients' },
      { value: '4,000+', label: 'Channels per server' },
      { value: '800+', label: 'CPS' },
      { value: '24/7', label: 'NOC (EN, RU)' },
    ],
    productsHeading: 'Platform suite',
    whyChooseTitle: 'Why operators choose IXC',
    whyChoose: [
      {
        title: 'One platform, proven in production',
        text: 'Switching, billing, recording, and SMS on one stack — wholesale and retail — live since 1999 with 272 operators.',
      },
      {
        title: 'You run traffic, IXC runs the product',
        text: 'Web UI plus 24/7 NOC (EN, RU). IXC ships routing, report, and branding changes. You do not staff a switch development team.',
      },
      {
        title: 'More interconnects on the same payroll',
        text: 'AI + DealoAgent takes a manager from 5–10 accounts to 100+. IXC Club adds 3–5 curated leads a week, with no club fee.',
      },
      {
        title: 'Protect minutes and margin',
        text: 'Recording, FAS/voicemail detect, and live monitoring stop bad answers and weak routes before they burn money.',
      },
      {
        title: '4,000+ channels, then scale out',
        text: '4,000+ VoIP channels per server, CPS 800+, and horizontal scale when volume grows.',
      },
      {
        title: 'Plugs into OSS/BSS without a rewrite',
        text: 'JSON/REST API and Telegram so CRM, bots, and billing around IXC talk to the switch — you keep your existing tools.',
      },
    ],
    commercialTitle: 'What you get',
    opsTitle: 'Run it without a software team',
    commercial: [
      {
        title: 'AI + DealoAgent',
        text: 'Scale from 5–10 to 100+ accounts per manager on the same payroll.',
      },
      {
        title: 'IXC Club',
        text: '3–5 curated interconnection leads per week. No separate club fee.',
      },
      {
        title: 'IXC Recording',
        text: 'Call archive, FAS/voicemail detect, and AI analysis on the platform.',
      },
    ],
    ops: [
      {
        title: 'Quick customizations',
        text: 'Settings, reports, routing, and branding delivered by IXC — not a long client-side project.',
      },
      {
        title: 'No in-house developers',
        text: 'Web UI and 24/7 NOC. You do not hire a switch team to keep it running.',
      },
      {
        title: 'JSON / REST API',
        text: 'JSON API + Telegram; REST for OSS/BSS, CRM, and bots — without rewriting the switch.',
      },
    ],
    ctaTitle: 'Request a live demo',
    ctaDemo: 'Request demo',
    downloadOnePager: 'Download one-pager PDF',
    downloadFull: 'Download full brochure PDF',
    whyOpsTitle: 'Operate without hiring developers',
    whyOps: [
      {
        title: 'Quick client customizations',
        text: 'IXC configures routing, reports, and branding. You stay focused on traffic, not engineering tickets.',
      },
      {
        title: 'No in-house developers required',
        text: 'Operators run the stack from the web UI with 24/7 NOC (EN, RU). Day-two work is included in how we support the product.',
      },
    ],
    apiNote:
      'Most platform functions are available via JSON API, including Telegram bots. REST coverage fits OSS/BSS, CRM, and payment workflows.',
    walkthroughTitle: 'Platform walkthrough',
    walkShots: [
      {
        title: 'Routing Center',
        text: 'Destination, originator and terminator metrics on one live board.',
      },
      {
        title: 'Active Calls',
        text: 'Connected vs total calls on the main page, with switch status.',
      },
      {
        title: 'Call path',
        text: 'Routing history per CDR — attempts, IPs, prices and disconnect codes.',
      },
      {
        title: 'Destinations',
        text: 'Routing Center destination mix, originators, and next-try routes.',
      },
    ],
    specTitle: 'Technical specifications',
    specHighlightsTitle: 'Specification highlights',
    contactTitle: 'Talk to IXC',
    founderName: 'Oleksii Vinogradov',
  },
  ru: {
    reviewHint: 'Предпросмотр',
    printHint: 'Печать или Сохранить как PDF (A4)',
    documentKindOne: 'Одна страница',
    documentKindFull: 'Брошюра продукта',
    trustLine: 'С 1999 года · 272 оптовых VoIP-клиента',
    stats: [
      { value: '1999', label: 'В продакшене' },
      { value: '272', label: 'Оптовых VoIP-клиентов' },
      { value: '4 000+', label: 'Каналов на сервер' },
      { value: '800+', label: 'CPS' },
      { value: '24/7', label: 'NOC (EN, RU)' },
    ],
    productsHeading: 'Линейка платформы',
    whyChooseTitle: 'Почему операторы выбирают IXC',
    whyChoose: [
      {
        title: 'Одна платформа, проверенная в продакшене',
        text: 'Коммутация, биллинг, запись и SMS на одном стеке — опт и розница — с 1999 года, 272 оператора.',
      },
      {
        title: 'Вы ведёте трафик, IXC ведёт продукт',
        text: 'Веб-интерфейс и NOC 24/7 (EN, RU). Кастомизации маршрутизации, отчётов и бренда делает IXC. Команду разработчиков под свитч нанимать не нужно.',
      },
      {
        title: 'Больше интерконнектов при том же ФОТ',
        text: 'AI + DealoAgent: с 5–10 до 100+ аккаунтов на менеджера. IXC Club — 3–5 отобранных лидов в неделю, без платы за клуб.',
      },
      {
        title: 'Минуты и маржа под защитой',
        text: 'Recording, FAS/голосовая почта и мониторинг отсекают плохие ответы и слабые маршруты до сжигания денег.',
      },
      {
        title: '4 000+ каналов, дальше — масштаб',
        text: '4 000+ VoIP-каналов на сервер, CPS 800+ и горизонтальный рост при росте объёма.',
      },
      {
        title: 'Встраивается в OSS/BSS без переписывания',
        text: 'JSON/REST API и Telegram: CRM, боты и ваш биллинг говорят со свитчем — свои инструменты оставляете.',
      },
    ],
    commercialTitle: 'Что вы получаете',
    opsTitle: 'Без собственной команды разработчиков',
    commercial: [
      {
        title: 'AI + DealoAgent',
        text: 'Масштаб с 5–10 до 100+ аккаунтов на менеджера при том же ФОТ.',
      },
      {
        title: 'IXC Club',
        text: '3–5 отобранных лидов на интерконнект в неделю. Без отдельной платы за клуб.',
      },
      {
        title: 'IXC Recording',
        text: 'Архив звонков, FAS/голосовая почта и AI-анализ на платформе.',
      },
    ],
    ops: [
      {
        title: 'Быстрые кастомизации',
        text: 'Настройки, отчёты, маршрутизация и брендинг делает IXC — не долгий проект на вашей стороне.',
      },
      {
        title: 'Без своих разработчиков',
        text: 'Веб-интерфейс и NOC 24/7. Не нужно нанимать команду под свитч.',
      },
      {
        title: 'JSON / REST API',
        text: 'JSON API + Telegram; REST для OSS/BSS, CRM и ботов — без переписывания свитча.',
      },
    ],
    ctaTitle: 'Запросить живое демо',
    ctaDemo: 'Запросить демо',
    downloadOnePager: 'Скачать one-pager PDF',
    downloadFull: 'Скачать полную брошюру PDF',
    whyOpsTitle: 'Работа без найма разработчиков',
    whyOps: [
      {
        title: 'Быстрые кастомизации для клиентов',
        text: 'IXC настраивает маршрутизацию, отчёты и брендинг. Вы занимаетесь трафиком, а не тикетами в разработку.',
      },
      {
        title: 'Свои разработчики не нужны',
        text: 'Операторы работают из веб-интерфейса при NOC 24/7 (EN, RU). Сопровождение продукта включает day-two.',
      },
    ],
    apiNote:
      'Большинство функций платформы доступны через JSON API, включая Telegram-ботов. REST закрывает OSS/BSS, CRM и платёжные сценарии.',
    walkthroughTitle: 'Обзор платформы',
    walkShots: [
      {
        title: 'Routing Center',
        text: 'Метрики по destination, originator и terminator на одной живой доске.',
      },
      {
        title: 'Active Calls',
        text: 'Connected vs total на главной, плюс статус софтсвитчей.',
      },
      {
        title: 'Call path',
        text: 'История маршрутизации в CDR — попытки, IP, цены и коды разъединения.',
      },
      {
        title: 'Destinations',
        text: 'Микс направлений в Routing Center, originators и next-try маршруты.',
      },
    ],
    specTitle: 'Технические спецификации',
    specHighlightsTitle: 'Ключевые пункты спецификации',
    contactTitle: 'Связаться с IXC',
    founderName: 'Алексей Виноградов',
  },
  uk: {
    reviewHint: 'Перегляд',
    printHint: 'Друк або Зберегти як PDF (A4)',
    documentKindOne: 'Одна сторінка',
    documentKindFull: 'Брошура продукту',
    trustLine: 'З 1999 року · 272 оптові VoIP-клієнти',
    stats: [
      { value: '1999', label: 'У продакшені' },
      { value: '272', label: 'Оптових VoIP-клієнтів' },
      { value: '4 000+', label: 'Каналів на сервер' },
      { value: '800+', label: 'CPS' },
      { value: '24/7', label: 'NOC (EN, RU)' },
    ],
    productsHeading: 'Лінійка платформи',
    whyChooseTitle: 'Чому оператори обирають IXC',
    whyChoose: [
      {
        title: 'Одна платформа, перевірена в продакшені',
        text: 'Комутація, білінг, запис і SMS на одному стеку — опт і роздріб — з 1999 року, 272 оператори.',
      },
      {
        title: 'Ви ведете трафік, IXC веде продукт',
        text: 'Веб-інтерфейс і NOC 24/7 (EN, RU). Кастомізації маршрутизації, звітів і бренду робить IXC. Команду розробників під свіч наймати не треба.',
      },
      {
        title: 'Більше інтерконектів за той самий ФОП',
        text: 'AI + DealoAgent: з 5–10 до 100+ акаунтів на менеджера. IXC Club — 3–5 підібраних лідів на тиждень, без плати за клуб.',
      },
      {
        title: 'Хвилини й маржа під захистом',
        text: 'Recording, FAS/голосова пошта і моніторинг відсікають погані відповіді та слабкі маршрути до спалювання грошей.',
      },
      {
        title: '4 000+ каналів, далі — масштаб',
        text: '4 000+ VoIP-каналів на сервер, CPS 800+ і горизонтальне зростання при зростанні обсягу.',
      },
      {
        title: 'Вбудовується в OSS/BSS без переписування',
        text: 'JSON/REST API і Telegram: CRM, боти й ваш білінг говорять зі свічем — свої інструменти залишаєте.',
      },
    ],
    commercialTitle: 'Що ви отримуєте',
    opsTitle: 'Без власної команди розробників',
    commercial: [
      {
        title: 'AI + DealoAgent',
        text: 'Масштаб з 5–10 до 100+ акаунтів на менеджера за тим самим ФОП.',
      },
      {
        title: 'IXC Club',
        text: '3–5 підібраних лідів на інтерконект на тиждень. Без окремої плати за клуб.',
      },
      {
        title: 'IXC Recording',
        text: 'Архів дзвінків, FAS/голосову пошту та AI-аналіз на платформі.',
      },
    ],
    ops: [
      {
        title: 'Швидкі кастомізації',
        text: 'Налаштування, звіти, маршрутизацію та брендинг робить IXC — не довгий проєкт у вас.',
      },
      {
        title: 'Без своїх розробників',
        text: 'Веб-інтерфейс і NOC 24/7. Не треба наймати команду під свіч.',
      },
      {
        title: 'JSON / REST API',
        text: 'JSON API + Telegram; REST для OSS/BSS, CRM і ботів — без переписування свіча.',
      },
    ],
    ctaTitle: 'Запросити живе демо',
    ctaDemo: 'Запросити демо',
    downloadOnePager: 'Завантажити one-pager PDF',
    downloadFull: 'Завантажити повну брошуру PDF',
    whyOpsTitle: 'Робота без найму розробників',
    whyOps: [
      {
        title: 'Швидкі кастомізації для клієнтів',
        text: 'IXC налаштовує маршрутизацію, звіти та брендинг. Ви займаєтесь трафіком, а не тікетами в розробку.',
      },
      {
        title: 'Власні розробники не потрібні',
        text: 'Оператори працюють з веб-інтерфейсу при NOC 24/7 (EN, RU). Супровід продукту включає day-two.',
      },
    ],
    apiNote:
      'Більшість функцій платформи доступні через JSON API, включно з Telegram-ботами. REST закриває OSS/BSS, CRM і платіжні сценарії.',
    walkthroughTitle: 'Огляд платформи',
    walkShots: [
      {
        title: 'Routing Center',
        text: 'Метрики destination, originator і terminator на одній живій дошці.',
      },
      {
        title: 'Active Calls',
        text: 'Connected vs total на головній, плюс статус софтсвічів.',
      },
      {
        title: 'Call path',
        text: 'Історія маршрутизації в CDR — спроби, IP, ціни та коди роз’єднання.',
      },
      {
        title: 'Destinations',
        text: 'Мікс напрямків у Routing Center, originators і next-try маршрути.',
      },
    ],
    specTitle: 'Технічні специфікації',
    specHighlightsTitle: 'Ключові пункти специфікації',
    contactTitle: "Зв'язатися з IXC",
    founderName: 'Олексій Виноградов',
  },
  zh: {
    reviewHint: '预览',
    printHint: '打印或另存为 PDF（A4）',
    documentKindOne: '单页简介',
    documentKindFull: '产品手册',
    trustLine: '始于 1999 · 272 家批发 VoIP 客户',
    stats: [
      { value: '1999', label: '投产年份' },
      { value: '272', label: '批发 VoIP 客户' },
      { value: '4,000+', label: '每服务器信道' },
      { value: '800+', label: 'CPS' },
      { value: '24/7', label: 'NOC（英、俄）' },
    ],
    productsHeading: '平台产品',
    whyChooseTitle: '运营商为何选择 IXC',
    whyChoose: [
      {
        title: '一套平台，生产验证',
        text: '交换、计费、录音与短信同一栈——批发与零售——自 1999 年投产，272 家运营商在用。',
      },
      {
        title: '你管话务，IXC 管产品',
        text: 'Web 界面 + 24/7 NOC（英、俄）。路由、报表与品牌由 IXC 定制。不必为交换机组建研发团队。',
      },
      {
        title: '同样人力，更多互联',
        text: 'AI + DealoAgent：每位经理从 5–10 个账户到 100+。IXC Club 每周 3–5 个精选线索，无俱乐部费。',
      },
      {
        title: '守住分钟与毛利',
        text: '录音、FAS/语音信箱检测与实时监控，在烧钱之前拦住劣质应答和弱路由。',
      },
      {
        title: '4,000+ 信道，再横向扩展',
        text: '每服务器 4,000+ VoIP 信道，CPS 800+，量上来再水平扩展。',
      },
      {
        title: '接入 OSS/BSS，无需重写交换机',
        text: 'JSON/REST API 与 Telegram，让 CRM、机器人与现有计费对接 IXC——原有工具继续用。',
      },
    ],
    commercialTitle: '您将获得',
    opsTitle: '无需自建研发团队即可运营',
    commercial: [
      {
        title: 'AI + DealoAgent',
        text: '同一人力成本下，每位经理从 5–10 个账户扩展到 100+。',
      },
      {
        title: 'IXC Club',
        text: '每周 3–5 个精选互联线索。无额外俱乐部费用。',
      },
      {
        title: 'IXC Recording',
        text: '通话归档、FAS/语音信箱检测与平台内 AI 分析。',
      },
    ],
    ops: [
      {
        title: '快速定制',
        text: '设置、报表、路由与品牌由 IXC 交付，而非客户侧长项目。',
      },
      {
        title: '无需自有开发人员',
        text: 'Web 界面与 24/7 NOC。不必为交换机另雇研发团队。',
      },
      {
        title: 'JSON / REST API',
        text: 'JSON API + Telegram；REST 对接 OSS/BSS、CRM 与机器人——无需重写交换机。',
      },
    ],
    ctaTitle: '申请在线演示',
    ctaDemo: '申请演示',
    downloadOnePager: '下载单页 PDF',
    downloadFull: '下载完整手册 PDF',
    whyOpsTitle: '无需招聘开发人员即可运营',
    whyOps: [
      {
        title: '面向客户的快速定制',
        text: 'IXC 配置路由、报表与品牌。您专注话务，而不是研发工单。',
      },
      {
        title: '不需要自有开发人员',
        text: '运营商通过 Web 界面运行，并有 24/7 NOC（英、俄）。产品支持覆盖上线后运营。',
      },
    ],
    apiNote:
      '平台大部分功能可通过 JSON API 调用，包括 Telegram 机器人。REST 覆盖 OSS/BSS、CRM 与支付流程。',
    walkthroughTitle: '平台导览',
    walkShots: [
      {
        title: 'Routing Center',
        text: '目的地、发起方与落地方指标集中在一块实时看板。',
      },
      {
        title: 'Active Calls',
        text: '主页 Connected vs total，以及软交换状态。',
      },
      {
        title: 'Call path',
        text: 'CDR 路由历史：尝试、IP、价格与拆线码。',
      },
      {
        title: 'Destinations',
        text: 'Routing Center 目的地构成、发起方与 next-try 路由。',
      },
    ],
    specTitle: '技术规格',
    specHighlightsTitle: '规格要点',
    contactTitle: '联系 IXC',
    founderName: 'Oleksii Vinogradov',
  },
};

export function getSalesBrochureCopy(lang: Language): SalesBrochureCopy {
  return byLang[lang];
}

export function brochurePdfHref(kind: 'one-pager' | 'full', lang: Language): string {
  const base = import.meta.env.BASE_URL || '/';
  const prefix = base.endsWith('/') ? base : `${base}/`;
  return `${prefix}brochure/ixc-${kind}.${lang}.pdf`;
}
