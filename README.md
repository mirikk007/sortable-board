# Tandem · Доска задач

Offline Kanban for SortableJS with keyboard-accessible moves, undo, local autosave and JSON backup and restore.

![Доска задач](preview.png)

## Quick start

[Download ZIP](https://github.com/mirikk007/sortable-board/archive/refs/heads/main.zip), extract the whole folder and open **index.html** in a modern browser. The interface is in Russian. All processing runs locally. No build, external API or CDN is required.

## Как пользоваться

Добавляйте и перетаскивайте карточки. Стрелки меняют колонку или порядок. Доступна отмена последних 30 действий. Восстановление из JSON заменяет текущую доску и тоже поддерживает отмену.

Хранилище зависит от настроек браузера и пути к файлу. Сохраните JSON перед переносом доски. До 300 карточек.

## Implementation & tests

The extension in [app.js](app.js) uses `Board.parse(json)`. Run the checks in [tests.js](tests.js) by appending `?test` to the local page URL, for example `index.html?test`. The page reports PASS with the assertion count or the first failure.

## Credits

Independent derivative based on [SortableJS/Sortable](https://github.com/SortableJS/Sortable) at `1.15.7`. The first commit contains the [upstream library snapshot](vendor/SOURCE.md) and [original license](vendor/LICENSE). The offline app, extension and tests are [MIT licensed](LICENSE).
