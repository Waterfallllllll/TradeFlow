---
version: alpha
name: TradeFlow Client Cabinet
description: Дизайн-система личного кабинета клиента торговой компании. Покупатель быстро понимает состояние заявки, состав предложения, предварительную сумму и доступность счёта.
---

# TradeFlow Client Cabinet

Дизайн личного кабинета покупателя. Нормативные значения задают YAML-токены, проза объясняет, как их применять. Исходные требования: `@technical-specification.md`.

## Overview

Кабинет выглядит как спокойный B2B-сервис: светлый фон, белые карточки, тёмно-синяя типографика и один бирюзовый акцент для главного действия. Интерфейс должен вызывать ощущение порядка, прозрачности и контроля, без ощущения внутренней админки сотрудника.

Целевая аудитория — покупатели торговой компании. Им нужно за несколько секунд понять номер заявки, текущий этап, сколько позиций уже подобрано, предварительную стоимость и можно ли скачать счёт.

Плотность средняя: достаточно воздуха между блоками, но без пустых декоративных зон. Главный экран — страница одной заявки. Информация подаётся с точки зрения клиента: что происходит сейчас, нужно ли его действие, что будет дальше.

Два процесса всегда разделены визуально и текстом:

- обработка заявки — вертикальный или горизонтальный прогресс из пяти этапов;
- оплата — отдельный статус рядом со счётом.

Демонстрационная панель проверяющего не маскируется под клиентский UI. Она живёт отдельно, на тёплой бумажной поверхности, с явной подписью, что это инструмент демонстрации состояний.

Начальное состояние экрана соответствует учебной заявке: подобраны 9 из 10 позиций, одна позиция ещё в подборе, итог предварительный.

## Colors

Палитра держится на холодных нейтралях и одном рабочем акценте. Цвет сообщает статус, а не украшает страницу.

- **Primary (#1B4D6E):** глубокий торговый синий для заголовков, ключевых цифр и фирменной шапки.
- **On-primary (#FFFFFF):** текст на синей шапке и на залитых синих поверхностях.
- **Secondary (#4F5D68):** сланец для подписей, метаданных и второстепенного текста.
- **On-secondary (#FFFFFF):** текст на плотной сланцевой заливке, если она используется.
- **Tertiary (#0C5C73):** бирюза главного действия — скачать счёт, подтвердить понятный CTA.
- **On-tertiary (#FFFFFF):** текст на бирюзовой кнопке.
- **Tertiary-hover (#09485A):** затемнение бирюзы при наведении.
- **Neutral (#F3F6F8):** холодный фон страницы.
- **Surface (#F3F6F8):** базовая поверхность приложения.
- **On-surface (#1A2330):** основной текст.
- **Surface-container (#FFFFFF):** карточки, таблица, блоки реквизитов.
- **Surface-container-low (#E8EEF2):** дорожки прогресса, разделители зон, фон неактивных шагов.
- **Outline (#D3DCE3):** тонкие границы карточек и строк.
- **Error (#B42318):** недоступное действие и критичное пояснение.
- **On-error (#FFFFFF):** текст на красной заливке.
- **Success (#0F7A4A):** завершённый этап и статус «Оплачен».
- **On-success (#FFFFFF):** текст на зелёной заливке.
- **Success-container (#E5F4EC):** мягкий фон успешного статуса.
- **On-success-container (#0B5A38):** текст на успешном фоне.
- **Warning (#B45309):** ожидание оплаты и незавершённый подбор.
- **Warning-container (#FEF3C7):** фон ожидающей позиции и статуса «Ожидает оплаты».
- **On-warning-container (#7C2D12):** текст на предупреждающем фоне.
- **Info-container (#E7F2F6):** фон текущего этапа обработки.
- **On-info-container (#1B4D6E):** текст текущего этапа.
- **Pending (#9A3412):** акцент незавершённого подбора.
- **Pending-container (#FFF7ED):** фон позиции, по которой ещё нет предложения.
- **On-pending-container (#9A3412):** текст состояния «Подбор продолжается».
- **Demo-surface (#F7F1E6):** тёплая бумага демо-панели, чтобы она не сливалась с кабинетом.
- **On-demo-surface (#3F3A32):** текст демо-панели.
- **Focus (#0C5C73):** кольцо фокуса клавиатуры.

Обработанная позиция остаётся на белой карточке. Ожидающая позиция получает `pending-container` и не выглядит как строка с нулевой ценой. Статус оплаты не окрашивает этапы обработки и наоборот.

```yaml
colors:
  primary: "#1B4D6E"
  on-primary: "#FFFFFF"
  secondary: "#4F5D68"
  on-secondary: "#FFFFFF"
  tertiary: "#0C5C73"
  on-tertiary: "#FFFFFF"
  tertiary-hover: "#09485A"
  neutral: "#F3F6F8"
  surface: "#F3F6F8"
  on-surface: "#1A2330"
  surface-container: "#FFFFFF"
  surface-container-low: "#E8EEF2"
  outline: "#D3DCE3"
  error: "#B42318"
  on-error: "#FFFFFF"
  success: "#0F7A4A"
  on-success: "#FFFFFF"
  success-container: "#E5F4EC"
  on-success-container: "#0B5A38"
  warning: "#B45309"
  warning-container: "#FEF3C7"
  on-warning-container: "#7C2D12"
  info-container: "#E7F2F6"
  on-info-container: "#1B4D6E"
  pending: "#9A3412"
  pending-container: "#FFF7ED"
  on-pending-container: "#9A3412"
  demo-surface: "#F7F1E6"
  on-demo-surface: "#3F3A32"
  focus: "#0C5C73"
```

## Typography

Один гротеск с кириллицей — **IBM Plex Sans**. Он держит деловой тон кабинета и хорошо читается в длинных названиях товаров. Для сумм включаются табличные цифры, чтобы колонки стоимости не прыгали.

- **Headlines:** полужирный IBM Plex Sans, плотный интерлиньяж, без декоративного трекинга.
- **Body:** обычное начертание 16px, межстрочный интервал 1.5 — комфортно для пояснений статусов.
- **Labels:** среднее начертание, sentence case, без капса на всю строку.
- **Money:** полужирные табличные цифры; предварительная сумма крупнее итогов строк.

Длинные наименования переносятся на следующую строку. Обрезка многоточием допустима только во второстепенных метаданных, не в названиях «Запрошено» и «Предлагаем».

```yaml
typography:
  headline-lg:
    fontFamily: IBM Plex Sans
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.02em
  headline-md:
    fontFamily: IBM Plex Sans
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: IBM Plex Sans
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.3
  body-lg:
    fontFamily: IBM Plex Sans
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.5
  body-md:
    fontFamily: IBM Plex Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  body-sm:
    fontFamily: IBM Plex Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
  label-lg:
    fontFamily: IBM Plex Sans
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.3
  label-md:
    fontFamily: IBM Plex Sans
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.3
  label-sm:
    fontFamily: IBM Plex Sans
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: 0.02em
  caption:
    fontFamily: IBM Plex Sans
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.4
  money-lg:
    fontFamily: IBM Plex Sans
    fontSize: 28px
    fontWeight: 600
    lineHeight: 1.2
    fontFeature: tnum
  money-md:
    fontFamily: IBM Plex Sans
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.3
    fontFeature: tnum
  sm:
    headline-lg:
      fontFamily: IBM Plex Sans
      fontSize: 26px
      fontWeight: 600
      lineHeight: 1.2
      letterSpacing: -0.02em
    money-lg:
      fontFamily: IBM Plex Sans
      fontSize: 24px
      fontWeight: 600
      lineHeight: 1.2
      fontFeature: tnum
  lg:
    headline-lg:
      fontFamily: IBM Plex Sans
      fontSize: 32px
      fontWeight: 600
      lineHeight: 1.2
      letterSpacing: -0.02em
```

## Layout

На мобильных экранах действует текучая колонка с полями 16px. На планшете поля 24px. На ноутбуке и большом мониторе контент собирается в колонку с максимальной шириной 1200px и полями 32px. Горизонтальная прокрутка всей страницы запрещена.

Ритм строится на шаге 8px с полушагом 4px. Связанные сведения живут внутри карточек с внутренним отступом 24px на desktop и 16px на mobile.

Порядок блоков на странице заявки:

1. Шапка кабинета.
2. Сводка заявки: номер, дата, этап, число подобранных позиций, предварительная сумма.
3. Покупатель и плательщик — два соседних блока, если это разные юрлица.
4. Прогресс обработки заявки, рядом счёт и статус оплаты, затем демо-панель проверяющего. На широком экране обработка стоит слева, счёт и демо-панель — справа. Демо-панель остаётся визуально отделённой.
5. Список товарных позиций.
6. Предварительный итог.

На `lg` и `xl` позиции показываются таблицей. На `sm` и `md` — карточками. В карточке сохраняется пара «Запрошено» / «Предлагаем», количество, цена, сумма и срок отгрузки.

Второстепенные реквизиты можно свернуть в дополнительный блок. На первом экране остаются название, ИНН и роль стороны сделки.

```yaml
spacing:
  base: 16px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  card-padding: 24px
  section-gap: 24px
  screen-sm:
    margin: 16px
    gutter: 16px
    card-padding: 16px
    columns: 4
  screen-md:
    margin: 24px
    gutter: 16px
    card-padding: 20px
    columns: 8
  screen-lg:
    margin: 32px
    gutter: 24px
    max-width: 1200px
    columns: 12
  screen-xl:
    margin: 32px
    gutter: 24px
    max-width: 1200px
    columns: 12
```

## Elevation & Depth

Глубина строится тональными слоями и границами. Фон страницы — `surface`, рабочие блоки — белые `surface-container` с обводкой `outline`. Тени почти не используются: допустима одна очень мягкая тень у шапки, если она липкая.

Иерархия читается так:

- текущий этап — фон `info-container`;
- завершённый этап — маркер `success`;
- ожидающая позиция — фон `pending-container`;
- предварительная сумма — крупная цифра на белой карточке итога;
- демо-панель — отдельный слой `demo-surface`, без попытки выглядеть частью заявки.

Не использовать многослойные тени, стекло, градиентные подложки и цветные полосы ради украшения.

## Shapes

Форма спокойная и деловая. Карточки и таблица получают умеренное скругление, кнопки — чуть меньшее, статусные метки — капсулу. Острые углы и «пузыри» в одном экране не смешиваются.

Интерактивные элементы сохраняют одну семью скруглений: поля и кнопки `md`, карточки `lg`, чипы статусов `full`.

```yaml
rounded:
  none: 0px
  sm: 4px
  md: 8px
  lg: 12px
  xl: 16px
  full: 9999px
```

## Motion & Micro-interaction

Движение короткое и служебное. Наведение и фокус меняют цвет за десятую долю секунды. Появление пояснения статуса чуть длиннее и замедляется к концу. Ничего не крутится бесконечно и не двигается ради эффекта.

Анимируются цвет, прозрачность и короткое смещение. Не анимируются высота таблицы, ширина колонок и пересчёт суммы. При `prefers-reduced-motion` переходы отключаются, состояния остаются различимы цветом и текстом.

Смена этапа в демо-панели мгновенно обновляет прогресс, пояснения и доступность кнопки счёта. Допустим короткий fade пояснения, без театральной анимации степпера.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 140ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** спокойный, точный, клиентский. Пишем как менеджер, который объясняет состояние заявки. Без канцелярита внутренней системы, без рекламных обещаний и восклицательных знаков.
- **Capitalization:** обычный регистр предложений. Заголовки, кнопки и статусы не набираются капсом.
- **Terminology:** «Заявка», «Покупатель», «Плательщик», «Запрошено», «Предлагаем», «Счёт», «Обработка заявки», «Оплата». Не использовать «тикет», «ордер», «инвойс» и «сделка» как замену «заявке». Этапы обработки и статусы оплаты не называть одним словом «статус» без уточнения.
- **Button and action labels:** глагол и результат: «Скачать счёт», «Показать реквизиты», «Скрыть реквизиты». Не использовать «OK», «Submit», «Жми сюда».
- **Empty, loading, and error states:** если предложения ещё нет, писать «Ищем предложение поставщика» или «Подбор продолжается», без цены `0 ₽`. Если счёт ещё не сформирован, объяснить причину: «Счёт появится, когда коммерческое предложение будет подготовлено». Ошибка скачивания называет сбой и предлагает повторить действие.
- **Numbers, dates, and units:** суммы в формате `131 786 ₽` с неразрывным пробелом тысяч и пробелом перед знаком рубля. Даты — `21 декабря 2026`. Количество и единица стоят рядом: `12 шт`. Срок отгрузки, если известен: `отгрузка до 28 декабря 2026`. Если срок неизвестен, поле не заполняется прочерком-нулем, а скрывается или помечается «Срок уточняется».

Канонические статусы обработки:

1. Заявка получена.
2. Проверяем заявку.
3. Подбираем товары у поставщиков.
4. Коммерческое предложение подготовлено.
5. Обработка заявки завершена.

Канонические статусы оплаты:

- Счёт не выставлен.
- Ожидает оплаты.
- Оплачен.

Для текущего этапа всегда есть две фразы: что происходит сейчас и требуется ли действие покупателя. Пример для учебного состояния: «Подбираем оставшуюся позицию у поставщиков. От вас сейчас ничего не требуется.»

## Components

Компоненты ниже задают атомы кабинета. Состояния hover, focus и disabled обязательны для действий. Фокус виден кольцом `focus` толщиной 2px с отступом 2px.

### Buttons

Главная кнопка одна на смысловой блок: «Скачать счёт». Она залита `tertiary`. Вторичная кнопка — контурная, для раскрытия реквизитов. Недоступная кнопка сохраняет размер, теряет акцент и сопровождается текстом причины, а не только серым цветом.

### Status chips

Метки обработки и оплаты визуально разные по месту на странице. Чип этапа не использует формулировки оплаты. Чип оплаты не использует названия этапов подбора.

### Request summary and requisites

Сводка показывает номер, дату, текущий этап, «9 из 10 позиций» и предварительную сумму. Покупатель и плательщик стоят в отдельных карточках с подписями ролей.

### Progress

Пять шагов. Выполненный шаг отмечен, текущий выделен фоном и пояснением, ожидающий приглушён. Рядом с текущим шагом указан следующий этап.

### Product items

Каждая позиция связывает исходный запрос клиента и предложение поставщика. Подписи «Запрошено» и «Предлагаем» обязательны. Ожидающая позиция показывает состояние подбора вместо цены и суммы.

На широком экране — таблица. На узком — карточка без горизонтального скролла.

### Total and invoice

Итог подписан как предварительный, пока есть необработанная позиция. Рядом видны число подобранных позиций и число позиций в подборе. Блок счёта показывает статус оплаты отдельно от этапа обработки.

### Demo panel

Панель проверяющего содержит переключатели этапа обработки и статуса оплаты, подпись «Демонстрационный инструмент» и короткое пояснение, что клиент эти контролы не видит как часть рабочего процесса. Фон `demo-surface`, граница пунктирная или двойная, чтобы панель нельзя было принять за карточку заявки.

```yaml
components:
  button-primary:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.md}"
    padding: 12px
    height: 44px
  button-primary-hover:
    backgroundColor: "{colors.tertiary-hover}"
    textColor: "{colors.on-tertiary}"
  button-primary-disabled:
    backgroundColor: "{colors.surface-container-low}"
    textColor: "{colors.secondary}"
    rounded: "{rounded.md}"
    padding: 12px
    height: 44px
  button-secondary:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: 12px
    height: 44px
  button-secondary-hover:
    backgroundColor: "{colors.info-container}"
    textColor: "{colors.on-info-container}"
  chip-stage-current:
    backgroundColor: "{colors.info-container}"
    textColor: "{colors.on-info-container}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: 8px
  chip-stage-done:
    backgroundColor: "{colors.success-container}"
    textColor: "{colors.on-success-container}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: 8px
  chip-stage-pending:
    backgroundColor: "{colors.surface-container-low}"
    textColor: "{colors.secondary}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: 8px
  chip-payment-unissued:
    backgroundColor: "{colors.surface-container-low}"
    textColor: "{colors.secondary}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: 8px
  chip-payment-awaiting:
    backgroundColor: "{colors.warning-container}"
    textColor: "{colors.on-warning-container}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: 8px
  chip-payment-paid:
    backgroundColor: "{colors.success}"
    textColor: "{colors.on-success}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: 8px
  page-header:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.headline-sm}"
    padding: 16px
    height: 64px
  card-request:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: 24px
  card-requisites:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.lg}"
    padding: 24px
  card-item:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: 16px
  card-item-pending:
    backgroundColor: "{colors.pending-container}"
    textColor: "{colors.on-pending-container}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: 16px
  card-total:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.primary}"
    typography: "{typography.money-lg}"
    rounded: "{rounded.lg}"
    padding: 24px
  banner-action:
    backgroundColor: "{colors.warning-container}"
    textColor: "{colors.on-warning-container}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: 16px
  banner-error:
    backgroundColor: "{colors.error}"
    textColor: "{colors.on-error}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: 16px
  table-header:
    backgroundColor: "{colors.surface-container-low}"
    textColor: "{colors.secondary}"
    typography: "{typography.label-sm}"
    padding: 12px
  demo-panel:
    backgroundColor: "{colors.demo-surface}"
    textColor: "{colors.on-demo-surface}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.lg}"
    padding: 24px
  demo-panel-label:
    backgroundColor: "{colors.demo-surface}"
    textColor: "{colors.pending}"
    typography: "{typography.label-sm}"
  page-surface:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
  page-neutral:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.on-surface}"
  outline-swatch:
    backgroundColor: "{colors.outline}"
    textColor: "{colors.on-surface}"
  focus-ring:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.focus}"
  warning-mark:
    backgroundColor: "{colors.warning-container}"
    textColor: "{colors.warning}"
    typography: "{typography.label-md}"
  on-secondary-swatch:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-secondary}"
    typography: "{typography.label-sm}"
  money-row:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
    typography: "{typography.money-md}"
  caption-meta:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.secondary}"
    typography: "{typography.caption}"
  headline-page:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.headline-lg}"
  body-support:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-lg}"
  label-strong:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-lg}"
```

## Do's and Don'ts

- Do показывать обработку заявки и оплату как два независимых процесса.
- Do считать предварительную сумму только по подобранным позициям и явно писать, что итог может измениться.
- Do визуально связывать «Запрошено» и «Предлагаем» в каждой позиции.
- Do переносить длинные названия товаров и сохранять читаемость на телефоне.
- Do отделять демо-панель от клиентского интерфейса и подписывать её как демонстрационный инструмент.
- Do сохранять контраст WCAG AA не ниже 4.5:1 для обычного текста.
- Do показывать причину, если скачать счёт пока нельзя.
- Don't смешивать оплату счёта с завершением подбора товаров.
- Don't показывать необработанную позицию как товар с ценой `0 ₽`.
- Don't строить страницу как админ-таблицу сотрудника.
- Don't использовать больше одного акцентного цвета для главных действий.
- Don't обрезать важные наименования и допускать горизонтальную прокрутку страницы.
- Don't имитировать скачивание счёта без реального файла.
- Don't добавлять декоративные градиенты, бесконечные анимации и тяжёлые тени.
