# Кофетех при Волгатехе — лендинг

Одностраничный сайт студенческого пространства «Кофетех при Волгатехе» (Йошкар-Ола, ул. Гоголя, 14).

## Что внутри
- index.html — разметка страницы, SEO/OG/Schema.org (JSON-LD)
- styles.css — стили, адаптив (desktop/tablet/mobile), анимации
- script.js — интерактив: меню, фильтр встреч, табы меню, модальная форма, scroll-эффекты
- assets/ — изображения (hero/about)
- avicon.svg — иконка сайта
- robots.txt, sitemap.xml — файлы для индексации

## Локальный запуск
Откройте файл index.html двойным кликом в браузере.

После публикации замените домен https://xec24.github.io/project/ в index.html (canonical/OG/JSON-LD), 
кobots.txt и sitemap.xml на фактический URL.

## Проверка
- Адаптив: 1440 / 768 / 375 px (DevTools).
- Интерактив: меню, фильтр встреч, табы меню, модальная форма (валидация), кнопка «Наверх».
- SEO: title/description/keywords, canonical, OG, JSON-LD (CafeOrCoffeeShop/LocalBusiness), robots.txt, sitemap.xml, alt у изображений.
- Качество: проверить страницу в Lighthouse (Chrome DevTools) и валидаторах W3C (HTML/CSS).

## Примечание
Изображения оптимизированы из исходного макета Кофетех · Десктоп.svg для web. Форма обратной связи работает в демо-режиме (без отправки на сервер).
