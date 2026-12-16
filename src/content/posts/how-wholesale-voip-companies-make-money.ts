import type { BlogPost } from '../blogPosts';

const en = `**Merry Christmas** and a **Happy New Year 2027** from IXC. Since **1999** we have watched the same wholesale story: companies do not make money by “having SIP”. They make it on the **buy/sell spread** that still exists after quality, fraud, unpaid invoices, and stale rates.

This is how a wholesale VoIP company actually earns — and where that spread dies before the January invoice.

## How the money is made

You buy answered minutes from **terminators** and sell them to **originators**. The switch is a P&L machine, not a SIP box:

- Customer (originator) **sell** rate — what you charge
- Vendor (terminator) **cost** rate — what you pay
- Billing increment (6+6, 1+1) and currency
- What actually answered, not what was attempted

On paper a 0.012 sell against a 0.009 cost is three tenths of a cent. Live traffic is never that clean. [LCR](/blog/lcr-routing-voip) only ranks the prices the switch currently holds. [Billing](/blog/voip-billing-softswitch) only rates the CDR after the call. Neither saves a day when the spread is already gone.

## Where margin dies

### Stale [rate decks](/blog/voip-rate-deck-management)

A vendor increase sits in email. LCR keeps sending. You fill volume at a loss until the vendor bill. Holiday weeks make this worse: desks are thin, sheets still arrive.

### Blind cheapest route

The lowest cost with no [ASR / ACD / PDD](/blog/asr-acd-pdd-wholesale-voip) floor looks profitable in the rate sheet and unprofitable in the CDR. Failed hunts still burn CPS. Originators leave.

### FAS and voicemail

False answer inflates ASR and bills minutes nobody wanted. You may pay the terminator and then fight the originator. [Fraud controls](/blog/voip-fraud-prevention) and live FAS/voicemail drop on the call matter more than a year-end spreadsheet.

### Unpaid originators

The spread is theoretical until the money is in. Postpaid without a live credit limit is how a busy December becomes a January write-off. Prepaid and **live balance** cut the call when the wallet is empty.

### One-way audio and long PDD

The call “answered” on signalling and died on media — or the caller hung up in the hunt. You look cheap on the rate and expensive on quality. Same destination, different vendor: block the vendor, not the code.

### A green total that hides negative routes

Company profit and even one partner’s total can be positive while part of the mix is below cost. US DID pays for a losing India Mobile prefix. A percentage route keeps a negative terminator in the blend because the destination still “looks fine” on the week line.

[Profit dynamics](/products/softswitch) shows **incoming revenue**, **profit**, and **outgoing revenue**. The total row is not the decision. Open it **by code**. A negative prefix still in [LCR](/blog/lcr-routing-voip) is real money, not noise under a green sum. [Monitoring](/products/monitoring-tool) can alarm on low profit and auto-block that path — the weekly total will not.

Carrying a losing route on purpose (capacity, relationship, a commitment fill) is a commercial choice. Not knowing which codes pay for which is how the mix eats the spread.

### Two-way deals: one direction pays, the other does not

An IXC commitment is **one direction**: who sends, who receives, which codes, the minute target, and how much has already run. What the partner sends you is a **separate commitment**, often on different codes.

You can hit the target and make money one way. The other way can be short — or full of minutes and still negative. Pushing minutes on the losing direction to keep the partner only makes sense after you have added both sides. A minute graph is not a profit graph. Balance already splits **traffic to us** and **traffic from us**; read route profit the same way.

Missing a target, or dumping junk to hit it, is the obvious miss. The quiet one is a two-way deal that looks fine because you only opened the profitable direction.

## What the switch must show every morning

On [IXC Softswitch](/products/softswitch) this is not a separate BI tool:

- **Profit report** — incoming revenue, profit, outgoing revenue, then **the same by code**, not only the total
- **Variation report** — what went up or down vs last window, including codes that flipped negative
- **Balance report** and **live balance** — both directions of cash, credit limit, Telegram when a limit hits
- **Agreements / commitments** — “we send them” and “they send us” as separate rows: who sends, who receives, the codes, and profit on each direction
- **Current Routes** — suppliers, rates, quality, pending increases before you set sell
- [Monitoring](/products/monitoring-tool) — ASR, ACD, PDD, **and profit** vs thresholds; auto-block
- [Autotester](/products/ixc-autotester) — prove a vendor before it stays in LCR

Quality floors sit on top of a correct deck. A correct deck without credit control still leaks.

## A short year-end desk list

Before the Christmas and New Year spike, while the desk is thin:

- Confirm pending vendor **increases** — do not merge them blind
- Set or review quality floors per destination, not one global ASR
- Autotest anything you promoted on price alone
- Check originator credit and prepaid wallets that will run over the holidays
- Open profit **by code** for the last 14 days. List every negative prefix still in routing — do not stop at the green total
- For each live commitment, open the **other direction**. If one way pays and the other does not, add both before you chase minutes

## Summary

Wholesale VoIP profit is the buy/sell spread that survives rates, quality, FAS, and credit — **per code**, and **on each direction** of a two-way deal. A green total and a filled commitment can both hide the direction that loses. Then [LCR](/blog/lcr-routing-voip), [decks](/blog/voip-rate-deck-management), and [KPIs](/blog/asr-acd-pdd-wholesale-voip) do the rest.

**Merry Christmas. Happy New Year 2027.** Thank you for the traffic this year. See [IXC Softswitch](/products/softswitch) or [talk to sales](/#get-in-touch) when you are ready for 2027.`;

const ru = `**С Рождеством** и **с Новым 2027 годом** от IXC. С **1999** мы видим одну и ту же оптовую историю: деньги делают не «наличием SIP». Их делает **buy/sell спред**, который остаётся после качества, фрода, неоплаченных счетов и устаревших тарифов.

Как wholesale VoIP-компания реально зарабатывает — и где этот спред умирает до январского инвойса.

## Как делают деньги

Покупаете отвеченные минуты у **терминаторов** и продаёте **ориджинаторам**. Свитч — машина P&L, не SIP-коробка:

- **Sell** клиенту (ориджинатор) — что вы берёте
- **Cost** вендора (терминатор) — что вы платите
- Инкремент (6+6, 1+1) и валюта
- Что реально ответили, не что попытались

На бумаге sell 0.012 при cost 0.009 — три десятых цента. Живой трафик так не выглядит. [LCR](/blog/lcr-routing-voip) ранжирует только те цены, что сейчас на свитче. [Биллинг](/blog/voip-billing-softswitch) тарифицирует CDR после вызова. Ни то ни другое не спасёт день, когда спред уже съеден.

## Где умирает маржа

### Устаревшие [rate decks](/blog/voip-rate-deck-management)

Повышение вендора лежит в почте. LCR продолжает слать. Вы набираете объём в минус до счёта вендора. На праздниках стол тонкий, листы всё равно приходят.

### Слепой самый дешёвый маршрут

Минимальный cost без пола [ASR / ACD / PDD](/blog/asr-acd-pdd-wholesale-voip) выгоден в тарифе и убыточен в CDR. Неуспешные hunts жгут CPS. Ориджинаторы уходят.

### FAS и voicemail

Ложный ответ надувает ASR и тарифицирует минуты, которые никто не хотел. Вы можете заплатить терминатору и потом спорить с ориджинатором. [Антифрод](/blog/voip-fraud-prevention) и сброс FAS/voicemail на живом вызове важнее новогодней таблицы.

### Неоплаченные ориджинаторы

Спред теоретический, пока деньги не пришли. Постоплата без живого кредитного лимита — как занятый декабрь становится январским списанием. Prepaid и **live balance** режут вызов, когда кошелёк пуст.

### One-way audio и длинный PDD

Вызов «ответил» по сигнализации и умер на медиа — или абонент бросил в hunt. Вы дешёвые в тарифе и дорогие по качеству. То же направление, другой вендор: блокируйте вендора, не код.

### Зелёный итог, внутри которого минусовые маршруты

Прибыль компании и даже итог по одному партнёру могут быть плюсом, пока часть микса ниже себестоимости. US DID кормит убыточный префикс India Mobile. Процентный маршрут держит минусового терминатора в смеси, потому что направление на недельной строке «выглядит нормально».

[Profit dynamics](/products/softswitch) показывает **incoming revenue**, **profit** и **outgoing revenue**. Строка total — не решение. Откройте **по коду**. Минусовой префикс, который всё ещё в [LCR](/blog/lcr-routing-voip), — это деньги, не шум под зелёной суммой. [Мониторинг](/products/monitoring-tool) может алертить на низкий profit и автоблокировать этот путь — недельный итог этого не сделает.

Осознанно возить убыточный маршрут (ёмкость, отношения, наполнение commitment) — коммерческий выбор. Не знать, какие коды кормят какие, — так микс съедает спред.

### Двусторонний обмен: в одну сторону плюс, во встречную минус

Строка commitment в IXC — это **одно направление**: кто отдаёт трафик, кто принимает, коды, целевые минуты и сколько уже прошло. Встречный поток — **отдельный commitment**, часто на других кодах.

В одну сторону target может быть закрыт и маржа есть. Во встречную — недобор, или минуты есть, а маржа в минусе. Добивать минуты на убыточном направлении, чтобы не потерять партнёра, имеет смысл только если посчитали оба. График минут — не график прибыли. В балансе уже разделены **traffic to us** и **traffic from us**; прибыль по направлениям смотрите так же.

Недобор или слив мусора в target — очевидная ошибка. Тише другая: обмен кажется нормальным, потому что смотрели только ту сторону, где плюс.

## Что свитч должен показывать каждое утро

На [IXC Softswitch](/products/softswitch) это не отдельный BI:

- **Profit report** — incoming revenue, profit, outgoing revenue, затем **то же по коду**, не только total
- **Variation report** — что выросло или упало против прошлого окна, включая коды, ушедшие в минус
- **Balance report** и **live balance** — обе стороны денег, кредитный лимит, Telegram когда лимит сработал
- **Agreements / commitments** — отдельно «мы им» и «они нам»: кто отдаёт, кто принимает, коды и прибыль на каждом направлении
- **Current Routes** — поставщики, тарифы, качество, pending increases до sell
- [Мониторинг](/products/monitoring-tool) — ASR, ACD, PDD и **profit** vs пороги; автоблок
- [Autotester](/products/ixc-autotester) — доказать вендора, пока он не закрепился в LCR

Пороги качества — поверх верного дека. Верный дек без кредита всё равно течёт.

## Короткий список на конец года

До рождественского и новогоднего всплеска, когда на смене мало людей:

- Подтвердить pending **повышения** вендоров — не merge вслепую
- Полы качества по направлениям, не один глобальный ASR
- Автотест всего, что подняли только из-за цены
- Кредит ориджинаторов и prepaid-кошельки, которые уйдут в праздники
- Profit **по коду** за последние 14 дней. Список каждого минусового префикса, который ещё в маршрутизации — не останавливайтесь на зелёном итоге
- По каждому живому commitment откройте **встречное направление**. Если в одну сторону плюс, а во встречную минус — сначала сложите оба, и только потом добивайте минуты

## Итог

Прибыль опта VoIP — buy/sell спред, который остаётся после тарифов, качества, FAS и кредита: **по каждому коду** и **по каждому направлению** обмена. Плюс в итоге и закрытый commitment не значат, что второе направление тоже в плюсе. Дальше [LCR](/blog/lcr-routing-voip), [деки](/blog/voip-rate-deck-management) и [KPI](/blog/asr-acd-pdd-wholesale-voip).

**С Рождеством. С Новым 2027 годом.** Спасибо за трафик в этом году. [IXC Softswitch](/products/softswitch) или [написать в sales](/#get-in-touch), когда будете готовы к 2027.`;

const uk = `**З Різдвом** і **з Новим 2027 роком** від IXC. З **1999** ми бачимо ту саму оптову історію: гроші роблять не «наявністю SIP». Їх робить **buy/sell спред**, який лишається після якості, фроду, неоплачених рахунків і застарілих тарифів.

Як wholesale VoIP-компанія реально заробляє — і де цей спред помирає до січневого інвойсу.

## Як роблять гроші

Купуєте відповідені хвилини в **термінаторів** і продаєте **ориджинаторам**. Свіч — машина P&L, не SIP-коробка:

- **Sell** клієнту (ориджинатор) — що ви берете
- **Cost** вендора (термінатор) — що ви платите
- Інкремент (6+6, 1+1) і валюта
- Що реально відповіли, не що спробували

На папері sell 0.012 при cost 0.009 — три десятих цента. Живий трафік так не виглядає. [LCR](/blog/lcr-routing-voip) ранжує лише ті ціни, що зараз на свічі. [Білінг](/blog/voip-billing-softswitch) тарифікує CDR після виклику. Ні те ні інше не врятує день, коли спред уже з’їдено.

## Де помирає маржа

### Застарілі [rate decks](/blog/voip-rate-deck-management)

Підвищення вендора лежить у пошті. LCR далі шле. Ви набираєте обсяг у мінус до рахунку вендора. На свята стіл тонкий, листи все одно приходять.

### Сліпий найдешевший маршрут

Мінімальний cost без підлоги [ASR / ACD / PDD](/blog/asr-acd-pdd-wholesale-voip) вигідний у тарифі й збитковий у CDR. Невдалі hunts палять CPS. Ориджинатори йдуть.

### FAS і voicemail

Фейкова відповідь надуває ASR і тарифікує хвилини, яких ніхто не хотів. Ви можете заплатити термінатору й потім сперечатися з ориджинатором. [Антифрод](/blog/voip-fraud-prevention) і скид FAS/voicemail на живому виклику важливіші за новорічну таблицю.

### Неоплачені ориджинатори

Спред теоретичний, поки гроші не прийшли. Постоплата без живого кредитного ліміту — як зайнятий грудень стає січневим списанням. Prepaid і **live balance** ріжуть виклик, коли гаманець порожній.

### One-way audio і довгий PDD

Виклик «відповів» по сигналізації й помер на медіа — або абонент кинув у hunt. Ви дешеві в тарифі й дорогі за якістю. Той самий напрямок, інший вендор: блокуйте вендора, не код.

### Зелений підсумок, усередині якого мінусові маршрути

Прибуток компанії і навіть підсумок по одному партнеру можуть бути плюсом, поки частина міксу нижче собівартості. US DID годує збитковий префікс India Mobile. Відсотковий маршрут тримає мінусового термінатора в суміші, бо напрямок на тижневому рядку «виглядає нормально».

[Profit dynamics](/products/softswitch) показує **incoming revenue**, **profit** і **outgoing revenue**. Рядок total — не рішення. Відкрийте **за кодом**. Мінусовий префікс, який досі в [LCR](/blog/lcr-routing-voip), — це гроші, не шум під зеленою сумою. [Моніторинг](/products/monitoring-tool) може алертити на низький profit і автоблокувати цей шлях — тижневий підсумок цього не зробить.

Свідомо возити збитковий маршрут (ємність, відносини, наповнення commitment) — комерційний вибір. Не знати, які коди годують які, — так мікс з’їдає спред.

### Двосторонній обмін: в один бік плюс, у зустрічний мінус

Рядок commitment в IXC — це **один напрямок**: хто віддає трафік, хто приймає, коди, цільові хвилини і скільки вже пройшло. Зустрічний потік — **окремий commitment**, часто на інших кодах.

В один бік target може бути закритий і маржа є. У зустрічний — недобір, або хвилини є, а маржа в мінусі. Добивати хвилини на збитковому напрямку, щоб не втратити партнера, має сенс лише якщо порахували обидва. Графік хвилин — не графік прибутку. У балансі вже розділені **traffic to us** і **traffic from us**; прибуток за напрямками дивіться так само.

Недобір або злив сміття в target — очевидна помилка. Тихіша інша: обмін здається нормальним, бо дивились лише той бік, де плюс.

## Що свіч має показувати щоранку

На [IXC Softswitch](/products/softswitch) це не окремий BI:

- **Profit report** — incoming revenue, profit, outgoing revenue, потім **те саме за кодом**, не лише total
- **Variation report** — що зросло або впало проти минулого вікна, включно з кодами, що пішли в мінус
- **Balance report** і **live balance** — обидва боки грошей, кредитний ліміт, Telegram коли ліміт спрацював
- **Agreements / commitments** — окремо «ми їм» і «вони нам»: хто віддає, хто приймає, коди і прибуток на кожному напрямку
- **Current Routes** — постачальники, тарифи, якість, pending increases до sell
- [Моніторинг](/products/monitoring-tool) — ASR, ACD, PDD і **profit** vs пороги; автоблок
- [Autotester](/products/ixc-autotester) — довести вендора, поки він не закріпився в LCR

Пороги якості — поверх правильного дека. Правильний дек без кредиту все одно тече.

## Короткий список на кінець року

До різдвяного й новорічного сплеску, коли на зміні мало людей:

- Підтвердити pending **підвищення** вендорів — не merge наосліп
- Підлоги якості за напрямками, не один глобальний ASR
- Автотест усього, що підняли лише через ціну
- Кредит ориджинаторів і prepaid-гаманці, які підуть на свята
- Profit **за кодом** за останні 14 днів. Список кожного мінусового префікса, який ще в маршрутизації — не зупиняйтесь на зеленому підсумку
- До кожного живого commitment відкрийте **зустрічний напрямок**. Якщо в один бік плюс, а в зустрічний мінус — спочатку складіть обидва, і лише потім добивайте хвилини

## Підсумок

Прибуток опту VoIP — buy/sell спред, який лишається після тарифів, якості, FAS і кредиту: **за кожним кодом** і **за кожним напрямком** обміну. Плюс у підсумку і закритий commitment не означають, що другий напрямок теж у плюсі. Далі [LCR](/blog/lcr-routing-voip), [деки](/blog/voip-rate-deck-management) і [KPI](/blog/asr-acd-pdd-wholesale-voip).

**З Різдвом. З Новим 2027 роком.** Дякуємо за трафік цього року. [IXC Softswitch](/products/softswitch) або [написати в sales](/#get-in-touch), коли будете готові до 2027.`;

const zh = `**圣诞快乐**，并祝 **2027 年新年快乐** — 来自 IXC。自 **1999** 年起我们看到同一套批发故事：公司赚钱靠的不是“有了 SIP”，而是在质量、欺诈、未收款与过期费率之后仍然存在的 **买卖价差**。

批发 VoIP 公司实际如何赚钱 — 以及这价差如何在一月账单前死掉。

## 钱是怎么赚的

向**落地（terminator）**买入接通分钟，卖给**发起方（originator）**。交换机是 P&L 机器，不是 SIP 盒子：

- 客户（发起方）**卖价** — 你收多少
- 供应商（落地）**成本** — 你付多少
- 计费增量（6+6、1+1）与币种
- 真正接通的，不是试呼的

纸面上卖 0.012、成本 0.009 是零点三美分。活话务从来没有这么干净。[LCR](/blog/lcr-routing-voip) 只排序交换机当前持有的价格。[计费](/blog/voip-billing-softswitch) 只在通话后对 CDR 评级。价差已经没了，谁也救不了那一天。

## 利润死在哪里

### 过期的[费率表](/blog/voip-rate-deck-management)

供应商涨价躺在邮箱里。LCR 继续送。你用亏损堆量，直到供应商账单。节日周更糟：交易台人手少，价表照样到。

### 盲目选最便宜

没有 [ASR / ACD / PDD](/blog/asr-acd-pdd-wholesale-voip) 下限的最低成本，在价表上像赚钱，在 CDR 上亏钱。失败 hunt 仍消耗 CPS。发起方离开。

### FAS 与语音信箱

假接通抬高 ASR，并计费没人要的分钟。你可能付给落地，再和发起方争议。[反欺诈](/blog/voip-fraud-prevention) 以及通话上即时切断 FAS/语音信箱，比年终电子表格更重要。

### 未付款的发起方

钱没到，价差只是理论。没有实时信用额度的后付费，会把忙碌的十二月变成一月核销。预付费与 **live balance** 在钱包空了时切断呼叫。

### 单向音与长 PDD

信令上“接通”、媒体上死掉 — 或主叫在 hunt 中挂断。你在费率上便宜，在质量上昂贵。同一目的地、不同供应商：封供应商，不要封代码。

### 绿色合计里藏着负利润路由

公司利润、甚至单个伙伴的合计都可以是正的，而混合里的一部分低于成本。US DID 在养活亏损的 India Mobile 前缀。百分比路由把负利润落地留在混合里，因为该目的地在周合计上看起来“还行”。

[Profit dynamics](/products/softswitch) 显示 **incoming revenue**、**profit** 与 **outgoing revenue**。合计行不是决策。按**代码**打开。仍在 [LCR](/blog/lcr-routing-voip) 里的负前缀是真金白银，不是绿合计下面的噪声。[监控](/products/monitoring-tool) 可以对低利润告警并自动封锁该路径 — 周合计不会。

故意承载一条亏损路由（容量、关系、凑承诺量）是商务选择。不知道哪些代码在养活哪些，混合就会吃掉价差。

### 双向业务：送出去赚钱，收回来不赚

IXC 里一条 commitment 只是**一个方向**：谁送、谁接、哪些代码、目标分钟、已经走了多少。对方送回来的是**另一条 commitment**，代码往往不一样。

一个方向可以达标而且有利润。另一个方向可以量不够，或者分钟够了仍然亏损。为了留住伙伴去补亏损方向的分钟，要先把两个方向加在一起看。分钟图不是利润图。余额里已经分开 **traffic to us** 和 **traffic from us**；路由利润也要这样分开看。

达不到量，或者用垃圾话务去凑量，是明显的问题。更不容易看见的是：双向看起来没问题，因为只打开了赚钱的那个方向。

## 交换机每天早上必须显示什么

在 [IXC Softswitch](/products/softswitch) 上这不是另一套 BI：

- **Profit report** — incoming revenue、profit、outgoing revenue，然后**按代码看同一套**，不只看合计
- **Variation report** — 相对上一窗口何升何降，包括翻成负数的代码
- **Balance report** 与 **live balance** — 两个方向的现金、信用额度，触限时 Telegram
- **Agreements / commitments** — 「我们送给他们」和「他们送给我们」分开看：谁送、谁接、代码，以及每个方向的利润
- **Current Routes** — 定价前看供应商、费率、质量、待生效涨价
- [监控](/products/monitoring-tool) — ASR、ACD、PDD 与 **利润** 对照阈值；自动封锁
- [Autotester](/products/ixc-autotester) — 供应商留在 LCR 之前先证明

质量下限叠在正确费率表之上。没有信用控制，正确的表仍会漏。

## 年终交易台短清单

圣诞和新年话务上来之前，值班人少的时候：

- 确认待生效供应商**涨价** — 不要盲目 merge
- 按目的地设质量下限，而不是一个全局 ASR
- 对只因价格提升的供应商做自动测试
- 检查会在假期跑起来的发起方信用与预付钱包
- 看最近 14 天**按代码**的利润。列出仍在路由里的每个负前缀 — 不要停在绿色合计
- 对每条还在跑的 commitment，打开**对方送过来的方向**。一边赚钱、另一边不赚，先把两边加总，再去补分钟

## 小结

批发 VoIP 利润是活过费率、质量、FAS 与信用的买卖价差：**按每个代码**，也**按双向里的每个方向**。绿色合计和已经达标的 commitment，都不说明另一个方向也在赚钱。然后才是 [LCR](/blog/lcr-routing-voip)、[费率表](/blog/voip-rate-deck-management) 与 [KPI](/blog/asr-acd-pdd-wholesale-voip)。

**圣诞快乐。2027 年新年快乐。** 感谢今年的话务。准备好迎接 2027 时，见 [IXC Softswitch](/products/softswitch) 或[联系销售](/#get-in-touch)。`;

export const howWholesaleVoipCompaniesMakeMoneyPost: BlogPost = {
  slug: 'how-wholesale-voip-companies-make-money',
  date: '2026-12-15',
  updated: '2026-12-15',
  author: 'Oleksii Vinogradov',
  category: 'Guides',
  tags: [
    'wholesale voip',
    'voip termination',
    'wholesale margin',
    'voip business',
    'softswitch',
    'lcr'
  ],
  image: 'https://ixc.ua/blog/wholesale-voip-new-year-margin-og.jpg',
  localImage: '/blog/wholesale-voip-new-year-margin.webp',
  imageObjectFit: 'contain',
  en: {
    title: 'How Wholesale VoIP Companies Make Money (and Where Margin Dies)',
    description:
      'Wholesale VoIP profit: buy/sell spread, negative routes inside a green total, and two-way deals where one direction pays and the other does not.',
    excerpt:
      'A green total can hide negative routes. One direction of a two-way deal can pay while the other does not — plus the year-end desk list.',
    content: en,
    faq: [
      {
        q: 'How do wholesale VoIP companies make money?',
        a: 'On the buy/sell spread: they buy answered minutes from terminators and sell them to originators. The switch has to keep that spread after increments, quality, FAS, and credit — not merely pass SIP.'
      },
      {
        q: 'What is the buy/sell spread in wholesale voice?',
        a: 'Sell rate to the originator minus cost rate to the terminator, after billing increment. Example numbers on a slide are not live profit; LCR uses the decks currently loaded, and CDRs show what actually answered.'
      },
      {
        q: 'Where does wholesale VoIP margin usually die?',
        a: 'Stale decks, blind cheapest route, FAS, unpaid originators — and two quieter ones: negative prefixes inside a green total, and a two-way deal where one direction pays and the other does not.'
      },
      {
        q: 'Can overall profit be positive while some routes lose money?',
        a: 'Yes. Incoming revenue, profit, and outgoing revenue on the total line can be green while specific codes are below cost. Open profit by code. A percentage blend will keep sending the losing prefix until you see it. Carrying that route on purpose is a choice; not knowing which codes pay for which is the leak.'
      },
      {
        q: 'What if one direction of a commitment makes money and the other does not?',
        a: 'Each IXC commitment is one direction: who sends, who receives, the codes, and a minute target. What the partner sends you is a separate row. Add the profit on both. Hitting the target on the losing direction is not the same as a deal that still makes money.'
      },
      {
        q: 'Is the cheapest terminator always more profitable?',
        a: 'No. Blind lowest cost often fails quality and FAS checks. Failed hunts still consume CPS, originators churn, and you can pay for fake answers. Rank cost only among routes that pass your floors.'
      },
      {
        q: 'What should a Class 4 switch show for profit?',
        a: 'Profit by code (incoming revenue, profit, outgoing revenue), variation including codes that flipped negative, both cash directions and credit limits, each commitment direction and the traffic coming the other way, Current Routes with pending increases, plus ASR/ACD/PDD and profit alerts that can auto-block.'
      }
    ]
  },
  ru: {
    title: 'Как wholesale VoIP-компании зарабатывают (и где умирает маржа)',
    description:
      'Прибыль опта VoIP: buy/sell спред, минусовые маршруты внутри зелёного итога и обмен, где в одну сторону плюс, а во встречную минус.',
    excerpt:
      'Зелёный итог может прятать минусовые маршруты. В одну сторону commitment в плюсе, во встречную — в минусе. Плюс список стола к праздникам.',
    content: ru,
    faq: [
      {
        q: 'Как wholesale VoIP-компании зарабатывают?',
        a: 'На buy/sell спреде: покупают отвеченные минуты у терминаторов и продают ориджинаторам. Свитч должен сохранить спред после инкремента, качества, FAS и кредита — а не просто пропустить SIP.'
      },
      {
        q: 'Что такое buy/sell спред в опте голоса?',
        a: 'Sell ориджинатору минус cost терминатору после инкремента. Цифры на слайде — не живая прибыль; LCR берёт загруженные деки, CDR показывает, что реально ответило.'
      },
      {
        q: 'Где обычно умирает маржа опта VoIP?',
        a: 'Устаревшие деки, слепой самый дешёвый маршрут, FAS, неоплаченные ориджинаторы — и два тихих случая: минусовые префиксы внутри зелёного итога и обмен, где в одну сторону плюс, а во встречную минус.'
      },
      {
        q: 'Может ли общий profit быть плюсом, пока часть маршрутов в минусе?',
        a: 'Да. Incoming revenue, profit и outgoing revenue на строке total могут быть зелёными, а отдельные коды — ниже себестоимости. Откройте profit по коду. Процентный микс продолжит слать убыточный префикс, пока вы его не увидите. Возить его осознанно — выбор; не знать, какие коды кормят какие, — утечка.'
      },
      {
        q: 'Что если в одну сторону commitment в плюсе, а во встречную в минусе?',
        a: 'Каждая строка commitment в IXC — одно направление: кто отдаёт, кто принимает, коды и целевые минуты. Встречный поток — другая строка. Считайте прибыль на обоих. Закрытый target там, где минус, ещё не значит, что обмен в целом в плюсе.'
      },
      {
        q: 'Самый дешёвый терминатор всегда выгоднее?',
        a: 'Нет. Слепой минимальный cost часто проваливает качество и FAS. Неуспешные hunts жгут CPS, ориджинаторы уходят, можно заплатить за фейковые ответы. Стоимость — только среди маршрутов, прошедших полы.'
      },
      {
        q: 'Что Class 4 свитч должен показывать по прибыли?',
        a: 'Profit по коду (incoming revenue, profit, outgoing revenue), variation включая коды в минусе, обе стороны денег и кредитные лимиты, «мы им» и «они нам» с прибылью на каждом направлении, Current Routes с pending increases, плюс алерты ASR/ACD/PDD и profit с автоблоком.'
      }
    ]
  },
  uk: {
    title: 'Як wholesale VoIP-компанії заробляють (і де помирає маржа)',
    description:
      'Прибуток опту VoIP: buy/sell спред, мінусові маршрути всередині зеленого підсумку і обмін, де в один бік плюс, а в зустрічний мінус.',
    excerpt:
      'Зелений підсумок може ховати мінусові маршрути. В один бік commitment у плюсі, у зустрічний — у мінусі. Плюс список столу до свят.',
    content: uk,
    faq: [
      {
        q: 'Як wholesale VoIP-компанії заробляють?',
        a: 'На buy/sell спреді: купують відповідені хвилини в термінаторів і продають ориджинаторам. Свіч має зберегти спред після інкременту, якості, FAS і кредиту — а не просто пропустити SIP.'
      },
      {
        q: 'Що таке buy/sell спред в опті голосу?',
        a: 'Sell ориджинатору мінус cost термінатору після інкременту. Цифри на слайді — не живий прибуток; LCR бере завантажені деки, CDR показує, що реально відповіло.'
      },
      {
        q: 'Де зазвичай помирає маржа опту VoIP?',
        a: 'Застарілі деки, сліпий найдешевший маршрут, FAS, неоплачені ориджинатори — і два тихі випадки: мінусові префікси всередині зеленого підсумку й обмін, де в один бік плюс, а в зустрічний мінус.'
      },
      {
        q: 'Чи може загальний profit бути плюсом, поки частина маршрутів у мінусі?',
        a: 'Так. Incoming revenue, profit і outgoing revenue на рядку total можуть бути зеленими, а окремі коди — нижче собівартості. Відкрийте profit за кодом. Відсотковий мікс далі слатиме збитковий префікс, поки ви його не побачите. Возити його свідомо — вибір; не знати, які коди годують які, — витік.'
      },
      {
        q: 'Що якщо в один бік commitment у плюсі, а в зустрічний у мінусі?',
        a: 'Кожен рядок commitment в IXC — один напрямок: хто віддає, хто приймає, коди й цільові хвилини. Зустрічний потік — інший рядок. Рахуйте прибуток на обох. Закритий target там, де мінус, ще не означає, що обмін у цілому в плюсі.'
      },
      {
        q: 'Найдешевший термінатор завжди вигідніший?',
        a: 'Ні. Сліпий мінімальний cost часто провалює якість і FAS. Невдалі hunts палять CPS, ориджинатори йдуть, можна заплатити за фейкові відповіді. Вартість — лише серед маршрутів, що пройшли підлоги.'
      },
      {
        q: 'Що Class 4 свіч має показувати щодо прибутку?',
        a: 'Profit за кодом (incoming revenue, profit, outgoing revenue), variation включно з кодами в мінусі, обидва боки грошей і кредитні ліміти, «ми їм» і «вони нам» з прибутком на кожному напрямку, Current Routes з pending increases, плюс алерти ASR/ACD/PDD і profit з автоблоком.'
      }
    ]
  },
  zh: {
    title: '批发 VoIP 公司如何赚钱（以及利润死在哪里）',
    description:
      '批发 VoIP 利润：买卖价差、绿色合计里的负利润路由，以及送出去赚钱、收回来不赚的双向业务。',
    excerpt:
      '绿色合计可以藏住负利润路由。一个方向赚钱，对方送回来的方向不赚。另附年终清单。',
    content: zh,
    faq: [
      {
        q: '批发 VoIP 公司如何赚钱？',
        a: '靠买卖价差：向落地买入接通分钟，卖给发起方。交换机必须在计费增量、质量、FAS 与信用之后保住价差 — 而不是仅仅转发 SIP。'
      },
      {
        q: '批发语音中的买卖价差是什么？',
        a: '对发起方的卖价减去对落地的成本，再计计费增量。幻灯片上的数字不是实时利润；LCR 用当前载入的费率表，CDR 显示真正接通了什么。'
      },
      {
        q: '批发 VoIP 利润通常死在哪里？',
        a: '过期费率表、盲目最便宜、FAS、未付款发起方 — 以及两种更不容易看见的：绿色合计里的负前缀，以及一个方向赚钱、对方方向不赚的双向业务。'
      },
      {
        q: '总利润为正时，是否仍可能有亏损路由？',
        a: '会。合计行上的 incoming revenue、profit、outgoing revenue 可以是绿的，而具体代码低于成本。按代码打开利润。百分比混合会继续把亏损前缀送出去，直到你看见它。故意承载是选择；不知道哪些代码在养活哪些，才是泄漏。'
      },
      {
        q: '一个方向赚钱、对方送回来的方向不赚，怎么办？',
        a: 'IXC 里每条 commitment 只是一个方向：谁送、谁接、代码和目标分钟。对方送回来的是另一条。两个方向的利润都要算。亏损方向上达标，不等于整笔交换还在赚钱。'
      },
      {
        q: '最便宜的落地一定更赚钱吗？',
        a: '不一定。盲目最低成本常常过不了质量与 FAS。失败 hunt 仍占 CPS，发起方流失，你还可能为假接通付钱。只在通过下限的路由里比成本。'
      },
      {
        q: '4 类交换机在利润上应显示什么？',
        a: '按代码的利润（incoming revenue、profit、outgoing revenue）、含翻负代码的 variation、两个现金方向与信用额度、「我们送出」和「对方送来」各自的利润、带待涨价的 Current Routes，以及可自动封锁的 ASR/ACD/PDD 与利润告警。'
      }
    ]
  }
};
