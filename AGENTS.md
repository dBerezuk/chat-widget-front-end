# Project Rules

## Главные файлы проекта

- Перед началом любой задачи прочитай [plan.txt](plan.txt) и этот файл.
- `plan.txt` — главный источник задач, их приоритетов и статусов выполнения. При расхождениях с другими описаниями плана ориентируйся на него.
- Только пользователь редактирует `plan.txt` и отмечает выполненные задачи.
- Агентам запрещено изменять, перезаписывать, форматировать или удалять `plan.txt`, в том числе отмечать задачи выполненными.
- О выполненной работе сообщай в ответе пользователю; статусы в `plan.txt` пользователь обновляет самостоятельно.

## Зависимости

- Зависимости устанавливает пользователь. Если для задачи нужен пакет, сообщи его название, точную команду установки и папку, из которой её нужно выполнить.
- Не запускай команды, которые скачивают или устанавливают зависимости.

## Общие правила написания кода

- Используй `switch/case` вместо цепочек вложенных тернарных операторов и `if/else if`, когда проверяются несколько значений одной переменной (тип, статус, язык, действие и т. п.), особенно если список вариантов может расширяться или уже содержит много проверок. Простые тернарные операторы оставляй для двух вариантов. Правило применяется ко всему коду проекта, включая компоненты, хуки, утилиты, сервисы и скрипты.

## 1. Перед написанием кода

1. Изучи структуру проекта и существующую реализацию.
2. Проверь ui компоненты, elements компоненты, constants, utils, services и глобальные стили.
3. Соблюдай текущую архитектуру, стиль и форматирование.
4. При необходимости проверяй официальную документацию.

## 2. Дизайн

- В папке `design` находятся скриншоты страниц референса — отправная точка для визуального стиля Chat Widget.
- Перед созданием интерфейса изучи референсы и опирайся на их цвета, типографику, отступы, пропорции, формы элементов, границы и тени.
- Поддерживай единый визуальный стиль на всех страницах и в повторно используемых компонентах.
- Состав страниц, содержимое, функции и расположение блоков определяй по задачам Chat Widget и сценариям пользователей. Названия файлов и экраны референса не задают обязательный набор страниц проекта.
- Адаптируй решения из референсов под наш интерфейс и разные размеры экрана. Чужой брендинг и декоративное оформление презентации переносить не нужно.
- Цвета задавай через CSS-переменные или тему Tailwind, шрифты настраивай централизованно.
- Обеспечивай читаемый контраст, управление с клавиатуры, подписи полей и удобные области нажатия.
- Предусматривай состояния загрузки, отсутствия данных и ошибок, включая ошибки валидации форм.

## 3. Архитектура

- Сохраняй текущую структуру Next.js с `src/app/`.
- Создавай папки только по необходимости: `api`, `assets`, `config`, `constants`, `components`, `hooks`, `utils`, `lib`, `services`, `schemas`, `stores`, `types`, `providers`.
- В `components/ui` размещай базовые элементы, в `components/layout` — каркас страниц, в `components/elements` — предметные компоненты.
- Компоненты одной части интерфейса и связанные с ними хуки и данные храни в общей папке по смыслу: например, `sidebar/menu/` для `SidebarMenu` и `SidebarMenuGroup`. Переиспользуй готовые компоненты, передавая нужные данные, вместо создания одинаковой разметки под другую сущность.
- Используй алиасы `@/*` вместо длинных относительных импортов.
- Максимальный размер файла кода — 100 строк. Разделяй файлы по ответственности, без искусственных абстракций.
- Страницы оставляй небольшими, сложную бизнес-логику выноси в сервисы или хуки.
- Используй именованные экспорты. `default` — только когда этого требует фреймворк или библиотека.
- Используем index.ts для импортирование файлов.

## 4. Компоненты

- Один компонент — один файл.
- Используй функциональные компоненты с деструктуризацией props в аргументах.
- Контент модалки передавай обычным `children` типа `ReactNode`, без функций в `children`. Для закрытия по клику снаружи используй общий `useOutside`.
- Props описывай отдельным интерфейсом или типом, а не inline в аргументах функции.
- Для условного рендеринга используй тернарный оператор вместо `if` с отдельными `return`.
- Взаимоисключающие состояния объединяй в один блок условий.
- Для условного отображения без альтернативной ветки используй `&&` вместо `? ... : null`.
- Крупные условные блоки и элементы списков выноси в отдельные компоненты.
- Сложные вычисления выноси из JSX или используй useMemo или useCallback.

## 5. Состояние

- Локальное состояние — `useState` или `useReducer` рядом с местом использования.
- TanStack Query используй для запросов, кеширования, мутаций и инвалидации, при получение данных с сервера если они нужны в Tanstack то через placeholder подставляй их.
- Jotai используй только для общего клиентского состояния.
- Все ключи TanStack Query, включая ключи инвалидации и очистки кеша, бери из `config/query-keys.config.ts`.

## 6. API

- Запросы и бизнес-операции размещай в `services`.
- Не вызывай Axios или `fetch` непосредственно в UI-компонентах.
- Используй общий экземпляр Axios из `api/axios.api.ts`.
- Папки загрузки и URL медиа с бэкенда получай через `config/media.config.ts`.
- Не создавай лишние запросы, запросы в циклах.
- Учитывай двух токевною jwt авторизацию бэкенда.

## 7. Валидация и обработка ошибок

- Хуки и схемы, используемые только одним компонентом, храни рядом с ним. Общие хуки и схемы храни в `hooks` и `schemas`.
- Не дублируй правила валидации.
- Все регулярные выражения храни в `src/constants/regex.constants.ts` и используй через именованные константы.
- Обрабатывай ошибки запросов и отклонённые промисы.
- Не подавляй ошибки молча и не показывай пользователю внутренние ошибки сервера.
- Не дублируй централизованную обработку ошибок и не добавляй необоснованные `try/catch`.
- Не добавляй кнопки Retry и отдельные блоки ошибок запросов через `isError`: ошибки запросов показывает общий обработчик через Sonner. Ошибки валидации оставляй у полей формы.

## 8. TypeScript

- Не используй `any`.
- Предпочитай вывод типов, если явная аннотация не нужна.
- Используй `import type` для импорта типов.
- Переиспользуй существующие типы сущностей через `Pick`, `Omit`, `Partial` или обращение к типу поля.
- Не дублируй поля существующих сущностей inline, включая параметры маршрутов.

## 9. Именование

- Интерфейсы — `I`: `IUser`, `IProduct`.
- Типы — `T`: `TConfig`, `TResponse`.
- Enums — `E`: `EUserRole`, `EOrderStatus`.
- Булевы переменные — `is`: `isLoading`, `isActive`.
- Компоненты и их файлы — `PascalCase`.
- Хуки и их файлы называй в camelCase с префиксом `use`, например `useAuth.ts`, без дефисов.
- Переменные и функции — `camelCase`.
- Константы со статическими данными — `UPPER_SNAKE_CASE`.
- Остальные файлы — `kebab-case` с суффиксами по назначению: `users.service.ts`, `axios.api.ts`, `query-keys.config.ts`.
- Обработчики называй по действию: `onSubmitOrder`, `onChangeSearch`, `onOpenModal`.
- Соблюдай обязательные имена файлов Next.js и существующие соглашения проекта.
- Используй понятные полные имена и короткие функции.
- Удаляй мёртвый код и необоснованные TODO.

## 10. Стили

- Используй Tailwind через `className`.
- Условные классы объединяй через `cn` и twMerge.
- Стандартные иконки импортируй отдельно из `lucide-react`. Собственную графику можно хранить в SVG.
- Для простых переходов, включая открытие и закрытие модалки, используй CSS. Для сложных анимаций используй Framer Motion: `m` с подключённым `LazyMotion` и `AnimatePresence`.
- Предпочитай `transform` и `opacity` с длительностью 150–300 мс.
- Учитывай `prefers-reduced-motion`.

## 11. Производительность

- Используй оптимизацию изображений Next.js и отложенную загрузку вне первого экрана, где это уместно.
- В компонентах `Image` явно указывай `width` и `height`.
- Используй `memo`, `useMemo`, `useCallback` и динамический импорт только при обоснованной необходимости.

## 12. Проверки и форматирование

- Пользователь проверяет изменения самостоятельно.
- Не запускай тесты, линтер, сборку и автоматические проверки интерфейса.
- Обязательно делать пустые строки отступов для разделение логики на вид в коде.
- После изменений обязательно запускай `prettier --write` только для созданных и изменённых файлов, поддерживаемых Prettier, с настройками проекта из `.prettierrc`.

## 13. Компоненты страниц

- Полные страницы размещай в `app` рядом с `page.tsx`, например `EmployeePage.tsx`.
- Компоненты, хуки, схемы, данные и типы, используемые только одной страницей, храни рядом с ней. В `components/elements` оставляй только переиспользуемые компоненты.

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
