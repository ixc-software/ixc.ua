/**
 * Latest Updates entry: November 2026 report — traffic board, re-rating, MQ routing.
 *
 * Public copy is operator-facing. Do not paste internal draft notes
 * (schema commands, lab hosts, CPU flags, class names, commit counts).
 *
 * Hero (on-page): `public/news/november-2026-latest-update.jpg`
 * OG / X card: `public/news/november-2026-og.jpg` (1200×630 JPEG)
 * In-article screenshots: routing board, dashboard minutes, supplier re-rating.
 */
export const november2026NewsImagePrompt = `Professional B2B telecom product update hero, 16:9, dark navy.

Branding: paste public/logo.png unchanged (do not recolor). No corner wordmark.
Stamps, always: IXC Club 245 (120 voice, 125 SMS), new customers (4 hosted, 2 dedicated). Security seal is separate, not in that stamp row.

TOP — green pill "November 2026 report" + dark pill "31 releases".
LEFT — Routing center traffic board (destinations, minutes, vs previous period).
RIGHT — minutes chart and supplier re-rating.
CENTER — corporate logo, blue arrow. No Club stamp.`;

export const ixcNovember2026News = {
  slug: 'ixc-november-2026-update',
  date: '2026-11-30',
  link: 'https://ixc.ua/news/ixc-november-2026-update',
  image: 'https://ixc.ua/news/november-2026-og.jpg',
  local_image: '/news/november-2026-latest-update.jpg',
  image_object_fit: 'contain' as const,
  rich_news: true,
  en: {
    title: 'November 2026 report — Routing-center traffic board, supplier re-rating, media-quality routing (WebV7 v7.1.48 → v7.1.78)',
    content: `PRODUCT UPDATE

November 2026 — IXC Software Distribution Corp.

November turns the Routing center into a **traffic board**: minutes, ASR, and margin across destinations, customers, and vendors, each with the change against the previous window. Open a row, see who moved, and edit the route from that row. **WebV7** goes from **v7.1.48** to **v7.1.78**. Supplier cost on calls already stored can be previewed and re-rated. The switch scores voice in **5-second slices** and can route on that score.

**IXC Club** is now **120 voice + 125 SMS = 245**.

@btn Softswitch product | /products/softswitch
@btn IXC Club | /ixc-club
@btn October 2026 report | /news/ixc-october-2026-update

---
## 1. IXC Club — **245** carriers

**What changed:** The live interconnect network in November is **120 voice** and **125 SMS** — **245** in total.

Eligible IXC Softswitch clients still get profile-matched introductions, without exhibition fees, travel, or a full-time hunt for contacts.

@btn How IXC Club works | /ixc-club

---
## 2. Routing center — a traffic board

**What changed:** The October screen (one destination, one originator, the route) stays as **Classic view**. The board is the new front: one table for the window you pick.

Group rows in up to four levels: country, destination, code, customer, originator, supplier, terminator, hour, day. Two presets: destination, then originator, then terminator; and customer, then destination, then originator, then terminator. Open a row for the next level. An originator under a destination has **Edit route** (sell rate, routes rule, terminators). Pending rate and percent changes apply once, then the switch reloads.

Each metric shows the value and the change versus the comparison window (the previous period of the same length, the same hours yesterday, the same hours last week, or no comparison):

- Counts and money move in **percent** (the margin delta also in currency)
- ASR and margin percent move in **points**
- PDD moves in **seconds**, ACD as a clock
- Green is better, red is worse, **new** means nothing in the previous window
- Click the change and both periods open side by side

Customer tries count each customer call once. Supplier tries count every terminator attempt, so retries show up as extra supplier tries. Search, filters, CSV export, and auto-refresh (5 or 15 minutes) are on the page.

![Routing center traffic board: destinations compared with the previous period](/news/november-2026-routing-board.png)

*Destinations in a custom window, compared with the previous period. Open a row for the next level. Classic view is still on the same page.*

---
## 3. Main page chart — minutes, ACD, revenue, margin

**What changed:** The main page chart is no longer only active calls. **Show** switches among Active calls, Minutes, ACD, Revenue, and Margin. Revenue and margin use the company currency. The range is 3, 7, 30, 90, or 365 days, and the choice stays in this browser.

![Main page chart set to Minutes, 30 days](/news/november-2026-dashboard-minutes-30d.png)

*Thirty days of minutes. Weekdays sit higher and weekends drop.*

---
## 4. Supplier re-rating

**What changed:** **Reports → Re-rating** recalculates the supplier cost of calls already stored. Customer prices stay as they are.

Pick terminators, a UTC window, optional code prefixes, an old price to match, and a new price per minute. Leave the new price empty to use each code’s current supplier rate. **Preview** first. **Apply** needs the re-rating permission on the role, and the job can be reverted.

![Re-rating: supplier cost](/news/november-2026-rerate.png)

*Preview a supplier-cost change before it is written. Customer prices are not touched.*

---
## 5. Media quality on the route

**What changed:** October stored the last quality report on the call. November keeps a summary of every report and scores each answered call in **5-second slices**. A terminator’s **MQ** is that voice-quality score over the statistics period.

Routes rules can use **MQ** as a cost step (higher is better) and as a filter, so a weak vendor drops in the hunt from the actual audio, not only from ASR, ACD, and PDD. Turn the condition on when every switch on that database is on this November release. An older switch that does not know MQ skips the condition and still loads the rule.

---
## 6. New customers

Since the June new-clients note (18 June):

- **4** new hosted companies — 2 in July, 1 in October, 1 in November
- **2** new dedicated systems, both in November

Names stay off this report.

@btn June 2026 update | /news/ixc-june-2026-update

---
## 7. Operator manual

**What changed:** The operator manual is part of the monthly note. English, Russian, and Simplified Chinese were updated together.

- **New users** — **System → Users → New**: **Is admin** for a login that opens every company, or a role on one company only
- **Routing center** — traffic lists, the route under them, and the traffic board. Classic view stays in the same chapter
- **Main page chart** — Active calls, Minutes, ACD, Revenue, and Margin, with the company currency
- **Reports → Re-rating** — preview a supplier-cost change, apply it, revert the job. Customer prices stay as they are
- Bills, invoices, commitments, and payments
- **System → Color templates** for Originator Calls and Terminator Calls
- IXC Autotester, including the test on a terminator
- Recordings, mail setup, and the call reports

---
## 8. Security

IXC ran its first full security audit of the softswitch and the operator UI and found **12 critical, 14 high, and 16 medium** issues. Fixes keep each company's recordings, call traces, and user administration inside that company. Customer and vendor logins see only their own calls.

A follow-up at the start of December found **4 more critical, 7 high, and 10 medium** issues in November's changes. Fixes in progress tighten release distribution, the integrity of what a customer system installs, routing-centre edits, and administrator scope across companies.

---
## By the numbers

| Metric | Value |
| --- | --- |
| WebV7 releases | **31** (v7.1.48 → v7.1.78) |
| Routing | Traffic board: minutes, ASR, margin, with the change vs the previous window |
| Finance | Supplier re-rating: preview, apply, revert |
| Voice quality | 5-second slices; routes can hunt on **MQ** |
| IXC Club | **120 voice + 125 SMS = 245** |
| New since 19 June | **4** hosted companies, **2** dedicated systems |

---
## Availability

**IXC Softswitch** and **WebV7** updates roll out through your account team: **sales@ixc.ua** · **noc@ixc.ua**

@btn Contact us | /#get-in-touch
@btn October 2026 report | /news/ixc-october-2026-update

---
## About IXC Software Distribution Corp. (™ IXC Softswitch)

IXC delivers carrier-style VoIP infrastructure proven in production since 1999. **Office:** 7950 NW 53rd Street, Suite 337, Miami, Florida 33166. **Media:** alex@ixc.ua`,
  },
  ru: {
    title: 'Отчёт за ноябрь 2026 — доска трафика Routing center, пересчёт поставщика, маршрутизация по качеству медиа (WebV7 v7.1.48 → v7.1.78)',
    content: `ОБНОВЛЕНИЕ ПРОДУКТА

Ноябрь 2026 — IXC Software Distribution Corp.

В ноябре Routing center стал **доской трафика**: минуты, ASR и маржа по destinations, клиентам и вендорам, у каждой цифры изменение к предыдущему окну. Откройте строку, увидьте кто сдвинулся, и правьте маршрут с этой строки. **WebV7** идёт от **v7.1.48** до **v7.1.78**. Себестоимость поставщика по уже сохранённым вызовам можно посмотреть и пересчитать. Свитч оценивает голос **срезами по 5 секунд** и может маршрутизировать по этой оценке.

**IXC Club** сейчас **120 voice + 125 SMS = 245**.

@btn Softswitch | /products/softswitch
@btn IXC Club | /ixc-club
@btn Отчёт за октябрь 2026 | /news/ixc-october-2026-update

---
## 1. IXC Club — **245** операторов

**Что изменилось:** Живая interconnect-сеть в ноябре — **120 voice** и **125 SMS**, всего **245**.

Клиенты IXC Softswitch на подходящих тарифах по-прежнему получают контакты под профиль — без выставок, командировок и отдельного поиска контактов.

@btn Как работает IXC Club | /ixc-club

---
## 2. Routing center — доска трафика

**Что изменилось:** Октябрьский экран (один destination, один originator, маршрут) остаётся как **Classic view**. Доска — новый первый экран: одна таблица на выбранное окно.

Группировка до четырёх уровней: страна, destination, код, клиент, originator, поставщик, terminator, час, день. Два пресета: destination → originator → terminator и клиент → destination → originator → terminator. Откройте строку — следующий уровень. У originator под destination есть **Edit route** (sell rate, routes rule, terminators). Отложенные изменения цен и процентов применяются один раз, затем свитч делает reload.

У каждой метрики значение и изменение к окну сравнения (предыдущий период той же длины, те же часы вчера, те же часы на прошлой неделе или без сравнения):

- Счётчики и деньги — в **процентах** (дельта маржи ещё и в валюте)
- ASR и маржа % — в **пунктах**
- PDD — в **секундах**, ACD — часы
- Зелёный лучше, красный хуже, **new** — в прошлом окне не было трафика
- Клик по изменению открывает оба периода рядом

Попытки клиента считаются один раз на вызов клиента. Попытки поставщика считают каждый заход на terminator, поэтому повторы видны как лишние попытки поставщика. На странице поиск, фильтры, экспорт CSV и автообновление (5 или 15 минут).

![Доска трафика Routing center: destinations в сравнении с предыдущим периодом](/news/november-2026-routing-board.png)

*Destinations в своём окне, сравнение с предыдущим периодом. Откройте строку для следующего уровня. Classic view на той же странице.*

---
## 3. График на главной — минуты, ACD, выручка, маржа

**Что изменилось:** График главной больше не только активные вызовы. **Show** переключает Active calls, Minutes, ACD, Revenue и Margin. Выручка и маржа в валюте компании. Диапазон 3, 7, 30, 90 или 365 дней, выбор остаётся в этом браузере.

![График главной: Minutes, 30 дней](/news/november-2026-dashboard-minutes-30d.png)

*Тридцать дней минут. Будни выше, выходные проседают.*

---
## 4. Пересчёт себестоимости поставщика

**Что изменилось:** **Reports → Re-rating** пересчитывает себестоимость поставщика по уже сохранённым вызовам. Цены клиента не меняются.

Выберите terminators, окно UTC, при необходимости префиксы кодов, старую цену для отбора и новую цену за минуту. Пустая новая цена берёт текущий тариф поставщика по каждому коду. Сначала **Preview**. **Apply** требует право пересчёта на роли, задание можно откатить.

![Пересчёт: себестоимость поставщика](/news/november-2026-rerate.png)

*Сначала просмотр изменения себестоимости. Цены клиента не затрагиваются.*

---
## 5. Качество медиа в маршруте

**Что изменилось:** В октябре на вызове хранился последний отчёт о качестве. В ноябре хранится сводка всех отчётов, и каждый отвеченный вызов оценивается **срезами по 5 секунд**. **MQ** терминатора — эта оценка качества голоса за статистический период.

В правилах маршрута **MQ** может быть шагом стоимости (выше лучше) и фильтром: слабый вендор уходит из hunt по реальному аудио, не только по ASR, ACD и PDD. Включайте условие, когда все свитчи на этой базе на ноябрьском релизе. Старый свитч, который не знает MQ, пропускает условие и всё равно загружает правило.

---
## 6. Новые клиенты

С заметки о новых клиентах в июне (18 июня):

- **4** новые hosted-компании — 2 в июле, 1 в октябре, 1 в ноябре
- **2** новые выделенные системы, обе в ноябре

Имена в этом отчёте не публикуем.

@btn Обновление за июнь 2026 | /news/ixc-june-2026-update

---
## 7. Руководство оператора

**Что изменилось:** Руководство оператора входит в ежемесячную заметку. Английский, русский и упрощённый китайский обновлены вместе.

- **Новые пользователи** — **System → Users → New**: **Is admin** для входа во все компании, или роль только на одну компанию
- **Routing center** — списки трафика, маршрут под ними и доска трафика. Classic view в той же главе
- **График главной** — Active calls, Minutes, ACD, Revenue и Margin, в валюте компании
- **Reports → Re-rating** — просмотр изменения себестоимости поставщика, применение и откат. Цены клиента не меняются
- Счета, инвойсы, обязательства и платежи
- **System → Color templates** для Originator Calls и Terminator Calls
- IXC Autotester, включая тест на terminator
- Записи, настройка почты и отчёты по вызовам

---
## 8. Безопасность

IXC провёл первый полный аудит безопасности софтсвитча и интерфейса оператора: **12 critical, 14 high и 16 medium**. Исправления держат записи, трассировки вызовов и администрирование пользователей внутри своей компании. Входы клиента и вендора видят только свои вызовы.

Повторная проверка в начале декабря нашла в ноябрьских изменениях ещё **4 critical, 7 high и 10 medium**. Идут исправления дистрибуции релизов, целостности того, что ставит система клиента, правок routing centre и области администратора между компаниями.

---
## В цифрах

| Метрика | Значение |
| --- | --- |
| Релизы WebV7 | **31** (v7.1.48 → v7.1.78) |
| Routing | Доска трафика: минуты, ASR, маржа и изменение к предыдущему окну |
| Finance | Пересчёт поставщика: просмотр, применение, откат |
| Качество голоса | Срезы по 5 секунд; маршрут может выбирать по **MQ** |
| IXC Club | **120 voice + 125 SMS = 245** |
| Новые с 19 июня | **4** hosted-компании, **2** выделенные системы |

---
## Доступность

Обновления **IXC Softswitch** и **WebV7** — через вашу account-команду: **sales@ixc.ua** · **noc@ixc.ua**

@btn Связаться с нами | /#get-in-touch
@btn Отчёт за октябрь 2026 | /news/ixc-october-2026-update

---
## О компании IXC Software Distribution Corp. (™ IXC Softswitch)

Операторский VoIP софтсвитч в продакшене с 1999 года. **Офис:** 7950 NW 53rd Street, Suite 337, Miami, Florida 33166. **СМИ:** alex@ixc.ua`,
  },
  uk: {
    title: 'Звіт за листопад 2026 — дошка трафіку Routing center, перерахунок постачальника, маршрутизація за якістю медіа (WebV7 v7.1.48 → v7.1.78)',
    content: `ОНОВЛЕННЯ ПРОДУКТУ

Листопад 2026 — IXC Software Distribution Corp.

У листопаді Routing center став **дошкою трафіку**: хвилини, ASR і маржа по destinations, клієнтах і вендорах, біля кожної цифри зміна до попереднього вікна. Відкрийте рядок, побачте хто зрушився, і правте маршрут із цього рядка. **WebV7** іде від **v7.1.48** до **v7.1.78**. Собівартість постачальника по вже збережених викликах можна переглянути й перерахувати. Свіч оцінює голос **зрізами по 5 секунд** і може маршрутизувати за цією оцінкою.

**IXC Club** зараз **120 voice + 125 SMS = 245**.

@btn Softswitch | /products/softswitch
@btn IXC Club | /ixc-club
@btn Звіт за жовтень 2026 | /news/ixc-october-2026-update

---
## 1. IXC Club — **245** операторів

**Що змінилось:** Жива interconnect-мережа в листопаді — **120 voice** і **125 SMS**, разом **245**.

Клієнти IXC Softswitch на відповідних тарифах як і раніше отримують контакти під профіль — без виставок, відряджень і окремого пошуку контактів.

@btn Як працює IXC Club | /ixc-club

---
## 2. Routing center — дошка трафіку

**Що змінилось:** Жовтневий екран (один destination, один originator, маршрут) лишається як **Classic view**. Дошка — новий перший екран: одна таблиця на вибране вікно.

Групування до чотирьох рівнів: країна, destination, код, клієнт, originator, постачальник, terminator, година, день. Два пресети: destination → originator → terminator і клієнт → destination → originator → terminator. Відкрийте рядок — наступний рівень. В originator під destination є **Edit route** (sell rate, routes rule, terminators). Відкладені зміни цін і відсотків застосовуються один раз, потім свіч робить reload.

У кожної метрики значення і зміна до вікна порівняння (попередній період тієї самої довжини, ті самі години вчора, ті самі години минулого тижня або без порівняння):

- Лічильники і гроші — у **відсотках** (дельта маржі ще й у валюті)
- ASR і маржа % — у **пунктах**
- PDD — у **секундах**, ACD — годинник
- Зелений краще, червоний гірше, **new** — у минулому вікні не було трафіку
- Клік по зміні відкриває обидва періоди поруч

Спроби клієнта рахуються один раз на виклик клієнта. Спроби постачальника рахують кожен захід на terminator, тож повтори видно як зайві спроби постачальника. На сторінці пошук, фільтри, експорт CSV і автооновлення (5 або 15 хвилин).

![Дошка трафіку Routing center: destinations у порівнянні з попереднім періодом](/news/november-2026-routing-board.png)

*Destinations у своєму вікні, порівняння з попереднім періодом. Відкрийте рядок для наступного рівня. Classic view на тій самій сторінці.*

---
## 3. Графік на головній — хвилини, ACD, виручка, маржа

**Що змінилось:** Графік головної більше не лише активні виклики. **Show** перемикає Active calls, Minutes, ACD, Revenue і Margin. Виручка і маржа у валюті компанії. Діапазон 3, 7, 30, 90 або 365 днів, вибір лишається в цьому браузері.

![Графік головної: Minutes, 30 днів](/news/november-2026-dashboard-minutes-30d.png)

*Тридцять днів хвилин. Будні вищі, вихідні просідають.*

---
## 4. Перерахунок собівартості постачальника

**Що змінилось:** **Reports → Re-rating** перераховує собівартість постачальника по вже збережених викликах. Ціни клієнта не змінюються.

Оберіть terminators, вікно UTC, за потреби префікси кодів, стару ціну для відбору і нову ціну за хвилину. Порожня нова ціна бере поточний тариф постачальника по кожному коду. Спочатку **Preview**. **Apply** потребує право перерахунку на ролі, завдання можна відкотити.

![Перерахунок: собівартість постачальника](/news/november-2026-rerate.png)

*Спочатку перегляд зміни собівартості. Ціни клієнта не чіпаються.*

---
## 5. Якість медіа в маршруті

**Що змінилось:** У жовтні на виклику зберігався останній звіт про якість. У листопаді зберігається зведення всіх звітів, і кожен прийнятий виклик оцінюється **зрізами по 5 секунд**. **MQ** термінатора — ця оцінка якості голосу за статистичний період.

У правилах маршруту **MQ** може бути кроком вартості (вище краще) і фільтром: слабкий вендор виходить з hunt за реальним аудіо, не лише за ASR, ACD і PDD. Вмикайте умову, коли всі свічі на цій базі на листопадовому релізі. Старий свіч, який не знає MQ, пропускає умову і все одно завантажує правило.

---
## 6. Нові клієнти

З нотатки про нових клієнтів у червні (18 червня):

- **4** нові hosted-компанії — 2 у липні, 1 у жовтні, 1 у листопаді
- **2** нові виділені системи, обидві в листопаді

Імена в цьому звіті не публікуємо.

@btn Оновлення за червень 2026 | /news/ixc-june-2026-update

---
## 7. Керівництво оператора

**Що змінилось:** Керівництво оператора входить у щомісячну нотатку. Англійську, російську і спрощену китайську оновлено разом.

- **Нові користувачі** — **System → Users → New**: **Is admin** для входу в усі компанії, або роль лише на одну компанію
- **Routing center** — списки трафіку, маршрут під ними і дошка трафіку. Classic view у тій самій главі
- **Графік головної** — Active calls, Minutes, ACD, Revenue і Margin, у валюті компанії
- **Reports → Re-rating** — перегляд зміни собівартості постачальника, застосування і відкат. Ціни клієнта не змінюються
- Рахунки, інвойси, зобов’язання і платежі
- **System → Color templates** для Originator Calls і Terminator Calls
- IXC Autotester, включно з тестом на terminator
- Записи, налаштування пошти і звіти по викликах

---
## 8. Безпека

IXC провів перший повний аудит безпеки софтсвіча й інтерфейсу оператора: **12 critical, 14 high і 16 medium**. Виправлення тримають записи, трасування викликів і адміністрування користувачів усередині своєї компанії. Входи клієнта і вендора бачать лише свої виклики.

Повторна перевірка на початку грудня знайшла в листопадових змінах ще **4 critical, 7 high і 10 medium**. Йдуть виправлення дистрибуції релізів, цілісності того, що ставить система клієнта, правок routing centre і області адміністратора між компаніями.

---
## У цифрах

| Метрика | Значення |
| --- | --- |
| Релізи WebV7 | **31** (v7.1.48 → v7.1.78) |
| Routing | Дошка трафіку: хвилини, ASR, маржа і зміна до попереднього вікна |
| Finance | Перерахунок постачальника: перегляд, застосування, відкат |
| Якість голосу | Зрізи по 5 секунд; маршрут може обирати за **MQ** |
| IXC Club | **120 voice + 125 SMS = 245** |
| Нові з 19 червня | **4** hosted-компанії, **2** виділені системи |

---
## Доступність

Оновлення **IXC Softswitch** і **WebV7** — через вашу account-команду: **sales@ixc.ua** · **noc@ixc.ua**

@btn Зв'язатися з нами | /#get-in-touch
@btn Звіт за жовтень 2026 | /news/ixc-october-2026-update

---
## Про IXC Software Distribution Corp. (™ IXC Softswitch)

Операторський VoIP софтсвіч у продакшені з 1999 року. **Офіс:** 7950 NW 53rd Street, Suite 337, Miami, Florida 33166. **ЗМІ:** alex@ixc.ua`,
  },
};
