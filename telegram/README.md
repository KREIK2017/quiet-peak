# Funny Chess у Telegram

## Welcome message

In Cloudflare, open Workers & Pages → funny-chess → Settings → Runtime variables and secrets → Production → Add variable. Select Secret and use the key `TELEGRAM_BOT_TOKEN`. Paste the bot token from @BotFather directly into the value field. Keep the existing `TELEGRAM_WEBHOOK_SECRET` unchanged. The two values serve different purposes. Never put the bot token in Git or a VITE variable.

The Worker attempts one private welcome message when it creates a new account. The message uses the game language. Browser sign-in asks for messaging permission when the secret is configured. Delivery requires Telegram to allow the bot to message that user. Missing permission, a missing token or a delivery failure leaves the game profile usable. Existing players do not receive a welcome on subsequent logins.

## Реєстрація та вхід

1. Відкрий [Mini App BotFather](https://t.me/botfather?startapp) → Funny Chess → Login Widget → OpenID Connect. У Redirect URIs додай `https://funny-chess.pp.ua/` зі слешем у кінці. У Trusted Origins вкажи `https://funny-chess.pp.ua` без слеша. Залиш алгоритм RS256. Native Login залиш порожнім.
2. Публічний Client ID бота @FunnyChessGameBot уже вказано у `wrangler.jsonc` як `TELEGRAM_CLIENT_ID`. Додавати його вручну в Cloudflare не потрібно. Токен бота й Client Secret для цього способу входу не потрібні.
3. Опублікуй версію з оновленим wrangler.jsonc. Міграція v2 додає PLAYERS окремо від ROOMS. Коли Client ID відсутній, меню залишається гостьовим. Для локального Worker можна задати TELEGRAM_CLIENT_ID у файлі .dev.vars.
4. Перевір вхід на сайті та через кнопку «Грати» в боті. Після першого підтвердження в меню з’явиться нік або ім’я. Перевір перезавантаження й вихід. Якщо Mini App відкрито понад 10 хвилин до входу, відкрий його заново.

Профіль зберігає відображуване ім’я, URL аватара, час створення та до восьми сесій строком на сім днів. Гра визначає акаунт за Telegram ID. Вихід закриває поточну сесію. Місце в кімнаті та локальне збереження партії залишаються прив’язаними до браузера. Супернику дані профілю не передаються.

У [BotFather](https://t.me/BotFather) відкрий /mybots → @FunnyChessGameBot → Edit Bot. Для фото профілю вибери avatar.png, для зображення над описом — cover.png. Обидва файли мають готові розміри. Push оновлює код гри й відповіді бота. Оформлення профілю змінюється окремо.

## Name

Funny Chess

## About

Play 3D chess with a friend or against AI. Classic rules, but a pterodactyl might steal your queen.

## Description

You just lost your queen. Now she’s floating away in a hot air balloon. 🎈

Welcome to Funny Chess, where every capture comes with a surprise.

♟ Play against AI or invite a friend with a link.
🎬 Open the Cinema to replay your favorite scenes.
👑 Checkmate the black king to see him face the judge.

Tap Play to start. No sign-up required.

## Commands

```
start - Open Funny Chess
play - Play a game
language - Choose a language
help - How to invite a friend
```

## Language

English is the default. Choose English, Українська or Русский in the game menu. The browser remembers the setting. Use /language in the private chat to choose the bot language. The bot saves your choice and includes it in new game buttons. Older messages keep their original links. Set the BotFather menu button label to Play.

## Launch post

I made a 3D chess game where a pterodactyl can steal your queen. Checkmate the black king and watch the cage drop.

Who’s up for a game? Tap “Play with a friend” and send me your room link 👇

https://t.me/FunnyChessGameBot?startapp

## After deployment

Send /start, then /language. Try the three languages, create a room and open the invitation from a second account. In Cinema, choose a scene and return to the menu.
