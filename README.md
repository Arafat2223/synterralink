
# SynterraLink — MVP

Готовый минимальный шаблон на **Next.js 14 + TypeScript + Tailwind** с мок‑API и страницами:
- Home (`/`)
- Ideas Hub (`/ideas`)
- Publish Idea (`/ideas/new`)
- Idea Detail (`/ideas/[id]`)
- Плейсхолдеры: `/ai`, `/community`, `/team`, `/about`, `/profile`

## Как запустить
```bash
# 1) Установить зависимости
npm install
# 2) Запустить dev-сервер
npm run dev
```

По умолчанию используется in-memory store (данные пропадают при рестарте dev сервера).

Если список проектов пуст или не обновляется на главной — зайдите на `/ideas` (данные тянутся с API).

### Переменные окружения
Для корректной SSR загрузки по абсолютному URL можно указать:
```
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```
(в dev это опционально).
