<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

# Оглавление правил

Правила проекта лежат в `.cursor/rules/`. Перед работой определи тип задачи и импортируй нужные файлы. Если задача смешанная, подключай все подходящие правила.

## Всегда импортировать

Эти правила нужны в любой задаче:

- `.cursor/rules/project.mdc` — контекст кабинета и список документов
- `.cursor/rules/sources.mdc` — обязательные источники архитектуры, дизайна и технологий
- `.cursor/rules/git.mdc` — ветки, коммиты, запрет работы в `main`
- `.cursor/rules/completion.mdc` — шаги после завершения задачи
- `.cursor/rules/verification.mdc` — `lint` и `build`
- `.cursor/rules/testing.mdc` — создание и запрет правки тестов

## Импортировать по задаче

### Технологии

Импортируй `.cursor/rules/technologies.mdc` и открой `docs/technologies.md`, если задача про:

- выбор или смену стека
- зависимости, `package.json`, `next.config.js`, `jsconfig.json`
- JavaScript, React, Next.js, SCSS, CSS Modules, JSON
- запрет TypeScript, Tailwind и тяжёлых UI-библиотек

### Архитектура

Импортируй `.cursor/rules/architecture.mdc` и открой `docs/architecture.md`, если задача про:

- папки, слои, маршруты и связи модулей
- `app/`, `components/`, `lib/`, `data/`, `styles/`, `public/`
- поток данных, `getRequest()`, расчёты и клиентское состояние
- подготовку каркаса проекта

### Дизайн

Импортируй `.cursor/rules/design.mdc` и открой `docs/Design.md`, если задача про:

- внешний вид, токены, SCSS, адаптив
- тексты интерфейса, иерархию, состояния hover/focus/disabled
- карточки, таблицу позиций, шапку, демо-панель

### Бизнес-логика кабинета

Импортируй `.cursor/rules/cabinet.mdc`, если задача про:

- страницу заявки, статусы обработки и оплаты
- товарные позиции, сумму `131 786 ₽`, ожидающую позицию
- скачивание PDF-счёта и демо-панель состояний

Вместе с этим правилом обычно нужны также `architecture.mdc` и `design.mdc`.

### Публикация

Импортируй `.cursor/rules/render.mdc`, если задача про:

- production-сборку и запуск
- Render, `PORT`, README с командами деплоя
- доступность PDF после публикации

### Документация

Если задача только про документы в `docs/`:

- для ТЗ достаточно `project.mdc` и `sources.mdc`
- для архитектуры дополнительно импортируй `architecture.mdc`
- для дизайна дополнительно импортируй `design.mdc`
- для технологий дополнительно импортируй `technologies.mdc`
- для плана работ открой `docs/plan.md` и `docs/technical-specification.md`

## Как импортировать

1. Прочитай это оглавление.
2. Подключи все правила из блока «Всегда импортировать».
3. По типу задачи подключи правила из блока «Импортировать по задаче».
4. Если правило ссылается на `docs/architecture.md`, `docs/Design.md` или `docs/technologies.md`, открой этот файл до принятия решения.
