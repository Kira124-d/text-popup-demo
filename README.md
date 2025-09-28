# Text Popup Demo (Демонстрация всплывающего окна с текстом)

Простой проект на HTML/CSS/JS, который открывает текст в новом окне при нажатии кнопки. Цель — показать практику использования Git/GitHub: ветки (branches), pull request, issues, GitHub Pages и CI.

## Что в репозитории
- `index.html`, `styles.css`, `script.js` — фронтенд демонстрация.
- `.github/workflows/ci.yml` — простая CI workflow, которая проверяет наличие `index.html`.
- `README.md` — этот файл.
- `CONTRIBUTING.md` — рекомендации по веткам и PR.
- `LICENSE` — MIT.
- `docs/` — (опционально) папка для GitHub Pages.

## Быстрый запуск локально
1. Склонируйте репозиторий:
   ```bash
   git clone https://github.com/<ваше-имя>/<репозиторий>.git
   cd <репозиторий>
   ```
2. Откройте `index.html` в браузере (двойной клик или `open`/`xdg-open`).

## Демонстрация работы с Git — примеры команд
```bash
# создать main ветку и запушить (предполагается, что remote уже настроен)
git checkout -b main
git add .
git commit -m "Initial commit: Text Popup Demo"
git push -u origin main

# создать фичу в отдельной ветке
git checkout -b feature/style-improvements
# внести изменения...
git add .
git commit -m "Improve visuals: update styles"
git push -u origin feature/style-improvements

# открыть Pull Request на GitHub из feature/style-improvements в main
# (через веб-интерфейс или `gh` CLI: `gh pr create --base main --head feature/style-improvements --title "Improve visuals"`)
```

## Ветки и workflow (пример)
- `main` — производственная ветка (deploy).
- `develop` — интеграционная ветка.
- `feature/*` — фичи.
- `hotfix/*` — срочные исправления.

## Pull Request, Code Review, Issues, Projects
1. Создайте Issue — описываете задачу.
2. Создаёте `feature/*` ветку, делаете коммиты.
3. Открываете Pull Request: указываете связанный Issue (`Fixes #NN`), добавляете ревьюверов.
4. После одобрения — мерджите (Squash/Merge или Merge commit).
5. Используйте Projects (Kanban) для управления статусом задач.

## CI / GitHub Actions
Файл `.github/workflows/ci.yml` содержит базовую проверку (присутствие index.html). Настройте и расширяйте workflow под ваши нужды (линтинг, тесты, сборка).

## GitHub Pages
- Для публикации: можно использовать `docs/` папку или `gh-pages` ветку.
- Пример: положите `index.html` в `docs/` и включите GitHub Pages в настройках репозитория, источник — `gh-pages` или `main/docs`.

## LICENSE
MIT
