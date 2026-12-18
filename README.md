# EXPIM Analytics · Веб-интерфейс

React, TypeScript, Vite, Feature-Sliced Design. [Структура фронтенда](FSD.md) · [Развёртывание](DEPLOY.md).

## Локальный запуск через Docker

Понадобятся Git и запущенный Docker с Compose v2. Освободите порты `5173` и `8000`. Для первой сборки нужен интернет.

Клонируйте оба репозитория в соседние папки. Сохраните имена `frontend` и `backend`, чтобы Compose нашёл оба Dockerfile.

```sh
mkdir expim && cd expim
git clone https://github.com/DmitriyEfimov15/EXPIM-test-client.git frontend
git clone https://github.com/DmitriyEfimov15/EXPIM-test-server.git backend
```

Если обе папки уже есть, перейдите в их общий каталог. Из него запустите оба сервиса одной командой.

```sh
docker compose -f backend/docker-compose.local.yml up -d --build
```

Откройте [интерфейс](http://127.0.0.1:5173) или [документацию API](http://127.0.0.1:8000/docs). При первом запуске API заполнит SQLite тестовыми данными. Без фильтров на странице обзора должны быть видны выручка 6 900 ₽ и прибыль 1 610 ₽.

Если страница не открывается, проверьте логи командой `docker compose -f backend/docker-compose.local.yml logs --tail=50`.

Чтобы остановить проект, выполните команду из того же каталога. Данные останутся в томе Docker.

```sh
docker compose -f backend/docker-compose.local.yml down
```

## Запуск без Docker

Установите Python 3.12 и Node.js 22.13+ ветки 22 или 24 LTS. Откройте два терминала в общем каталоге репозиториев. Команды ниже рассчитаны на macOS и Linux.

В первом терминале запустите API.

```sh
cd backend
python3.12 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -m uvicorn app.main:app --reload
```

Во втором терминале запустите интерфейс.

```sh
cd frontend
npm ci
npm run dev
```

Откройте [http://127.0.0.1:5173](http://127.0.0.1:5173). Vite направляет запросы `/api` на `http://127.0.0.1:8000`. Другой адрес можно задать через `API_URL` перед запуском Vite. Для остановки нажмите `Ctrl+C` в каждом терминале.

При запуске без Docker база хранится отдельно в `backend/expim.db`. Путь можно изменить через `DB_PATH`.

## Проверки фронтенда

В каталоге `frontend` после `npm ci` выполните

```sh
npm run lint
npm test
npm run build
```

Чтобы проверить FIFO в интерфейсе, нажмите на прибыль, затем на продажу за 05.12. Появятся списания из двух партий по разным ценам. [Материалы заданий 1 и 3](https://github.com/DmitriyEfimov15/EXPIM-test-server/tree/HEAD/docs) находятся в репозитории API.

## Компоненты shadcn/ui

В components.json заданы пути FSD. Компоненты размещены в src/shared/ui и подключаются через публичный API слоя. Запуск локального MCP из каталога frontend после npm ci выполняется командой npm run --silent mcp. В доверенном проекте Codex использует конфигурацию .codex/config.toml.

На компьютере кнопка в шапке сайдбара переключает полное и компактное меню. На телефоне доступны нижняя панель и раскрывающееся меню. Карандаш в первом столбце открывает редактирование строки. Стрелка у заголовка показывает порядок сортировки.
