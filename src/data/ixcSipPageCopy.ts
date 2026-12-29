import type { Language } from '../i18n/translations';

export interface IxcSipFaqItem {
  q: string;
  a: string;
}

export interface IxcSipPageCopy {
  subtitle: string;
  versionLabel: string;
  versionLoading: string;
  versionUnavailable: string;
  downloadTitle: string;
  downloadIntro: string;
  windows: string;
  windowsHint: string;
  macos: string;
  macosHint: string;
  macosSilicon: string;
  macosSiliconShort: string;
  macosIntel: string;
  macosIntelHint: string;
  macosIntelShort: string;
  linux: string;
  linuxHint: string;
  ios: string;
  android: string;
  androidHint: string;
  playStore: string;
  download: string;
  bannerLead: string;
  platformsNote: string;
  screensTitle: string;
  screensIntro: string;
  screensHint: string;
  screensDialer: string;
  screensContacts: string;
  screensPrev: string;
  screensNext: string;
  screensAlt: string;
  overviewTitle: string;
  overview: string[];
  startTitle: string;
  startSteps: string[];
  whyTitle: string;
  whyItems: string[];
  compatTitle: string;
  compatText: string;
  featuresTitle: string;
  features: string[];
  paidTitle: string;
  paidIntro: string;
  paidFeatures: string[];
  faqTitle: string;
  faq: IxcSipFaqItem[];
  specsTitle: string;
  changelogTitle: string;
  docsEnglishNote: string;
  docsLoading: string;
  docsPending: string;
  docsError: string;
  freeEdition: string;
}

const en: IxcSipPageCopy = {
  subtitle: 'Free desktop SIP softphone for Windows, macOS, and Linux',
  versionLabel: 'Current version',
  versionLoading: 'Checking published version…',
  versionUnavailable: 'Published version will appear here after the next ixcSIP release.',
  downloadTitle: 'Download ixcSIP',
  downloadIntro:
    'One click downloads the current installer for that system. The version number is read from the live release file, so this page stays in step with the latest publish.',
  windows: 'Windows',
  windowsHint: '64-bit installer',
  macos: 'macOS',
  macosHint: 'Apple Silicon DMG',
  macosSilicon: 'macOS Silicon',
  macosSiliconShort: 'Silicon',
  macosIntel: 'macOS Intel',
  macosIntelHint: 'Intel DMG',
  macosIntelShort: 'Intel',
  linux: 'Linux',
  linuxHint: 'x86_64 tarball',
  ios: 'iOS',
  android: 'Android',
  androidHint: 'Google Play',
  playStore: 'Google Play',
  download: 'Download',
  bannerLead: 'A SIP phone for everyday calling. Register to a PBX or SIP provider, or call by IP. Windows, macOS, and Android.',
  platformsNote: 'Windows 64-bit, macOS Apple Silicon, macOS Intel, Linux x86_64, and Android on Google Play.',
  screensTitle: 'Skins and screens',
  screensIntro: 'Windows and macOS builds with IXC Day, IXC Night, Heatwave, and Lilac Soda. Light and dark mode switch in the app.',
  screensHint: 'Scroll sideways to see every dialer and contacts screen.',
  screensDialer: 'Dialer',
  screensContacts: 'Contacts',
  screensPrev: 'Previous screenshots',
  screensNext: 'Next screenshots',
  screensAlt: 'ixcSIP screenshots on Windows and macOS showing IXC Day, IXC Night, Heatwave, and Lilac Soda skins',
  overviewTitle: 'A desktop phone for SIP calling',
  overview: [
    'ixcSIP is a desktop SIP softphone from IXC. Install it, add a SIP account or call by IP, and talk. It is a phone app for the computer — not a SIP server, registrar, or billing system.',
    'Connect to any SIP provider or PBX and place high-quality voice calls from the desktop. Use it in the office, at home, or on an operator workstation. The window is phone-shaped, so the dialer, incoming call, and in-call controls stay close at hand.',
    'ixcSIP works as a standalone softphone or as a SIP endpoint in a larger system, including IXC Softswitch. Register an account to a server, or call an IP address, domain, or SIP URI with no registrar.'
  ],
  startTitle: 'Start in a few steps',
  startSteps: [
    'Download the installer for Windows, macOS Silicon, macOS Intel, or Linux, or get Android from Google Play.',
    'Install and open ixcSIP.',
    'Add a SIP account: display name, username, domain, registrar, and password. Default transport is UDP; TCP is available.',
    'Or skip registration and call an IP address, domain, or SIP URI directly.',
    'Place a call from the dialer, answer or decline incoming calls, and use hold, transfer, and the DTMF keypad during the conversation.'
  ],
  whyTitle: 'Built for everyday SIP calling',
  whyItems: [
    'Works with standard SIP providers and PBX systems',
    'Desktop calling without a separate handset',
    'Direct IP and domain calls when you do not need a registrar',
    'In-app update when a newer published build is available',
    'Signed Windows installers and notarized macOS apps'
  ],
  compatTitle: 'Compatibility',
  compatText:
    'ixcSIP uses standard SIP. Point it at a hosted SIP provider, an office PBX, Asterisk-based systems, or IXC Softswitch. You need a SIP account or a reachable SIP URI.',
  featuresTitle: 'What this free desktop release includes',
  features: [
    'SIP accounts — add, edit, delete, and register to a PBX or SIP server',
    'IP and domain calls with no registrar',
    'Outgoing and incoming calls, with answer or decline',
    'In-call screen with the other party, call state, and duration timer',
    'Hold, transfer, mute, and DTMF keypad',
    'Contacts, call history, and simple statistics',
    'Codecs you can enable and reorder: Opus, G.722, PCMA, PCMU, GSM, iLBC, Speex, L16',
    'STUN on by default, optional ICE, public address in call setup',
    'Microphone and speaker levels, device choice, ringtone and ringback',
    'Skins: IXC Day, IXC Night, Heatwave, and Lilac Soda',
    'Light and dark mode, adjustable text size',
    'In-app update from the published ixc.ua release',
    'When the softphone connects to IXC Softswitch: one API key to get and update the full client config, one IXC Softswitch window to create a client with rates, routing, and the rest of the setup, and whitelist of the softphone public IP'
  ],
  paidTitle: 'ixcSIP Paid',
  paidIntro:
    'ixcSIP Paid is the operator edition for teams that work from IXC Softswitch. Contact sales to enable it for your clients.',
  paidFeatures: [
    'White-label version for client requests',
    'Pre-call and post-call reminders for the operator on the client side',
    'Live balance for the operator on the client side',
    'Any proposed customizations can be implemented',
    'iOS version is possible',
    'Hide the dialing number for the operator, one button to call, and next call in a batch of numbers',
    'Daily plans for operators',
    'Bulk notifications to operators'
  ],
  faqTitle: 'Frequently asked questions',
  faq: [
    {
      q: 'Is ixcSIP a SIP client?',
      a: 'Yes. ixcSIP is a SIP softphone for Windows 64-bit, macOS Apple Silicon, macOS Intel, Linux x86_64, and Android on Google Play.'
    },
    {
      q: 'Do I need a SIP provider or PBX?',
      a: 'For registered calling, yes. ixcSIP is a phone app, not a phone service or PBX. Add a SIP account from your provider or your own server. You can also call an IP address, domain, or SIP URI with no registrar.'
    },
    {
      q: 'Is ixcSIP a SIP server or billing system?',
      a: 'No. ixcSIP does not switch carrier traffic and does not bill calls. Use it as the desktop phone in front of your SIP infrastructure.'
    },
    {
      q: 'Which Mac build should I download?',
      a: 'Apple Silicon Macs use the Silicon DMG. Intel Macs use the Intel DMG.'
    },
    {
      q: 'How do updates work?',
      a: 'The app reads the published version and update list on ixc.ua. If a newer build is available, the Update button downloads and installs it. Windows installers are Authenticode signed. macOS apps are Developer ID signed and notarized.'
    },
    {
      q: 'Is this the free edition?',
      a: 'Yes. The packages on this page are ixcSIP Free desktop builds. ixcSIP Paid is described above — contact sales to enable it.'
    }
  ],
  specsTitle: 'Specifications',
  changelogTitle: 'Changelog',
  docsEnglishNote: 'Specifications and changelog are published in English with each ixcSIP release.',
  docsLoading: 'Loading the current release notes…',
  docsPending:
    'This file is not published yet. Specifications and changelog appear after the next ixcSIP CI publish, and are rewritten on every later release.',
  docsError: 'The live release file could not be loaded. Try again in a moment.',
  freeEdition: 'ixcSIP Free'
};

const ru: IxcSipPageCopy = {
  subtitle: 'Бесплатный настольный SIP-софтфон для Windows, macOS и Linux',
  versionLabel: 'Текущая версия',
  versionLoading: 'Проверяем опубликованную версию…',
  versionUnavailable: 'Опубликованная версия появится здесь после следующего релиза ixcSIP.',
  downloadTitle: 'Скачать ixcSIP',
  downloadIntro:
    'Один клик скачивает текущий установщик для выбранной системы. Номер версии читается из живого файла релиза, поэтому страница совпадает с последней публикацией.',
  windows: 'Windows',
  windowsHint: 'установщик 64-bit',
  macos: 'macOS',
  macosHint: 'DMG для Apple Silicon',
  macosSilicon: 'macOS Silicon',
  macosSiliconShort: 'Silicon',
  macosIntel: 'macOS Intel',
  macosIntelHint: 'DMG для Intel',
  macosIntelShort: 'Intel',
  linux: 'Linux',
  linuxHint: 'архив x86_64',
  ios: 'iOS',
  android: 'Android',
  androidHint: 'Google Play',
  playStore: 'Google Play',
  download: 'Скачать',
  bannerLead: 'SIP-телефон для повседневных звонков. Регистрация на АТС или у SIP-провайдера, либо вызов по IP. Windows, macOS и Android.',
  platformsNote: 'Windows 64-bit, macOS Apple Silicon, macOS Intel, Linux x86_64 и Android в Google Play.',
  screensTitle: 'Скины и экраны',
  screensIntro: 'Сборки Windows и macOS со скинами IXC Day, IXC Night, Heatwave и Lilac Soda. Светлый и тёмный режим переключаются в приложении.',
  screensHint: 'Прокрутите в сторону, чтобы увидеть все экраны набора номера и контактов.',
  screensDialer: 'Набор номера',
  screensContacts: 'Контакты',
  screensPrev: 'Предыдущие скриншоты',
  screensNext: 'Следующие скриншоты',
  screensAlt: 'Скриншоты ixcSIP на Windows и macOS со скинами IXC Day, IXC Night, Heatwave и Lilac Soda',
  overviewTitle: 'Настольный телефон для SIP-звонков',
  overview: [
    'ixcSIP — настольный SIP-софтфон от IXC. Установите его, добавьте SIP-аккаунт или позвоните по IP — и говорите. Это телефонное приложение для компьютера, а не SIP-сервер, регистратор или биллинг.',
    'Подключайтесь к любому SIP-провайдеру или АТС и совершайте голосовые вызовы с рабочего стола. Подходит для офиса, удалённой работы и рабочего места оператора. Окно в форме телефона: номеронабиратель, входящий вызов и управление разговором всегда рядом.',
    'ixcSIP работает как отдельный софтфон или как SIP-абонент в большей системе, включая IXC Softswitch. Зарегистрируйте аккаунт на сервере или позвоните на IP-адрес, домен или SIP URI без регистратора.'
  ],
  startTitle: 'Как начать',
  startSteps: [
    'Скачайте установщик для Windows, macOS Silicon, macOS Intel или Linux, либо Android из Google Play.',
    'Установите и откройте ixcSIP.',
    'Добавьте SIP-аккаунт: отображаемое имя, логин, домен, регистратор и пароль. Транспорт по умолчанию — UDP; доступен TCP.',
    'Или без регистрации позвоните на IP-адрес, домен или SIP URI.',
    'Наберите номер, ответьте или отклоните входящий вызов, используйте удержание, перевод и DTMF во время разговора.'
  ],
  whyTitle: 'Для повседневных SIP-звонков',
  whyItems: [
    'Работает со стандартными SIP-провайдерами и АТС',
    'Звонки с компьютера без отдельного аппарата',
    'Прямые вызовы по IP и домену без регистратора',
    'Обновление из приложения, когда опубликована новая сборка',
    'Подписанные установщики Windows и нотаризованные приложения macOS'
  ],
  compatTitle: 'Совместимость',
  compatText:
    'ixcSIP использует стандартный SIP. Укажите облачного SIP-провайдера, офисную АТС, системы на Asterisk или IXC Softswitch. Нужен SIP-аккаунт или доступный SIP URI.',
  featuresTitle: 'Что входит в эту бесплатную настольную версию',
  features: [
    'SIP-аккаунты — добавить, изменить, удалить и зарегистрироваться на АТС или SIP-сервере',
    'Вызовы по IP и домену без регистратора',
    'Исходящие и входящие вызовы, ответ или отклонение',
    'Экран разговора: собеседник, состояние вызова и таймер',
    'Удержание, перевод, mute и DTMF',
    'Контакты, история вызовов и простая статистика',
    'Кодеки с включением и порядком: Opus, G.722, PCMA, PCMU, GSM, iLBC, Speex, L16',
    'STUN по умолчанию, опциональный ICE, публичный адрес при установке вызова',
    'Уровни микрофона и динамика, выбор устройств, рингтон и гудки',
    'Скины: IXC Day, IXC Night, Heatwave и Lilac Soda',
    'Светлый и тёмный режим, размер текста',
    'Обновление из приложения по релизу на ixc.ua',
    'Если софтфон подключён к IXC Softswitch: один API-ключ, чтобы получать и обновлять полную конфигурацию клиента, одно окно в IXC Softswitch, чтобы создать клиента вместе с тарифами, маршрутизацией и остальной настройкой, и whitelist публичного IP софтфона'
  ],
  paidTitle: 'ixcSIP Paid',
  paidIntro:
    'ixcSIP Paid — операторская редакция для команд, которые работают из IXC Softswitch. Свяжитесь с отделом продаж, чтобы включить её для клиентов.',
  paidFeatures: [
    'White-label версия по запросу клиента',
    'Напоминания оператору до и после звонка на стороне клиента',
    'Живой баланс для оператора на стороне клиента',
    'Любые предложенные доработки можно реализовать',
    'Возможна версия для iOS',
    'Скрыть набираемый номер для оператора, одна кнопка для звонка, следующий номер в пакете',
    'Планы для операторов на день',
    'Массовые уведомления операторам'
  ],
  faqTitle: 'Частые вопросы',
  faq: [
    {
      q: 'ixcSIP — это SIP-клиент?',
      a: 'Да. ixcSIP — SIP-софтфон для Windows 64-bit, macOS Apple Silicon, macOS Intel, Linux x86_64 и Android в Google Play.'
    },
    {
      q: 'Нужен ли SIP-провайдер или АТС?',
      a: 'Для звонков с регистрацией — да. ixcSIP — телефонное приложение, а не услуга связи и не АТС. Добавьте SIP-аккаунт провайдера или своего сервера. Можно также позвонить на IP, домен или SIP URI без регистратора.'
    },
    {
      q: 'ixcSIP — это SIP-сервер или биллинг?',
      a: 'Нет. ixcSIP не коммутирует операторский трафик и не тарифицирует вызовы. Это настольный телефон перед вашей SIP-инфраструктурой.'
    },
    {
      q: 'Какую сборку Mac скачивать?',
      a: 'Для Mac на Apple Silicon — DMG Silicon. Для Mac на Intel — DMG Intel.'
    },
    {
      q: 'Как работают обновления?',
      a: 'Приложение читает опубликованную версию и список обновлений на ixc.ua. Если есть новая сборка, кнопка Update скачивает и устанавливает её. Установщики Windows подписаны Authenticode. Приложения macOS подписаны Developer ID и нотаризованы.'
    },
    {
      q: 'Это бесплатная редакция?',
      a: 'Да. Пакеты на этой странице — настольные сборки ixcSIP Free. ixcSIP Paid описан выше — свяжитесь с отделом продаж, чтобы включить его.'
    }
  ],
  specsTitle: 'Спецификации',
  changelogTitle: 'Список изменений',
  docsEnglishNote: 'Спецификации и список изменений публикуются на английском с каждым релизом ixcSIP.',
  docsLoading: 'Загружаем текущие заметки о релизе…',
  docsPending:
    'Этот файл ещё не опубликован. Спецификации и список изменений появятся после следующей публикации ixcSIP CI и будут перезаписываться при каждом следующем релизе.',
  docsError: 'Не удалось загрузить живой файл релиза. Попробуйте ещё раз чуть позже.',
  freeEdition: 'ixcSIP Free'
};

const uk: IxcSipPageCopy = {
  subtitle: 'Безкоштовний настільний SIP-софтфон для Windows, macOS і Linux',
  versionLabel: 'Поточна версія',
  versionLoading: 'Перевіряємо опубліковану версію…',
  versionUnavailable: 'Опублікована версія з’явиться тут після наступного релізу ixcSIP.',
  downloadTitle: 'Завантажити ixcSIP',
  downloadIntro:
    'Один клік завантажує поточний інсталятор для вибраної системи. Номер версії читається з живого файлу релізу, тож сторінка відповідає останній публікації.',
  windows: 'Windows',
  windowsHint: 'інсталятор 64-bit',
  macos: 'macOS',
  macosHint: 'DMG для Apple Silicon',
  macosSilicon: 'macOS Silicon',
  macosSiliconShort: 'Silicon',
  macosIntel: 'macOS Intel',
  macosIntelHint: 'DMG для Intel',
  macosIntelShort: 'Intel',
  linux: 'Linux',
  linuxHint: 'архів x86_64',
  ios: 'iOS',
  android: 'Android',
  androidHint: 'Google Play',
  playStore: 'Google Play',
  download: 'Завантажити',
  bannerLead: 'SIP-телефон для щоденних дзвінків. Реєстрація на АТС або в SIP-провайдера, або виклик за IP. Windows, macOS і Android.',
  platformsNote: 'Windows 64-bit, macOS Apple Silicon, macOS Intel, Linux x86_64 і Android у Google Play.',
  screensTitle: 'Скіни та екрани',
  screensIntro: 'Збірки Windows і macOS зі скінами IXC Day, IXC Night, Heatwave і Lilac Soda. Світлий і темний режим перемикаються в застосунку.',
  screensHint: 'Прокрутіть убік, щоб побачити всі екрани набору номера та контактів.',
  screensDialer: 'Набір номера',
  screensContacts: 'Контакти',
  screensPrev: 'Попередні скріншоти',
  screensNext: 'Наступні скріншоти',
  screensAlt: 'Скріншоти ixcSIP на Windows і macOS зі скінами IXC Day, IXC Night, Heatwave і Lilac Soda',
  overviewTitle: 'Настільний телефон для SIP-дзвінків',
  overview: [
    'ixcSIP — настільний SIP-софтфон від IXC. Встановіть його, додайте SIP-акаунт або зателефонуйте за IP — і говоріть. Це телефонний застосунок для комп’ютера, а не SIP-сервер, реєстратор чи білінг.',
    'Підключайтеся до будь-якого SIP-провайдера чи АТС і здійснюйте голосові виклики з робочого столу. Підходить для офісу, віддаленої роботи та робочого місця оператора. Вікно у формі телефона: номеронабирач, вхідний виклик і керування розмовою завжди поруч.',
    'ixcSIP працює як окремий софтфон або як SIP-абонент у більшій системі, зокрема IXC Softswitch. Зареєструйте акаунт на сервері або зателефонуйте на IP-адресу, домен чи SIP URI без реєстратора.'
  ],
  startTitle: 'Як почати',
  startSteps: [
    'Завантажте інсталятор для Windows, macOS Silicon, macOS Intel або Linux, або Android з Google Play.',
    'Встановіть і відкрийте ixcSIP.',
    'Додайте SIP-акаунт: відображуване ім’я, логін, домен, реєстратор і пароль. Транспорт за замовчуванням — UDP; доступний TCP.',
    'Або без реєстрації зателефонуйте на IP-адресу, домен чи SIP URI.',
    'Наберіть номер, дайте відповідь або відхиліть вхідний виклик, використовуйте утримання, переведення та DTMF під час розмови.'
  ],
  whyTitle: 'Для щоденних SIP-дзвінків',
  whyItems: [
    'Працює зі стандартними SIP-провайдерами та АТС',
    'Дзвінки з комп’ютера без окремого апарата',
    'Прямі виклики за IP і доменом без реєстратора',
    'Оновлення з застосунку, коли опубліковано нову збірку',
    'Підписані інсталятори Windows і нотарізовані застосунки macOS'
  ],
  compatTitle: 'Сумісність',
  compatText:
    'ixcSIP використовує стандартний SIP. Вкажіть хмарного SIP-провайдера, офісну АТС, системи на Asterisk або IXC Softswitch. Потрібен SIP-акаунт або доступний SIP URI.',
  featuresTitle: 'Що входить у цю безкоштовну настільну версію',
  features: [
    'SIP-акаунти — додати, змінити, видалити й зареєструватися на АТС або SIP-сервері',
    'Виклики за IP і доменом без реєстратора',
    'Вихідні та вхідні виклики, відповідь або відхилення',
    'Екран розмови: співрозмовник, стан виклику та таймер',
    'Утримання, переведення, mute і DTMF',
    'Контакти, історія викликів і проста статистика',
    'Кодеки з увімкненням і порядком: Opus, G.722, PCMA, PCMU, GSM, iLBC, Speex, L16',
    'STUN за замовчуванням, опційний ICE, публічна адреса під час встановлення виклику',
    'Рівні мікрофона й динаміка, вибір пристроїв, рингтон і гудки',
    'Скіни: IXC Day, IXC Night, Heatwave і Lilac Soda',
    'Світлий і темний режим, розмір тексту',
    'Оновлення з застосунку за релізом на ixc.ua',
    'Якщо софтфон підключений до IXC Softswitch: один API-ключ, щоб отримувати й оновлювати повну конфігурацію клієнта, одне вікно в IXC Softswitch, щоб створити клієнта разом із тарифами, маршрутизацією та рештою налаштувань, і whitelist публічної IP-адреси софтфона'
  ],
  paidTitle: 'ixcSIP Paid',
  paidIntro:
    'ixcSIP Paid — операторська редакція для команд, які працюють з IXC Softswitch. Зв’яжіться з відділом продажів, щоб увімкнути її для клієнтів.',
  paidFeatures: [
    'White-label версія на запит клієнта',
    'Нагадування оператору до і після дзвінка на боці клієнта',
    'Живий баланс для оператора на боці клієнта',
    'Будь-які запропоновані доопрацювання можна реалізувати',
    'Можлива версія для iOS',
    'Приховати набраний номер для оператора, одна кнопка для дзвінка, наступний номер у пакеті',
    'Плани для операторів на день',
    'Масові сповіщення операторам'
  ],
  faqTitle: 'Поширені запитання',
  faq: [
    {
      q: 'ixcSIP — це SIP-клієнт?',
      a: 'Так. ixcSIP — SIP-софтфон для Windows 64-bit, macOS Apple Silicon, macOS Intel, Linux x86_64 і Android у Google Play.'
    },
    {
      q: 'Чи потрібен SIP-провайдер або АТС?',
      a: 'Для дзвінків із реєстрацією — так. ixcSIP — телефонний застосунок, а не послуга зв’язку і не АТС. Додайте SIP-акаунт провайдера або свого сервера. Також можна зателефонувати на IP, домен чи SIP URI без реєстратора.'
    },
    {
      q: 'ixcSIP — це SIP-сервер чи білінг?',
      a: 'Ні. ixcSIP не комутує операторський трафік і не тарифікує виклики. Це настільний телефон перед вашою SIP-інфраструктурою.'
    },
    {
      q: 'Яку збірку Mac завантажувати?',
      a: 'Для Mac на Apple Silicon — DMG Silicon. Для Mac на Intel — DMG Intel.'
    },
    {
      q: 'Як працюють оновлення?',
      a: 'Застосунок читає опубліковану версію та список оновлень на ixc.ua. Якщо є нова збірка, кнопка Update завантажує і встановлює її. Інсталятори Windows підписані Authenticode. Застосунки macOS підписані Developer ID і нотарізовані.'
    },
    {
      q: 'Це безкоштовна редакція?',
      a: 'Так. Пакети на цій сторінці — настільні збірки ixcSIP Free. ixcSIP Paid описано вище — зв’яжіться з відділом продажів, щоб увімкнути його.'
    }
  ],
  specsTitle: 'Специфікації',
  changelogTitle: 'Журнал змін',
  docsEnglishNote: 'Специфікації та журнал змін публікуються англійською з кожним релізом ixcSIP.',
  docsLoading: 'Завантажуємо поточні нотатки релізу…',
  docsPending:
    'Цей файл ще не опубліковано. Специфікації та журнал змін з’являться після наступної публікації ixcSIP CI і перезаписуватимуться з кожним наступним релізом.',
  docsError: 'Не вдалося завантажити живий файл релізу. Спробуйте ще раз трохи згодом.',
  freeEdition: 'ixcSIP Free'
};

const zh: IxcSipPageCopy = {
  subtitle: '适用于 Windows、macOS 与 Linux 的免费桌面 SIP 软电话',
  versionLabel: '当前版本',
  versionLoading: '正在读取已发布版本…',
  versionUnavailable: '下一次 ixcSIP 发布后，此处会显示已发布版本。',
  downloadTitle: '下载 ixcSIP',
  downloadIntro:
    '单击即可下载对应系统的当前安装包。版本号读取自实时发布文件，因此本页与最新发布保持一致。',
  windows: 'Windows',
  windowsHint: '64 位安装程序',
  macos: 'macOS',
  macosHint: 'Apple Silicon DMG',
  macosSilicon: 'macOS Silicon',
  macosSiliconShort: 'Silicon',
  macosIntel: 'macOS Intel',
  macosIntelHint: 'Intel DMG',
  macosIntelShort: 'Intel',
  linux: 'Linux',
  linuxHint: 'x86_64 压缩包',
  ios: 'iOS',
  android: 'Android',
  androidHint: 'Google Play',
  playStore: 'Google Play',
  download: '下载',
  bannerLead: '面向日常通话的 SIP 电话。可注册到 PBX 或 SIP 服务商，或按 IP 呼叫。支持 Windows、macOS 与 Android。',
  platformsNote: 'Windows 64 位、macOS Apple Silicon、macOS Intel、Linux x86_64，以及 Google Play 上的 Android。',
  screensTitle: '皮肤与界面',
  screensIntro: 'Windows 与 macOS 版本提供 IXC Day、IXC Night、Heatwave 与 Lilac Soda 皮肤。可在应用内切换浅色与深色模式。',
  screensHint: '左右滑动即可查看全部拨号盘与联系人界面。',
  screensDialer: '拨号盘',
  screensContacts: '联系人',
  screensPrev: '上一组截图',
  screensNext: '下一组截图',
  screensAlt: 'Windows 与 macOS 上的 ixcSIP 截图，展示 IXC Day、IXC Night、Heatwave 与 Lilac Soda 皮肤',
  overviewTitle: '用于 SIP 通话的桌面电话',
  overview: [
    'ixcSIP 是 IXC 的桌面 SIP 软电话。安装后添加 SIP 账户或按 IP 呼叫即可通话。它是电脑上的电话应用，不是 SIP 服务器、注册服务器或计费系统。',
    '可连接任意 SIP 服务商或 PBX，在桌面进行高质量语音通话。适用于办公室、远程办公和运营商工位。窗口为电话外形，拨号盘、来电和通话控制都在手边。',
    'ixcSIP 可作为独立软电话，也可作为更大系统中的 SIP 终端，包括 IXC Softswitch。可向服务器注册账户，也可在无注册服务器时呼叫 IP 地址、域名或 SIP URI。'
  ],
  startTitle: '几步即可开始',
  startSteps: [
    '下载 Windows、macOS Silicon、macOS Intel 或 Linux 安装包，或从 Google Play 获取 Android 版。',
    '安装并打开 ixcSIP。',
    '添加 SIP 账户：显示名、用户名、域名、注册服务器和密码。默认传输为 UDP，也可使用 TCP。',
    '或不注册，直接呼叫 IP 地址、域名或 SIP URI。',
    '从拨号盘发起呼叫，接听或拒接来电，并在通话中使用保持、转移和 DTMF 键盘。'
  ],
  whyTitle: '面向日常 SIP 通话',
  whyItems: [
    '兼容标准 SIP 服务商与 PBX',
    '无需独立话机即可在电脑上通话',
    '无需注册服务器即可按 IP 和域名直呼',
    '有更新的已发布构建时，可在应用内更新',
    'Windows 安装程序已签名，macOS 应用已公证'
  ],
  compatTitle: '兼容性',
  compatText:
    'ixcSIP 使用标准 SIP。可指向托管 SIP 服务商、办公 PBX、基于 Asterisk 的系统或 IXC Softswitch。您需要 SIP 账户或可到达的 SIP URI。',
  featuresTitle: '此免费桌面版本包含',
  features: [
    'SIP 账户 — 添加、编辑、删除，并注册到 PBX 或 SIP 服务器',
    '无注册服务器的 IP 与域名呼叫',
    '呼出与呼入，可接听或拒接',
    '通话界面显示对方、呼叫状态与时长',
    '保持、转移、静音与 DTMF 键盘',
    '联系人、通话记录与简单统计',
    '可启用并调整顺序的编解码：Opus、G.722、PCMA、PCMU、GSM、iLBC、Speex、L16',
    '默认开启 STUN，可选 ICE，呼叫建立使用公网地址',
    '麦克风与扬声器电平、设备选择、铃声与回铃音',
    '皮肤：IXC Day、IXC Night、Heatwave 与 Lilac Soda',
    '浅色与深色模式，可调文字大小',
    '根据 ixc.ua 已发布版本进行应用内更新',
    '当软电话连接到 IXC Softswitch 时：一个 API 密钥即可获取并更新完整客户配置，在 IXC Softswitch 的一个窗口中创建客户（含费率、路由及其他设置），并将软电话公网 IP 加入白名单'
  ],
  paidTitle: 'ixcSIP Paid',
  paidIntro:
    'ixcSIP Paid 是面向在 IXC Softswitch 上工作的团队的运营商版本。请联系销售，为客户启用该版本。',
  paidFeatures: [
    '可按客户要求提供白标版本',
    '客户端为操作员提供呼叫前提醒与呼叫后提醒',
    '客户端为操作员显示实时余额',
    '客户提出的定制均可实现',
    '可提供 iOS 版本',
    '对操作员隐藏拨打号码，一键呼叫，并在号码批次中进入下一通',
    '操作员每日计划',
    '向操作员批量发送通知'
  ],
  faqTitle: '常见问题',
  faq: [
    {
      q: 'ixcSIP 是 SIP 客户端吗？',
      a: '是。ixcSIP 是 SIP 软电话，适用于 Windows 64 位、macOS Apple Silicon、macOS Intel、Linux x86_64，以及 Google Play 上的 Android。',
    },
    {
      q: '是否需要 SIP 服务商或 PBX？',
      a: '注册通话需要。ixcSIP 是电话应用，不是电话服务或 PBX。请添加服务商或自有服务器的 SIP 账户。也可以在无注册服务器时呼叫 IP、域名或 SIP URI。'
    },
    {
      q: 'ixcSIP 是 SIP 服务器或计费系统吗？',
      a: '不是。ixcSIP 不交换运营商话务，也不对通话计费。它是您 SIP 基础设施前端的桌面电话。'
    },
    {
      q: '应下载哪个 Mac 构建？',
      a: 'Apple Silicon Mac 请下载 Silicon DMG。Intel Mac 请下载 Intel DMG。'
    },
    {
      q: '更新如何工作？',
      a: '应用读取 ixc.ua 上已发布的版本和更新列表。若有更新构建，Update 按钮会下载并安装。Windows 安装程序经 Authenticode 签名。macOS 应用经 Developer ID 签名并公证。'
    },
    {
      q: '这是免费版吗？',
      a: '是。本页软件包为 ixcSIP Free 桌面构建。ixcSIP Paid 见上方说明——请联系销售启用。'
    }
  ],
  specsTitle: '规格',
  changelogTitle: '更新日志',
  docsEnglishNote: '规格与更新日志随每次 ixcSIP 发布以英文提供。',
  docsLoading: '正在加载当前发布说明…',
  docsPending:
    '该文件尚未发布。规格与更新日志会在下一次 ixcSIP CI 发布后出现，并在之后每次发布时重写。',
  docsError: '无法加载实时发布文件。请稍后再试。',
  freeEdition: 'ixcSIP Free'
};

const byLang: Record<Language, IxcSipPageCopy> = { en, ru, uk, zh };

export function getIxcSipPageCopy(lang: Language): IxcSipPageCopy {
  return byLang[lang] ?? en;
}
