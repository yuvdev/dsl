# Лаборатория цифровых историй

Короткое имя: dsl (digital stories laboratory).

Кинематография с нуля.

Простой статический мини-курс на HTML/CSS. Без сборки и бэкенда.

## Запуск

Из этой папки:

```bash
python3 -m http.server 8765
```

Открыть: [http://localhost:8765](http://localhost:8765)

Или просто открыть `index.html` в браузере.

## Структура

```
cinematography-course/
  index.html              # программа курса
  styles.css
  lessons/
    01-shot-sizes.html
    02-composition.html
    03-angle-lens.html
  assets/
    shot-sizes.svg
    composition.svg
    angles-lenses.svg
    examples/   # реальные фото (Commons) для заданий и примеров
    refs/       # кадры из фильмов
```

## Картинки

- Схемы лежат в `assets/` как SVG.
- Примеры композиции и ракурсов — реальные фото из Wikimedia Commons в `assets/examples/`.
- В уроках есть блоки `.media-slot` — туда позже кладём скрины Reels и кадры из фильмов (`assets/refs/...`).
