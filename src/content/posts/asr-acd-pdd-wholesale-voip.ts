import type { BlogPost } from '../blogPosts';

const en = `**ASR**, **ACD**, and **PDD** are the three quality numbers a wholesale desk watches all day. [LCR](/blog/lcr-routing-voip) ranks vendors by rate; these KPIs decide who is even allowed in that ranking. A correct [rate deck](/blog/voip-rate-deck-management) and [billing](/blog/voip-billing-softswitch) do not keep originators if answer rate collapses.

This is not another routing-strategy article. It is what each KPI means on a Class 4 switch, how it moves margin, and which events should **alert**, **deprioritize**, or **auto-block** a terminator.

## The three KPIs, in one line

- **ASR (Answer-Seizure Ratio)** — of the calls you sent, how many were answered
- **ACD (Average Call Duration)** — how long those answered calls lasted
- **PDD (Post-Dial Delay)** — how long the caller waited before ring or progress

A fourth report, **NER** (Network Effectiveness Ratio), treats some non-answers (busy, unallocated) as network-OK. Useful in analytics; wholesale trading still lives on ASR, ACD, and PDD.

## ASR — Answer-Seizure Ratio

ASR = answered calls / seizures (attempts). On SIP that is usually a 200 OK with media versus INVITEs that left your switch toward a terminator — or, on the other leg, INVITEs that arrived from an originator.

### Wholesale examples, not one global “good”

- **US DID / US Fixed** — often 40–70%+ depending on CLI quality and whether the mix is conversational or a call center. Sub-20% on a clean US prefix is a red flag.
- **India Mobile** — 15–35% can be normal for some CLI, time-of-day, and campaign mixes. 50%+ can be *too* good and worth checking for FAS.

Never compare India Mobile ASR to US DID ASR. Compare a vendor to **the same destination, same window, your own baseline**.

### Originator vs terminator ASR

- **Terminator ASR** — did this vendor complete the traffic you sent them?
- **Originator ASR** — is this customer sending an uncallable mix (wrong CLI, robocalls, tests)?

Blocking the wrong side is a common NOC mistake.

### How ASR burns margin

You usually bill **answered minutes**, not attempts. Low ASR still costs you:

- Originators churn when *their* callers cannot get through
- CPS and channels are consumed by failed hunts
- You look worse than a competitor with the same rate and a better vendor pool

High ASR is not always profit. FAS and voicemail farms inflate answer rate with unusable audio. Pair ASR with ACD and a recording.

## ACD — Average Call Duration

ACD = total answered duration / number of answered calls. On IXC, ACD shown to operators is a **clock** (duration), not a mysterious index.

### What short and long ACD mean

- **Very short** (a few seconds) — FAS, one-way audio, immediate hangup, wrong destination, or test traffic
- **Destination-typical** — conversational mobile vs IVR / call-center will differ
- **Abnormally long** — parking, hold music, or a route that never drops; can also be real high-quality traffic

India Mobile ACD is often shorter than US residential DID. Again: baseline per prefix, not a global three-minute rule.

### How ACD burns margin

- Short ACD: fewer billable minutes per connect; originators complain about dead air
- FAS: you may *pay* for fake answers and *bill* customers who then dispute
- ACD collapse on one vendor while others hold: that vendor, not the destination, is the problem

## PDD — Post-Dial Delay

PDD is time from seizure (INVITE out) until the caller hears ringing, early media, or SIP progress. High PDD is callers hanging up in the hunt.

Wholesale hunts make PDD additive: vendor A timeout + vendor B timeout = the originator already dropped.

### What high PDD means

- Terminator slow to 18x / 183 / 200
- Too many failover attempts in the hunt
- SIP issues, congestion, or a vendor that parks INVITEs
- Your own CPS limiter or channel cap

### How PDD burns margin

Failed-before-answer is often **not billed**, but you still lose the originator’s next attempt — they send to another wholesale. ASR then falls as a second-order effect of PDD.

## Sample size before you act

Five failed calls are not a quality event. Gate alerts on:

- Minimum attempts (or minutes) in the window
- The same destination code, not “the whole vendor”
- Your rolling baseline, not a Wikipedia claim that “good ASR is 60%”

Assign a monitoring profile **per originator and per terminator**. One global threshold will wreck India while it “protects” US.

## Alert, deprioritize, or auto-block

Use three actions, not one panic button:

- **Alert** (email / Telegram) — first breach, off-hours, or an originator-mix change. A human listens to an [Autotester](/products/ixc-autotester) recording.
- **Deprioritize** — ASR/ACD below floor but traffic still real; drop the vendor in [LCR](/blog/lcr-routing-voip), keep as failover.
- **Auto-block** — hard floor + enough sample, **profit** negative on that prefix, or FAS from autotest. Unblock after a passing test, not after a vendor email.

Also alert on **loss of traffic** (volume to zero). That is often a vendor outage, not a quality dip.

Quality floors do not replace a correct [rate deck](/blog/voip-rate-deck-management). They sit on top of it. Sudden ASR anomalies also belong in the [fraud playbook](/blog/voip-fraud-prevention).

## IXC: monitoring, autotest, CDR history

On [IXC Softswitch](/products/softswitch):

- [Monitoring Tool](/products/monitoring-tool) — real-time ASR, ACD, PDD, and profit vs thresholds; alerts on originators and terminators; auto-block; trouble-ticket mail to suppliers; Telegram; event log
- [IXC Autotester](/products/ixc-autotester) — scheduled SIP/H.323 test calls, MP3, FAS detect, before a vendor stays in LCR
- Routing history on CDRs — which vendor actually took the call when quality moved

## Common mistakes

- One ASR number for all destinations
- Auto-block on a five-minute window with eight calls
- Treating high ASR as “good” without ACD and a recording
- Ignoring PDD until originators leave
- Watching the terminator only, never originator mix
- No autotest before promoting a cheap vendor into LCR
- Alerts nobody can act on (email floods)

## Summary

ASR is answers over attempts, ACD is how long those answers last, PDD is how long the caller waited. Wholesale margin follows those three **per destination and per vendor**, with sample gates, then alert / deprioritize / auto-block. Pair monitoring with autotest recordings — not with a spreadsheet of “good” percentages.

See [Monitoring Tool](/products/monitoring-tool), [Autotester](/products/ixc-autotester), or [talk to sales](/#get-in-touch).`;

const ru = `**ASR**, **ACD** и **PDD** — три цифры качества, которые оптовый стол смотрит весь день. [LCR](/blog/lcr-routing-voip) ранжирует вендоров по тарифу; эти KPI решают, кого вообще пускать в рейтинг. Верный [rate deck](/blog/voip-rate-deck-management) и [биллинг](/blog/voip-billing-softswitch) не удержат ориджинаторов, если answer rate рухнул.

Это не вторая статья про стратегию маршрутизации. Это что означает каждый KPI на Class 4 свитче, как он двигает маржу и какие события должны **алертить**, **деприоритизировать** или **автоблокировать** терминатора.

## Три KPI в одной строке

- **ASR (Answer-Seizure Ratio)** — из отправленных вызовов сколько ответили
- **ACD (Average Call Duration)** — сколько длились отвеченные
- **PDD (Post-Dial Delay)** — сколько ждал абонент до ring / progress

Четвёртый отчёт, **NER** (Network Effectiveness Ratio), считает часть неответов (busy, unallocated) как «сеть ОК». Полезно в аналитике; торговля живёт на ASR, ACD и PDD.

## ASR — Answer-Seizure Ratio

ASR = отвеченные / seizures (попытки). В SIP это обычно 200 OK с медиа против INVITE, ушедших со свитча к терминатору — или, на другой ноге, INVITE, пришедших от ориджинатора.

### Оптовые примеры, не одно глобальное «хорошо»

- **US DID / US Fixed** — часто 40–70%+ в зависимости от CLI и микса (разговор vs колл-центр). Ниже 20% на чистом US-префиксе — красный флаг.
- **India Mobile** — 15–35% бывает нормой для части CLI, времени суток и кампаний. 50%+ может быть *слишком* хорошо и стоит проверить FAS.

Не сравнивайте ASR India Mobile с US DID. Сравнивайте вендора с **тем же направлением, тем же окном, своим базисом**.

### ASR ориджинатора vs терминатора

- **ASR терминатора** — доставил ли вендор трафик, который вы ему отправили?
- **ASR ориджинатора** — не шлёт ли клиент невызываемый микс (кривой CLI, роботы, тесты)?

Заблокировать не ту сторону — типичная ошибка NOC.

### Как ASR жжёт маржу

Обычно тарифицируют **отвеченные минуты**, не попытки. Низкий ASR всё равно стоит денег:

- Ориджинаторы уходят, когда *их* абоненты не дозваниваются
- CPS и каналы съедают неуспешные hunts
- Вы выглядите хуже конкурента с тем же тарифом и лучшим пулом вендоров

Высокий ASR — не всегда прибыль. FAS и voicemail-фермы надувают answer rate непригодным аудио. Пара — ACD и запись.

## ACD — Average Call Duration

ACD = сумма длительности отвеченных / число отвеченных. На IXC ACD для операторов — это **часы** (длительность), не загадочный индекс.

### Короткий и длинный ACD

- **Очень короткий** (секунды) — FAS, one-way audio, мгновенный сброс, неверное направление или тестовый трафик
- **Типичный для направления** — разговорный мобайл vs IVR / колл-центр различаются
- **Аномально длинный** — парковка, hold music или маршрут, который не рвёт; бывает и реально качественный трафик

ACD India Mobile часто короче US residential DID. Снова: базис по префиксу, не глобальное правило «три минуты».

### Как ACD жжёт маржу

- Короткий ACD: меньше тарифицируемых минут на connect; жалобы на тишину
- FAS: вы можете *платить* за фейковые ответы и *выставлять* клиентам, которые потом спорят
- ACD падает у одного вендора, у остальных держится: проблема вендора, не направления

## PDD — Post-Dial Delay

PDD — время от seizure (INVITE наружу) до ring, early media или SIP progress. Высокий PDD — абоненты бросают в hunt.

В опте hunts складывают PDD: таймаут вендора A + таймаут вендора B = ориджинатор уже сбросил.

### Что значит высокий PDD

- Терминатор медленно отдаёт 18x / 183 / 200
- Слишком много failover в hunt
- SIP, congestion или вендор, который паркует INVITE
- Свой CPS-лимитер или потолок каналов

### Как PDD жжёт маржу

Сбой до ответа часто **не тарифицируется**, но следующий вызов ориджинатор отправит другому опту. ASR потом падает как вторичный эффект PDD.

## Размер выборки до действия

Пять неуспешных вызовов — не событие качества. Алерты только если:

- Минимум попыток (или минут) в окне
- Тот же код направления, не «весь вендор»
- Свой скользящий базис, не Wikipedia «хороший ASR — 60%»

Профиль мониторинга — **на ориджинатора и на терминатора**. Один глобальный порог убьёт India, «защищая» US.

## Алерт, deprioritize или автоблок

Три действия, не одна паника:

- **Алерт** (email / Telegram) — первое нарушение, ночь или смена микса ориджинатора. Человек слушает запись [Autotester](/products/ixc-autotester).
- **Deprioritize** — ASR/ACD ниже пола, но трафик живой; опустить вендора в [LCR](/blog/lcr-routing-voip), оставить failover.
- **Автоблок** — жёсткий пол + достаточная выборка, **profit** в минусе по префиксу или FAS с автотеста. Снимать блок после прошедшего теста, не после письма вендора.

Ещё алерт на **loss of traffic** (объём в ноль). Часто это авария вендора, не просадка качества.

Пороги качества не заменяют верный [rate deck](/blog/voip-rate-deck-management). Они поверх него. Резкие аномалии ASR — ещё и в [антифрод](/blog/voip-fraud-prevention).

## IXC: мониторинг, автотест, история в CDR

На [IXC Softswitch](/products/softswitch):

- [Monitoring Tool](/products/monitoring-tool) — ASR, ACD, PDD и profit vs пороги в реальном времени; алерты по ориджинаторам и терминаторам; автоблок; trouble-ticket вендору; Telegram; лог событий
- [IXC Autotester](/products/ixc-autotester) — расписание SIP/H.323 тест-вызовов, MP3, FAS, пока вендор не закреплён в LCR
- История маршрутизации в CDR — какой вендор реально взял вызов, когда качество сдвинулось

## Типичные ошибки

- Одно число ASR на все направления
- Автоблок на пятиминутном окне из восьми вызовов
- Высокий ASR как «хорошо» без ACD и записи
- Игнор PDD, пока ориджинаторы не уйдут
- Смотреть только терминатора, никогда микс ориджинатора
- Нет автотеста перед продвижением дешёвого вендора в LCR
- Алерты, по которым никто не действует (поток писем)

## Итог

ASR — ответы к попыткам, ACD — сколько длились ответы, PDD — сколько ждал абонент. Маржа опта следует за этими тремя **по направлению и вендору**, с порогом выборки, затем алерт / deprioritize / автоблок. Мониторинг + записи автотеста, не таблица «хороших процентов».

[Monitoring Tool](/products/monitoring-tool), [Autotester](/products/ixc-autotester) или [написать в sales](/#get-in-touch).`;

const uk = `**ASR**, **ACD** і **PDD** — три цифри якості, які оптовий стіл дивиться весь день. [LCR](/blog/lcr-routing-voip) ранжує вендорів за тарифом; ці KPI вирішують, кого взагалі пускати в рейтинг. Правильний [rate deck](/blog/voip-rate-deck-management) і [білінг](/blog/voip-billing-softswitch) не втримають ориджинаторів, якщо answer rate впав.

Це не друга стаття про стратегію маршрутизації. Це що означає кожен KPI на Class 4 свічі, як він рухає маржу і які події мають **алертити**, **депріоритезувати** або **автоблокувати** термінатора.

## Три KPI в одному рядку

- **ASR (Answer-Seizure Ratio)** — з надісланих викликів скільки відповіли
- **ACD (Average Call Duration)** — скільки тривали відповідені
- **PDD (Post-Dial Delay)** — скільки чекав абонент до ring / progress

Четвертий звіт, **NER** (Network Effectiveness Ratio), вважає частину невідповідей (busy, unallocated) як «мережа ОК». Корисно в аналітиці; торгівля живе на ASR, ACD і PDD.

## ASR — Answer-Seizure Ratio

ASR = відповідені / seizures (спроби). У SIP це зазвичай 200 OK з медіа проти INVITE, що пішли зі свіча до термінатора — або, на іншій нозі, INVITE від ориджинатора.

### Оптові приклади, не одне глобальне «добре»

- **US DID / US Fixed** — часто 40–70%+ залежно від CLI і міксу (розмова vs кол-центр). Нижче 20% на чистому US-префіксі — червоний прапор.
- **India Mobile** — 15–35% буває нормою для частини CLI, часу доби й кампаній. 50%+ може бути *занадто* добре і варто перевірити FAS.

Не порівнюйте ASR India Mobile з US DID. Порівнюйте вендора з **тим самим напрямком, тим самим вікном, своїм базисом**.

### ASR ориджинатора vs термінатора

- **ASR термінатора** — чи доставив вендор трафік, який ви йому надіслали?
- **ASR ориджинатора** — чи не шле клієнт невикликуваний мікс (кривий CLI, роботи, тести)?

Заблокувати не той бік — типова помилка NOC.

### Як ASR палить маржу

Зазвичай тарифікують **відповідені хвилини**, не спроби. Низький ASR усе одно коштує:

- Ориджинатори йдуть, коли *їхні* абоненти не додзвонюються
- CPS і канали з’їдають невдалі hunts
- Ви виглядаєте гірше за конкурента з тим самим тарифом і кращим пулом вендорів

Високий ASR — не завжди прибуток. FAS і voicemail-ферми надувають answer rate непридатним аудіо. Пара — ACD і запис.

## ACD — Average Call Duration

ACD = сума тривалості відповідених / число відповідених. На IXC ACD для операторів — це **годинник** (тривалість), не загадковий індекс.

### Короткий і довгий ACD

- **Дуже короткий** (секунди) — FAS, one-way audio, миттєвий скид, хибний напрямок або тестовий трафік
- **Типовий для напрямку** — розмовний мобайл vs IVR / кол-центр відрізняються
- **Аномально довгий** — парковка, hold music або маршрут, який не рве; буває й реально якісний трафік

ACD India Mobile часто коротший за US residential DID. Знову: базис за префіксом, не глобальне правило «три хвилини».

### Як ACD палить маржу

- Короткий ACD: менше тарифікованих хвилин на connect; скарги на тишу
- FAS: ви можете *платити* за фейкові відповіді й *виставляти* клієнтам, які потім сперечаються
- ACD падає в одного вендора, в інших тримається: проблема вендора, не напрямку

## PDD — Post-Dial Delay

PDD — час від seizure (INVITE назовні) до ring, early media або SIP progress. Високий PDD — абоненти кидають у hunt.

В опті hunts складають PDD: таймаут вендора A + таймаут вендора B = ориджинатор уже скинув.

### Що означає високий PDD

- Термінатор повільно віддає 18x / 183 / 200
- Забагато failover у hunt
- SIP, congestion або вендор, який паркує INVITE
- Свій CPS-лімітер або стеля каналів

### Як PDD палить маржу

Збій до відповіді часто **не тарифікується**, але наступний виклик ориджинатор надішле іншому опту. ASR потім падає як вторинний ефект PDD.

## Розмір вибірки до дії

П’ять невдалих викликів — не подія якості. Алерти лише якщо:

- Мінімум спроб (або хвилин) у вікні
- Той самий код напрямку, не «весь вендор»
- Свій ковзний базис, не Wikipedia «хороший ASR — 60%»

Профіль моніторингу — **на ориджинатора і на термінатора**. Один глобальний поріг уб’є India, «захищаючи» US.

## Алерт, deprioritize або автоблок

Три дії, не одна паніка:

- **Алерт** (email / Telegram) — перше порушення, ніч або зміна міксу ориджинатора. Людина слухає запис [Autotester](/products/ixc-autotester).
- **Deprioritize** — ASR/ACD нижче підлоги, але трафік живий; опустити вендора в [LCR](/blog/lcr-routing-voip), лишити failover.
- **Автоблок** — жорстка підлога + достатня вибірка, **profit** у мінусі за префіксом або FAS з автотесту. Знімати блок після тесту, що пройшов, не після листа вендора.

Ще алерт на **loss of traffic** (обсяг у нуль). Часто це аварія вендора, не просадка якості.

Пороги якості не замінюють правильний [rate deck](/blog/voip-rate-deck-management). Вони поверх нього. Різкі аномалії ASR — ще й у [антифрод](/blog/voip-fraud-prevention).

## IXC: моніторинг, автотест, історія в CDR

На [IXC Softswitch](/products/softswitch):

- [Monitoring Tool](/products/monitoring-tool) — ASR, ACD, PDD і profit vs пороги в реальному часі; алерти за ориджинаторами й термінаторами; автоблок; trouble-ticket вендору; Telegram; лог подій
- [IXC Autotester](/products/ixc-autotester) — розклад SIP/H.323 тест-викликів, MP3, FAS, поки вендор не закріплений у LCR
- Історія маршрутизації в CDR — який вендор реально взяв виклик, коли якість зрушила

## Типові помилки

- Одне число ASR на всі напрямки
- Автоблок на п’ятихвилинному вікні з восьми викликів
- Високий ASR як «добре» без ACD і запису
- Ігнор PDD, поки ориджинатори не підуть
- Дивитися лише термінатора, ніколи мікс ориджинатора
- Немає автотесту перед просуванням дешевого вендора в LCR
- Алерти, за якими ніхто не діє (потік листів)

## Підсумок

ASR — відповіді до спроб, ACD — скільки тривали відповіді, PDD — скільки чекав абонент. Маржа опту йде за цими трьома **за напрямком і вендором**, з порогом вибірки, потім алерт / deprioritize / автоблок. Моніторинг + записи автотесту, не таблиця «хороших відсотків».

[Monitoring Tool](/products/monitoring-tool), [Autotester](/products/ixc-autotester) або [написати в sales](/#get-in-touch).`;

const zh = `**ASR**、**ACD** 与 **PDD** 是批发交易台整天盯的三个质量数字。[LCR](/blog/lcr-routing-voip) 按费率给供应商排序；这些 KPI 决定谁有资格进入排序。正确的[费率表](/blog/voip-rate-deck-management)和[计费](/blog/voip-billing-softswitch)留不住客户，如果接通率崩了。

这不是又一篇路由策略文。它讲的是每个 KPI 在 4 类交换机上的含义、如何推动利润，以及哪些事件应 **告警**、**降权** 或 **自动封锁** 落地供应商。

## 三个 KPI，一行说完

- **ASR（Answer-Seizure Ratio，应答占用比）** — 你送出的呼叫中，多少被接通
- **ACD（Average Call Duration，平均通话时长）** — 这些接通通话持续多久
- **PDD（Post-Dial Delay，拨号后时延）** — 主叫等到振铃或进度音花了多久

第四个报表 **NER**（Network Effectiveness Ratio，网络有效比）把部分未接通（忙、空号）算作网络正常。分析有用；批发交易仍活在 ASR、ACD、PDD 上。

## ASR — 应答占用比

ASR = 接通数 / seizures（试呼）。在 SIP 上通常是带媒体的 200 OK，对比从交换机发向落地的 INVITE — 或另一条腿上，来自发起方的 INVITE。

### 批发例子，不是全球统一的“好”

- **US DID / US 固网** — 常在 40–70%+，取决于 CLI 质量以及是对话还是呼叫中心。干净的美国前缀低于 20% 是红旗。
- **India Mobile** — 15–35% 对部分 CLI、时段与营销混合可以正常。50%+ 可能 *太好*，值得查 FAS。

不要拿 India Mobile 的 ASR 去比 US DID。把供应商与 **同一目的地、同一窗口、你自己的基线** 比较。

### 发起方 vs 落地 ASR

- **落地 ASR** — 这个供应商有没有完成你送给他的话务？
- **发起方 ASR** — 这个客户是否在送打不通的混合（错误 CLI、机器人、测试）？

封错一边是 NOC 的常见错误。

### ASR 如何烧利润

通常按 **接通分钟** 计费，不是按试呼。低 ASR 仍然花钱：

- 发起方流失，因为 *他们的* 主叫打不通
- 失败 hunt 占用 CPS 与通道
- 你看起来不如费率相同、供应商池更好的对手

高 ASR 不总是利润。FAS 与语音信箱农场用不可用音频抬高接通率。ASR 必须配 ACD 和录音。

## ACD — 平均通话时长

ACD = 接通总时长 / 接通次数。在 IXC，给运营商看的 ACD 是 **时钟**（时长），不是神秘指数。

### 短 ACD 与长 ACD

- **极短**（数秒）— FAS、单向音、立即挂断、错误目的地或测试话务
- **目的地典型** — 对话型移动与 IVR / 呼叫中心会不同
- **异常长** — 停泊、等待音乐或从不释放的路由；也可能是真正高质量话务

India Mobile 的 ACD 往往短于美国住宅 DID。同样：按前缀基线，不是全球三分钟规则。

### ACD 如何烧利润

- 短 ACD：每次接通可计费分钟更少；发起方抱怨死音
- FAS：你可能为假接通 *付钱*，再向随后争议的客户 *开账*
- 一个供应商 ACD 塌、其他仍稳：问题在供应商，不在目的地

## PDD — 拨号后时延

PDD 是从占用（INVITE 出）到主叫听到振铃、早期媒体或 SIP progress 的时间。高 PDD 就是主叫在 hunt 中挂断。

批发 hunt 让 PDD 累加：供应商 A 超时 + 供应商 B 超时 = 发起方已经挂了。

### 高 PDD 意味着什么

- 落地对 18x / 183 / 200 反应慢
- hunt 中 failover 太多
- SIP 问题、拥塞，或把 INVITE 停住的供应商
- 你自己的 CPS 限制或通道上限

### PDD 如何烧利润

应答前失败往往 **不计费**，但你仍失去发起方的下一次试呼 — 他们改送给别的批发。ASR 随后作为 PDD 的二阶效应下降。

## 行动前的样本量

五通失败呼叫不是质量事件。告警要满足：

- 窗口内最低试呼数（或分钟数）
- 同一目的地代码，不是“整个供应商”
- 你的滚动基线，不是维基上“好 ASR 是 60%”

监控配置文件按 **发起方与落地分别** 分配。一个全局阈值会毁掉 India，同时“保护”美国。

## 告警、降权或自动封锁

三种动作，不是一个恐慌按钮：

- **告警**（邮件 / Telegram）— 首次越限、非工作时间，或发起方混合变化。人去听 [Autotester](/products/ixc-autotester) 录音。
- **降权** — ASR/ACD 低于下限但话务仍真实；在 [LCR](/blog/lcr-routing-voip) 中下调该供应商，留作 failover。
- **自动封锁** — 硬下限 + 足够样本，该前缀 **利润** 为负，或自动测试检出 FAS。通过测试后再解封，不是看供应商邮件。

也对 **话务丢失**（量掉到零）告警。那常常是供应商中断，不是质量下滑。

质量下限不能替代正确的[费率表](/blog/voip-rate-deck-management)。它们叠在上面。突发 ASR 异常也属于[反欺诈手册](/blog/voip-fraud-prevention)。

## IXC：监控、自动测试、CDR 历史

在 [IXC Softswitch](/products/softswitch) 上：

- [Monitoring Tool](/products/monitoring-tool) — 实时 ASR、ACD、PDD 与利润对照阈值；对发起方与落地告警；自动封锁；向供应商发故障单；Telegram；事件日志
- [IXC Autotester](/products/ixc-autotester) — 定时 SIP/H.323 测试呼叫、MP3、FAS 检测，供应商才能留在 LCR
- CDR 上的路由历史 — 质量变动时实际接走呼叫的是哪家供应商

## 常见错误

- 所有目的地共用一个 ASR 数字
- 在五分钟、八通呼叫的窗口上自动封锁
- 把高 ASR 当“好”却没有 ACD 和录音
- 忽略 PDD 直到发起方离开
- 只看落地，从不看发起方混合
- 廉价供应商进入 LCR 前不做自动测试
- 没人能处理的告警（邮件洪水）

## 小结

ASR 是接通对试呼，ACD 是这些接通持续多久，PDD 是主叫等了多久。批发利润跟着这三项 **按目的地与供应商** 走，先过样本量门槛，再告警 / 降权 / 自动封锁。监控配自动测试录音 — 而不是一张“好百分比”电子表格。

见 [Monitoring Tool](/products/monitoring-tool)、[Autotester](/products/ixc-autotester)，或[联系销售](/#get-in-touch)。`;

export const asrAcdPddWholesaleVoipPost: BlogPost = {
  slug: 'asr-acd-pdd-wholesale-voip',
  date: '2026-11-16',
  updated: '2026-11-16',
  author: 'Oleksii Vinogradov',
  category: 'Guides',
  tags: [
    'asr voip',
    'acd voip',
    'pdd voip',
    'voip quality metrics',
    'wholesale voip',
    'softswitch',
    'lcr'
  ],
  image: 'https://ixc.ua/blog/asr-acd-pdd-wholesale-voip-og.jpg',
  localImage: '/blog/asr-acd-pdd-wholesale-voip.webp',
  imageObjectFit: 'contain',
  en: {
    title: 'ASR, ACD, and PDD Explained for Wholesale VoIP Operators',
    description:
      'Wholesale VoIP ASR, ACD, and PDD: what each KPI means, how they move margin, and when to alert, deprioritize, or auto-block a terminator.',
    excerpt:
      'What ASR, ACD, and PDD mean on a Class 4 switch, how they burn margin, and when to alert vs auto-block a terminator.',
    content: en,
    faq: [
      {
        q: 'What is ASR in VoIP?',
        a: 'Answer-Seizure Ratio — answered calls divided by seizures (attempts). On a wholesale switch you watch terminator ASR per destination and originator ASR for mix quality, not one network-wide number.'
      },
      {
        q: 'What is a good ASR for wholesale VoIP?',
        a: 'There is no global good ASR. US DID is often far higher than India Mobile on the same platform. Compare a vendor to your baseline for that prefix and window, not to another destination.'
      },
      {
        q: 'What is the difference between ACD and PDD?',
        a: 'ACD is average duration of answered calls. PDD is how long the caller waited before ring or progress. Short ACD often means FAS or dead air; high PDD means hangups in the hunt before anyone answers.'
      },
      {
        q: 'Should I auto-block a vendor on low ASR?',
        a: 'Only after a minimum sample, on that destination — not the whole vendor. First breach is usually an alert; real traffic below floor can be deprioritized in LCR; hard floor plus profit loss or FAS from autotest is auto-block.'
      },
      {
        q: 'Do I need autotest if I already monitor ASR and ACD?',
        a: 'Yes. Live KPIs show that quality moved; a scheduled test call with an MP3 tells you whether it is FAS, voicemail, one-way audio, or a real outage before you promote or unblock a vendor.'
      }
    ]
  },
  ru: {
    title: 'ASR, ACD и PDD для wholesale VoIP: что это и как бьёт по марже',
    description:
      'ASR, ACD и PDD в оптовом VoIP: что означает каждый KPI, как двигает маржу и когда алертить, деприоритизировать или автоблокировать терминатора.',
    excerpt:
      'Что значат ASR, ACD и PDD на Class 4 свитче, как жгут маржу и когда алерт vs автоблок терминатора.',
    content: ru,
    faq: [
      {
        q: 'Что такое ASR в VoIP?',
        a: 'Answer-Seizure Ratio — отвеченные к seizures (попыткам). На оптовом свитче смотрят ASR терминатора по направлению и ASR ориджинатора по миксу, не одно число на всю сеть.'
      },
      {
        q: 'Какой ASR считается хорошим в опте?',
        a: 'Глобального «хорошего» ASR нет. US DID обычно сильно выше India Mobile на той же платформе. Сравнивайте вендора со своим базисом по префиксу и окну, не с другим направлением.'
      },
      {
        q: 'Чем ACD отличается от PDD?',
        a: 'ACD — средняя длительность отвеченных. PDD — сколько ждал абонент до ring или progress. Короткий ACD часто FAS или тишина; высокий PDD — сбросы в hunt до ответа.'
      },
      {
        q: 'Нужно ли автоблокировать вендора при низком ASR?',
        a: 'Только после минимальной выборки и по этому направлению — не по всему вендору. Первое нарушение обычно алерт; живой трафик ниже пола можно опустить в LCR; жёсткий пол плюс минус по profit или FAS с автотеста — автоблок.'
      },
      {
        q: 'Нужен ли автотест, если уже мониторят ASR и ACD?',
        a: 'Да. Живые KPI показывают, что качество сдвинулось; тест-вызов с MP3 говорит, это FAS, voicemail, one-way audio или авария — до повышения или разблокировки вендора.'
      }
    ]
  },
  uk: {
    title: 'ASR, ACD і PDD для wholesale VoIP: що це і як б’є по маржі',
    description:
      'ASR, ACD і PDD в оптовому VoIP: що означає кожен KPI, як рухає маржу і коли алертити, депріоритезувати або автоблокувати термінатора.',
    excerpt:
      'Що означають ASR, ACD і PDD на Class 4 свічі, як палять маржу і коли алерт vs автоблок термінатора.',
    content: uk,
    faq: [
      {
        q: 'Що таке ASR у VoIP?',
        a: 'Answer-Seizure Ratio — відповідені до seizures (спроб). На оптовому свічі дивляться ASR термінатора за напрямком і ASR ориджинатора за міксом, не одне число на всю мережу.'
      },
      {
        q: 'Який ASR вважається добрим в опті?',
        a: 'Глобального «доброго» ASR немає. US DID зазвичай значно вищий за India Mobile на тій самій платформі. Порівнюйте вендора зі своїм базисом за префіксом і вікном, не з іншим напрямком.'
      },
      {
        q: 'Чим ACD відрізняється від PDD?',
        a: 'ACD — середня тривалість відповідених. PDD — скільки чекав абонент до ring або progress. Короткий ACD часто FAS або тиша; високий PDD — скиди в hunt до відповіді.'
      },
      {
        q: 'Чи треба автоблокувати вендора при низькому ASR?',
        a: 'Лише після мінімальної вибірки й за цим напрямком — не за всім вендором. Перше порушення зазвичай алерт; живий трафік нижче підлоги можна опустити в LCR; жорстка підлога плюс мінус по profit або FAS з автотесту — автоблок.'
      },
      {
        q: 'Чи потрібен автотест, якщо вже моніторять ASR і ACD?',
        a: 'Так. Живі KPI показують, що якість зрушила; тест-виклик з MP3 каже, це FAS, voicemail, one-way audio чи аварія — до підвищення або розблокування вендора.'
      }
    ]
  },
  zh: {
    title: '面向批发 VoIP 运营商的 ASR、ACD 与 PDD 解析',
    description:
      '批发 VoIP 的 ASR、ACD 与 PDD：每个 KPI 的含义、如何推动利润，以及何时告警、降权或自动封锁落地供应商。',
    excerpt:
      '4 类交换机上 ASR、ACD、PDD 的含义，如何烧利润，以及何时告警或自动封锁落地。',
    content: zh,
    faq: [
      {
        q: 'VoIP 中的 ASR 是什么？',
        a: 'Answer-Seizure Ratio（应答占用比）——接通数除以 seizures（试呼）。批发交换机上按目的地看落地 ASR，并看发起方 ASR 以判断混合质量，而不是全网一个数字。'
      },
      {
        q: '批发 VoIP 怎样才算好的 ASR？',
        a: '没有全球统一的好 ASR。同一平台上 US DID 往往远高于 India Mobile。把供应商与该前缀、该窗口的基线比，不要与另一个目的地比。'
      },
      {
        q: 'ACD 和 PDD 有何区别？',
        a: 'ACD 是接通通话的平均时长。PDD 是主叫等到振铃或进度音的时间。短 ACD 常是 FAS 或死音；高 PDD 是应答前 hunt 中挂断。'
      },
      {
        q: 'ASR 低就该自动封锁供应商吗？',
        a: '仅在有足够样本、且针对该目的地时——不是整个供应商。首次越限通常告警；真实话务低于下限可在 LCR 中降权；硬下限加上利润亏损或自动测试检出 FAS 才自动封锁。'
      },
      {
        q: '已经监控 ASR 和 ACD，还需要自动测试吗？',
        a: '需要。实时 KPI 显示质量变了；带 MP3 的定时测试呼叫能区分 FAS、语音信箱、单向音或真实中断，然后再提升或解封供应商。'
      }
    ]
  }
};
