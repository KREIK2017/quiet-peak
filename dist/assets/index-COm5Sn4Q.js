(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Va={en:"English",uk:"Українська",ru:"Русский"},Do="funny-chess-language";function wd(){const i=new URLSearchParams(location.search).get("lang");let e=null;try{e=localStorage.getItem(Do),i&&Object.hasOwn(Va,i)&&localStorage.setItem(Do,i)}catch{}const t=i&&Object.hasOwn(Va,i)?i:e;return t==="uk"||t==="ru"?t:"en"}const Is=typeof location>"u"?"en":wd(),nu={"Resume local game":{uk:"Продовжити вдвох",ru:"Продолжить вдвоём"},Settings:{uk:"Налаштування",ru:"Настройки"},Animations:{uk:"Анімації",ru:"Анимации"},Full:{uk:"Звичайні",ru:"Обычные"},"Fast ×2":{uk:"Швидкі ×2",ru:"Быстрые ×2"},"Moves only":{uk:"Лише ходи",ru:"Только ходы"},Off:{uk:"Вимкнено",ru:"Выкл."},"Final scenes":{uk:"Фінальні сцени",ru:"Финальные сцены"},"Idle reactions":{uk:"Емоції в очікуванні",ru:"Эмоции в ожидании"},Skip:{uk:"Пропустити",ru:"Пропустить"},"Cinema always plays full scenes.":{uk:"У кінотеатрі сцени завжди відтворюються повністю.",ru:"В кинотеатре сцены всегда воспроизводятся полностью."},"System motion reduction is active.":{uk:"Система обмежує рух.",ru:"Система ограничивает движение."},"Analyzing…":{uk:"Аналізую…",ru:"Анализирую…"},"Hint unavailable":{uk:"Підказка недоступна",ru:"Подсказка недоступна"},"Two on one device":{uk:"Удвох на одному пристрої",ru:"Вдвоём на одном устройстве"},"White to move":{uk:"Хід білих",ru:"Ход белых"},"Black to move":{uk:"Хід чорних",ru:"Ход чёрных"},"White wins":{uk:"Білі перемогли",ru:"Белые победили"},"Black wins":{uk:"Чорні перемогли",ru:"Чёрные победили"},King:{uk:"Король",ru:"Король"},"Pawn • Shield and club":{uk:"Пішак • Щит і дубинка",ru:"Пешка • Щит и дубинка"},"Bishop • On the whistle":{uk:"Слон • За свистком",ru:"Слон • По свистку"},"Rook • Bull rush":{uk:"Тура • На таран",ru:"Ладья • На таран"},"Knight • Full gallop":{uk:"Кінь • Повним галопом",ru:"Конь • Во весь опор"},"King • Royal slap":{uk:"Король • Королівський ляпас",ru:"Король • Королевская пощёчина"},"Queen • Divine judgement":{uk:"Ферзь • Небесна кара",ru:"Ферзь • Небесная кара"},"Expressions • Seven moods":{uk:"Емоції • Сім настроїв",ru:"Эмоции • Семь настроений"},"Missing application root":{uk:"Відсутній кореневий елемент застосунку",ru:"Нет корневого элемента приложения"},"Game panel":{uk:"Панель партії",ru:"Панель партии"},"Save screenshot as PNG":{uk:"Зберегти знімок PNG",ru:"Сохранить снимок PNG"},"Change lighting":{uk:"Змінити освітлення",ru:"Сменить освещение"},Sound:{uk:"Звук",ru:"Звук"},Oleksa:{uk:"Олекса",ru:"Олекса"},White:{uk:"Білі",ru:"Белые"},Black:{uk:"Чорні",ru:"Чёрные"},"Move list":{uk:"Запис партії",ru:"Запись партии"},"Captured pieces":{uk:"Взяті фігури",ru:"Взятые фигуры"},Draw:{uk:"Нічия",ru:"Ничья"},Resign:{uk:"Здатися",ru:"Сдаться"},Decline:{uk:"Відхилити",ru:"Отклонить"},Invite:{uk:"Запросити",ru:"Пригласить"},"Undo move":{uk:"Скасувати хід",ru:"Отменить ход"},Undo:{uk:"Назад",ru:"Назад"},"Show a possible move":{uk:"Показати можливий хід",ru:"Показать возможный ход"},Hint:{uk:"Підказка",ru:"Подсказка"},"Change view":{uk:"Змінити ракурс",ru:"Сменить ракурс"},Camera:{uk:"Камера",ru:"Камера"},"Back to menu":{uk:"До меню",ru:"В меню"},Guest:{uk:"Гість",ru:"Гость"},"Sign in with Telegram":{uk:"Увійти через Telegram",ru:"Войти через Telegram"},"Your color":{uk:"Ваш колір",ru:"Ваш цвет"},Random:{uk:"Випадково",ru:"Случайно"},"Friend timer":{uk:"Час із другом",ru:"Время с другом"},Untimed:{uk:"Без годинника",ru:"Без часов"},min:{uk:"хв",ru:"мин"},"AI level":{uk:"Рівень ШІ",ru:"Уровень ИИ"},Beginner:{uk:"Учень",ru:"Новичок"},Tactician:{uk:"Тактик",ru:"Тактик"},Master:{uk:"Майстер",ru:"Мастер"},"New game":{uk:"Нова партія",ru:"Новая партия"},"Play with a friend":{uk:"Грати з другом",ru:"Играть с другом"},Cinema:{uk:"Кінотеатр",ru:"Кинотеатр"},"Resume vs AI":{uk:"Продовжити партію з ШІ",ru:"Продолжить партию с ИИ"},"Return to room":{uk:"Повернутися в кімнату",ru:"Вернуться в комнату"},"Room link":{uk:"Посилання на кімнату",ru:"Ссылка на комнату"},"Copy link":{uk:"Скопіювати посилання",ru:"Копировать ссылку"},"Invite via Telegram":{uk:"Запросити в Telegram",ru:"Пригласить в Telegram"},"Join game":{uk:"Приєднатися до гри",ru:"Присоединиться к игре"},"Promote pawn":{uk:"Перетворення пішака",ru:"Превращение пешки"},Queen:{uk:"Ферзь",ru:"Ферзь"},Rook:{uk:"Тура",ru:"Ладья"},Bishop:{uk:"Слон",ru:"Слон"},Knight:{uk:"Кінь",ru:"Конь"},"Resign?":{uk:"Здатися?",ru:"Сдаться?"},"Your opponent will win this game.":{uk:"Партія завершиться перемогою суперника.",ru:"Соперник выиграет эту партию."},Cancel:{uk:"Скасувати",ru:"Отмена"},Rematch:{uk:"Реванш",ru:"Реванш"},"Save moves as PGN":{uk:"Зберегти ходи PGN",ru:"Сохранить ходы PGN"},"Missing element":{uk:"Відсутній елемент",ru:"Нет элемента"},"Accept draw":{uk:"Прийняти нічию",ru:"Принять ничью"},"Draw offered":{uk:"Нічию запропоновано",ru:"Ничья предложена"},"Waiting for friend…":{uk:"Чекаємо на друга…",ru:"Ждём друга…"},"Accept rematch":{uk:"Прийняти реванш",ru:"Принять реванш"},"Offer rematch":{uk:"Запропонувати реванш",ru:"Предложить реванш"},"Connection lost":{uk:"Зв’язок втрачено",ru:"Связь потеряна"},"Friend online":{uk:"Друг у грі",ru:"Друг в игре"},"Friend offline":{uk:"Друг не в мережі",ru:"Друг не в сети"},Victory:{uk:"Перемога",ru:"Победа"},Defeat:{uk:"Поразка",ru:"Поражение"},"You play White":{uk:"Ви граєте білими",ru:"Вы играете белыми"},"You play Black":{uk:"Ви граєте чорними",ru:"Вы играете чёрными"},"backup AI":{uk:"резервний ШІ",ru:"резервный ИИ"},"Evening sky":{uk:"Вечірнє небо",ru:"Вечернее небо"},"Blue hour":{uk:"Синя година",ru:"Синий час"},"Reconnecting…":{uk:"Відновлюємо зв’язок…",ru:"Восстанавливаем связь…"},"Confirming move…":{uk:"Підтверджуємо хід…",ru:"Подтверждаем ход…"},"Moving…":{uk:"Хід…",ru:"Ход…"},"Friend’s turn":{uk:"Хід друга",ru:"Ход друга"},"Oleksa is thinking…":{uk:"Олекса думає…",ru:"Олекса думает…"},"Your turn":{uk:"Ваш хід",ru:"Ваш ход"},"check!":{uk:"шах!",ru:"шах!"},"Last move:":{uk:"Останній хід:",ru:"Последний ход:"},"Starting position":{uk:"Початкова позиція",ru:"Начальная позиция"},"The chess court is in session!":{uk:"Великий шаховий суд розпочато!",ru:"Шахматный суд объявляю открытым!"},"Did someone call an air taxi for the throne?":{uk:"Трон замовляв авіатаксі?",ru:"Трон заказывал аэротакси?"},"Moves:":{uk:"Ходів:",ru:"Ходов:"},Checkmate:{uk:"Мат",ru:"Мат"},"Illegal move":{uk:"Цей хід неможливий",ru:"Недопустимый ход"},"Waiting for connection":{uk:"Очікуємо на з’єднання",ru:"Ожидаем подключения"},"Check.":{uk:"Шах.",ru:"Шах."},"The engine returned an illegal move":{uk:"Рушій повернув некоректний хід",ru:"Движок вернул недопустимый ход"},"Selected square":{uk:"Обрано поле",ru:"Выбрано поле"},"Choose a highlighted square":{uk:"Оберіть позначене поле",ru:"Выберите отмеченное поле"},"Saved game is corrupted":{uk:"Збереження пошкоджене",ru:"Сохранение повреждено"},"No moves to undo":{uk:"Немає ходу для скасування",ru:"Нечего отменять"},Try:{uk:"Спробуйте",ru:"Попробуйте"},"Sound on":{uk:"Звук увімкнено",ru:"Звук включён"},"Sound off":{uk:"Звук вимкнено",ru:"Звук выключен"},"Create room":{uk:"Створити кімнату",ru:"Создать комнату"},"Court • King behind bars":{uk:"Суд • Король за ґратами",ru:"Суд • Король за решёткой"},"Throne • Air taxi":{uk:"Трон • Авіатаксі",ru:"Трон • Аэротакси"},"Expressions • Six moods":{uk:"Емоції • Шість настроїв",ru:"Эмоции • Шесть настроений"},"Pawn • First step":{uk:"Пішак • Перший крок",ru:"Пешка • Первый шаг"},"Knight • The leap":{uk:"Кінь • Стрибок",ru:"Конь • Прыжок"},"Save frame as PNG":{uk:"Зберегти кадр PNG",ru:"Сохранить кадр PNG"},Scene:{uk:"Епізод",ru:"Эпизод"},Color:{uk:"Колір",ru:"Цвет"},"Captured piece":{uk:"Кого забирають",ru:"Кого забирают"},Pawn:{uk:"Пішак",ru:"Пешка"},Watch:{uk:"Переглянути",ru:"Смотреть"},Record:{uk:"Записати",ru:"Записать"},"Save video":{uk:"Зберегти відео",ru:"Сохранить видео"},Character:{uk:"Персонаж",ru:"Персонаж"},"This browser only supports playback.":{uk:"У цьому браузері доступний лише перегляд.",ru:"В этом браузере доступен только просмотр."},"Recording…":{uk:"Триває запис…",ru:"Идёт запись…"},"Playing…":{uk:"Триває показ…",ru:"Идёт показ…"},"Encoding MP4 ·":{uk:"Створюємо MP4 ·",ru:"Создаём MP4 ·"},frames:{uk:"кадрів",ru:"кадров"},"Frame export unavailable":{uk:"Покадровий експорт недоступний",ru:"Покадровый экспорт недоступен"},"Recording in real time…":{uk:"Запис у реальному часі…",ru:"Запись в реальном времени…"},Replay:{uk:"Повторити",ru:"Повторить"},"Playback finished.":{uk:"Показ завершено.",ru:"Показ завершён."},"Recording failed. Try Chromium.":{uk:"Не вдалося записати відео. Спробуйте Chromium.",ru:"Не удалось записать видео. Попробуйте Chromium."},"Could not play this scene.":{uk:"Не вдалося показати сцену.",ru:"Не удалось показать сцену."},Download:{uk:"Завантажити",ru:"Скачать"},MB:{uk:"МБ",ru:"МБ"},"Recording ready.":{uk:"Запис готовий.",ru:"Запись готова."},"The browser returned no video.":{uk:"Браузер не повернув відео.",ru:"Браузер не вернул видео."},"This game is open in another tab.":{uk:"Партію відкрито в іншій вкладці.",ru:"Партия открыта в другой вкладке."},"Both seats are taken.":{uk:"Обидва місця вже зайняті.",ru:"Оба места уже заняты."},"This room is missing or has expired.":{uk:"Кімната не існує або термін її дії минув.",ru:"Комната не существует или срок её действия истёк."},"Room unavailable":{uk:"Кімната недоступна",ru:"Комната недоступна"},"Invite a friend":{uk:"Запросіть друга",ru:"Пригласите друга"},"Send the link. The game starts when your friend joins. The room expires 24 hours after the last move.":{uk:"Надішліть посилання. Партія почнеться, коли друг приєднається. Кімната діє 24 години після останнього ходу.",ru:"Отправьте ссылку. Партия начнётся, когда друг присоединится. Комната действует 24 часа после последнего хода."},"Connecting…":{uk:"Підключення…",ru:"Подключение…"},"Waiting for the server.":{uk:"Очікуємо на відповідь сервера.",ru:"Ожидаем ответа сервера."},"Creating room…":{uk:"Створюємо кімнату…",ru:"Создаём комнату…"},"Preparing your invite link.":{uk:"Готуємо посилання для друга.",ru:"Готовим ссылку для друга."},"Too many rooms. Try again in a minute.":{uk:"Забагато кімнат. Спробуйте за хвилину.",ru:"Слишком много комнат. Попробуйте через минуту."},"Could not create a room. Check your connection and allow browser storage.":{uk:"Не вдалося створити кімнату. Перевірте з’єднання та дозвіл на зберігання даних у браузері.",ru:"Не удалось создать комнату. Проверьте соединение и разрешите хранение данных в браузере."},"Link copied":{uk:"Посилання скопійовано",ru:"Ссылка скопирована"},"Copied! Send the link to your friend and keep this tab open.":{uk:"Скопійовано! Надішліть посилання другу й залиште цю вкладку відкритою.",ru:"Готово! Отправьте ссылку другу и оставьте вкладку открытой."},"Copy the selected link.":{uk:"Скопіюйте виділене посилання.",ru:"Скопируйте выделенную ссылку."},"Check the room link.":{uk:"Перевірте посилання на кімнату.",ru:"Проверьте ссылку на комнату."},"You’re invited":{uk:"Вас запрошено",ru:"Вас пригласили"},"Your seat will be saved in this browser. No sign-up required.":{uk:"Місце закріпиться за цим браузером. Реєстрація не потрібна.",ru:"Место закрепится за этим браузером. Регистрация не нужна."},"Allow browser storage.":{uk:"Дозвольте зберігання даних у браузері.",ru:"Разрешите хранение данных в браузере."},"Move rejected. Updating position…":{uk:"Хід відхилено. Оновлюємо позицію…",ru:"Ход отклонён. Обновляем позицию…"},"Could not restore the position. Reload the page.":{uk:"Не вдалося відновити позицію. Оновіть сторінку.",ru:"Не удалось восстановить позицию. Обновите страницу."},"Restoring connection…":{uk:"Відновлюємо з’єднання…",ru:"Восстанавливаем соединение…"},"Server unavailable. Try reloading the page.":{uk:"Сервер не відповідає. Спробуйте оновити сторінку.",ru:"Сервер не отвечает. Попробуйте обновить страницу."},"First sign-in creates a profile with your name and photo.":{uk:"Перший вхід створить профіль із ніком і фото.",ru:"При первом входе создаётся профиль с ником и фото."},"Sign out":{uk:"Вийти",ru:"Выйти"},"Reopen the game via @FunnyChessGameBot.":{uk:"Відкрий гру заново через @FunnyChessGameBot.",ru:"Откройте игру заново через @FunnyChessGameBot."},"Sign-in canceled.":{uk:"Вхід скасовано.",ru:"Вход отменён."},"Sign-in failed. Reopen the game and try again.":{uk:"Не вдалося підтвердити вхід. Відкрий гру заново й повтори спробу.",ru:"Не удалось войти. Откройте игру заново и повторите попытку."},"Could not sign out. Try again.":{uk:"Не вдалося вийти. Спробуй ще раз.",ru:"Не удалось выйти. Попробуйте ещё раз."},"PNG screenshot":{uk:"Знімок PNG",ru:"Снимок PNG"},"Funny Chess screenshot":{uk:"Знімок Funny Chess",ru:"Снимок Funny Chess"},Close:{uk:"Закрити",ru:"Закрыть"},"Download PNG":{uk:"Завантажити PNG",ru:"Скачать PNG"},Share:{uk:"Поділитися",ru:"Поделиться"},"Could not save the PNG. Try again.":{uk:"Не вдалося створити знімок PNG. Спробуйте ще раз.",ru:"Не удалось создать снимок PNG. Попробуйте ещё раз."},"♟ Play Funny Chess with me! I’m waiting at the board.":{uk:"♟ Зіграємо у Funny Chess? Твій суперник уже за дошкою!",ru:"♟ Сыграем в Funny Chess? Я уже за доской!"},"UFO • First contact":{uk:"НЛО • Контакт на дошці",ru:"НЛО • Контакт на доске"},"Piano • The final chord":{uk:"Рояль • Останній акорд",ru:"Рояль • Последний аккорд"},"Balloon • No ticket":{uk:"Повітряна куля • Без квитка",ru:"Воздушный шар • Без билета"},"Whale • Making waves":{uk:"Кит • Море по коліна",ru:"Кит • Море по колено"},"Magician • A rabbit for a queen":{uk:"Фокусник • Кролик замість ферзя",ru:"Фокусник • Кролик вместо ферзя"},"Pterodactyl • Lunch from above":{uk:"Птеродактиль • Обід з неба",ru:"Птеродактиль • Обед с неба"},"Police • Under arrest":{uk:"Поліція • Шаховий арешт",ru:"Полиция • Шахматный арест"},"Trapdoor • Going down":{uk:"Пастка • Мінус поверх",ru:"Ловушка • Этажом ниже"},"Pistol • Black to move":{uk:"Пістолет • Хід чорних",ru:"Пистолет • Ход чёрных"},"3D chessboard. Select a piece, then a destination square.":{uk:"Тривимірна шахова дошка. Клацніть фігуру, потім поле призначення.",ru:"Трёхмерная шахматная доска. Выберите фигуру, затем поле назначения."},Stalemate:{uk:"Пат",ru:"Пат"},"Insufficient material":{uk:"Недостатньо матеріалу",ru:"Недостаточно материала"},"Threefold repetition":{uk:"Триразове повторення позиції",ru:"Троекратное повторение позиции"},"Fifty-move rule":{uk:"Правило 50 ходів",ru:"Правило 50 ходов"},"Time expired":{uk:"Час вичерпано",ru:"Время истекло"},Resignation:{uk:"Здача",ru:"Сдача"},"Draw by agreement":{uk:"За згодою гравців",ru:"По соглашению игроков"},"Draw by chess rules":{uk:"Нічия за правилами шахів",ru:"Ничья по правилам шахмат"},"Game over":{uk:"Партію завершено",ru:"Партия завершена"},"Your turn — check!":{uk:"Ваш хід — шах!",ru:"Ваш ход — шах!"},"No moves yet":{uk:"Ще немає ходів",ru:"Ходов пока нет"},Language:{uk:"Мова",ru:"Язык"},"Telegram is unavailable. You can play as a guest.":{uk:"Telegram недоступний. Можна грати як гість.",ru:"Telegram недоступен. Можно играть как гость."},Player:{uk:"Гравець",ru:"Игрок"},"Confirm sign-in in Telegram and return here.":{uk:"Підтвердь вхід у Telegram і повернися сюди.",ru:"Подтверди вход в Telegram и вернись сюда."},"Verifying your profile…":{uk:"Перевіряємо профіль…",ru:"Проверяем профиль…"},"Welcome to the Funny Chess team!":{uk:"Вітаємо в команді Funny Chess!",ru:"Добро пожаловать в команду Funny Chess!"},"Allow cookies to stay signed in.":{uk:"Дозволь файли cookie, щоб залишатися в профілі.",ru:"Разреши файлы cookie, чтобы оставаться в профиле."},"Sign-in timed out. Allow pop-ups and try again.":{uk:"Час входу вичерпано. Дозволь спливні вікна й спробуй ще раз.",ru:"Время входа истекло. Разреши всплывающие окна и попробуй снова."}};function O(i){return Is==="en"?i:nu[i][Is]}const Td=["Draw","Victory","Defeat","Checkmate","Stalemate","Insufficient material","Threefold repetition","Fifty-move rule","Time expired","Resignation","Draw by agreement","Draw by chess rules","Game over"];function Wo(i){const e=Td.find(t=>nu[t].uk===i);return e?O(e):i}function Ad(){document.documentElement.lang=Is,document.documentElement.style.setProperty("--empty-moves",JSON.stringify(O("No moves yet"))),document.documentElement.style.setProperty("--history-label",JSON.stringify(O("Move list")));const i=document.querySelector("#language");for(const[n,s]of Object.entries(Va))i.add(new Option(s,n));i.value=Is;const e=document.querySelectorAll("#color,#minutes,#difficulty"),t=Do+"-settings";try{const n=JSON.parse(sessionStorage.getItem(t)??"null");sessionStorage.removeItem(t);for(const s of e)Array.from(s.options).some(r=>r.value===n?.[s.id])&&(s.value=n[s.id])}catch{}i.onchange=()=>{const n=new URL(location.href);document.getElementById("friend-back").hidden||n.searchParams.set("mode","friend");try{sessionStorage.setItem(t,JSON.stringify(Object.fromEntries(Array.from(e,s=>[s.id,s.value])))),localStorage.setItem(Do,i.value),n.searchParams.delete("lang")}catch{n.searchParams.set("lang",i.value)}location.replace(n.href)}}const ur=new URLSearchParams(location.search),bc=ur.get("tgWebAppStartParam"),Bi=ur.get("tg")==="1"||ur.has("tgWebAppStartParam")||new URLSearchParams(location.hash.slice(1)).has("tgWebAppVersion"),zl=ur.get("room")||(bc?.startsWith("room_")?bc.slice(5):null),jo=Bi&&!zl?ur.get("mode"):null;function Cd(){if(!Bi)return;document.documentElement.classList.add("telegram");const i=()=>{const e=window.Telegram?.WebApp;e&&(e.ready(),e.expand(),e.isVersionAtLeast?.("7.7")&&e.disableVerticalSwipes?.())};window.Telegram?.WebApp?i():document.getElementById("telegram-sdk")?.addEventListener("load",i,{once:!0})}function iu(i){return"https://t.me/FunnyChessGameBot?startapp=room_"+encodeURIComponent(i)}function Rd(i){const t="https://t.me/share/url?"+new URLSearchParams({url:iu(i),text:O("♟ Play Funny Chess with me! I’m waiting at the board.")}),n=window.Telegram?.WebApp;n?.openTelegramLink&&n.isVersionAtLeast?.("6.1")?n.openTelegramLink(t):window.open(t,"_blank","noopener,noreferrer")}function Pd(){const i=document.getElementById("account"),e=document.querySelector("#login"),t=document.getElementById("nick"),n=document.getElementById("portrait"),s=document.getElementById("account-note"),r=Bi,o=crypto.randomUUID(),a=()=>window.Telegram?.WebApp?.initData;async function l(v,g){const m=await fetch("/api/account",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:v,mini:r,proof:g,language:Is,challenge:o}),signal:AbortSignal.timeout(15e3)});if(!m.ok)throw Error("Account unavailable");return m.json()}function c(v){if(i.hidden=!1,e.disabled=!1,t.textContent=v?.name??O("Guest"),s.textContent=v?"":O("First sign-in creates a profile with your name and photo."),e.textContent=O(v?"Sign out":"Sign in with Telegram"),n.hidden=!v,n.replaceChildren(),v){const g=Array.from(v.name.replace(/^@/,""))[0]?.toUpperCase()??"♟";if(n.textContent=g,v.avatar){const m=new Image;m.alt="",m.referrerPolicy="no-referrer",m.onerror=()=>{m.parentNode===n&&(n.textContent=g)},m.src=v.avatar,n.replaceChildren(m)}}}async function f(v){if(!v){e.disabled=!1,s.textContent=O(r?"Reopen the game via @FunnyChessGameBot.":"Sign-in canceled.");return}e.disabled=!0,s.textContent=O("Verifying your profile…");try{const{profile:g,created:m}=await l("login",v);if(!g)throw Error();h(g),m&&(s.textContent=O("Welcome to the Funny Chess team!"));const _=await l("status",r?v:void 0).catch(()=>null);_&&!_.profile&&t.textContent===g.name&&(s.textContent=O("Allow cookies to stay signed in."))}catch{r||await d().catch(()=>{}),e.disabled=!1,s.textContent=O("Sign-in failed. Reopen the game and try again.")}}function h(v){c(v),e.onclick=async()=>{e.disabled=!0;try{await l("logout"),i.hidden=!0,await d()}catch{s.textContent=O("Could not sign out. Try again."),e.disabled=!1}}}async function d(){let v=await l("status");if(r&&v.resume&&a()&&(v=await l("status",a())),v.profile)return h(v.profile);if(r){c(),e.onclick=()=>{f(a())};return}const{client_id:g,nonce:m}=v;if(!g||!m)return;const _=()=>{c(),e.onclick=()=>{e.disabled=!0,s.textContent=O("Confirm sign-in in Telegram and return here.");let x=!0;const w=setTimeout(()=>{x=!1,e.disabled=!1,s.textContent=O("Sign-in timed out. Allow pop-ups and try again.")},12e4);window.Telegram?.Login?.auth({client_id:g,nonce:m,scope:v.welcome?["profile","write"]:["profile"],lang:Is},b=>{x&&(x=!1,clearTimeout(w),f(b?.id_token))})}};if(window.Telegram?.Login)return _();const S=document.createElement("script");S.src="https://oauth.telegram.org/js/telegram-login.js?6",S.onload=_,S.onerror=()=>{c(),s.textContent=O("Telegram is unavailable. You can play as a guest."),e.disabled=!0},document.head.append(S)}const u=()=>{d().catch(()=>{i.hidden=!0})},p=document.getElementById("telegram-sdk");r&&p&&!window.Telegram?.WebApp?p.addEventListener("load",u,{once:!0}):u()}async function Ld(i){const{width:e,height:t}=i,n=i.getContext("2d"),s=Math.round(Math.min(e*.039,t*.034)),r="650 "+s+'px "Inter Variable", sans-serif',o=new Image;o.src="./favicon.svg";const a="Funny Chess";await Promise.all([o.decode(),document.fonts.load(r,a).catch(()=>[])]);const l=n.createLinearGradient(0,t-s*3.6,0,t);l.addColorStop(0,"rgba(0,0,0,0)"),l.addColorStop(1,"rgba(0,0,0,.58)"),n.fillStyle=l,n.fillRect(0,t-s*3.6,e,s*3.6),n.font=r;const c=Math.round(s*1.35),f=Math.round((e-c-s*.3-n.measureText(a).width)/2),h=Math.round(t-s*1.3);return n.globalAlpha=.91,n.shadowColor="rgba(0,0,0,.65)",n.shadowBlur=s*.22,n.drawImage(o,f,h-c/2,c,c),n.fillStyle="#fff",n.textBaseline="middle",n.fillText(a,f+c+s*.3,h+s*.06),new Promise((d,u)=>i.toBlob(p=>p?d(p):u(new Error("PNG export failed")),"image/png"))}function Dd(i){const e=new File([i],"funny-chess-"+Date.now()+".png",{type:"image/png"}),t=URL.createObjectURL(e),n=document.createElement("a");if(n.href=t,n.download=e.name,!Bi){document.body.append(n),n.click(),n.remove(),window.setTimeout(()=>URL.revokeObjectURL(t),6e4);return}const s=document.createElement("dialog");s.className="modal-card snapshot-preview",s.setAttribute("aria-label",O("PNG screenshot"));const r=new Image;r.src=t,r.alt=O("Funny Chess screenshot");const o=document.createElement("button");if(o.textContent=O("Close"),o.onclick=()=>s.close(),n.textContent=O("Download PNG"),s.append(r,n),navigator.canShare?.({files:[e]})){const a=document.createElement("button");a.textContent=O("Share"),a.onclick=async()=>{try{await navigator.share({files:[e]})}catch(l){l instanceof DOMException&&l.name==="AbortError"||(a.hidden=!0)}},s.append(a)}s.append(o),s.onclose=()=>{s.remove(),URL.revokeObjectURL(t)},document.body.append(s),s.showModal()}function Id(i,e){for(const t of document.querySelectorAll("[data-snapshot]"))t.onclick=async()=>{if(!i.frameWriter)try{Dd(await Ld(i.snapshot()))}catch{e(O("Could not save the PNG. Try again."))}}}const _i=i=>`<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${i}</svg>`,Nd={back:"M20 12H4m7-7-7 7 7 7",undo:"M9 5 3 11l6 6M3 11h11a6 6 0 0 1 6 6v2",camera:"M3 7h4l2-3h6l2 3h4v13H3z M16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0",orbit:"M2 12a10 5 0 1 0 20 0 10 5 0 1 0-20 0M12 3v18m-3-3 3 3 3-3",hint:"M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9z M10 21h4",moon:"M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z",sun:"M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1",sound:"M3 9h4l5-4v14l-5-4H3z M16 9a5 5 0 0 1 0 6m3-9a9 9 0 0 1 0 12",mute:"M3 9h4l5-4v14l-5-4H3z M16 10l5 5m0-5-5 5",bot:"M12 3v4M5 7h14v12H5z M2 11v4m20-4v4M9 12v2m6-2v2",user:"M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0",link:"M10 14l4-4M7 11l-2 2a4.25 4.25 0 0 0 6 6l2-2m4-4 2-2a4.25 4.25 0 0 0-6-6l-2 2",copy:"M9 9h11v12H9zM5 15H3V3h11v2",send:"M3 11 21 3l-5 18-5-6-3 3v-5l8-6-6 7",play:"M6 4v16l13-8z",repeat:"M3 11a9 9 0 1 1 2 7M3 4v7h7",record:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",film:"M3 4h18v16H3zM7 4v16M17 4v16M3 9h4m10 0h4M3 15h4m10 0h4",download:"M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5",flag:"M5 21V4m0 1c6-6 8 4 15-1v10c-7 5-9-5-15 1"},Ct=i=>_i(`<path d="${Nd[i]}"/>`),Wa=i=>Ct(i?"sound":"mute"),Ec='<img width="26" height="26" src="./favicon.svg" alt="">',wc="funny-chess-playback-v1",Tc={full:O("Full"),fast:O("Fast ×2"),moves:O("Moves only"),off:O("Off")},Ud=_i('<path d="M3 7h3m4 0h11M3 17h11m4 0h3"/><circle cx="8" cy="7" r="2"/><circle cx="16" cy="17" r="2"/>'),Ac=`<button class="tool preferences" title="${O("Settings")}" aria-label="${O("Settings")}" aria-haspopup="dialog">${Ud}</button>`;function Od(i,e){try{const h=JSON.parse(localStorage.getItem(wc)??"{}");typeof h.motion=="string"&&Object.hasOwn(Tc,h.motion)&&(i.motion=h.motion),i.finales=h.finales!==!1,i.reactions=h.reactions!==!1,e.enabled=h.sound!==!1}catch{}const t=document.createElement("dialog");t.className="modal-card preferences-panel",t.setAttribute("aria-labelledby","settings-title"),t.innerHTML=`
    <h2 id="settings-title">${O("Settings")}</h2>
    <label>${O("Animations")}<select id="motion">${Object.entries(Tc).map(([h,d])=>`<option value="${h}">${d}</option>`).join("")}</select></label>
    <label>${O("Final scenes")}<input type="checkbox" id="finales"></label>
    <label>${O("Idle reactions")}<input type="checkbox" id="reactions"></label>
    <label>${O("Sound")}<input type="checkbox" id="effects-sound"></label>
    <p>${O("Cinema always plays full scenes.")}</p>
    <form method="dialog"><button class="primary">${O("Close")}</button></form>`,document.body.append(t);const n=t.querySelector("select"),s=t.querySelector("#finales"),r=t.querySelector("#reactions"),o=t.querySelector("#effects-sound"),a=matchMedia("(prefers-reduced-motion: reduce)");function l(){n.value=a.matches?"off":i.motion,n.disabled=a.matches,s.disabled=!i.fullScenes,s.checked=!s.disabled&&i.finales,r.disabled=i.motionOff,r.checked=!r.disabled&&i.reactions,o.checked=e.enabled,t.querySelector("p").textContent=(a.matches?O("System motion reduction is active.")+" ":"")+O("Cinema always plays full scenes.")}function c(){const{motion:h,finales:d,reactions:u}=i;try{localStorage.setItem(wc,JSON.stringify({motion:h,finales:d,reactions:u,sound:e.enabled}))}catch{}l()}a.addEventListener("change",l),n.onchange=()=>{i.motion=n.value,c()},s.onchange=()=>{i.finales=s.checked,c()},r.onchange=()=>{i.reactions=r.checked,c()},o.onchange=()=>document.getElementById("sound").click(),document.querySelectorAll(".preferences").forEach(h=>h.onclick=()=>{l(),t.showModal()});const f=document.getElementById("skip-scene");return f.onclick=()=>i.skip(),window.addEventListener("keydown",h=>{h.code==="Space"&&!f.hidden&&!t.open&&!h.repeat&&(h.preventDefault(),i.skip())}),{save:c,dialog:t,skip:f}}const Fd="modulepreload",kd=function(i,e){return new URL(i,e).href},Cc={},Bd=function(e,t,n){let s=Promise.resolve();if(t&&t.length>0){let c=function(f){return Promise.all(f.map(h=>Promise.resolve(h).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const o=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),l=a?.nonce||a?.getAttribute("nonce");s=c(t.map(f=>{if(f=kd(f,n),f in Cc)return;Cc[f]=!0;const h=f.endsWith(".css"),d=h?'[rel="stylesheet"]':"";if(n)for(let p=o.length-1;p>=0;p--){const v=o[p];if(v.href===f&&(!h||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${d}`))return;const u=document.createElement("link");if(u.rel=h?"stylesheet":Fd,h||(u.as="script"),u.crossOrigin="",u.href=f,l&&u.setAttribute("nonce",l),document.head.appendChild(u),h)return new Promise((p,v)=>{u.addEventListener("load",p),u.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${f}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})};const Gl="187",Fi={ROTATE:0,DOLLY:1,PAN:2},Ts={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},zd=0,Rc=1,Gd=2,yo=1,su=2,Qs=3,ts=0,Pn=1,Cn=2,Ps=0,sr=1,Xa=2,Pc=3,Lc=4,Hd=5,ws=100,Vd=101,Wd=102,Xd=103,qd=104,$d=200,Yd=201,Kd=202,Zd=203,ru=204,ou=205,Jd=206,Qd=207,jd=208,ef=209,tf=210,nf=211,sf=212,rf=213,of=214,qa=0,$a=1,Ya=2,dr=3,Ka=4,Za=5,Ja=6,Qa=7,au=0,af=1,lf=2,xi=0,lu=1,cu=2,hu=3,Hl=4,uu=5,du=6,fu=7,pu=300,Ns=301,fr=302,ea=303,ta=304,Io=1e3,vi=1001,ja=1002,ln=1003,cf=1004,Xr=1005,Rn=1006,na=1007,Ui=1008,On=1009,mu=1010,gu=1011,pr=1012,Vl=1013,si=1014,ti=1015,ri=1016,Wl=1017,Xl=1018,Us=1020,_u=35902,vu=35899,xu=1021,Mu=1022,ni=1023,zi=1026,Oi=1027,Su=1028,ql=1029,ns=1030,$l=1031,Yl=1033,bo=33776,Eo=33777,wo=33778,To=33779,el=35840,tl=35841,nl=35842,il=35843,sl=36196,rl=37492,ol=37496,al=37488,ll=37489,No=37490,cl=37491,hl=37808,ul=37809,dl=37810,fl=37811,pl=37812,ml=37813,gl=37814,_l=37815,vl=37816,xl=37817,Ml=37818,Sl=37819,yl=37820,bl=37821,El=36492,wl=36494,Tl=36495,Al=36283,Cl=36284,Uo=36285,Rl=36286,hf=3200,Pl=0,uf=1,Ii="",Sn="srgb",Oo="srgb-linear",Fo="linear",Rt="srgb",ia=7680,df=519,ff=512,pf=513,mf=514,yu=515,gf=516,_f=517,bu=518,Eu=519,vf=35044,xf=35048,Dc="300 es",qn=2e3,mr=2001;function Mf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ko(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sf(){const i=ko("canvas");return i.style.display="block",i}const Ic={};function Nc(...i){const e="THREE."+i.shift();console.log(e,...i)}function wu(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ye(...i){i=wu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function bt(...i){i=wu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ao(...i){const e=i.join(" ");e in Ic||(Ic[e]=!0,Ye(...i))}function yf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const bf={[qa]:qa,[Ya]:Ja,[Ka]:Ka,[dr]:Za,[$a]:$a,[Ja]:Ya,[Qa]:Qa,[Za]:dr};class Wi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Uc=1234567;const rr=Math.PI/180,gr=180/Math.PI;function as(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[t&63|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function Ke(i,e,t){return Math.max(e,Math.min(t,i))}function Kl(i,e){return(i%e+e)%e}function Ef(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function wf(i,e,t){return i!==e?(t-i)/(e-i):0}function or(i,e,t){return(1-t)*i+t*e}function Tf(i,e,t,n){return or(i,e,1-Math.exp(-t*n))}function Af(i,e=1){return e-Math.abs(Kl(i,e*2)-e)}function Cf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Rf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Pf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Lf(i,e){return i+Math.random()*(e-i)}function Df(i){return i*(.5-Math.random())}function If(i){i!==void 0&&(Uc=i);let e=Uc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Nf(i){return i*rr}function Uf(i){return i*gr}function Of(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Ff(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Tu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function kf(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),f=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),u=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*f,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*f,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*f,a*c);break;case"XZX":i.set(a*f,l*p,l*u,a*c);break;case"YXY":i.set(l*u,a*f,l*p,a*c);break;case"ZYZ":i.set(l*p,l*u,a*f,a*c);break;default:Ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Zl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Au(i,e){if(e.constructor===Float32Array)return i;const t=Zl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Cu(i,e){if(e.constructor===Float32Array)return i;const t=Zl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const tt={DEG2RAD:rr,RAD2DEG:gr,generateUUID:as,clamp:Ke,euclideanModulo:Kl,mapLinear:Ef,inverseLerp:wf,lerp:or,damp:Tf,pingpong:Af,smoothstep:Cf,smootherstep:Rf,randInt:Pf,randFloat:Lf,randFloatSpread:Df,seededRandom:If,degToRad:Nf,radToDeg:Uf,isPowerOfTwo:Of,ceilPowerOfTwo:Ff,floorPowerOfTwo:Tu,setQuaternionFromProperEuler:kf,normalize:Cu,denormalize:Au},vc=class vc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};vc.prototype.isVector2=!0;let ue=vc;class zn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],f=n[s+2],h=n[s+3],d=r[o+0],u=r[o+1],p=r[o+2],v=r[o+3];if(h!==v||l!==d||c!==u||f!==p){let g=l*d+c*u+f*p+h*v;g<0&&(d=-d,u=-u,p=-p,v=-v,g=-g);let m=1-a;if(g<.9995){const _=Math.acos(g),S=Math.sin(_);m=Math.sin(m*_)/S,a=Math.sin(a*_)/S,l=l*m+d*a,c=c*m+u*a,f=f*m+p*a,h=h*m+v*a}else{l=l*m+d*a,c=c*m+u*a,f=f*m+p*a,h=h*m+v*a;const _=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=_,c*=_,f*=_,h*=_}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],f=n[s+3],h=r[o],d=r[o+1],u=r[o+2],p=r[o+3];return e[t]=a*p+f*h+l*u-c*d,e[t+1]=l*p+f*d+c*h-a*u,e[t+2]=c*p+f*u+a*d-l*h,e[t+3]=f*p-a*h-l*d-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(s/2),h=a(r/2),d=l(n/2),u=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*f*h+c*u*p,this._y=c*u*h-d*f*p,this._z=c*f*p+d*u*h,this._w=c*f*h-d*u*p;break;case"YXZ":this._x=d*f*h+c*u*p,this._y=c*u*h-d*f*p,this._z=c*f*p-d*u*h,this._w=c*f*h+d*u*p;break;case"ZXY":this._x=d*f*h-c*u*p,this._y=c*u*h+d*f*p,this._z=c*f*p+d*u*h,this._w=c*f*h-d*u*p;break;case"ZYX":this._x=d*f*h-c*u*p,this._y=c*u*h+d*f*p,this._z=c*f*p-d*u*h,this._w=c*f*h+d*u*p;break;case"YZX":this._x=d*f*h+c*u*p,this._y=c*u*h+d*f*p,this._z=c*f*p-d*u*h,this._w=c*f*h-d*u*p;break;case"XZY":this._x=d*f*h-c*u*p,this._y=c*u*h-d*f*p,this._z=c*f*p+d*u*h,this._w=c*f*h+d*u*p;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],f=t[6],h=t[10],d=n+a+h;if(d>0){const u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(f-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>h){const u=2*Math.sqrt(1+n-a-h);this._w=(f-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>h){const u=2*Math.sqrt(1+a-n-h);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+f)/u}else{const u=2*Math.sqrt(1+h-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,f=t._w;return this._x=n*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-n*c,this._z=r*f+o*c+n*l-s*a,this._w=o*f-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const xc=class xc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Oc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Oc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),f=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*f,this.y=n+l*f+a*c-r*h,this.z=s+l*h+r*f-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return sa.copy(this).projectOnVector(e),this.sub(sa)}reflect(e){return this.sub(sa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};xc.prototype.isVector3=!0;let U=xc;const sa=new U,Oc=new zn,Mc=class Mc{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){const f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=t,f[4]=r,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],h=n[7],d=n[2],u=n[5],p=n[8],v=s[0],g=s[3],m=s[6],_=s[1],S=s[4],x=s[7],w=s[2],b=s[5],M=s[8];return r[0]=o*v+a*_+l*w,r[3]=o*g+a*S+l*b,r[6]=o*m+a*x+l*M,r[1]=c*v+f*_+h*w,r[4]=c*g+f*S+h*b,r[7]=c*m+f*x+h*M,r[2]=d*v+u*_+p*w,r[5]=d*g+u*S+p*b,r[8]=d*m+u*x+p*M,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8];return t*o*f-t*a*c-n*r*f+n*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],h=f*o-a*c,d=a*l-f*r,u=c*r-o*l,p=t*h+n*d+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=h*v,e[1]=(s*c-f*n)*v,e[2]=(a*n-s*o)*v,e[3]=d*v,e[4]=(f*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=u*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ao("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ra.makeScale(e,t)),this}rotate(e){return Ao("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ra.makeRotation(-e)),this}translate(e,t){return Ao("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ra.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Mc.prototype.isMatrix3=!0;let et=Mc;const ra=new et,Fc=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kc=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bf(){const i={enabled:!0,workingColorSpace:Oo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Rt&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Rt&&(s.r=Ls(s.r),s.g=Ls(s.g),s.b=Ls(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ii?Fo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Oo]:{primaries:e,whitePoint:n,transfer:Fo,toXYZ:Fc,fromXYZ:kc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:e,whitePoint:n,transfer:Rt,toXYZ:Fc,fromXYZ:kc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),i}const Mt=Bf();function Mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let hs;class zf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{hs===void 0&&(hs=ko("canvas")),hs.width=e.width,hs.height=e.height;const s=hs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=hs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ko("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Mi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Mi(t[n]/255)*255):t[n]=Mi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Gf=0;class Jl{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=as(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(oa(s[o].image)):r.push(oa(s[o]))}else r=oa(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function oa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}let Hf=0;const aa=new U;class _n extends Wi{constructor(e=_n.DEFAULT_IMAGE,t=_n.DEFAULT_MAPPING,n=vi,s=vi,r=Rn,o=Ui,a=ni,l=On,c=_n.DEFAULT_ANISOTROPY,f=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=as(),this.name="",this.source=new Jl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(aa).x}get height(){return this.source.getSize(aa).y}get depth(){return this.source.getSize(aa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Io:e.x=e.x-Math.floor(e.x);break;case vi:e.x=e.x<0?0:1;break;case ja:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Io:e.y=e.y-Math.floor(e.y);break;case vi:e.y=e.y<0?0:1;break;case ja:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=pu;_n.DEFAULT_ANISOTROPY=1;const Sc=class Sc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],f=l[4],h=l[8],d=l[1],u=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(f-d)<.01&&Math.abs(h-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(f+d)<.1&&Math.abs(h+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,x=(u+1)/2,w=(m+1)/2,b=(f+d)/4,M=(h+v)/4,y=(p+g)/4;return S>x&&S>w?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=b/n,r=M/n):x>w?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=b/s,r=y/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=M/r,s=y/r),this.set(n,s,r,t),this}let _=Math.sqrt((g-p)*(g-p)+(h-v)*(h-v)+(d-f)*(d-f));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(h-v)/_,this.z=(d-f)/_,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Sc.prototype.isVector4=!0;let kt=Sc;class Vf extends Wi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new _n({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Jl(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ii extends Vf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Ru extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Wf extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Vo=class Vo{constructor(e,t,n,s,r,o,a,l,c,f,h,d,u,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,f,h,d,u,p,v,g)}set(e,t,n,s,r,o,a,l,c,f,h,d,u,p,v,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=f,m[10]=h,m[14]=d,m[3]=u,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vo().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/us.setFromMatrixColumn(e,0).length(),r=1/us.setFromMatrixColumn(e,1).length(),o=1/us.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=o*f,u=o*h,p=a*f,v=a*h;t[0]=l*f,t[4]=-l*h,t[8]=c,t[1]=u+p*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=p+u*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*f,u=l*h,p=c*f,v=c*h;t[0]=d+v*a,t[4]=p*a-u,t[8]=o*c,t[1]=o*h,t[5]=o*f,t[9]=-a,t[2]=u*a-p,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*f,u=l*h,p=c*f,v=c*h;t[0]=d-v*a,t[4]=-o*h,t[8]=p+u*a,t[1]=u+p*a,t[5]=o*f,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*f,u=o*h,p=a*f,v=a*h;t[0]=l*f,t[4]=p*c-u,t[8]=d*c+v,t[1]=l*h,t[5]=v*c+d,t[9]=u*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,u=o*c,p=a*l,v=a*c;t[0]=l*f,t[4]=v-d*h,t[8]=p*h+u,t[1]=h,t[5]=o*f,t[9]=-a*f,t[2]=-c*f,t[6]=u*h+p,t[10]=d-v*h}else if(e.order==="XZY"){const d=o*l,u=o*c,p=a*l,v=a*c;t[0]=l*f,t[4]=-h,t[8]=c*f,t[1]=d*h+v,t[5]=o*f,t[9]=u*h-p,t[2]=p*h-u,t[6]=a*f,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xf,e,qf)}lookAt(e,t,n){const s=this.elements;return In.subVectors(e,t),In.lengthSq()===0&&(In.z=1),In.normalize(),Ei.crossVectors(n,In),Ei.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Ei.crossVectors(n,In)),Ei.normalize(),qr.crossVectors(In,Ei),s[0]=Ei.x,s[4]=qr.x,s[8]=In.x,s[1]=Ei.y,s[5]=qr.y,s[9]=In.y,s[2]=Ei.z,s[6]=qr.z,s[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],h=n[5],d=n[9],u=n[13],p=n[2],v=n[6],g=n[10],m=n[14],_=n[3],S=n[7],x=n[11],w=n[15],b=s[0],M=s[4],y=s[8],A=s[12],C=s[1],P=s[5],N=s[9],I=s[13],D=s[2],H=s[6],$=s[10],V=s[14],j=s[3],q=s[7],ee=s[11],se=s[15];return r[0]=o*b+a*C+l*D+c*j,r[4]=o*M+a*P+l*H+c*q,r[8]=o*y+a*N+l*$+c*ee,r[12]=o*A+a*I+l*V+c*se,r[1]=f*b+h*C+d*D+u*j,r[5]=f*M+h*P+d*H+u*q,r[9]=f*y+h*N+d*$+u*ee,r[13]=f*A+h*I+d*V+u*se,r[2]=p*b+v*C+g*D+m*j,r[6]=p*M+v*P+g*H+m*q,r[10]=p*y+v*N+g*$+m*ee,r[14]=p*A+v*I+g*V+m*se,r[3]=_*b+S*C+x*D+w*j,r[7]=_*M+S*P+x*H+w*q,r[11]=_*y+S*N+x*$+w*ee,r[15]=_*A+S*I+x*V+w*se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],f=e[2],h=e[6],d=e[10],u=e[14],p=e[3],v=e[7],g=e[11],m=e[15],_=l*u-c*d,S=a*u-c*h,x=a*d-l*h,w=o*u-c*f,b=o*d-l*f,M=o*h-a*f;return t*(v*_-g*S+m*x)-n*(p*_-g*w+m*b)+s*(p*S-v*w+m*M)-r*(p*x-v*b+g*M)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],f=e[10];return t*(o*f-a*c)-n*(r*f-a*l)+s*(r*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],h=e[9],d=e[10],u=e[11],p=e[12],v=e[13],g=e[14],m=e[15],_=t*a-n*o,S=t*l-s*o,x=t*c-r*o,w=n*l-s*a,b=n*c-r*a,M=s*c-r*l,y=f*v-h*p,A=f*g-d*p,C=f*m-u*p,P=h*g-d*v,N=h*m-u*v,I=d*m-u*g,D=_*I-S*N+x*P+w*C-b*A+M*y;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/D;return e[0]=(a*I-l*N+c*P)*H,e[1]=(s*N-n*I-r*P)*H,e[2]=(v*M-g*b+m*w)*H,e[3]=(d*b-h*M-u*w)*H,e[4]=(l*C-o*I-c*A)*H,e[5]=(t*I-s*C+r*A)*H,e[6]=(g*x-p*M-m*S)*H,e[7]=(f*M-d*x+u*S)*H,e[8]=(o*N-a*C+c*y)*H,e[9]=(n*C-t*N-r*y)*H,e[10]=(p*b-v*x+m*_)*H,e[11]=(h*x-f*b-u*_)*H,e[12]=(a*A-o*P-l*y)*H,e[13]=(t*P-n*A+s*y)*H,e[14]=(v*S-p*w-g*_)*H,e[15]=(f*w-h*S+d*_)*H,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,f=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+n,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,f=o+o,h=a+a,d=r*c,u=r*f,p=r*h,v=o*f,g=o*h,m=a*h,_=l*c,S=l*f,x=l*h,w=n.x,b=n.y,M=n.z;return s[0]=(1-(v+m))*w,s[1]=(u+x)*w,s[2]=(p-S)*w,s[3]=0,s[4]=(u-x)*b,s[5]=(1-(d+m))*b,s[6]=(g+_)*b,s[7]=0,s[8]=(p+S)*M,s[9]=(g-_)*M,s[10]=(1-(d+v))*M,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=us.set(s[0],s[1],s[2]).length();const a=us.set(s[4],s[5],s[6]).length(),l=us.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Hn.copy(this);const c=1/o,f=1/a,h=1/l;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=f,Hn.elements[5]*=f,Hn.elements[6]*=f,Hn.elements[8]*=h,Hn.elements[9]*=h,Hn.elements[10]*=h,t.setFromRotationMatrix(Hn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=qn,l=!1){const c=this.elements,f=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),u=(n+s)/(n-s);let p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===qn)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===mr)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=qn,l=!1){const c=this.elements,f=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),u=-(n+s)/(n-s);let p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===qn)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===mr)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Vo.prototype.isMatrix4=!0;let It=Vo;const us=new U,Hn=new It,Xf=new U(0,0,0),qf=new U(1,1,1),Ei=new U,qr=new U,In=new U,Bc=new It,zc=new zn;class Gi{constructor(e=0,t=0,n=0,s=Gi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],h=s[2],d=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,u),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zc.setFromEuler(this),this.setFromQuaternion(zc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Gi.DEFAULT_ORDER="XYZ";class Ql{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let $f=0;const Gc=new U,ds=new zn,ui=new It,$r=new U,Xs=new U,Yf=new U,Kf=new zn,Hc=new U(1,0,0),Vc=new U(0,1,0),Wc=new U(0,0,1),Xc={type:"added"},Zf={type:"removed"},fs={type:"childadded",child:null},la={type:"childremoved",child:null};class cn extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=as(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=cn.DEFAULT_UP.clone();const e=new U,t=new Gi,n=new zn,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new It},normalMatrix:{value:new et}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=cn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ql,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.multiply(ds),this}rotateOnWorldAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.premultiply(ds),this}rotateX(e){return this.rotateOnAxis(Hc,e)}rotateY(e){return this.rotateOnAxis(Vc,e)}rotateZ(e){return this.rotateOnAxis(Wc,e)}translateOnAxis(e,t){return Gc.copy(e).applyQuaternion(this.quaternion),this.position.add(Gc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hc,e)}translateY(e){return this.translateOnAxis(Vc,e)}translateZ(e){return this.translateOnAxis(Wc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$r.copy(e):$r.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(Xs,$r,this.up):ui.lookAt($r,Xs,this.up),this.quaternion.setFromRotationMatrix(ui),s&&(ui.extractRotation(s.matrixWorld),ds.setFromRotationMatrix(ui),this.quaternion.premultiply(ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(bt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xc),fs.child=e,this.dispatchEvent(fs),fs.child=null):bt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zf),la.child=e,this.dispatchEvent(la),la.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xc),fs.child=e,this.dispatchEvent(fs),fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,e,Yf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,Kf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),f=o(e.images),h=o(e.shapes),d=o(e.skeletons),u=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const l=[];for(const c in a){const f=a[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}cn.DEFAULT_UP=new U(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Pt extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Jf={type:"move"};class ca{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=f.position.distanceTo(h.position),u=.02,p=.005;c.inputState.pinching&&d>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Jf)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Pt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Pu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},Yr={h:0,s:0,l:0};function ha(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class gt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Mt.workingColorSpace){if(e=Kl(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ha(o,r,e+1/3),this.g=ha(o,r,e),this.b=ha(o,r,e-1/3)}return Mt.colorSpaceToWorking(this,s),this}setStyle(e,t=Sn){function n(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Sn){const n=Pu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Sn){return Mt.workingToColorSpace(pn.copy(this),e),Math.round(Ke(pn.r*255,0,255))*65536+Math.round(Ke(pn.g*255,0,255))*256+Math.round(Ke(pn.b*255,0,255))}getHexString(e=Sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.workingToColorSpace(pn.copy(this),t);const n=pn.r,s=pn.g,r=pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const f=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=f<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=Mt.workingColorSpace){return Mt.workingToColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=Sn){Mt.workingToColorSpace(pn.copy(this),e);const t=pn.r,n=pn.g,s=pn.b;return e!==Sn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(wi),this.setHSL(wi.h+e,wi.s+t,wi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wi),e.getHSL(Yr);const n=or(wi.h,Yr.h,t),s=or(wi.s,Yr.s,t),r=or(wi.l,Yr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const pn=new gt;gt.NAMES=Pu;class ar{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new gt(e),this.near=t,this.far=n}clone(){return new ar(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Qf extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Vn=new U,di=new U,ua=new U,fi=new U,ps=new U,ms=new U,qc=new U,da=new U,fa=new U,pa=new U,ma=new kt,ga=new kt,_a=new kt;class Xn{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Vn.subVectors(e,t),s.cross(Vn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Vn.subVectors(s,t),di.subVectors(n,t),ua.subVectors(e,t);const o=Vn.dot(Vn),a=Vn.dot(di),l=Vn.dot(ua),c=di.dot(di),f=di.dot(ua),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const d=1/h,u=(c*l-a*f)*d,p=(o*f-a*l)*d;return r.set(1-u-p,p,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fi.x),l.addScaledVector(o,fi.y),l.addScaledVector(a,fi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return ma.setScalar(0),ga.setScalar(0),_a.setScalar(0),ma.fromBufferAttribute(e,t),ga.fromBufferAttribute(e,n),_a.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ma,r.x),o.addScaledVector(ga,r.y),o.addScaledVector(_a,r.z),o}static isFrontFacing(e,t,n,s){return Vn.subVectors(n,t),di.subVectors(e,t),Vn.cross(di).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Vn.cross(di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Xn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Xn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Xn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Xn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Xn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;ps.subVectors(s,n),ms.subVectors(r,n),da.subVectors(e,n);const l=ps.dot(da),c=ms.dot(da);if(l<=0&&c<=0)return t.copy(n);fa.subVectors(e,s);const f=ps.dot(fa),h=ms.dot(fa);if(f>=0&&h<=f)return t.copy(s);const d=l*h-f*c;if(d<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),t.copy(n).addScaledVector(ps,o);pa.subVectors(e,r);const u=ps.dot(pa),p=ms.dot(pa);if(p>=0&&u<=p)return t.copy(r);const v=u*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(ms,a);const g=f*p-u*h;if(g<=0&&h-f>=0&&u-p>=0)return qc.subVectors(r,s),a=(h-f)/(h-f+(u-p)),t.copy(s).addScaledVector(qc,a);const m=1/(g+v+d);return o=v*m,a=d*m,t.copy(n).addScaledVector(ps,o).addScaledVector(ms,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class is{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Wn):Wn.fromBufferAttribute(r,o),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Kr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Kr.copy(n.boundingBox)),Kr.applyMatrix4(e.matrixWorld),this.union(Kr)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qs),Zr.subVectors(this.max,qs),gs.subVectors(e.a,qs),_s.subVectors(e.b,qs),vs.subVectors(e.c,qs),Ti.subVectors(_s,gs),Ai.subVectors(vs,_s),$i.subVectors(gs,vs);let t=[0,-Ti.z,Ti.y,0,-Ai.z,Ai.y,0,-$i.z,$i.y,Ti.z,0,-Ti.x,Ai.z,0,-Ai.x,$i.z,0,-$i.x,-Ti.y,Ti.x,0,-Ai.y,Ai.x,0,-$i.y,$i.x,0];return!va(t,gs,_s,vs,Zr)||(t=[1,0,0,0,1,0,0,0,1],!va(t,gs,_s,vs,Zr))?!1:(Jr.crossVectors(Ti,Ai),t=[Jr.x,Jr.y,Jr.z],va(t,gs,_s,vs,Zr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const pi=[new U,new U,new U,new U,new U,new U,new U,new U],Wn=new U,Kr=new is,gs=new U,_s=new U,vs=new U,Ti=new U,Ai=new U,$i=new U,qs=new U,Zr=new U,Jr=new U,Yi=new U;function va(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Yi.fromArray(i,r);const a=s.x*Math.abs(Yi.x)+s.y*Math.abs(Yi.y)+s.z*Math.abs(Yi.z),l=e.dot(Yi),c=t.dot(Yi),f=n.dot(Yi);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}const Wt=new U,Qr=new ue;let jf=0;class ki extends Wi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=vf,this.updateRanges=[],this.gpuType=ti,this.version=0,this._normalizationScale=e!==void 0?Zl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qr.fromBufferAttribute(this,t),Qr.applyMatrix3(e),this.setXY(t,Qr.x,Qr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Au(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Cu(e,this.array)}}class Lu extends ki{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Du extends ki{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class rt extends ki{constructor(e,t,n){super(new Float32Array(e),t,n)}}const e0=new is,$s=new U,xa=new U;class jl{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):e0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$s.subVectors(e,this.center);const t=$s.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector($s,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($s.copy(e.center).add(xa)),this.expandByPoint($s.copy(e.center).sub(xa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let t0=0;const Fn=new It,Ma=new cn,xs=new U,Nn=new is,Ys=new is,en=new U;class qt extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=as(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mf(e)?Du:Lu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,n){return Fn.makeTranslation(e,t,n),this.applyMatrix4(Fn),this}scale(e,t,n){return Fn.makeScale(e,t,n),this.applyMatrix4(Fn),this}lookAt(e){return Ma.lookAt(e),Ma.updateMatrix(),this.applyMatrix4(Ma.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Ys.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Nn.min,Ys.min),Nn.expandByPoint(en),en.addVectors(Nn.max,Ys.max),Nn.expandByPoint(en)):(Nn.expandByPoint(Ys.min),Nn.expandByPoint(Ys.max))}Nn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)en.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(en));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)en.fromBufferAttribute(a,c),l&&(xs.fromBufferAttribute(e,c),en.add(xs)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ki(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new U,l[A]=new U;const f=new U,h=new U,d=new U,u=new ue,p=new ue,v=new ue,g=new U,m=new U;function _(A,C,P){c[A]=c[C]=c[P]=1,f.fromBufferAttribute(n,A),h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,P),u.fromBufferAttribute(r,A),p.fromBufferAttribute(r,C),v.fromBufferAttribute(r,P),h.sub(f),d.sub(f),p.sub(u),v.sub(u);const N=1/(p.x*v.y-v.x*p.y);isFinite(N)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(N),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(N),a[A].add(g),a[C].add(g),a[P].add(g),l[A].add(m),l[C].add(m),l[P].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let A=0,C=S.length;A<C;++A){const P=S[A],N=P.start,I=P.count;for(let D=N,H=N+I;D<H;D+=3)_(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const x=new U,w=new U,b=new U,M=new U;function y(A){b.fromBufferAttribute(s,A),M.copy(b);const C=a[A];x.copy(C),x.sub(b.multiplyScalar(b.dot(C))).normalize(),w.crossVectors(M,C);const N=w.dot(l[A])<0?-1:1;o.setXYZW(A,x.x,x.y,x.z,N)}for(let A=0,C=n.count;A<C;++A)c[A]&&y(A);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ki(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);const s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,f=new U,h=new U;if(e)for(let d=0,u=e.count;d<u;d+=3){const p=e.getX(d+0),v=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(f),l.add(f),c.add(f),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,u=t.count;d<u;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(a,l){const c=a.array,f=a.itemSize,h=a.normalized,d=new c.constructor(l.length*f);let u=0,p=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?u=l[v]*a.data.stride+a.offset:u=l[v]*f;for(let m=0;m<f;m++)d[p++]=c[u++]}return new ki(d,f,h)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new qt,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let f=0,h=c.length;f<h;f++){const d=c[f],u=e(d,n);l.push(u)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let h=0,d=c.length;h<d;h++){const u=c[h];f.push(u.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const f=s[c];this.setAttribute(c,f.clone(t))}const r=e.morphAttributes;for(const c in r){const f=[],h=r[c];for(let d=0,u=h.length;d<u;d++)f.push(h[d].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,f=o.length;c<f;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Sa=new U,n0=new U,i0=new et;class jn{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Sa.subVectors(n,t).cross(n0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Sa),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||i0.getNormalMatrix(e),s=this.coplanarPoint(Sa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let s0=0;class wr extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=as(),this.name="",this.type="Material",this.blending=sr,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ru,this.blendDst=ou,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=df,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ia,this.stencilZFail=ia,this.stencilZPass=ia,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new gt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new jn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ue().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const mi=new U,ya=new U,jr=new U,eo=new U;class ec{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mi.copy(this.origin).addScaledVector(this.direction,t),mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ya.copy(e).add(t).multiplyScalar(.5),jr.copy(t).sub(e).normalize(),eo.copy(this.origin).sub(ya);const r=e.distanceTo(t)*.5,o=-this.direction.dot(jr),a=eo.dot(this.direction),l=-eo.dot(jr),c=eo.lengthSq(),f=Math.abs(1-o*o);let h,d,u,p;if(f>0)if(h=o*l-a,d=o*a-l,p=r*f,h>=0)if(d>=-p)if(d<=p){const v=1/f;h*=v,d*=v,u=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),u=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),u=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),u=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),u=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),u=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ya).addScaledVector(jr,d),u}intersectSphere(e,t){if(e.radius<0)return null;mi.subVectors(e.center,this.origin);const n=mi.dot(this.direction),s=mi.dot(mi)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l;const c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),f>=0?(r=(e.min.y-d.y)*f,o=(e.max.y-d.y)*f):(r=(e.max.y-d.y)*f,o=(e.min.y-d.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,mi)!==null}intersectTriangle(e,t,n,s,r){const o=this.origin,a=this.direction,l=a.x,c=a.y,f=a.z,h=e.x-o.x,d=e.y-o.y,u=e.z-o.z,p=t.x-o.x,v=t.y-o.y,g=t.z-o.z,m=n.x-o.x,_=n.y-o.y,S=n.z-o.z,x=Math.abs(l),w=Math.abs(c),b=Math.abs(f);let M,y,A,C,P,N,I,D,H,$,V,j;if(x>=w&&x>=b?(A=l,N=h,H=p,j=m,l>=0?(M=c,y=f,C=d,P=u,I=v,D=g,$=_,V=S):(M=f,y=c,C=u,P=d,I=g,D=v,$=S,V=_)):w>=b?(A=c,N=d,H=v,j=_,c>=0?(M=f,y=l,C=u,P=h,I=g,D=p,$=S,V=m):(M=l,y=f,C=h,P=u,I=p,D=g,$=m,V=S)):(A=f,N=u,H=g,j=S,f>=0?(M=l,y=c,C=h,P=d,I=p,D=v,$=m,V=_):(M=c,y=l,C=d,P=h,I=v,D=p,$=_,V=m)),A===0)return null;const q=M/A,ee=y/A,se=1/A,Pe=C-q*N,fe=P-ee*N,K=I-q*H,me=D-ee*H,Re=$-q*j,Ne=V-ee*j,Me=Re*me-Ne*K,ke=Pe*Ne-fe*Re,Et=K*fe-me*Pe;if(s){if(Me<0||ke<0||Et<0)return null}else if((Me<0||ke<0||Et<0)&&(Me>0||ke>0||Et>0))return null;const He=Me+ke+Et;if(He===0)return null;const it=se*(Me*N+ke*H+Et*j);return(He>0?it<0:it>0)?null:this.at(it/He,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class on extends wr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=au,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const $c=new It,Ki=new ec,to=new jl,Yc=new U,no=new U,io=new U,so=new U,ba=new U,ro=new U,Kc=new U,oo=new U;class nt extends cn{constructor(e=new qt,t=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){ro.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const f=a[l],h=r[l];f!==0&&(ba.fromBufferAttribute(h,e),o?ro.addScaledVector(ba,f):ro.addScaledVector(ba.sub(t),f))}t.add(ro)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),to.copy(n.boundingSphere),to.applyMatrix4(r),Ki.copy(e.ray).recast(e.near),!(to.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(to,Yc)===null||Ki.origin.distanceToSquared(Yc)>(e.far-e.near)**2))&&($c.copy(r).invert(),Ki.copy(e.ray).applyMatrix4($c),!(n.boundingBox!==null&&Ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ki)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){const g=d[p],m=o[g.materialIndex],_=Math.max(g.start,u.start),S=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let x=_,w=S;x<w;x+=3){const b=a.getX(x),M=a.getX(x+1),y=a.getX(x+2);s=ao(this,m,e,n,c,f,h,b,M,y),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const p=Math.max(0,u.start),v=Math.min(a.count,u.start+u.count);for(let g=p,m=v;g<m;g+=3){const _=a.getX(g),S=a.getX(g+1),x=a.getX(g+2);s=ao(this,o,e,n,c,f,h,_,S,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){const g=d[p],m=o[g.materialIndex],_=Math.max(g.start,u.start),S=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let x=_,w=S;x<w;x+=3){const b=x,M=x+1,y=x+2;s=ao(this,m,e,n,c,f,h,b,M,y),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const p=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let g=p,m=v;g<m;g+=3){const _=g,S=g+1,x=g+2;s=ao(this,o,e,n,c,f,h,_,S,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function r0(i,e,t,n,s,r,o,a){let l;if(e.side===Pn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ts,a),l===null)return null;oo.copy(a),oo.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(oo);return c<t.near||c>t.far?null:{distance:c,point:oo.clone(),object:i}}function ao(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,no),i.getVertexPosition(l,io),i.getVertexPosition(c,so);const f=r0(i,e,t,n,no,io,so,Kc);if(f){const h=new U;Xn.getBarycoord(Kc,no,io,so,h),s&&(f.uv=Xn.getInterpolatedAttribute(s,a,l,c,h,new ue)),r&&(f.uv1=Xn.getInterpolatedAttribute(r,a,l,c,h,new ue)),o&&(f.normal=Xn.getInterpolatedAttribute(o,a,l,c,h,new U),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new U,materialIndex:0};Xn.getNormal(no,io,so,d.normal),f.face=d,f.barycoord=h}return f}class o0 extends _n{constructor(e=null,t=1,n=1,s,r,o,a,l,c=ln,f=ln,h,d){super(null,o,a,l,c,f,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Zi=new jl,a0=new ue(.5,.5),lo=new U;class _r{constructor(e=new jn,t=new jn,n=new jn,s=new jn,r=new jn,o=new jn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=qn,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],f=r[4],h=r[5],d=r[6],u=r[7],p=r[8],v=r[9],g=r[10],m=r[11],_=r[12],S=r[13],x=r[14],w=r[15];if(s[0].setComponents(c-o,u-f,m-p,w-_).normalize(),s[1].setComponents(c+o,u+f,m+p,w+_).normalize(),s[2].setComponents(c+a,u+h,m+v,w+S).normalize(),s[3].setComponents(c-a,u-h,m-v,w-S).normalize(),n)s[4].setComponents(l,d,g,x).normalize(),s[5].setComponents(c-l,u-d,m-g,w-x).normalize();else if(s[4].setComponents(c-l,u-d,m-g,w-x).normalize(),t===qn)s[5].setComponents(c+l,u+d,m+g,w+x).normalize();else if(t===mr)s[5].setComponents(l,d,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(e){Zi.center.set(0,0,0);const t=a0.distanceTo(e.center);return Zi.radius=.7071067811865476+t,Zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(lo.x=s.normal.x>0?e.max.x:e.min.x,lo.y=s.normal.y>0?e.max.y:e.min.y,lo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(lo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Zc=new It;class tc{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Zc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new _r),n[s].setFromProjectionMatrix(Zc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new _r),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new tc().copy(this)}}class Iu extends _n{constructor(e=[],t=Ns,n,s,r,o,a,l,c,f){super(e,t,n,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Nu extends _n{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Os extends _n{constructor(e,t,n=si,s,r,o,a=ln,l=ln,c,f=zi,h=1){if(f!==zi&&f!==Oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,s,r,o,a,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Jl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Uu extends Os{constructor(e,t=si,n=Ns,s,r,o=ln,a=ln,l,c=zi){const f={width:e,height:e,depth:1},h=[f,f,f,f,f,f];super(e,e,t,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Ou extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Zt extends qt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],f=[],h=[];let d=0,u=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(f,3)),this.setAttribute("uv",new rt(h,2));function p(v,g,m,_,S,x,w,b,M,y,A){const C=x/M,P=w/y,N=x/2,I=w/2,D=b/2,H=M+1,$=y+1;let V=0,j=0;const q=new U;for(let ee=0;ee<$;ee++){const se=ee*P-I;for(let Pe=0;Pe<H;Pe++){const fe=Pe*C-N;q[v]=fe*_,q[g]=se*S,q[m]=D,c.push(q.x,q.y,q.z),q[v]=0,q[g]=0,q[m]=b>0?1:-1,f.push(q.x,q.y,q.z),h.push(Pe/M),h.push(1-ee/y),V+=1}}for(let ee=0;ee<y;ee++)for(let se=0;se<M;se++){const Pe=d+se+H*ee,fe=d+se+H*(ee+1),K=d+(se+1)+H*(ee+1),me=d+(se+1)+H*ee;l.push(Pe,fe,me),l.push(fe,K,me),j+=6}a.addGroup(u,j,A),u+=j,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class nc extends qt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],l=[],c=[],f=t/2,h=Math.PI/2*e,d=t,u=2*h+d,p=n*2+r,v=s+1,g=new U,m=new U;for(let _=0;_<=p;_++){let S=0,x=0,w=0,b=0;if(_<=n){const A=_/n,C=A*Math.PI/2;x=-f-e*Math.cos(C),w=e*Math.sin(C),b=-e*Math.cos(C),S=A*h}else if(_<=n+r){const A=(_-n)/r;x=-f+A*t,w=e,b=0,S=h+A*d}else{const A=(_-n-r)/n,C=A*Math.PI/2;x=f+e*Math.sin(C),w=e*Math.cos(C),b=e*Math.sin(C),S=h+d+A*h}const M=Math.max(0,Math.min(1,S/u));let y=0;_===0?y=.5/s:_===p&&(y=-.5/s);for(let A=0;A<=s;A++){const C=A/s,P=C*Math.PI*2,N=Math.sin(P),I=Math.cos(P);m.x=-w*I,m.y=x,m.z=w*N,a.push(m.x,m.y,m.z),g.set(-w*I,b,w*N),g.normalize(),l.push(g.x,g.y,g.z),c.push(C+y,M)}if(_>0){const A=(_-1)*v;for(let C=0;C<s;C++){const P=A+C,N=A+C+1,I=_*v+C,D=_*v+C+1;o.push(P,N,I),o.push(N,D,I)}}}this.setIndex(o),this.setAttribute("position",new rt(a,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nc(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Bo extends qt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new U,f=new ue;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){const u=n+h/t*s;c.x=e*Math.cos(u),c.y=e*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[d]/e+1)/2,f.y=(o[d+1]/e+1)/2,l.push(f.x,f.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(a,3)),this.setAttribute("uv",new rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bo(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class $n extends qt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const f=[],h=[],d=[],u=[];let p=0;const v=[],g=n/2;let m=0;_(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(f),this.setAttribute("position",new rt(h,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(u,2));function _(){const x=new U,w=new U;let b=0;const M=(t-e)/n;for(let y=0;y<=r;y++){const A=[],C=y/r,P=C*(t-e)+e;for(let N=0;N<=s;N++){const I=N/s,D=I*l+a,H=Math.sin(D),$=Math.cos(D);w.x=P*H,w.y=-C*n+g,w.z=P*$,h.push(w.x,w.y,w.z),x.set(H,M,$).normalize(),d.push(x.x,x.y,x.z),u.push(I,1-C),A.push(p++)}v.push(A)}for(let y=0;y<s;y++)for(let A=0;A<r;A++){const C=v[A][y],P=v[A+1][y],N=v[A+1][y+1],I=v[A][y+1];(e>0||A!==0)&&(f.push(C,P,I),b+=3),(t>0||A!==r-1)&&(f.push(P,N,I),b+=3)}c.addGroup(m,b,0),m+=b}function S(x){const w=p,b=new ue,M=new U;let y=0;const A=x===!0?e:t,C=x===!0?1:-1;for(let N=1;N<=s;N++)h.push(0,g*C,0),d.push(0,C,0),u.push(.5,.5),p++;const P=p;for(let N=0;N<=s;N++){const D=N/s*l+a,H=Math.cos(D),$=Math.sin(D);M.x=A*$,M.y=g*C,M.z=A*H,h.push(M.x,M.y,M.z),d.push(0,C,0),b.x=H*.5+.5,b.y=$*.5*C+.5,u.push(b.x,b.y),p++}for(let N=0;N<s;N++){const I=w+N,D=P+N;x===!0?f.push(D,D+1,I):f.push(D+1,D,I),y+=3}c.addGroup(m,y,x===!0?1:2),m+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class As extends $n{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new As(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Tr extends qt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),c(n),f(),this.setAttribute("position",new rt(r,3)),this.setAttribute("normal",new rt(r.slice(),3)),this.setAttribute("uv",new rt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const S=new U,x=new U,w=new U;for(let b=0;b<t.length;b+=3)u(t[b+0],S),u(t[b+1],x),u(t[b+2],w),l(S,x,w,_)}function l(_,S,x,w){const b=w+1,M=[];for(let y=0;y<=b;y++){M[y]=[];const A=_.clone().lerp(x,y/b),C=S.clone().lerp(x,y/b),P=b-y;for(let N=0;N<=P;N++)N===0&&y===b?M[y][N]=A:M[y][N]=A.clone().lerp(C,N/P)}for(let y=0;y<b;y++)for(let A=0;A<2*(b-y)-1;A++){const C=Math.floor(A/2);A%2===0?(d(M[y][C+1]),d(M[y+1][C]),d(M[y][C])):(d(M[y][C+1]),d(M[y+1][C+1]),d(M[y+1][C]))}}function c(_){const S=new U;for(let x=0;x<r.length;x+=3)S.x=r[x+0],S.y=r[x+1],S.z=r[x+2],S.normalize().multiplyScalar(_),r[x+0]=S.x,r[x+1]=S.y,r[x+2]=S.z}function f(){const _=new U;for(let S=0;S<r.length;S+=3){_.x=r[S+0],_.y=r[S+1],_.z=r[S+2];const x=g(_)/2/Math.PI+.5,w=m(_)/Math.PI+.5;o.push(x,1-w)}p(),h()}function h(){for(let _=0;_<o.length;_+=6){const S=o[_+0],x=o[_+2],w=o[_+4],b=Math.max(S,x,w),M=Math.min(S,x,w);b>.9&&M<.1&&(S<.2&&(o[_+0]+=1),x<.2&&(o[_+2]+=1),w<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function u(_,S){const x=_*3;S.x=e[x+0],S.y=e[x+1],S.z=e[x+2]}function p(){const _=new U,S=new U,x=new U,w=new U,b=new ue,M=new ue,y=new ue;for(let A=0,C=0;A<r.length;A+=9,C+=6){_.set(r[A+0],r[A+1],r[A+2]),S.set(r[A+3],r[A+4],r[A+5]),x.set(r[A+6],r[A+7],r[A+8]),b.set(o[C+0],o[C+1]),M.set(o[C+2],o[C+3]),y.set(o[C+4],o[C+5]),w.copy(_).add(S).add(x).divideScalar(3);const P=g(w);v(b,C+0,_,P),v(M,C+2,S,P),v(y,C+4,x,P)}}function v(_,S,x,w){w<0&&_.x===1&&(o[S]=_.x-1),x.x===0&&x.z===0&&(o[S]=w/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tr(e.vertices,e.indices,e.radius,e.detail)}}class an extends Tr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new an(e.radius,e.detail)}}class li{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const f=n[s],d=n[s+1]-f,u=(o-f)/d;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ue:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new U,s=[],r=[],o=[],a=new U,l=new It;for(let u=0;u<=e;u++){const p=u/e;s[u]=this.getTangentAt(p,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE;const f=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Ke(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,p))}o[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(Ke(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(u=-u);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],u*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class ic extends li{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ue){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*f-u*h+this.aX,c=d*h+u*f+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class l0 extends ic{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function sc(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,f,h){let d=(o-r)/c-(a-r)/(c+f)+(a-o)/f,u=(a-o)/f-(l-o)/(f+h)+(l-a)/h;d*=f,u*=f,s(o,a,d,u)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const Jc=new U,Qc=new U,Ea=new sc,wa=new sc,Ta=new sc;class Fu extends li{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,f;this.closed||a>0?c=s[(a-1)%r]:(Qc.subVectors(s[0],s[1]).add(s[0]),c=Qc);const h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(Jc.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Jc),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(h),u),v=Math.pow(h.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(f),u);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Ea.initNonuniformCatmullRom(c.x,h.x,d.x,f.x,p,v,g),wa.initNonuniformCatmullRom(c.y,h.y,d.y,f.y,p,v,g),Ta.initNonuniformCatmullRom(c.z,h.z,d.z,f.z,p,v,g)}else this.curveType==="catmullrom"&&(Ea.initCatmullRom(c.x,h.x,d.x,f.x,this.tension),wa.initCatmullRom(c.y,h.y,d.y,f.y,this.tension),Ta.initCatmullRom(c.z,h.z,d.z,f.z,this.tension));return n.set(Ea.calc(l),wa.calc(l),Ta.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function jc(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function c0(i,e){const t=1-i;return t*t*e}function h0(i,e){return 2*(1-i)*i*e}function u0(i,e){return i*i*e}function lr(i,e,t,n){return c0(i,e)+h0(i,t)+u0(i,n)}function d0(i,e){const t=1-i;return t*t*t*e}function f0(i,e){const t=1-i;return 3*t*t*i*e}function p0(i,e){return 3*(1-i)*i*i*e}function m0(i,e){return i*i*i*e}function cr(i,e,t,n,s){return d0(i,e)+f0(i,t)+p0(i,n)+m0(i,s)}class ku extends li{constructor(e=new ue,t=new ue,n=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ue){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(cr(e,s.x,r.x,o.x,a.x),cr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class g0 extends li{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(cr(e,s.x,r.x,o.x,a.x),cr(e,s.y,r.y,o.y,a.y),cr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Bu extends li{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class _0 extends li{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class zu extends li{constructor(e=new ue,t=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ue){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(lr(e,s.x,r.x,o.x),lr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Gu extends li{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(lr(e,s.x,r.x,o.x),lr(e,s.y,r.y,o.y),lr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Hu extends li{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],f=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(jc(a,l.x,c.x,f.x,h.x),jc(a,l.y,c.y,f.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new ue().fromArray(s))}return this}}var zo=Object.freeze({__proto__:null,ArcCurve:l0,CatmullRomCurve3:Fu,CubicBezierCurve:ku,CubicBezierCurve3:g0,EllipseCurve:ic,LineCurve:Bu,LineCurve3:_0,QuadraticBezierCurve:zu,QuadraticBezierCurve3:Gu,SplineCurve:Hu});class v0 extends li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zo[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const f=l[c];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new zo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class eh extends v0{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Bu(this.currentPoint.clone(),new ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new zu(this.currentPoint.clone(),new ue(e,t),new ue(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new ku(this.currentPoint.clone(),new ue(e,t),new ue(n,s),new ue(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Hu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){const c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+c,t+f,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){const c=new ic(e,t,n,s,r,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Vu extends eh{constructor(e){super(e),this.uuid=as(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new eh().fromJSON(s))}return this}}function x0(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Wu(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=E0(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let f=a,h=l;for(let d=t;d<s;d+=t){const u=i[d],p=i[d+1];u<a&&(a=u),p<l&&(l=p),u>f&&(f=u),p>h&&(h=p)}c=Math.max(f-a,h-l),c=c!==0?32767/c:0}return vr(r,o,t,a,l,c,0),o}function Wu(i,e,t,n,s){let r;if(s===U0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=th(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=th(o/n|0,i[o],i[o+1],r);return r&&Fs(r,r.next)&&(Mr(r),r=r.next),r}function ss(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Fs(t,t.next)||Bt(t.prev,t,t.next)===0)){if(Mr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function vr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&R0(i,n,s,r);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?S0(i,n,s,r):M0(i)){e.push(l.i,i.i,c.i),Mr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=y0(ss(i),e),vr(i,e,t,n,s,r,2)):o===2&&b0(i,e,t,n,s,r):vr(ss(i),e,t,n,s,r,1);break}}}function M0(i){const e=i.prev,t=i,n=i.next;if(Bt(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,f=Math.min(s,r,o),h=Math.min(a,l,c),d=Math.max(s,r,o),u=Math.max(a,l,c);let p=n.next;for(;p!==e;){if(p.x>=f&&p.x<=d&&p.y>=h&&p.y<=u&&js(s,a,r,l,o,c,p.x,p.y)&&Bt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function S0(i,e,t,n){const s=i.prev,r=i,o=i.next;if(Bt(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,f=s.y,h=r.y,d=o.y,u=Math.min(a,l,c),p=Math.min(f,h,d),v=Math.max(a,l,c),g=Math.max(f,h,d),m=Ll(u,p,e,t,n),_=Ll(v,g,e,t,n);let S=i.prevZ,x=i.nextZ;for(;S&&S.z>=m&&x&&x.z<=_;){if(S.x>=u&&S.x<=v&&S.y>=p&&S.y<=g&&S!==s&&S!==o&&js(a,f,l,h,c,d,S.x,S.y)&&Bt(S.prev,S,S.next)>=0||(S=S.prevZ,x.x>=u&&x.x<=v&&x.y>=p&&x.y<=g&&x!==s&&x!==o&&js(a,f,l,h,c,d,x.x,x.y)&&Bt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;S&&S.z>=m;){if(S.x>=u&&S.x<=v&&S.y>=p&&S.y<=g&&S!==s&&S!==o&&js(a,f,l,h,c,d,S.x,S.y)&&Bt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;x&&x.z<=_;){if(x.x>=u&&x.x<=v&&x.y>=p&&x.y<=g&&x!==s&&x!==o&&js(a,f,l,h,c,d,x.x,x.y)&&Bt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function y0(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Fs(n,s)&&qu(n,t,t.next,s)&&xr(n,s)&&xr(s,n)&&(e.push(n.i,t.i,s.i),Mr(t),Mr(t.next),t=i=s),t=t.next}while(t!==i);return ss(t)}function b0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&D0(o,a)){let l=$u(o,a);o=ss(o,o.next),l=ss(l,l.next),vr(o,e,t,n,s,r,0),vr(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function E0(i,e,t,n){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Wu(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(L0(c))}s.sort(w0);for(let r=0;r<s.length;r++)t=T0(s[r],t);return t}function w0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function T0(i,e){const t=A0(i,e);if(!t)return e;const n=$u(t,i);return ss(n,n.next),ss(t,t.next)}function A0(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,o;if(Fs(i,t))return t;do{if(Fs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let f=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Xu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const h=Math.abs(s-t.y)/(n-t.x);xr(t,i)&&(h<f||h===f&&(t.x>o.x||t.x===o.x&&C0(o,t)))&&(o=t,f=h)}t=t.next}while(t!==a);return o}function C0(i,e){return Bt(i.prev,i,e.prev)<0&&Bt(e.next,i,i.next)<0}function R0(i,e,t,n){let s=i;do s.z===0&&(s.z=Ll(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,P0(s)}function P0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Ll(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function L0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Xu(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function js(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Xu(i,e,t,n,s,r,o,a)}function D0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!I0(i,e)&&(xr(i,e)&&xr(e,i)&&N0(i,e)&&(Bt(i.prev,i,e.prev)||Bt(i,e.prev,e))||Fs(i,e)&&Bt(i.prev,i,i.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Fs(i,e){return i.x===e.x&&i.y===e.y}function qu(i,e,t,n){const s=ho(Bt(i,e,t)),r=ho(Bt(i,e,n)),o=ho(Bt(t,n,i)),a=ho(Bt(t,n,e));return!!(s!==r&&o!==a||s===0&&co(i,t,e)||r===0&&co(i,n,e)||o===0&&co(t,i,n)||a===0&&co(t,e,n))}function co(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ho(i){return i>0?1:i<0?-1:0}function I0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&qu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function xr(i,e){return Bt(i.prev,i,i.next)<0?Bt(i,e,i.next)>=0&&Bt(i,i.prev,e)>=0:Bt(i,e,i.prev)<0||Bt(i,i.next,e)<0}function N0(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function $u(i,e){const t=Dl(i.i,i.x,i.y),n=Dl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function th(i,e,t,n){const s=Dl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Mr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Dl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function U0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class O0{static triangulate(e,t,n=2){return x0(e,t,n)}}class Cs{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Cs.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];nh(e),ih(n,e);let o=e.length;t.forEach(nh);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,ih(n,t[l]);const a=O0.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function nh(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ih(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class rc extends qt{constructor(e=new Vu([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new rt(s,3)),this.setAttribute("uv",new rt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:u-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:F0;let S,x=!1,w,b,M,y;if(m){S=m.getSpacedPoints(f),x=!0,d=!1;const ce=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(f,ce),b=new U,M=new U,y=new U}d||(g=0,u=0,p=0,v=0);const A=a.extractPoints(c);let C=A.shape;const P=A.holes;if(!Cs.isClockWise(C)){C=C.reverse();for(let ce=0,Se=P.length;ce<Se;ce++){const ye=P[ce];Cs.isClockWise(ye)&&(P[ce]=ye.reverse())}}function I(ce){const ye=10000000000000001e-36;let De=ce[0];for(let Ce=1;Ce<=ce.length;Ce++){const je=Ce%ce.length,Be=ce[je],ht=Be.x-De.x,dt=Be.y-De.y,vt=ht*ht+dt*dt,z=Math.max(Math.abs(Be.x),Math.abs(Be.y),Math.abs(De.x),Math.abs(De.y)),Gt=ye*z*z;if(vt<=Gt){ce.splice(je,1),Ce--;continue}De=Be}}I(C),P.forEach(I);const D=P.length,H=C;for(let ce=0;ce<D;ce++){const Se=P[ce];C=C.concat(Se)}function $(ce,Se,ye){return Se||bt("ExtrudeGeometry: vec does not exist"),ce.clone().addScaledVector(Se,ye)}const V=C.length;function j(ce,Se,ye){let De,Ce,je;const Be=ce.x-Se.x,ht=ce.y-Se.y,dt=ye.x-ce.x,vt=ye.y-ce.y,z=Be*Be+ht*ht,Gt=Be*vt-ht*dt;if(Math.abs(Gt)>Number.EPSILON){const ot=Math.sqrt(z),At=Math.sqrt(dt*dt+vt*vt),Te=Se.x-ht/ot,Nt=Se.y+Be/ot,Ve=ye.x-vt/At,qe=ye.y+dt/At,L=((Ve-Te)*vt-(qe-Nt)*dt)/(Be*vt-ht*dt);De=Te+Be*L-ce.x,Ce=Nt+ht*L-ce.y;const E=De*De+Ce*Ce;if(E<=2)return new ue(De,Ce);je=Math.sqrt(E/2)}else{let ot=!1;Be>Number.EPSILON?dt>Number.EPSILON&&(ot=!0):Be<-Number.EPSILON?dt<-Number.EPSILON&&(ot=!0):Math.sign(ht)===Math.sign(vt)&&(ot=!0),ot?(De=-ht,Ce=Be,je=Math.sqrt(z)):(De=Be,Ce=ht,je=Math.sqrt(z/2))}return new ue(De/je,Ce/je)}const q=[];for(let ce=0,Se=H.length,ye=Se-1,De=ce+1;ce<Se;ce++,ye++,De++)ye===Se&&(ye=0),De===Se&&(De=0),q[ce]=j(H[ce],H[ye],H[De]);const ee=[];let se,Pe=q.concat();for(let ce=0,Se=D;ce<Se;ce++){const ye=P[ce];se=[];for(let De=0,Ce=ye.length,je=Ce-1,Be=De+1;De<Ce;De++,je++,Be++)je===Ce&&(je=0),Be===Ce&&(Be=0),se[De]=j(ye[De],ye[je],ye[Be]);ee.push(se),Pe=Pe.concat(se)}let fe;if(g===0)fe=Cs.triangulateShape(H,P);else{const ce=[],Se=[];for(let ye=0;ye<g;ye++){const De=ye/g,Ce=u*Math.cos(De*Math.PI/2),je=p*Math.sin(De*Math.PI/2)+v;for(let Be=0,ht=H.length;Be<ht;Be++){const dt=$(H[Be],q[Be],je);ke(dt.x,dt.y,-Ce),De===0&&ce.push(dt)}for(let Be=0,ht=D;Be<ht;Be++){const dt=P[Be];se=ee[Be];const vt=[];for(let z=0,Gt=dt.length;z<Gt;z++){const ot=$(dt[z],se[z],je);ke(ot.x,ot.y,-Ce),De===0&&vt.push(ot)}De===0&&Se.push(vt)}}fe=Cs.triangulateShape(ce,Se)}const K=fe.length,me=p+v;for(let ce=0;ce<V;ce++){const Se=d?$(C[ce],Pe[ce],me):C[ce];x?(M.copy(w.normals[0]).multiplyScalar(Se.x),b.copy(w.binormals[0]).multiplyScalar(Se.y),y.copy(S[0]).add(M).add(b),ke(y.x,y.y,y.z)):ke(Se.x,Se.y,0)}for(let ce=1;ce<=f;ce++)for(let Se=0;Se<V;Se++){const ye=d?$(C[Se],Pe[Se],me):C[Se];x?(M.copy(w.normals[ce]).multiplyScalar(ye.x),b.copy(w.binormals[ce]).multiplyScalar(ye.y),y.copy(S[ce]).add(M).add(b),ke(y.x,y.y,y.z)):ke(ye.x,ye.y,h/f*ce)}for(let ce=g-1;ce>=0;ce--){const Se=ce/g,ye=u*Math.cos(Se*Math.PI/2),De=p*Math.sin(Se*Math.PI/2)+v;for(let Ce=0,je=H.length;Ce<je;Ce++){const Be=$(H[Ce],q[Ce],De);ke(Be.x,Be.y,h+ye)}for(let Ce=0,je=P.length;Ce<je;Ce++){const Be=P[Ce];se=ee[Ce];for(let ht=0,dt=Be.length;ht<dt;ht++){const vt=$(Be[ht],se[ht],De);x?ke(vt.x,vt.y+S[f-1].y,S[f-1].x+ye):ke(vt.x,vt.y,h+ye)}}}Re(),Ne();function Re(){const ce=s.length/3;if(d){let Se=0,ye=V*Se;for(let De=0;De<K;De++){const Ce=fe[De];Et(Ce[2]+ye,Ce[1]+ye,Ce[0]+ye)}Se=f+g*2,ye=V*Se;for(let De=0;De<K;De++){const Ce=fe[De];Et(Ce[0]+ye,Ce[1]+ye,Ce[2]+ye)}}else{for(let Se=0;Se<K;Se++){const ye=fe[Se];Et(ye[2],ye[1],ye[0])}for(let Se=0;Se<K;Se++){const ye=fe[Se];Et(ye[0]+V*f,ye[1]+V*f,ye[2]+V*f)}}n.addGroup(ce,s.length/3-ce,0)}function Ne(){const ce=s.length/3;let Se=0;Me(H,Se),Se+=H.length;for(let ye=0,De=P.length;ye<De;ye++){const Ce=P[ye];Me(Ce,Se),Se+=Ce.length}n.addGroup(ce,s.length/3-ce,1)}function Me(ce,Se){let ye=ce.length;for(;--ye>=0;){const De=ye;let Ce=ye-1;Ce<0&&(Ce=ce.length-1);for(let je=0,Be=f+g*2;je<Be;je++){const ht=V*je,dt=V*(je+1),vt=Se+De+ht,z=Se+Ce+ht,Gt=Se+Ce+dt,ot=Se+De+dt;He(vt,z,Gt,ot)}}}function ke(ce,Se,ye){l.push(ce),l.push(Se),l.push(ye)}function Et(ce,Se,ye){it(ce),it(Se),it(ye);const De=s.length/3,Ce=_.generateTopUV(n,s,De-3,De-2,De-1);ct(Ce[0]),ct(Ce[1]),ct(Ce[2])}function He(ce,Se,ye,De){it(ce),it(Se),it(De),it(Se),it(ye),it(De);const Ce=s.length/3,je=_.generateSideWallUV(n,s,Ce-6,Ce-3,Ce-2,Ce-1);ct(je[0]),ct(je[1]),ct(je[3]),ct(je[1]),ct(je[2]),ct(je[3])}function it(ce){s.push(l[ce*3+0]),s.push(l[ce*3+1]),s.push(l[ce*3+2])}function ct(ce){r.push(ce.x),r.push(ce.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return k0(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new zo[s.type]().fromJSON(s)),new rc(n,e.options)}}const F0={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],f=e[s*3+1];return[new ue(r,o),new ue(a,l),new ue(c,f)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],f=e[n*3+1],h=e[n*3+2],d=e[s*3],u=e[s*3+1],p=e[s*3+2],v=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(a-f)<Math.abs(o-c)?[new ue(o,1-l),new ue(c,1-h),new ue(d,1-p),new ue(v,1-m)]:[new ue(a,1-l),new ue(f,1-h),new ue(u,1-p),new ue(g,1-m)]}};function k0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Ar extends Tr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ar(e.radius,e.detail)}}class oc extends qt{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ke(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],f=1/t,h=new U,d=new ue,u=new U,p=new U,v=new U;let g=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,u.x=m*1,u.y=-g,u.z=m*0,v.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,u.x=m*1,u.y=-g,u.z=m*0,p.copy(u),u.x+=v.x,u.y+=v.y,u.z+=v.z,u.normalize(),l.push(u.x,u.y,u.z),v.copy(p)}for(let _=0;_<=t;_++){const S=n+_*f*s,x=Math.sin(S),w=Math.cos(S);for(let b=0;b<=e.length-1;b++){h.x=e[b].x*x,h.y=e[b].y,h.z=e[b].x*w,o.push(h.x,h.y,h.z),d.x=_/t,d.y=b/(e.length-1),a.push(d.x,d.y);const M=l[3*b+0]*x,y=l[3*b+1],A=l[3*b+0]*w;c.push(M,y,A)}}for(let _=0;_<t;_++)for(let S=0;S<e.length-1;S++){const x=S+_*e.length,w=x,b=x+e.length,M=x+e.length+1,y=x+1;r.push(w,b,y),r.push(M,y,b)}this.setIndex(r),this.setAttribute("position",new rt(o,3)),this.setAttribute("uv",new rt(a,2)),this.setAttribute("normal",new rt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oc(e.points,e.segments,e.phiStart,e.phiLength)}}class Ut extends Tr{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ut(e.radius,e.detail)}}class Cr extends qt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,f=l+1,h=e/a,d=t/l,u=[],p=[],v=[],g=[];for(let m=0;m<f;m++){const _=m*d-o;for(let S=0;S<c;S++){const x=S*h-r;p.push(x,-_,0),v.push(0,0,1),g.push(S/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){const S=_+c*m,x=_+c*(m+1),w=_+1+c*(m+1),b=_+1+c*m;u.push(S,x,b),u.push(x,w,b)}this.setIndex(u),this.setAttribute("position",new rt(p,3)),this.setAttribute("normal",new rt(v,3)),this.setAttribute("uv",new rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cr(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ds extends qt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],f=[];let h=e;const d=(t-e)/s,u=new U,p=new ue;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){const m=r+g/n*o;u.x=h*Math.cos(m),u.y=h*Math.sin(m),l.push(u.x,u.y,u.z),c.push(0,0,1),p.x=(u.x/t+1)/2,p.y=(u.y/t+1)/2,f.push(p.x,p.y)}h+=d}for(let v=0;v<s;v++){const g=v*(n+1);for(let m=0;m<n;m++){const _=m+g,S=_,x=_+n+1,w=_+n+2,b=_+1;a.push(S,x,b),a.push(x,w,b)}}this.setIndex(a),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ds(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class bn extends qt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const f=[],h=new U,d=new U,u=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){const _=[],S=m/n,x=o+S*a,w=e*Math.cos(x),b=Math.sqrt(e*e-w*w);let M=0;m===0&&o===0?M=.5/t:m===n&&l===Math.PI&&(M=-.5/t);for(let y=0;y<=t;y++){const A=y/t,C=s+A*r;h.x=-b*Math.cos(C),h.y=w,h.z=b*Math.sin(C),p.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),g.push(A+M,1-S),_.push(c++)}f.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){const S=f[m][_+1],x=f[m][_],w=f[m+1][_],b=f[m+1][_+1];(m!==0||o>0)&&u.push(S,x,b),(m!==n-1||l<Math.PI)&&u.push(x,w,b)}this.setIndex(u),this.setAttribute("position",new rt(p,3)),this.setAttribute("normal",new rt(v,3)),this.setAttribute("uv",new rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Dn extends qt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],f=[],h=[],d=new U,u=new U,p=new U;for(let v=0;v<=n;v++){const g=o+v/n*a;for(let m=0;m<=s;m++){const _=m/s*r;u.x=(e+t*Math.cos(g))*Math.cos(_),u.y=(e+t*Math.cos(g))*Math.sin(_),u.z=t*Math.sin(g),c.push(u.x,u.y,u.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),p.subVectors(u,d).normalize(),f.push(p.x,p.y,p.z),h.push(m/s),h.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=s;g++){const m=(s+1)*v+g-1,_=(s+1)*(v-1)+g-1,S=(s+1)*(v-1)+g,x=(s+1)*v+g;l.push(m,_,x),l.push(_,S,x)}this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(f,3)),this.setAttribute("uv",new rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class ac extends qt{constructor(e=new Gu(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new U,l=new U,c=new ue;let f=new U;const h=[],d=[],u=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new rt(h,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(u,2));function v(){for(let S=0;S<t;S++)g(S);g(r===!1?t:0),_(),m()}function g(S){f=e.getPointAt(S/t,f);const x=o.normals[S],w=o.binormals[S];for(let b=0;b<=s;b++){const M=b/s*Math.PI*2,y=Math.sin(M),A=-Math.cos(M);l.x=A*x.x+y*w.x,l.y=A*x.y+y*w.y,l.z=A*x.z+y*w.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=f.x+n*l.x,a.y=f.y+n*l.y,a.z=f.z+n*l.z,h.push(a.x,a.y,a.z)}}function m(){for(let S=1;S<=t;S++)for(let x=1;x<=s;x++){const w=(s+1)*(S-1)+(x-1),b=(s+1)*S+(x-1),M=(s+1)*S+x,y=(s+1)*(S-1)+x;p.push(w,b,y),p.push(b,M,y)}}function _(){for(let S=0;S<=t;S++)for(let x=0;x<=s;x++)c.x=S/t,c.y=x/s,u.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new ac(new zo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function ks(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(sh(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(sh(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Mn(i){const e={};for(let t=0;t<i.length;t++){const n=ks(i[t]);for(const s in n)e[s]=n[s]}return e}function sh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function B0(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Yu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}const z0={clone:ks,merge:Mn};var G0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,H0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Hi extends wr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=G0,this.fragmentShader=H0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ks(e.uniforms),this.uniformsGroups=B0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new gt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ue().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new kt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new et().fromArray(s.value);break;case"m4":this.uniforms[n].value=new It().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class V0 extends Hi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class gn extends wr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pl,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class W0 extends wr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class X0 extends wr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class lc extends cn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new gt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class q0 extends lc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new gt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Aa=new It,rh=new U,oh=new U;class Ku{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _r,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;rh.setFromMatrixPosition(e.matrixWorld),t.position.copy(rh),oh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(oh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Aa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Aa,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===mr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Aa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const uo=new U,fo=new zn,Zn=new U;class Zu extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(uo,fo,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,fo,Zn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(uo,fo,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,fo,Zn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ci=new U,ah=new ue,lh=new ue;class kn extends Zu{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(rr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gr*2*Math.atan(Math.tan(rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z)}getViewSize(e,t){return this.getViewBounds(e,ah,lh),t.subVectors(lh,ah)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(rr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class $0 extends Ku{constructor(){super(new kn(90,1,.5,500)),this.isPointLightShadow=!0}}class Xo extends lc{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new $0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Ju extends Zu{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Y0 extends Ku{constructor(){super(new Ju(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ch extends lc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new Y0}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Ms=-90,Ss=1;class Il extends cn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new kn(Ms,Ss,e,t);s.layers=this.layers,this.add(s);const r=new kn(Ms,Ss,e,t);r.layers=this.layers,this.add(r);const o=new kn(Ms,Ss,e,t);o.layers=this.layers,this.add(o);const a=new kn(Ms,Ss,e,t);a.layers=this.layers,this.add(a);const l=new kn(Ms,Ss,e,t);l.layers=this.layers,this.add(l);const c=new kn(Ms,Ss,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,f]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(h,d,u),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class K0 extends kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const hh=new It;class Z0{constructor(e,t,n=0,s=1/0){this.ray=new ec(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ql,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):bt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return hh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hh),this}intersectObject(e,t=!0,n=[]){return Nl(e,this,n,t),n.sort(uh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Nl(e[s],this,n,t);return n.sort(uh),n}}function uh(i,e){return i.distance-e.distance}function Nl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Nl(r[o],e,t,!0)}}class Go{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ke(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ke(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const dh=new U,po=new U,ys=new U,bs=new U,Ca=new U,J0=new U,Q0=new U;class j0{constructor(e=new U,t=new U){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){dh.subVectors(e,this.start),po.subVectors(this.end,this.start);const n=po.dot(po);if(n===0)return 0;let r=po.dot(dh)/n;return t&&(r=Ke(r,0,1)),r}closestPointToPoint(e,t,n){const s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=J0,n=Q0){const s=10000000000000001e-32;let r,o;const a=this.start,l=e.start,c=this.end,f=e.end;ys.subVectors(c,a),bs.subVectors(f,l),Ca.subVectors(a,l);const h=ys.dot(ys),d=bs.dot(bs),u=bs.dot(Ca);if(h<=s&&d<=s)return t.copy(a),n.copy(l),t.distanceToSquared(n);if(h<=s)r=0,o=u/d,o=Ke(o,0,1);else{const p=ys.dot(Ca);if(d<=s)o=0,r=Ke(-p/h,0,1);else{const v=ys.dot(bs),g=h*d-v*v;g!==0?r=Ke((v*u-p*d)/g,0,1):r=0,o=(v*r+u)/d,o<0?(o=0,r=Ke(-p/h,0,1)):o>1&&(o=1,r=Ke((v-p)/h,0,1))}}return t.copy(a).addScaledVector(ys,r),n.copy(l).addScaledVector(bs,o),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class ep extends Wi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function fh(i,e,t,n){const s=tp(n);switch(t){case xu:return i*e;case Su:return i*e/s.components*s.byteLength;case ql:return i*e/s.components*s.byteLength;case ns:return i*e*2/s.components*s.byteLength;case $l:return i*e*2/s.components*s.byteLength;case Mu:return i*e*3/s.components*s.byteLength;case ni:return i*e*4/s.components*s.byteLength;case Yl:return i*e*4/s.components*s.byteLength;case bo:case Eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case wo:case To:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tl:case il:return Math.max(i,16)*Math.max(e,8)/4;case el:case nl:return Math.max(i,8)*Math.max(e,8)/2;case sl:case rl:case al:case ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ol:case No:case cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ul:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case dl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case fl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case pl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ml:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case gl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case _l:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case vl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case xl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case yl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case bl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case El:case wl:case Tl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Al:case Cl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Uo:case Rl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tp(i){switch(i){case On:case mu:return{byteLength:1,components:1};case pr:case gu:case ri:return{byteLength:2,components:1};case Wl:case Xl:return{byteLength:2,components:4};case si:case Vl:case ti:return{byteLength:4,components:1};case _u:case vu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gl}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gl);function Qu(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function np(i){const e=new WeakMap;function t(a,l){const c=a.array,f=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,f),a.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const f=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,f);else{h.sort((u,p)=>u.start-p.start);let d=0;for(let u=1;u<h.length;u++){const p=h[d],v=h[u];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++d,h[d]=v)}h.length=d+1;for(let u=0,p=h.length;u<p;u++){const v=h[u];i.bufferSubData(c,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var ip=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,rp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,op=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ap=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,hp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,up=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,dp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,gp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,_p=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Tp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ap=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Cp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ip=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Np=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Up=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Op=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Fp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Bp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Wp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$p=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Yp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Kp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,em=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,tm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,nm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,im=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,um=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,dm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gm=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_m=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,xm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Sm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Em=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Tm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Am=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Dm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Im=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Um=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Om=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,km=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Bm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,zm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Gm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Hm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Wm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,qm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$m=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ym=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Km=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Jm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,tg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ng=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ig=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ag=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,cg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,hg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ug=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,mg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,gg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,_g=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Sg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,bg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Eg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ag=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Lg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Dg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ig=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ng=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ug=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,at={alphahash_fragment:ip,alphahash_pars_fragment:sp,alphamap_fragment:rp,alphamap_pars_fragment:op,alphatest_fragment:ap,alphatest_pars_fragment:lp,aomap_fragment:cp,aomap_pars_fragment:hp,batching_pars_vertex:up,batching_vertex:dp,begin_vertex:fp,beginnormal_vertex:pp,bsdfs:mp,iridescence_fragment:gp,bumpmap_pars_fragment:_p,clipping_planes_fragment:vp,clipping_planes_pars_fragment:xp,clipping_planes_pars_vertex:Mp,clipping_planes_vertex:Sp,color_fragment:yp,color_pars_fragment:bp,color_pars_vertex:Ep,color_vertex:wp,common:Tp,defaultnormal_vertex:Ap,displacementmap_pars_vertex:Cp,displacementmap_vertex:Rp,emissivemap_fragment:Pp,emissivemap_pars_fragment:Lp,colorspace_fragment:Dp,colorspace_pars_fragment:Ip,envmap_fragment:Np,envmap_common_pars_fragment:Up,envmap_pars_fragment:Op,envmap_pars_vertex:Fp,envmap_physical_pars_fragment:Yp,envmap_vertex:kp,fog_vertex:Bp,fog_pars_vertex:zp,fog_fragment:Gp,fog_pars_fragment:Hp,gradientmap_pars_fragment:Vp,lightmap_pars_fragment:Wp,lights_lambert_fragment:Xp,lights_lambert_pars_fragment:qp,lights_pars_begin:$p,lights_toon_fragment:Kp,lights_toon_pars_fragment:Zp,lights_phong_fragment:Jp,lights_phong_pars_fragment:Qp,lights_physical_fragment:jp,lights_physical_pars_fragment:em,lights_fragment_begin:tm,lights_fragment_maps:nm,lights_fragment_end:im,lightprobes_pars_fragment:sm,logdepthbuf_fragment:rm,logdepthbuf_pars_fragment:om,logdepthbuf_pars_vertex:am,logdepthbuf_vertex:lm,map_fragment:cm,map_pars_fragment:hm,map_particle_fragment:um,map_particle_pars_fragment:dm,metalnessmap_fragment:fm,metalnessmap_pars_fragment:pm,morphinstance_vertex:mm,morphcolor_vertex:gm,morphnormal_vertex:_m,morphtarget_pars_vertex:vm,morphtarget_vertex:xm,normal_fragment_begin:Mm,normal_fragment_maps:Sm,normal_pars_fragment:ym,normal_pars_vertex:bm,normal_vertex:Em,normalmap_pars_fragment:wm,clearcoat_normal_fragment_begin:Tm,clearcoat_normal_fragment_maps:Am,clearcoat_pars_fragment:Cm,iridescence_pars_fragment:Rm,opaque_fragment:Pm,packing:Lm,premultiplied_alpha_fragment:Dm,project_vertex:Im,dithering_fragment:Nm,dithering_pars_fragment:Um,roughnessmap_fragment:Om,roughnessmap_pars_fragment:Fm,shadowmap_pars_fragment:km,shadowmap_pars_vertex:Bm,shadowmap_vertex:zm,shadowmask_pars_fragment:Gm,skinbase_vertex:Hm,skinning_pars_vertex:Vm,skinning_vertex:Wm,skinnormal_vertex:Xm,specularmap_fragment:qm,specularmap_pars_fragment:$m,tonemapping_fragment:Ym,tonemapping_pars_fragment:Km,transmission_fragment:Zm,transmission_pars_fragment:Jm,uv_pars_fragment:Qm,uv_pars_vertex:jm,uv_vertex:eg,worldpos_vertex:tg,background_vert:ng,background_frag:ig,backgroundCube_vert:sg,backgroundCube_frag:rg,cube_vert:og,cube_frag:ag,depth_vert:lg,depth_frag:cg,distance_vert:hg,distance_frag:ug,equirect_vert:dg,equirect_frag:fg,linedashed_vert:pg,linedashed_frag:mg,meshbasic_vert:gg,meshbasic_frag:_g,meshlambert_vert:vg,meshlambert_frag:xg,meshmatcap_vert:Mg,meshmatcap_frag:Sg,meshnormal_vert:yg,meshnormal_frag:bg,meshphong_vert:Eg,meshphong_frag:wg,meshphysical_vert:Tg,meshphysical_frag:Ag,meshtoon_vert:Cg,meshtoon_frag:Rg,points_vert:Pg,points_frag:Lg,shadow_vert:Dg,shadow_frag:Ig,sprite_vert:Ng,sprite_frag:Ug},Le={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},ei={basic:{uniforms:Mn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:Mn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new gt(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:Mn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:Mn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:Mn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new gt(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:Mn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:Mn([Le.points,Le.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:Mn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:Mn([Le.common,Le.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:Mn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:Mn([Le.sprite,Le.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:Mn([Le.common,Le.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:Mn([Le.lights,Le.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};ei.physical={uniforms:Mn([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};const mo={r:0,b:0,g:0},Og=new It,ju=new et;ju.set(-1,0,0,0,1,0,0,0,1);function Fg(i,e,t,n,s,r){const o=new gt(0);let a=s===!0?0:1,l,c,f=null,h=0,d=null;function u(_){let S=_.isScene===!0?_.background:null;if(S&&S.isTexture){const x=_.backgroundBlurriness>0;S=e.get(S,x)}return S}function p(_){let S=!1;const x=u(_);x===null?g(o,a):x&&x.isColor&&(g(x,1),S=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(_,S){const x=u(S);x&&x.isCubeTexture?(c===void 0&&(c=new nt(new Zt(1,1,1),new Hi({name:"BackgroundCubeMaterial",uniforms:ks(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,b,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Og.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ju),c.material.toneMapped=Mt.getTransfer(x.colorSpace)!==Rt,(f!==x||h!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=x,h=x.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new nt(new Cr(2,2),new Hi({name:"BackgroundMaterial",uniforms:ks(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Mt.getTransfer(x.colorSpace)!==Rt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||h!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=x,h=x.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,S){_.getRGB(mo,Yu(i)),t.buffers.color.setClear(mo.r,mo.g,mo.b,S,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,S=1){o.set(_),a=S,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,g(o,a)},render:p,addToRenderList:v,dispose:m}}function kg(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(P,N,I,D,H){let $=!1;const V=h(P,D,I,N);r!==V&&(r=V,c(r.object)),$=u(P,D,I,H),$&&p(P,D,I,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,x(P,N,I,D),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function f(P){return i.deleteVertexArray(P)}function h(P,N,I,D){const H=D.wireframe===!0;let $=n[N.id];$===void 0&&($={},n[N.id]=$);const V=P.isInstancedMesh===!0?P.id:0;let j=$[V];j===void 0&&(j={},$[V]=j);let q=j[I.id];q===void 0&&(q={},j[I.id]=q);let ee=q[H];return ee===void 0&&(ee=d(l()),q[H]=ee),ee}function d(P){const N=[],I=[],D=[];for(let H=0;H<t;H++)N[H]=0,I[H]=0,D[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:I,attributeDivisors:D,object:P,attributes:{},index:null}}function u(P,N,I,D){const H=r.attributes,$=N.attributes;let V=0;const j=I.getAttributes();for(const q in j)if(j[q].location>=0){const se=H[q];let Pe=$[q];if(Pe===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(Pe=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(Pe=P.instanceColor)),se===void 0||se.attribute!==Pe||Pe&&se.data!==Pe.data)return!0;V++}return r.attributesNum!==V||r.index!==D}function p(P,N,I,D){const H={},$=N.attributes;let V=0;const j=I.getAttributes();for(const q in j)if(j[q].location>=0){let se=$[q];se===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(se=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(se=P.instanceColor));const Pe={};Pe.attribute=se,se&&se.data&&(Pe.data=se.data),H[q]=Pe,V++}r.attributes=H,r.attributesNum=V,r.index=D}function v(){const P=r.newAttributes;for(let N=0,I=P.length;N<I;N++)P[N]=0}function g(P){m(P,0)}function m(P,N){const I=r.newAttributes,D=r.enabledAttributes,H=r.attributeDivisors;I[P]=1,D[P]===0&&(i.enableVertexAttribArray(P),D[P]=1),H[P]!==N&&(i.vertexAttribDivisor(P,N),H[P]=N)}function _(){const P=r.newAttributes,N=r.enabledAttributes;for(let I=0,D=N.length;I<D;I++)N[I]!==P[I]&&(i.disableVertexAttribArray(I),N[I]=0)}function S(P,N,I,D,H,$,V){V===!0?i.vertexAttribIPointer(P,N,I,H,$):i.vertexAttribPointer(P,N,I,D,H,$)}function x(P,N,I,D){v();const H=D.attributes,$=I.getAttributes(),V=N.defaultAttributeValues;for(const j in $){const q=$[j];if(q.location>=0){let ee=H[j];if(ee===void 0&&(j==="instanceMatrix"&&P.instanceMatrix&&(ee=P.instanceMatrix),j==="instanceColor"&&P.instanceColor&&(ee=P.instanceColor)),ee!==void 0){const se=ee.normalized,Pe=ee.itemSize,fe=e.get(ee);if(fe===void 0)continue;const K=fe.buffer,me=fe.type,Re=fe.bytesPerElement,Ne=me===i.INT||me===i.UNSIGNED_INT||ee.gpuType===Vl;if(ee.isInterleavedBufferAttribute){const Me=ee.data,ke=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,Et=ee.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let He=0;He<q.locationSize;He++)m(q.location+He,Me.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let He=0;He<q.locationSize;He++)g(q.location+He);i.bindBuffer(i.ARRAY_BUFFER,K);for(let He=0;He<q.locationSize;He++)S(q.location+He,Pe/q.locationSize,me,se,ke*Re,(Et+Pe/q.locationSize*He)*Re,Ne)}else{if(ee.isInstancedBufferAttribute){for(let Me=0;Me<q.locationSize;Me++)m(q.location+Me,ee.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Me=0;Me<q.locationSize;Me++)g(q.location+Me);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Me=0;Me<q.locationSize;Me++)S(q.location+Me,Pe/q.locationSize,me,se,Pe*Re,Pe/q.locationSize*Me*Re,Ne)}}else if(V!==void 0){const se=V[j];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(q.location,se);break;case 3:i.vertexAttrib3fv(q.location,se);break;case 4:i.vertexAttrib4fv(q.location,se);break;default:i.vertexAttrib1fv(q.location,se)}}}}_()}function w(){A();for(const P in n){const N=n[P];for(const I in N){const D=N[I];for(const H in D){const $=D[H];for(const V in $)f($[V].object),delete $[V];delete D[H]}}delete n[P]}}function b(P){if(n[P.id]===void 0)return;const N=n[P.id];for(const I in N){const D=N[I];for(const H in D){const $=D[H];for(const V in $)f($[V].object),delete $[V];delete D[H]}}delete n[P.id]}function M(P){for(const N in n){const I=n[N];for(const D in I){const H=I[D];if(H[P.id]===void 0)continue;const $=H[P.id];for(const V in $)f($[V].object),delete $[V];delete H[P.id]}}}function y(P){for(const N in n){const I=n[N],D=P.isInstancedMesh===!0?P.id:0,H=I[D];if(H!==void 0){for(const $ in H){const V=H[$];for(const j in V)f(V[j].object),delete V[j];delete H[$]}delete I[D],Object.keys(I).length===0&&delete n[N]}}}function A(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:y,releaseStatesOfProgram:M,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function Bg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),t.update(c,n,f))}function a(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let d=0;for(let u=0;u<f;u++)d+=c[u];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function zg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const M=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(M){return!(M!==ni&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){const y=M===ri&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==On&&M!==ti&&!y&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const f=l(c);f!==c&&(Ye("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:u,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:x,maxSamples:w,samples:b}}function Gg(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new jn,a=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const u=h.length!==0||d||n!==0||s;return s=d,n=h.length,u},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=f(h,d,0)},this.setState=function(h,d,u){const p=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!s||p===null||p.length===0||r&&!g)r?f(null):c();else{const _=r?0:n,S=_*4;let x=m.clippingState||null;l.value=x,x=f(p,d,S,u);for(let w=0;w!==S;++w)x[w]=t[w];m.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(h,d,u,p){const v=h!==null?h.length:0;let g=null;if(v!==0){if(g=l.value,p!==!0||g===null){const m=u+v*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,x=u;S!==v;++S,x+=4)o.copy(h[S]).applyMatrix4(_,a),o.normal.toArray(g,x),g[x+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}class cc extends ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Iu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Zt(5,5,5),r=new Hi({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pn,blending:Ps});r.uniforms.tEquirect.value=t;const o=new nt(s,r),a=t.minFilter;return t.minFilter===Ui&&(t.minFilter=Rn),new Il(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}const ph=256,Hg=3,Vg=20,ed=256,td=16,Wg=3,Xg=new U,qg=new gt;class Ho{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Il(1,10,null),this._boxMesh=new nt(new Zt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=Xg}=r,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(qg));const g=new Il(n,s,f);return g.position.copy(a),g.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=p,e.background=v,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_h(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ph,Tu(e))}_fromTexture(e,t){e.mapping===Ns||e.mapping===fr?this._setSize(e.image.length===0?ph:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=mh(e,!1,!1),n=Math.log2(e)-Hg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=mh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ns||e.mapping===fr?(this._cubemapMaterial===null&&(this._cubemapMaterial=_h()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=$g(),this._integrationMaterial=Yg());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/td);for(let o=0;o<=n;o++){const a=Ho.lodToRoughness(o,n);if(o>n-Wg)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(ed*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Kg());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function mh(i,e,t){return new cc(i,{minFilter:Ui,generateMipmaps:e,type:ri,colorSpace:Oo,depthBuffer:t})}function Rr(i,e,t){return new Hi({name:i,uniforms:e,vertexShader:at.cube_vert,fragmentShader:t,side:Pn,blending:Ps,depthTest:!1,depthWrite:!1})}function $g(){return Rr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ed}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Yg(){return Rr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:td}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Kg(){return Rr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Vg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function gh(){return Rr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function _h(){return Rr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Zg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?o(d):r(d)}function r(d){if(d&&d.isTexture){const u=d.mapping;if(u===ea||u===ta)if(e.has(d)){const p=e.get(d).texture;return a(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const v=new cc(p.height);return v.fromEquirectangularTexture(i,d),e.set(d,v),d.addEventListener("dispose",c),a(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const u=d.mapping,p=u===ea||u===ta,v=u===Ns||u===fr;if(p||v){let g=t.get(d);const m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Ho(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{const _=d.image;return p&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new Ho(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",f),g.texture):null}}}return d}function a(d,u){return u===ea?d.mapping=Ns:u===ta&&(d.mapping=fr),d}function l(d){let u=0;const p=6;for(let v=0;v<p;v++)d[v]!==void 0&&u++;return u===p}function c(d){const u=d.target;u.removeEventListener("dispose",c);const p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function f(d){const u=d.target;u.removeEventListener("dispose",f);const p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Jg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Ao("WebGLRenderer: "+n+" extension not supported."),s}}}function Qg(i,e,t,n){const s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);const v=r.get(p);v&&(e.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function f(p){const v=p.attributes;for(const g in v)e.update(v[g],i.ARRAY_BUFFER)}function h(p){const v=p.index,g=p.attributes.position;let m=0;if(g===void 0)return;const _=v!==null?v.array.length:g.array.length/3-1,S=g.count>=65535?Du:Lu,x=new S(Math.ceil(_/3)*6,1),w=x.array;if(v!==null){const M=v.array;m=v.version;for(let y=0,A=0;y<_;y+=3){const C=M[y+0],P=M[y+1],N=M[y+2];w[A++]=C,w[A++]=P,w[A++]=P,w[A++]=N,w[A++]=N,w[A++]=C}}else{m=g.version;for(let M=0,y=0;M<_;M+=3){const A=M+0,C=M+1,P=M+2;w[y++]=A,w[y++]=C,w[y++]=C,w[y++]=P,w[y++]=P,w[y++]=A}}x.version=m;const b=r.get(p);b&&e.remove(b),r.set(p,x)}function d(p){const v=r.get(p);if(v){const g=p.index;g!==null&&v.version<g.version&&h(p)}else h(p);return r.get(p)}function u(){for(const p in s){const v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:f,getWireframeAttribute:d,dispose:u}}function jg(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*o),t.update(d,n,1)}function c(h,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,h*o,u),t.update(d,n,u))}function f(h,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,u);let v=0;for(let g=0;g<u;g++)v+=d[g];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function e_(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:bt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function t_(i,e,t){const n=new WeakMap,s=new kt;function r(o,a,l){const c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0;let d=n.get(a);if(d===void 0||d.count!==h){let A=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();const u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let S=0;u===!0&&(S=1),p===!0&&(S=2),v===!0&&(S=3);let x=a.attributes.position.count*S,w=1;x>e.maxTextureSize&&(w=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const b=new Float32Array(x*w*4*h),M=new Ru(b,x,w,h);M.type=ti,M.needsUpdate=!0;const y=S*4;for(let C=0;C<h;C++){const P=g[C],N=m[C],I=_[C],D=x*w*4*C;for(let H=0;H<P.count;H++){const $=H*y;u===!0&&(s.fromBufferAttribute(P,H),b[D+$+0]=s.x,b[D+$+1]=s.y,b[D+$+2]=s.z,b[D+$+3]=0),p===!0&&(s.fromBufferAttribute(N,H),b[D+$+4]=s.x,b[D+$+5]=s.y,b[D+$+6]=s.z,b[D+$+7]=0),v===!0&&(s.fromBufferAttribute(I,H),b[D+$+8]=s.x,b[D+$+9]=s.y,b[D+$+10]=s.z,b[D+$+11]=I.itemSize===4?s.w:1)}}d={count:h,texture:M,size:new ue(x,w)},n.set(a,d),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let u=0;for(let v=0;v<c.length;v++)u+=c[v];const p=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function n_(i,e,t,n,s){let r=new WeakMap;function o(c){const f=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==f&&(e.update(d),r.set(d,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){const u=c.skeleton;r.get(u)!==f&&(u.update(),r.set(u,f))}return d}function a(){r=new WeakMap}function l(c){const f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:o,dispose:a}}const i_={[lu]:"LINEAR_TONE_MAPPING",[cu]:"REINHARD_TONE_MAPPING",[hu]:"CINEON_TONE_MAPPING",[Hl]:"ACES_FILMIC_TONE_MAPPING",[du]:"AGX_TONE_MAPPING",[fu]:"NEUTRAL_TONE_MAPPING",[uu]:"CUSTOM_TONE_MAPPING"};function s_(i,e,t,n,s,r){const o=new ii(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const f=new qt;f.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new rt([0,2,0,0,2,0],2));const h=new V0({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new nt(f,h),u=new Ju(-1,1,1,-1,0,1);let p=null,v=null,g=!1,m,_=null,S=[],x=!1;this.setSize=function(w,b){o.setSize(w,b),a!==null&&a.setSize(w,b),l!==null&&l.setSize(w,b);for(let M=0;M<S.length;M++){const y=S[M];y.setSize&&y.setSize(w,b)}},this.setEffects=function(w){S=w,x=S.length>0&&S[0].isRenderPass===!0;const b=o.width,M=o.height;S.length>0&&a===null&&(a=new ii(b,M,{type:ri,depthBuffer:!1,stencilBuffer:!1}),l=new ii(b,M,{type:ri,depthBuffer:!1,stencilBuffer:!1}));const y=s===!0&&S.some(A=>A.needsDepthTexture===!0);y!==(o.depthTexture!==null)&&(y===!0&&c===null&&(c=new Os(b,M),r===!0&&(c.format=Oi,c.type=Us)),o.dispose(),o.depthTexture=y?c:null,o.resolveDepthBuffer=y,o.storeMultisampledDepthBuffer=y);for(let A=0;A<S.length;A++){const C=S[A];C.setSize&&C.setSize(b,M),y&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(w,b){if(g||w.toneMapping===xi&&S.length===0)return!1;if(_=b,b!==null){const M=b.width,y=b.height;(o.width!==M||o.height!==y)&&this.setSize(M,y)}return x===!1&&w.setRenderTarget(o),m=w.toneMapping,w.toneMapping=xi,!0},this.hasRenderPass=function(){return x},this.end=function(w,b){w.toneMapping=m,g=!0;let M=o,y=a;for(let A=0;A<S.length;A++){const C=S[A];C.enabled!==!1&&(C.render(w,y,M,b),C.needsSwap!==!1&&(M=y,y=y===a?l:a))}if(p!==w.outputColorSpace||v!==w.toneMapping){p=w.outputColorSpace,v=w.toneMapping,h.defines={},Mt.getTransfer(p)===Rt&&(h.defines.SRGB_TRANSFER="");const A=i_[v];A&&(h.defines[A]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=M.texture,w.setRenderTarget(_),w.render(d,u),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),f.dispose(),h.dispose()}}const nd=new _n,id=new Os(1,1),sd=new Uu(1),rd=new Ru,od=new Wf,ad=new Iu,vh=[],xh=[],Mh=new Float32Array(16),Sh=new Float32Array(9),yh=new Float32Array(4);function zs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=vh[s];if(r===void 0&&(r=new Float32Array(s),vh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function qo(i,e){let t=xh[e];t===void 0&&(t=new Int32Array(e),xh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function r_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function o_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2fv(this.addr,e),Qt(t,e)}}function a_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;i.uniform3fv(this.addr,e),Qt(t,e)}}function l_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4fv(this.addr,e),Qt(t,e)}}function c_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,n))return;yh.set(n),i.uniformMatrix2fv(this.addr,!1,yh),Qt(t,n)}}function h_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,n))return;Sh.set(n),i.uniformMatrix3fv(this.addr,!1,Sh),Qt(t,n)}}function u_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,n))return;Mh.set(n),i.uniformMatrix4fv(this.addr,!1,Mh),Qt(t,n)}}function d_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function f_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2iv(this.addr,e),Qt(t,e)}}function p_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3iv(this.addr,e),Qt(t,e)}}function m_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4iv(this.addr,e),Qt(t,e)}}function g_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function __(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2uiv(this.addr,e),Qt(t,e)}}function v_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3uiv(this.addr,e),Qt(t,e)}}function x_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4uiv(this.addr,e),Qt(t,e)}}function $o(i){return i.version===0&&(i.compareFunction=Eu,i.needsUpdate=!0),i}function M_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=$o(id):r=nd,t.setTexture2D(e||r,s)}function S_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||od,s)}function y_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=$o(sd):r=ad,t.setTextureCube(e||r,s)}function b_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||rd,s)}function E_(i){switch(i){case 5126:return r_;case 35664:return o_;case 35665:return a_;case 35666:return l_;case 35674:return c_;case 35675:return h_;case 35676:return u_;case 5124:case 35670:return d_;case 35667:case 35671:return f_;case 35668:case 35672:return p_;case 35669:case 35673:return m_;case 5125:return g_;case 36294:return __;case 36295:return v_;case 36296:return x_;case 35678:case 36198:case 36298:case 36306:case 35682:return M_;case 35679:case 36299:case 36307:return S_;case 35680:case 36300:case 36308:case 36293:return y_;case 36289:case 36303:case 36311:case 36292:return b_}}function w_(i,e){i.uniform1fv(this.addr,e)}function T_(i,e){const t=zs(e,this.size,2);i.uniform2fv(this.addr,t)}function A_(i,e){const t=zs(e,this.size,3);i.uniform3fv(this.addr,t)}function C_(i,e){const t=zs(e,this.size,4);i.uniform4fv(this.addr,t)}function R_(i,e){const t=zs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function P_(i,e){const t=zs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function L_(i,e){const t=zs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function D_(i,e){i.uniform1iv(this.addr,e)}function I_(i,e){i.uniform2iv(this.addr,e)}function N_(i,e){i.uniform3iv(this.addr,e)}function U_(i,e){i.uniform4iv(this.addr,e)}function O_(i,e){i.uniform1uiv(this.addr,e)}function F_(i,e){i.uniform2uiv(this.addr,e)}function k_(i,e){i.uniform3uiv(this.addr,e)}function B_(i,e){i.uniform4uiv(this.addr,e)}function z_(i,e,t){const n=this.cache,s=e.length,r=qo(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=$o(id):o=nd;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function G_(i,e,t){const n=this.cache,s=e.length,r=qo(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||od,r[o])}function H_(i,e,t){const n=this.cache,s=e.length,r=qo(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=$o(sd):o=ad;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function V_(i,e,t){const n=this.cache,s=e.length,r=qo(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||rd,r[o])}function W_(i){switch(i){case 5126:return w_;case 35664:return T_;case 35665:return A_;case 35666:return C_;case 35674:return R_;case 35675:return P_;case 35676:return L_;case 5124:case 35670:return D_;case 35667:case 35671:return I_;case 35668:case 35672:return N_;case 35669:case 35673:return U_;case 5125:return O_;case 36294:return F_;case 36295:return k_;case 36296:return B_;case 35678:case 36198:case 36298:case 36306:case 35682:return z_;case 35679:case 36299:case 36307:return G_;case 35680:case 36300:case 36308:case 36293:return H_;case 36289:case 36303:case 36311:case 36292:return V_}}class X_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=E_(t.type)}}class q_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=W_(t.type)}}class $_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const Ra=/(\w+)(\])?(\[|\.)?/g;function bh(i,e){i.seq.push(e),i.map[e.id]=e}function Y_(i,e,t){const n=i.name,s=n.length;for(Ra.lastIndex=0;;){const r=Ra.exec(n),o=Ra.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){bh(t,c===void 0?new X_(a,i,e):new q_(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new $_(a),bh(t,h)),t=h}}}class Co{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Y_(a,l,this)}const s=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function Eh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const K_=37297;let Z_=0;function J_(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const wh=new et;function Q_(i){Mt._getMatrix(wh,Mt.workingColorSpace,i);const e=`mat3( ${wh.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(i)){case Fo:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Th(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+J_(i.getShaderSource(e),a)}else return r}function j_(i,e){const t=Q_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const ev={[lu]:"Linear",[cu]:"Reinhard",[hu]:"Cineon",[Hl]:"ACESFilmic",[du]:"AgX",[fu]:"Neutral",[uu]:"Custom"};function tv(i,e){const t=ev[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const go=new U;function nv(){Mt.getLuminanceCoefficients(go);const i=go.x.toFixed(4),e=go.y.toFixed(4),t=go.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(er).join(`
`)}function sv(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function rv(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function er(i){return i!==""}function Ah(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ch(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const ov=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ul(i){return i.replace(ov,av)}function av(i,e){const t=at[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ul(t)}const lv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rh(i){return i.replace(lv,cv)}function cv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ph(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const hv={[yo]:"SHADOWMAP_TYPE_PCF",[Qs]:"SHADOWMAP_TYPE_VSM"};function uv(i){return hv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const dv={[fr]:"ENVMAP_MODE_REFRACTION"};function fv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":dv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const pv={[au]:"ENVMAP_BLENDING_MULTIPLY",[af]:"ENVMAP_BLENDING_MIX",[lf]:"ENVMAP_BLENDING_ADD"};function mv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":pv[i.combine]||"ENVMAP_BLENDING_NONE"}function gv(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=uv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=fv(t),h=mv(t),d=iv(t),u=sv(r),p=s.createProgram();let v,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(er).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(er).join(`
`),g.length>0&&(g+=`
`)):(v=[Ph(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(er).join(`
`),g=[Ph(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xi?"#define TONE_MAPPING":"",t.toneMapping!==xi?at.tonemapping_pars_fragment:"",t.toneMapping!==xi?tv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,j_("linearToOutputTexel",t.outputColorSpace),nv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(er).join(`
`)),o=Ul(o),o=Ah(o,t),o=Ch(o,t),a=Ul(a),a=Ah(a,t),a=Ch(a,t),o=Rh(o),a=Rh(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===Dc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Dc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const _=m+v+o,S=m+g+a,x=Eh(s,s.VERTEX_SHADER,_),w=Eh(s,s.FRAGMENT_SHADER,S);s.attachShader(p,x),s.attachShader(p,w),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(C){if(i.debug.checkShaderErrors){const P=s.getProgramInfoLog(p)||"",N=s.getShaderInfoLog(x)||"",I=s.getShaderInfoLog(w)||"",D=P.trim(),H=N.trim(),$=I.trim();let V=!0,j=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,x,w);else{const q=Th(s,x,"vertex"),ee=Th(s,w,"fragment");bt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+q+`
`+ee)}else D!==""?Ye("WebGLProgram: Program Info Log:",D):(H===""||$==="")&&(j=!1);j&&(C.diagnostics={runnable:V,programLog:D,vertexShader:{log:H,prefix:v},fragmentShader:{log:$,prefix:g}})}s.deleteShader(x),s.deleteShader(w),M=new Co(s,p),y=rv(s,p)}let M;this.getUniforms=function(){return M===void 0&&b(this),M};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(p,K_)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Z_++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=x,this.fragmentShader=w,this}let _v=0;class vv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new xv(e),t.set(e,n)),n}}class xv{constructor(e){this.id=_v++,this.code=e,this.usedTimes=0}}function Mv(i){return i===ns||i===No||i===Uo}function Sv(i,e,t,n,s,r){const o=new Ql,a=new vv,l=new Set,c=[],f=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,y,A,C,P,N){const I=C.fog,D=P.geometry,H=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?C.environment:null,$=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,V=e.get(M.envMap||H,$),j=d[M.type];let q=n.precision;M.precision!==null&&(q=n.getMaxPrecision(M.precision),q!==M.precision&&Ye("WebGLProgram.getParameters:",M.precision,"not supported, using",q,"instead."));const ee=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,se=ee!==void 0?ee.length:0;let Pe=0;D.morphAttributes.position!==void 0&&(Pe=1),D.morphAttributes.normal!==void 0&&(Pe=2),D.morphAttributes.color!==void 0&&(Pe=3);let fe,K,me,Re;if(j){const Z=ei[j];fe=Z.vertexShader,K=Z.fragmentShader}else{fe=M.vertexShader,K=M.fragmentShader;const Z=a.getVertexShaderStage(M),xt=a.getFragmentShaderStage(M);a.update(M,Z,xt),me=Z.id,Re=xt.id}const Ne=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),ke=P.isInstancedMesh===!0,Et=P.isBatchedMesh===!0,He=!!M.map,it=!!M.matcap,ct=!!V,ce=ct&&V.isPMREMTexture===!0,Se=!!M.aoMap,ye=!!M.lightMap,De=!!M.bumpMap&&M.wireframe===!1,Ce=!!M.normalMap,je=!!M.displacementMap,Be=!!M.emissiveMap,ht=!!M.metalnessMap,dt=!!M.roughnessMap,vt=M.anisotropy>0,z=M.clearcoat>0,Gt=M.diffuseRoughness>0,ot=M.dispersion>0,At=M.retroreflectivity>0,Te=M.iridescence>0,Nt=M.sheen>0,Ve=M.transmission>0,qe=vt&&!!M.anisotropyMap,L=z&&!!M.clearcoatMap,E=z&&!!M.clearcoatNormalMap,Y=z&&!!M.clearcoatRoughnessMap,pe=Gt&&!!M.diffuseRoughnessMap,le=Te&&!!M.iridescenceMap,xe=Te&&!!M.iridescenceThicknessMap,Ae=Nt&&!!M.sheenColorMap,ie=Nt&&!!M.sheenRoughnessMap,re=!!M.specularMap,Ee=!!M.specularColorMap,F=!!M.specularIntensityMap,ae=Ve&&!!M.transmissionMap,ne=Ve&&!!M.thicknessMap,we=!!M.gradientMap,ge=!!M.alphaMap,be=M.alphaTest>0,ze=!!M.alphaHash,X=!!M.extensions;let de=xi;M.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(de=i.toneMapping);const Ie=ce?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Je={shaderID:j,shaderType:M.type,shaderName:M.name,vertexShader:fe,fragmentShader:K,defines:M.defines,customVertexShaderID:me,customFragmentShaderID:Re,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:q,batching:Et,batchingColor:Et&&P._colorsTexture!==null,instancing:ke,instancingColor:ke&&P.instanceColor!==null,instancingMorph:ke&&P.morphTexture!==null,outputColorSpace:Ne===null?i.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:Mt.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:He,matcap:it,envMap:ct,envMapMode:ct&&V.mapping,envMapPMREM:ce,envMapMaxLod:ce?Ie.length-1:null,envMapSize:ce?Ie[0].width:null,aoMap:Se,lightMap:ye,bumpMap:De,normalMap:Ce,displacementMap:je,emissiveMap:Be,normalMapObjectSpace:Ce&&M.normalMapType===uf,normalMapTangentSpace:Ce&&M.normalMapType===Pl,packedNormalMap:Ce&&M.normalMapType===Pl&&Mv(M.normalMap.format),metalnessMap:ht,roughnessMap:dt,anisotropy:vt,anisotropyMap:qe,clearcoat:z,clearcoatMap:L,clearcoatNormalMap:E,clearcoatRoughnessMap:Y,diffuseRoughness:Gt,diffuseRoughnessMap:pe,dispersion:ot,retroreflection:At,iridescence:Te,iridescenceMap:le,iridescenceThicknessMap:xe,sheen:Nt,sheenColorMap:Ae,sheenRoughnessMap:ie,specularMap:re,specularColorMap:Ee,specularIntensityMap:F,transmission:Ve,transmissionMap:ae,thicknessMap:ne,gradientMap:we,opaque:M.transparent===!1&&M.blending===sr&&M.alphaToCoverage===!1,alphaMap:ge,alphaTest:be,alphaHash:ze,combine:M.combine,mapUv:He&&u(M.map.channel),aoMapUv:Se&&u(M.aoMap.channel),lightMapUv:ye&&u(M.lightMap.channel),bumpMapUv:De&&u(M.bumpMap.channel),normalMapUv:Ce&&u(M.normalMap.channel),displacementMapUv:je&&u(M.displacementMap.channel),emissiveMapUv:Be&&u(M.emissiveMap.channel),metalnessMapUv:ht&&u(M.metalnessMap.channel),roughnessMapUv:dt&&u(M.roughnessMap.channel),anisotropyMapUv:qe&&u(M.anisotropyMap.channel),clearcoatMapUv:L&&u(M.clearcoatMap.channel),clearcoatNormalMapUv:E&&u(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&u(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&u(M.diffuseRoughnessMap.channel),iridescenceMapUv:le&&u(M.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&u(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&u(M.sheenColorMap.channel),sheenRoughnessMapUv:ie&&u(M.sheenRoughnessMap.channel),specularMapUv:re&&u(M.specularMap.channel),specularColorMapUv:Ee&&u(M.specularColorMap.channel),specularIntensityMapUv:F&&u(M.specularIntensityMap.channel),transmissionMapUv:ae&&u(M.transmissionMap.channel),thicknessMapUv:ne&&u(M.thicknessMap.channel),alphaMapUv:ge&&u(M.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Ce||vt),vertexNormals:!!D.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(He||ge),fog:!!I,useFog:M.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||D.attributes.normal===void 0&&Ce===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Me,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:Pe,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:N.filter(Z=>Z.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:He&&M.map.isVideoTexture===!0&&Mt.getTransfer(M.map.colorSpace)===Rt,decodeVideoTextureEmissive:Be&&M.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(M.emissiveMap.colorSpace)===Rt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Cn,flipSided:M.side===Pn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:X&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(X&&M.extensions.multiDraw===!0||Et)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Je.vertexUv1s=l.has(1),Je.vertexUv2s=l.has(2),Je.vertexUv3s=l.has(3),l.clear(),Je}function v(M){const y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(const A in M.defines)y.push(A),y.push(M.defines[A]);return M.isRawShaderMaterial===!1&&(g(y,M),m(y,M),y.push(i.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function g(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapPMREM),M.push(y.envMapMaxLod),M.push(y.envMapSize),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.diffuseRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.numSunLights),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numSunLightShadows),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.numLightProbeGrids),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function m(M,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function _(M){const y=d[M.type];let A;if(y){const C=ei[y];A=z0.clone(C.uniforms)}else A=M.uniforms;return A}function S(M,y){let A=f.get(y);return A!==void 0?++A.usedTimes:(A=new gv(i,y,M,s),c.push(A),f.set(y,A)),A}function x(M){if(--M.usedTimes===0){const y=c.indexOf(M);c[y]=c[c.length-1],c.pop(),f.delete(M.cacheKey),M.destroy()}}function w(M){a.remove(M)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:S,releaseProgram:x,releaseShaderCache:w,programs:c,dispose:b}}function yv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function bv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Lh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Dh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function a(d,u,p,v,g,m){let _=i[e];return _===void 0?(_={id:d.id,object:d,geometry:u,material:p,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:g,group:m},i[e]=_):(_.id=d.id,_.object=d,_.geometry=u,_.material=p,_.materialVariant=o(d),_.groupOrder=v,_.renderOrder=d.renderOrder,_.z=g,_.group=m),e++,_}function l(d,u,p,v,g,m,_){_.reversedDepth===!0&&(g=-g);const S=a(d,u,p,v,g,m);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):t.push(S)}function c(d,u,p,v,g,m){const _=a(d,u,p,v,g,m);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):t.unshift(_)}function f(d,u){t.length>1&&t.sort(d||bv),n.length>1&&n.sort(u||Lh),s.length>1&&s.sort(u||Lh)}function h(){for(let d=e,u=i.length;d<u;d++){const p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:f}}function Ev(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new Dh,i.set(n,[o])):s>=r.length?(o=new Dh,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function wv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new gt};break;case"SpotLight":t={position:new U,direction:new U,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new gt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":t={color:new gt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function Tv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Av=0;function Cv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Rv(i){const e=new wv,t=Tv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);const s=new U,r=new It,o=new It;function a(c){let f=0,h=0,d=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let u=0,p=0,v=0,g=0,m=0,_=0,S=0,x=0,w=0,b=0,M=0,y=0,A=0,C=0;c.sort(Cv);for(let N=0,I=c.length;N<I;N++){const D=c[N],H=D.color,$=D.intensity,V=D.distance;let j=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ns?j=D.shadow.map.texture:j=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)f+=H.r*$,h+=H.g*$,d+=H.b*$;else if(D.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(D.sh.coefficients[q],$);C++}else if(D.isSunLight){const q=e.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const ee=D.shadow,se=t.get(D);se.shadowIntensity=ee.intensity,se.shadowBias=ee.bias,se.shadowNormalBias=ee.normalBias,se.shadowRadius=ee.radius,se.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),n.sunShadow[p]=se,n.sunShadowMap[p]=j;const Pe=ee.getViewportCount();for(let fe=0;fe<Pe;fe++)n.sunShadowMatrix[v+fe]=ee.getMatrix(fe),n.sunShadowCascade[v+fe]=ee._cascadeData[fe];v+=Pe,p++}n.sun[u]=q,u++}else if(D.isDirectionalLight){const q=e.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const ee=D.shadow,se=t.get(D);se.shadowIntensity=ee.intensity,se.shadowBias=ee.bias,se.shadowNormalBias=ee.normalBias,se.shadowRadius=ee.radius,se.shadowMapSize=ee.mapSize,n.directionalShadow[g]=se,n.directionalShadowMap[g]=j,n.directionalShadowMatrix[g]=D.shadow.matrix,w++}n.directional[g]=q,g++}else if(D.isSpotLight){const q=e.get(D);q.position.setFromMatrixPosition(D.matrixWorld),q.color.copy(H).multiplyScalar($),q.distance=V,q.coneCos=Math.cos(D.angle),q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),q.decay=D.decay,n.spot[_]=q;const ee=D.shadow;if(D.map&&(n.spotLightMap[y]=D.map,y++,ee.updateMatrices(D),D.castShadow&&A++),n.spotLightMatrix[_]=ee.matrix,D.castShadow){const se=t.get(D);se.shadowIntensity=ee.intensity,se.shadowBias=ee.bias,se.shadowNormalBias=ee.normalBias,se.shadowRadius=ee.radius,se.shadowMapSize=ee.mapSize,n.spotShadow[_]=se,n.spotShadowMap[_]=j,M++}_++}else if(D.isRectAreaLight){const q=e.get(D);q.color.copy(H).multiplyScalar($),q.halfWidth.set(D.width*.5,0,0),q.halfHeight.set(0,D.height*.5,0),n.rectArea[S]=q,S++}else if(D.isPointLight){const q=e.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),q.distance=D.distance,q.decay=D.decay,D.castShadow){const ee=D.shadow,se=t.get(D);se.shadowIntensity=ee.intensity,se.shadowBias=ee.bias,se.shadowNormalBias=ee.normalBias,se.shadowRadius=ee.radius,se.shadowMapSize=ee.mapSize,se.shadowCameraNear=ee.camera.near,se.shadowCameraFar=ee.camera.far,n.pointShadow[m]=se,n.pointShadowMap[m]=j,n.pointShadowMatrix[m]=D.shadow.matrix,b++}n.point[m]=q,m++}else if(D.isHemisphereLight){const q=e.get(D);q.skyColor.copy(D.color).multiplyScalar($),q.groundColor.copy(D.groundColor).multiplyScalar($),n.hemi[x]=q,x++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=h,n.ambient[2]=d;const P=n.hash;(P.sunLength!==u||P.directionalLength!==g||P.pointLength!==m||P.spotLength!==_||P.rectAreaLength!==S||P.hemiLength!==x||P.numSunShadows!==p||P.numDirectionalShadows!==w||P.numPointShadows!==b||P.numSpotShadows!==M||P.numSpotMaps!==y||P.numLightProbes!==C)&&(n.sun.length=u,n.directional.length=g,n.spot.length=_,n.rectArea.length=S,n.point.length=m,n.hemi.length=x,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+y-A,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,P.sunLength=u,P.directionalLength=g,P.pointLength=m,P.spotLength=_,P.rectAreaLength=S,P.hemiLength=x,P.numSunShadows=p,P.numDirectionalShadows=w,P.numPointShadows=b,P.numSpotShadows=M,P.numSpotMaps=y,P.numLightProbes=C,n.version=Av++)}function l(c,f){let h=0,d=0,u=0,p=0,v=0,g=0;const m=f.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){const x=c[_];if(x.isSunLight){const w=n.sun[h];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(m),h++}else if(x.isDirectionalLight){const w=n.directional[d];w.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),d++}else if(x.isSpotLight){const w=n.spot[p];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),p++}else if(x.isRectAreaLight){const w=n.rectArea[v];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),w.halfWidth.set(x.width*.5,0,0),w.halfHeight.set(0,x.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),v++}else if(x.isPointLight){const w=n.point[u];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(m),u++}else if(x.isHemisphereLight){const w=n.hemi[g];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function Ih(i){const e=new Rv(i),t=[],n=[],s=[];function r(h){f.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}const f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Pv(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Ih(i),e.set(s,[a])):r>=o.length?(a=new Ih(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Lv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Iv=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Nv=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Nh=new It,Ks=new U,Pa=new U;function Uv(i,e,t){let n=new _r;const s=new ue,r=new ue,o=new kt,a=new W0,l=new X0,c={},f=t.maxTextureSize,h={[ts]:Pn,[Pn]:ts,[Cn]:Cn},d=new Hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:Lv,fragmentShader:Dv}),u=d.clone();u.defines.HORIZONTAL_PASS=1;const p=new qt;p.setAttribute("position",new ki(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new nt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yo;let m=this.type;this.render=function(b,M,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===su&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=yo);const A=i.getRenderTarget(),C=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Ps),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const I=m!==this.type;I&&M.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(H=>H.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,H=b.length;D<H;D++){const $=b[D],V=$.shadow;if(V===void 0){Ye("WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const j=V.getFrameExtents();s.multiply(j),r.copy(V.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/j.x),s.x=r.x*j.x,V.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/j.y),s.y=r.y*j.y,V.mapSize.y=r.y));const q=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=q,V.map===null||I===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Qs){if($.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new ii(s.x,s.y,{format:ns,type:ri,minFilter:Rn,magFilter:Rn,generateMipmaps:!1}),V.map.texture.name=$.name+".shadowMap",V.map.depthTexture=new Os(s.x,s.y,ti),V.map.depthTexture.name=$.name+".shadowMapDepth",V.map.depthTexture.format=zi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ln,V.map.depthTexture.magFilter=ln}else $.isPointLight?(V.map=new cc(s.x),V.map.depthTexture=new Uu(s.x,si)):(V.map=new ii(s.x,s.y),V.map.depthTexture=new Os(s.x,s.y,si)),V.map.depthTexture.name=$.name+".shadowMap",V.map.depthTexture.format=zi,this.type===yo?(V.map.depthTexture.compareFunction=q?bu:yu,V.map.depthTexture.minFilter=Rn,V.map.depthTexture.magFilter=Rn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ln,V.map.depthTexture.magFilter=ln);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);const ee=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();$.isPointLight!==!0&&V.updateMatrices($,y);const se=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:y.layers;for(let Pe=0;Pe<ee;Pe++){const fe=V.getCamera(Pe);if($.isPointLight){const K=V.camera,me=V.matrix,Re=$.distance||K.far;Re!==K.far&&(K.far=Re,K.updateProjectionMatrix()),Ks.setFromMatrixPosition($.matrixWorld),K.position.copy(Ks),Pa.copy(K.position),Pa.add(Iv[Pe]),K.up.copy(Nv[Pe]),K.lookAt(Pa),K.updateMatrixWorld(),me.makeTranslation(-Ks.x,-Ks.y,-Ks.z),Nh.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Nh,K.coordinateSystem,K.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,Pe),i.clear();else{Pe===0&&(i.setRenderTarget(V.map),i.clear());const K=V.getViewport(Pe);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),N.viewport(o)}n=V.getFrustum(Pe),x(M,y,fe,$,se,this.type)}V.isPointLightShadow!==!0&&this.type===Qs&&_(V,y),V.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(A,C,P)};function _(b,M){const y=e.update(v);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null?b.mapPass=new ii(s.x,s.y,{format:ns,type:ri}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(M,null,y,d,v,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(M,null,y,u,v,null)}function S(b,M,y,A){let C=null;const P=y.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)C=P;else if(C=y.isPointLight===!0?l:a,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const N=C.uuid,I=M.uuid;let D=c[N];D===void 0&&(D={},c[N]=D);let H=D[I];H===void 0&&(H=C.clone(),D[I]=H,M.addEventListener("dispose",w)),C=H}if(C.visible=M.visible,C.wireframe=M.wireframe,A===Qs?C.side=M.shadowSide!==null?M.shadowSide:M.side:C.side=M.shadowSide!==null?M.shadowSide:h[M.side],C.alphaMap=M.alphaMap,C.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,C.map=M.map,C.clipShadows=M.clipShadows,C.clippingPlanes=M.clippingPlanes,C.clipIntersection=M.clipIntersection,C.displacementMap=M.displacementMap,C.displacementScale=M.displacementScale,C.displacementBias=M.displacementBias,C.wireframeLinewidth=M.wireframeLinewidth,C.linewidth=M.linewidth,y.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const N=i.properties.get(C);N.light=y}return C}function x(b,M,y,A,C,P){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&P===Qs)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,b.matrixWorld);const D=e.update(b),H=b.material;if(Array.isArray(H)){const $=D.groups;for(let V=0,j=$.length;V<j;V++){const q=$[V],ee=H[q.materialIndex];if(ee&&ee.visible){const se=S(b,ee,A,P);b.onBeforeShadow(i,b,M,y,D,se,q),i.renderBufferDirect(y,null,D,se,b,q),b.onAfterShadow(i,b,M,y,D,se,q)}}}else if(H.visible){const $=S(b,H,A,P);b.onBeforeShadow(i,b,M,y,D,$,null),i.renderBufferDirect(y,null,D,$,b,null),b.onAfterShadow(i,b,M,y,D,$,null)}}const I=b.children;for(let D=0,H=I.length;D<H;D++)x(I[D],M,y,A,C,P)}function w(b){b.target.removeEventListener("dispose",w);for(const y in c){const A=c[y],C=b.target.uuid;C in A&&(A[C].dispose(),delete A[C])}}}function Ov(i,e){function t(){let F=!1;const ae=new kt;let ne=null;const we=new kt(0,0,0,0);return{setMask:function(ge){ne!==ge&&!F&&(i.colorMask(ge,ge,ge,ge),ne=ge)},setLocked:function(ge){F=ge},setClear:function(ge,be,ze,X,de){de===!0&&(ge*=X,be*=X,ze*=X),ae.set(ge,be,ze,X),we.equals(ae)===!1&&(i.clearColor(ge,be,ze,X),we.copy(ae))},reset:function(){F=!1,ne=null,we.set(-1,0,0,0)}}}function n(){let F=!1,ae=!1,ne=null,we=null,ge=null;return{setReversed:function(be){if(ae!==be){const ze=e.get("EXT_clip_control");be?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),ae=be;const X=ge;ge=null,this.setClear(X)}},getReversed:function(){return ae},setTest:function(be){be?Me(i.DEPTH_TEST):ke(i.DEPTH_TEST)},setMask:function(be){ne!==be&&!F&&(i.depthMask(be),ne=be)},setFunc:function(be){if(ae&&(be=bf[be]),we!==be){switch(be){case qa:i.depthFunc(i.NEVER);break;case $a:i.depthFunc(i.ALWAYS);break;case Ya:i.depthFunc(i.LESS);break;case dr:i.depthFunc(i.LEQUAL);break;case Ka:i.depthFunc(i.EQUAL);break;case Za:i.depthFunc(i.GEQUAL);break;case Ja:i.depthFunc(i.GREATER);break;case Qa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=be}},setLocked:function(be){F=be},setClear:function(be){ge!==be&&(ge=be,ae&&(be=1-be),i.clearDepth(be))},reset:function(){F=!1,ne=null,we=null,ge=null,ae=!1}}}function s(){let F=!1,ae=null,ne=null,we=null,ge=null,be=null,ze=null,X=null,de=null;return{setTest:function(Ie){F||(Ie?Me(i.STENCIL_TEST):ke(i.STENCIL_TEST))},setMask:function(Ie){ae!==Ie&&!F&&(i.stencilMask(Ie),ae=Ie)},setFunc:function(Ie,Je,Z){(ne!==Ie||we!==Je||ge!==Z)&&(i.stencilFunc(Ie,Je,Z),ne=Ie,we=Je,ge=Z)},setOp:function(Ie,Je,Z){(be!==Ie||ze!==Je||X!==Z)&&(i.stencilOp(Ie,Je,Z),be=Ie,ze=Je,X=Z)},setLocked:function(Ie){F=Ie},setClear:function(Ie){de!==Ie&&(i.clearStencil(Ie),de=Ie)},reset:function(){F=!1,ae=null,ne=null,we=null,ge=null,be=null,ze=null,X=null,de=null}}}const r=new t,o=new n,a=new s;let l={};const c=new WeakMap;let f={},h={},d={},u=new WeakMap,p=[],v=null,g=!1,m=null,_=null,S=null,x=null,w=null,b=null,M=null,y=new gt(0,0,0),A=0,C=!1,P=null,N=null,I=null,D=null,H=null;const $=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,j=0;const q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(q)[1]),V=j>=1):q.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),V=j>=2);let ee=null,se={};const Pe=i.getParameter(i.SCISSOR_BOX),fe=i.getParameter(i.VIEWPORT),K=new kt().fromArray(Pe),me=new kt().fromArray(fe);function Re(F,ae,ne,we){const ge=new Uint8Array(4),be=i.createTexture();i.bindTexture(F,be),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<ne;ze++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(ae+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return be}const Ne={};Ne[i.TEXTURE_2D]=Re(i.TEXTURE_2D,i.TEXTURE_2D,1),Ne[i.TEXTURE_CUBE_MAP]=Re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[i.TEXTURE_2D_ARRAY]=Re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ne[i.TEXTURE_3D]=Re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Me(i.DEPTH_TEST),o.setFunc(dr),De(!1),Ce(Rc),Me(i.CULL_FACE),Se(Ps);function Me(F){f[F]!==!0&&(i.enable(F),f[F]=!0)}function ke(F){f[F]!==!1&&(i.disable(F),f[F]=!1)}function Et(F,ae){return d[F]!==ae?(i.bindFramebuffer(F,ae),d[F]=ae,F===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ae),F===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function He(F,ae){let ne=p,we=!1;if(F){ne=u.get(ae),ne===void 0&&(ne=[],u.set(ae,ne));const ge=F.textures;if(ne.length!==ge.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let be=0,ze=ge.length;be<ze;be++)ne[be]=i.COLOR_ATTACHMENT0+be;ne.length=ge.length,we=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,we=!0);we&&i.drawBuffers(ne)}function it(F){return v!==F?(i.useProgram(F),v=F,!0):!1}const ct={[ws]:i.FUNC_ADD,[Vd]:i.FUNC_SUBTRACT,[Wd]:i.FUNC_REVERSE_SUBTRACT};ct[Xd]=i.MIN,ct[qd]=i.MAX;const ce={[$d]:i.ZERO,[Yd]:i.ONE,[Kd]:i.SRC_COLOR,[ru]:i.SRC_ALPHA,[tf]:i.SRC_ALPHA_SATURATE,[jd]:i.DST_COLOR,[Jd]:i.DST_ALPHA,[Zd]:i.ONE_MINUS_SRC_COLOR,[ou]:i.ONE_MINUS_SRC_ALPHA,[ef]:i.ONE_MINUS_DST_COLOR,[Qd]:i.ONE_MINUS_DST_ALPHA,[nf]:i.CONSTANT_COLOR,[sf]:i.ONE_MINUS_CONSTANT_COLOR,[rf]:i.CONSTANT_ALPHA,[of]:i.ONE_MINUS_CONSTANT_ALPHA};function Se(F,ae,ne,we,ge,be,ze,X,de,Ie){if(F===Ps){g===!0&&(ke(i.BLEND),g=!1);return}if(g===!1&&(Me(i.BLEND),g=!0),F!==Hd){if(F!==m||Ie!==C){if((_!==ws||w!==ws)&&(i.blendEquation(i.FUNC_ADD),_=ws,w=ws),Ie)switch(F){case sr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xa:i.blendFunc(i.ONE,i.ONE);break;case Pc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:bt("WebGLState: Invalid blending: ",F);break}else switch(F){case sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Pc:bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lc:bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:bt("WebGLState: Invalid blending: ",F);break}S=null,x=null,b=null,M=null,y.set(0,0,0),A=0,m=F,C=Ie}return}ge=ge||ae,be=be||ne,ze=ze||we,(ae!==_||ge!==w)&&(i.blendEquationSeparate(ct[ae],ct[ge]),_=ae,w=ge),(ne!==S||we!==x||be!==b||ze!==M)&&(i.blendFuncSeparate(ce[ne],ce[we],ce[be],ce[ze]),S=ne,x=we,b=be,M=ze),(X.equals(y)===!1||de!==A)&&(i.blendColor(X.r,X.g,X.b,de),y.copy(X),A=de),m=F,C=!1}function ye(F,ae){F.side===Cn?ke(i.CULL_FACE):Me(i.CULL_FACE);let ne=F.side===Pn;ae&&(ne=!ne),De(ne),F.blending===sr&&F.transparent===!1?Se(Ps):Se(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const we=F.stencilWrite;a.setTest(we),we&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Be(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Me(i.SAMPLE_ALPHA_TO_COVERAGE):ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function De(F){P!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),P=F)}function Ce(F){F!==zd?(Me(i.CULL_FACE),F!==N&&(F===Rc?i.cullFace(i.BACK):F===Gd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ke(i.CULL_FACE),N=F}function je(F){F!==I&&(V&&i.lineWidth(F),I=F)}function Be(F,ae,ne){F?(Me(i.POLYGON_OFFSET_FILL),(D!==ae||H!==ne)&&(D=ae,H=ne,o.getReversed()&&(ae=-ae,ne=-ne),i.polygonOffset(ae,ne))):ke(i.POLYGON_OFFSET_FILL)}function ht(F){F?Me(i.SCISSOR_TEST):ke(i.SCISSOR_TEST)}function dt(F){F===void 0&&(F=i.TEXTURE0+$-1),ee!==F&&(i.activeTexture(F),ee=F)}function vt(F,ae,ne){ne===void 0&&(ee===null?ne=i.TEXTURE0+$-1:ne=ee);let we=se[ne];we===void 0&&(we={type:void 0,texture:void 0},se[ne]=we),(we.type!==F||we.texture!==ae)&&(ee!==ne&&(i.activeTexture(ne),ee=ne),i.bindTexture(F,ae||Ne[F]),we.type=F,we.texture=ae)}function z(){const F=se[ee];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Gt(){try{i.compressedTexImage2D(...arguments)}catch(F){bt("WebGLState:",F)}}function ot(){try{i.compressedTexImage3D(...arguments)}catch(F){bt("WebGLState:",F)}}function At(){try{i.texSubImage2D(...arguments)}catch(F){bt("WebGLState:",F)}}function Te(){try{i.texSubImage3D(...arguments)}catch(F){bt("WebGLState:",F)}}function Nt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){bt("WebGLState:",F)}}function Ve(){try{i.compressedTexSubImage3D(...arguments)}catch(F){bt("WebGLState:",F)}}function qe(){try{i.texStorage2D(...arguments)}catch(F){bt("WebGLState:",F)}}function L(){try{i.texStorage3D(...arguments)}catch(F){bt("WebGLState:",F)}}function E(){try{i.texImage2D(...arguments)}catch(F){bt("WebGLState:",F)}}function Y(){try{i.texImage3D(...arguments)}catch(F){bt("WebGLState:",F)}}function pe(F){return h[F]!==void 0?h[F]:i.getParameter(F)}function le(F,ae){h[F]!==ae&&(i.pixelStorei(F,ae),h[F]=ae)}function xe(F){K.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),K.copy(F))}function Ae(F){me.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),me.copy(F))}function ie(F,ae){let ne=c.get(ae);ne===void 0&&(ne=new WeakMap,c.set(ae,ne));let we=ne.get(F);we===void 0&&(we=i.getUniformBlockIndex(ae,F.name),i.uniformBlockBinding(ae,we,we),ne.set(F,we))}function re(F,ae,ne){const ge=c.get(ae).get(F);l[ge]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,ge,ne),l[ge]=ne)}function Ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},h={},ee=null,se={},d={},l={},u=new WeakMap,p=[],v=null,g=!1,m=null,_=null,S=null,x=null,w=null,b=null,M=null,y=new gt(0,0,0),A=0,C=!1,P=null,N=null,I=null,D=null,H=null,K.set(0,0,i.canvas.width,i.canvas.height),me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Me,disable:ke,bindFramebuffer:Et,drawBuffers:He,useProgram:it,setBlending:Se,setMaterial:ye,setFlipSided:De,setCullFace:Ce,setLineWidth:je,setPolygonOffset:Be,setScissorTest:ht,activeTexture:dt,bindTexture:vt,unbindTexture:z,compressedTexImage2D:Gt,compressedTexImage3D:ot,texImage2D:E,texImage3D:Y,pixelStorei:le,getParameter:pe,updateUBOMapping:ie,uniformBlockBinding:re,texStorage2D:qe,texStorage3D:L,texSubImage2D:At,texSubImage3D:Te,compressedTexSubImage2D:Nt,compressedTexSubImage3D:Ve,scissor:xe,viewport:Ae,reset:Ee}}function Fv(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ue,f=new WeakMap,h=new Set;let d;const u=new WeakMap,p=new Set,v=new FinalizationRegistry(L=>p.delete(L));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,E){return g?new OffscreenCanvas(L,E):ko("canvas")}function _(L,E,Y){let pe=1;const le=qe(L);if((le.width>Y||le.height>Y)&&(pe=Y/Math.max(le.width,le.height)),pe<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const xe=Math.floor(pe*le.width),Ae=Math.floor(pe*le.height);d===void 0&&(d=m(xe,Ae));const ie=E?m(xe,Ae):d;return ie.width=xe,ie.height=Ae,ie.getContext("2d").drawImage(L,0,0,xe,Ae),Ye("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+xe+"x"+Ae+")."),ie}else return"data"in L&&Ye("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),L;return L}function S(L){return L.generateMipmaps}function x(L){i.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(L,E,Y,pe,le,xe=!1){if(L!==null){if(i[L]!==void 0)return i[L];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Ae;pe&&(Ae=e.get("EXT_texture_norm16"),Ae||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=E;if(E===i.RED&&(Y===i.FLOAT&&(ie=i.R32F),Y===i.HALF_FLOAT&&(ie=i.R16F),Y===i.UNSIGNED_BYTE&&(ie=i.R8),Y===i.UNSIGNED_SHORT&&Ae&&(ie=Ae.R16_EXT),Y===i.SHORT&&Ae&&(ie=Ae.R16_SNORM_EXT)),E===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ie=i.R8UI),Y===i.UNSIGNED_SHORT&&(ie=i.R16UI),Y===i.UNSIGNED_INT&&(ie=i.R32UI),Y===i.BYTE&&(ie=i.R8I),Y===i.SHORT&&(ie=i.R16I),Y===i.INT&&(ie=i.R32I)),E===i.RG&&(Y===i.FLOAT&&(ie=i.RG32F),Y===i.HALF_FLOAT&&(ie=i.RG16F),Y===i.UNSIGNED_BYTE&&(ie=i.RG8),Y===i.UNSIGNED_SHORT&&Ae&&(ie=Ae.RG16_EXT),Y===i.SHORT&&Ae&&(ie=Ae.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ie=i.RG8UI),Y===i.UNSIGNED_SHORT&&(ie=i.RG16UI),Y===i.UNSIGNED_INT&&(ie=i.RG32UI),Y===i.BYTE&&(ie=i.RG8I),Y===i.SHORT&&(ie=i.RG16I),Y===i.INT&&(ie=i.RG32I)),E===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),Y===i.UNSIGNED_INT&&(ie=i.RGB32UI),Y===i.BYTE&&(ie=i.RGB8I),Y===i.SHORT&&(ie=i.RGB16I),Y===i.INT&&(ie=i.RGB32I)),E===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),Y===i.UNSIGNED_INT&&(ie=i.RGBA32UI),Y===i.BYTE&&(ie=i.RGBA8I),Y===i.SHORT&&(ie=i.RGBA16I),Y===i.INT&&(ie=i.RGBA32I)),E===i.RGB&&(Y===i.UNSIGNED_SHORT&&Ae&&(ie=Ae.RGB16_EXT),Y===i.SHORT&&Ae&&(ie=Ae.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),E===i.RGBA){const re=xe?Fo:Mt.getTransfer(le);Y===i.FLOAT&&(ie=i.RGBA32F),Y===i.HALF_FLOAT&&(ie=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(ie=re===Rt?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&Ae&&(ie=Ae.RGBA16_EXT),Y===i.SHORT&&Ae&&(ie=Ae.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function M(L,E){let Y;return L?E===null||E===si||E===Us?Y=i.DEPTH24_STENCIL8:E===ti?Y=i.DEPTH32F_STENCIL8:E===pr&&(Y=i.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===si||E===Us?Y=i.DEPTH_COMPONENT24:E===ti?Y=i.DEPTH_COMPONENT32F:E===pr&&(Y=i.DEPTH_COMPONENT16),Y}function y(L,E){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==ln&&L.minFilter!==Rn?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function A(L){const E=new WeakRef(L);n.get(L).__ref=E,p.add(E),v.register(L,E,E)}function C(L){const E=n.get(L).__ref;E!==void 0&&(p.delete(E),v.unregister(E))}function P(L){I(L.target)}function N(L){D(L.target)}function I(L){L.removeEventListener("dispose",P),C(L),$(L),L.isVideoTexture&&f.delete(L),L.isHTMLTexture&&h.delete(L)}function D(L){L.removeEventListener("dispose",N),C(L),j(L)}function H(){for(const L of p){const E=L.deref();E!==void 0&&(E.isRenderTarget===!0?D(E):I(E))}p.clear(),h.clear()}function $(L){const E=n.get(L);if(E.__webglInit===void 0)return;const Y=L.source,pe=u.get(Y);if(pe){const le=pe[E.__cacheKey];le.usedTimes--,le.usedTimes===0&&V(L),Object.keys(pe).length===0&&u.delete(Y)}n.remove(L)}function V(L){const E=n.get(L);i.deleteTexture(E.__webglTexture);const Y=L.source,pe=u.get(Y);delete pe[E.__cacheKey],o.memory.textures--}function j(L){const E=n.get(L);E.__depthDisposeCallback&&E.__depthDisposeCallback();const Y=L.depthTexture;if(Y&&Y.renderTarget===L&&I(Y),L.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(E.__webglFramebuffer[le]))for(let xe=0;xe<E.__webglFramebuffer[le].length;xe++)i.deleteFramebuffer(E.__webglFramebuffer[le][xe]);else i.deleteFramebuffer(E.__webglFramebuffer[le]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[le])}else{if(Array.isArray(E.__webglFramebuffer))for(let le=0;le<E.__webglFramebuffer.length;le++)i.deleteFramebuffer(E.__webglFramebuffer[le]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let le=0;le<E.__webglColorRenderbuffer.length;le++)E.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[le]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const pe=L.textures;for(let le=0,xe=pe.length;le<xe;le++){const Ae=n.get(pe[le]);Ae.__webglTexture&&(i.deleteTexture(Ae.__webglTexture),o.memory.textures--),n.remove(pe[le])}n.remove(L)}let q=0;function ee(){q=0}function se(){return q}function Pe(L){q=L}function fe(){const L=q;return L>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,L}function K(L){const E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.mipmapsAutoUpdate),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function me(L,E){const Y=n.get(L);if(L.isVideoTexture&&Nt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Y.__version!==L.version){const pe=L.image;if(pe===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{ye(Y,L,E);return}}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+E)}function Re(L,E){const Y=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){ye(Y,L,E);return}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+E)}function Ne(L,E){const Y=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){ye(Y,L,E);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+E)}function Me(L,E){const Y=n.get(L);if(L.version>0&&Y.__version!==L.version){De(Y,L,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+E)}const ke={[Io]:i.REPEAT,[vi]:i.CLAMP_TO_EDGE,[ja]:i.MIRRORED_REPEAT},Et={[ln]:i.NEAREST,[cf]:i.NEAREST_MIPMAP_NEAREST,[Xr]:i.NEAREST_MIPMAP_LINEAR,[Rn]:i.LINEAR,[na]:i.LINEAR_MIPMAP_NEAREST,[Ui]:i.LINEAR_MIPMAP_LINEAR},He={[ff]:i.NEVER,[Eu]:i.ALWAYS,[pf]:i.LESS,[yu]:i.LEQUAL,[mf]:i.EQUAL,[bu]:i.GEQUAL,[gf]:i.GREATER,[_f]:i.NOTEQUAL};function it(L,E){if(E.type===ti&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Rn||E.magFilter===na||E.magFilter===Xr||E.magFilter===Ui||E.minFilter===Rn||E.minFilter===na||E.minFilter===Xr||E.minFilter===Ui)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,ke[E.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,ke[E.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,ke[E.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Et[E.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Et[E.minFilter]),E.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,He[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ln||E.minFilter!==Xr&&E.minFilter!==Ui||E.type===ti&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const Y=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ct(L,E){let Y=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",P),A(E));const pe=E.source;let le=u.get(pe);le===void 0&&(le={},u.set(pe,le));const xe=K(E);if(xe!==L.__cacheKey){le[xe]===void 0&&(le[xe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),le[xe].usedTimes++;const Ae=le[L.__cacheKey];Ae!==void 0&&(le[L.__cacheKey].usedTimes--,Ae.usedTimes===0&&V(E)),L.__cacheKey=xe,L.__webglTexture=le[xe].texture}return Y}function ce(L,E,Y){return Math.floor(Math.floor(L/Y)/E)}function Se(L,E,Y,pe){const xe=L.updateRanges;if(xe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,Y,pe,E.data);else{xe.sort((F,ae)=>F.start-ae.start);let Ae=0;for(let F=1;F<xe.length;F++){const ae=xe[Ae],ne=xe[F],we=ae.start+ae.count,ge=ce(ne.start,E.width,4),be=ce(ae.start,E.width,4);ne.start<=we+1&&ge===be&&ce(ne.start+ne.count-1,E.width,4)===ge?ae.count=Math.max(ae.count,ne.start+ne.count-ae.start):(++Ae,xe[Ae]=ne)}xe.length=Ae+1;const ie=t.getParameter(i.UNPACK_ROW_LENGTH),re=t.getParameter(i.UNPACK_SKIP_PIXELS),Ee=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let F=0,ae=xe.length;F<ae;F++){const ne=xe[F],we=Math.floor(ne.start/4),ge=Math.ceil(ne.count/4),be=we%E.width,ze=Math.floor(we/E.width),X=ge,de=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,be),t.pixelStorei(i.UNPACK_SKIP_ROWS,ze),t.texSubImage2D(i.TEXTURE_2D,0,be,ze,X,de,Y,pe,E.data)}L.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ie),t.pixelStorei(i.UNPACK_SKIP_PIXELS,re),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee)}}function ye(L,E,Y){let pe=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(pe=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(pe=i.TEXTURE_3D);const le=ct(L,E),xe=E.source;t.bindTexture(pe,L.__webglTexture,i.TEXTURE0+Y);const Ae=n.get(xe);if(xe.version!==Ae.__version||le===!0){if(t.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const de=Mt.getPrimaries(Mt.workingColorSpace),Ie=E.colorSpace===Ii?null:Mt.getPrimaries(E.colorSpace),Je=E.colorSpace===Ii||de===Ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let re=_(E.image,!1,s.maxTextureSize);re=Ve(E,re);const Ee=r.convert(E.format,E.colorSpace),F=r.convert(E.type);let ae=b(E.internalFormat,Ee,F,E.normalized,E.colorSpace,E.isVideoTexture);it(pe,E);let ne;const we=E.mipmaps,ge=E.isVideoTexture!==!0,be=Ae.__version===void 0||le===!0,ze=xe.dataReady,X=y(E,re);if(E.isDepthTexture)ae=M(E.format===Oi,E.type),be&&(ge?t.texStorage2D(i.TEXTURE_2D,1,ae,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,ae,re.width,re.height,0,Ee,F,null));else if(E.isDataTexture)if(we.length>0){ge&&be&&t.texStorage2D(i.TEXTURE_2D,X,ae,we[0].width,we[0].height);for(let de=0,Ie=we.length;de<Ie;de++)ne=we[de],ge?ze&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,ne.width,ne.height,Ee,F,ne.data):t.texImage2D(i.TEXTURE_2D,de,ae,ne.width,ne.height,0,Ee,F,ne.data);E.generateMipmaps=!1}else ge?(be&&t.texStorage2D(i.TEXTURE_2D,X,ae,re.width,re.height),ze&&Se(E,re,Ee,F)):t.texImage2D(i.TEXTURE_2D,0,ae,re.width,re.height,0,Ee,F,re.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ge&&be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,X,ae,we[0].width,we[0].height,re.depth);for(let de=0,Ie=we.length;de<Ie;de++)if(ne=we[de],E.format!==ni)if(Ee!==null)if(ge){if(ze)if(E.layerUpdates.size>0){const Je=fh(ne.width,ne.height,E.format,E.type);for(const Z of E.layerUpdates){const xt=ne.data.subarray(Z*Je/ne.data.BYTES_PER_ELEMENT,(Z+1)*Je/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,Z,ne.width,ne.height,1,Ee,xt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,ne.width,ne.height,re.depth,Ee,ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,ae,ne.width,ne.height,re.depth,0,ne.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?ze&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,ne.width,ne.height,re.depth,Ee,F,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,ae,ne.width,ne.height,re.depth,0,Ee,F,ne.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ge&&be&&t.texStorage2D(i.TEXTURE_2D,X,ae,we[0].width,we[0].height);for(let de=0,Ie=we.length;de<Ie;de++)ne=we[de],E.format!==ni?Ee!==null?ge?ze&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,ne.width,ne.height,Ee,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,de,ae,ne.width,ne.height,0,ne.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?ze&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,ne.width,ne.height,Ee,F,ne.data):t.texImage2D(i.TEXTURE_2D,de,ae,ne.width,ne.height,0,Ee,F,ne.data)}else if(E.isDataArrayTexture)if(ge){if(be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,X,ae,re.width,re.height,re.depth),ze)if(E.layerUpdates.size>0){const de=fh(re.width,re.height,E.format,E.type);for(const Ie of E.layerUpdates){const Je=re.data.subarray(Ie*de/re.data.BYTES_PER_ELEMENT,(Ie+1)*de/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ie,re.width,re.height,1,Ee,F,Je)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Ee,F,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ae,re.width,re.height,re.depth,0,Ee,F,re.data);else if(E.isData3DTexture)ge?(be&&t.texStorage3D(i.TEXTURE_3D,X,ae,re.width,re.height,re.depth),ze&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Ee,F,re.data)):t.texImage3D(i.TEXTURE_3D,0,ae,re.width,re.height,re.depth,0,Ee,F,re.data);else if(E.isFramebufferTexture){if(be)if(ge)t.texStorage2D(i.TEXTURE_2D,X,ae,re.width,re.height);else{let de=re.width,Ie=re.height;for(let Je=0;Je<X;Je++)t.texImage2D(i.TEXTURE_2D,Je,ae,de,Ie,0,Ee,F,null),de>>=1,Ie>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){const de=i.canvas;if(de.hasAttribute("layoutsubtree")||de.setAttribute("layoutsubtree","true"),re.parentNode!==de){de.appendChild(re),h.add(E),de.onpaint=Ie=>{const Je=Ie.changedElements;for(const Z of h)Je.includes(Z.image)&&(Z.needsUpdate=!0)},de.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,re);else{const Je=i.RGBA,Z=i.RGBA,xt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Je,Z,xt,re)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(we.length>0){if(ge&&be){const de=qe(we[0]);t.texStorage2D(i.TEXTURE_2D,X,ae,de.width,de.height)}for(let de=0,Ie=we.length;de<Ie;de++)ne=we[de],ge?ze&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Ee,F,ne):t.texImage2D(i.TEXTURE_2D,de,ae,Ee,F,ne);E.generateMipmaps=!1}else if(ge){if(be){const de=qe(re);t.texStorage2D(i.TEXTURE_2D,X,ae,de.width,de.height)}ze&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,F,re)}else t.texImage2D(i.TEXTURE_2D,0,ae,Ee,F,re);S(E)&&E.mipmapsAutoUpdate===!0&&x(pe),Ae.__version=xe.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function De(L,E,Y){if(E.image.length!==6)return;const pe=ct(L,E),le=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+Y);const xe=n.get(le);if(le.version!==xe.__version||pe===!0){t.activeTexture(i.TEXTURE0+Y);const Ae=Mt.getPrimaries(Mt.workingColorSpace),ie=E.colorSpace===Ii?null:Mt.getPrimaries(E.colorSpace),re=E.colorSpace===Ii||Ae===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);const Ee=E.isCompressedTexture||E.image[0].isCompressedTexture,F=E.image[0]&&E.image[0].isDataTexture,ae=[];for(let Z=0;Z<6;Z++)!Ee&&!F?ae[Z]=_(E.image[Z],!0,s.maxCubemapSize):ae[Z]=F?E.image[Z].image:E.image[Z],ae[Z]=Ve(E,ae[Z]);const ne=ae[0],we=r.convert(E.format,E.colorSpace),ge=r.convert(E.type);let be=b(E.internalFormat,we,ge,E.normalized,E.colorSpace);const ze=E.isVideoTexture!==!0,X=xe.__version===void 0||pe===!0,de=le.dataReady;let Ie=y(E,ne);it(i.TEXTURE_CUBE_MAP,E);let Je;if(E.isDepthTexture){if(be=M(E.format===Oi,E.type),X)if(ze)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,be,ne.width,ne.height);else for(let Z=0;Z<6;Z++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,be,ne.width,ne.height,0,we,ge,null)}else if(Ee){ze&&X&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,be,ne.width,ne.height);for(let Z=0;Z<6;Z++){Je=ae[Z].mipmaps;for(let xt=0;xt<Je.length;xt++){const pt=Je[xt];E.format!==ni?we!==null?ze?de&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xt,0,0,pt.width,pt.height,we,pt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xt,be,pt.width,pt.height,0,pt.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xt,0,0,pt.width,pt.height,we,ge,pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xt,be,pt.width,pt.height,0,we,ge,pt.data)}}}else{if(Je=E.mipmaps,ze&&X){Je.length>0&&Ie++;const Z=qe(ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,be,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(F){ze?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ae[Z].width,ae[Z].height,we,ge,ae[Z].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,be,ae[Z].width,ae[Z].height,0,we,ge,ae[Z].data);for(let xt=0;xt<Je.length;xt++){const $t=Je[xt].image[Z].image;ze?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xt+1,0,0,$t.width,$t.height,we,ge,$t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xt+1,be,$t.width,$t.height,0,we,ge,$t.data)}}else{ze?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,we,ge,ae[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,be,we,ge,ae[Z]);for(let xt=0;xt<Je.length;xt++){const pt=Je[xt];ze?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xt+1,0,0,we,ge,pt.image[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xt+1,be,we,ge,pt.image[Z])}}}S(E)&&E.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),xe.__version=le.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function Ce(L,E,Y,pe,le,xe){const Ae=r.convert(Y.format,Y.colorSpace),ie=r.convert(Y.type),re=b(Y.internalFormat,Ae,ie,Y.normalized,Y.colorSpace),Ee=n.get(E),F=n.get(Y);if(F.__renderTarget=E,!Ee.__hasExternalTextures){const ae=Math.max(1,E.width>>xe),ne=Math.max(1,E.height>>xe);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,xe,re,ae,ne,E.depth,0,Ae,ie,null):t.texImage2D(le,xe,re,ae,ne,0,Ae,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),Te(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,le,F.__webglTexture,0,At(E)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pe,le,F.__webglTexture,xe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function je(L,E,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,L),E.depthBuffer){const pe=E.depthTexture,le=pe&&pe.isDepthTexture?pe.type:null,xe=M(E.stencilBuffer,le),Ae=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Te(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(E),xe,E.width,E.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(E),xe,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,xe,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,L)}else{const pe=E.textures;for(let le=0;le<pe.length;le++){const xe=pe[le],Ae=r.convert(xe.format,xe.colorSpace),ie=r.convert(xe.type),re=b(xe.internalFormat,Ae,ie,xe.normalized,xe.colorSpace);Te(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(E),re,E.width,E.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(E),re,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,re,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Be(L,E,Y){const pe=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const le=n.get(E.depthTexture);le.__renderTarget=E;const xe=pe?E.depthTexture.image[0]:E.depthTexture.image;(!le.__webglTexture||xe.width!==E.width||xe.height!==E.height)&&(xe.width=E.width,xe.height=E.height,E.depthTexture.needsUpdate=!0),pe?Me(E.depthTexture,0):me(E.depthTexture,0);const Ae=le.__webglTexture,ie=At(E),re=pe?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,Ee=E.depthTexture.format===Oi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===zi)Te(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,re,Ae,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,re,Ae,0);else if(E.depthTexture.format===Oi)Te(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,re,Ae,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,re,Ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ht(L){const E=n.get(L),Y=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){const pe=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),pe){const le=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,pe.removeEventListener("dispose",le)};pe.addEventListener("dispose",le),E.__depthDisposeCallback=le}E.__boundDepthTexture=pe}if(L.depthTexture&&!E.__autoAllocateDepthBuffer)if(Y)for(let pe=0;pe<6;pe++)Be(E.__webglFramebuffer[pe],L,pe);else L.texture.mipmaps.length>0?Be(E.__webglFramebuffer[0],L,0):Be(E.__webglFramebuffer,L,0);else if(Y){E.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[pe]),E.__webglDepthbuffer[pe]===void 0)E.__webglDepthbuffer[pe]=i.createRenderbuffer(),je(E.__webglDepthbuffer[pe],L,!1);else{const le=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=E.__webglDepthbuffer[pe];i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,xe)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),je(E.__webglDepthbuffer,L,!1);else{const le=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,xe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(L,E,Y){const pe=n.get(L);E!==void 0&&Ce(pe.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&ht(L)}function vt(L){const E=L.texture,Y=n.get(L),pe=n.get(E);L.addEventListener("dispose",N),A(L);const le=L.textures,xe=L.isWebGLCubeRenderTarget===!0,Ae=le.length>1;if(Ae||(pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture()),pe.__version=E.version,o.memory.textures++),xe){Y.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(E.mipmaps.length>0){Y.__webglFramebuffer[ie]=[];for(let re=0;re<E.mipmaps.length;re++)Y.__webglFramebuffer[ie][re]=i.createFramebuffer()}else Y.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(E.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ie=0;ie<E.mipmaps.length;ie++)Y.__webglFramebuffer[ie]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let ie=0,re=le.length;ie<re;ie++){const Ee=n.get(le[ie]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&Te(L)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ie=0;ie<le.length;ie++){const re=le[ie];Y.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[ie]);const Ee=r.convert(re.format,re.colorSpace),F=r.convert(re.type),ae=b(re.internalFormat,Ee,F,re.normalized,re.colorSpace,L.isXRRenderTarget===!0),ne=At(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,ae,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,Y.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),je(Y.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xe){t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),it(i.TEXTURE_CUBE_MAP,E);for(let ie=0;ie<6;ie++)if(E.mipmaps.length>0)for(let re=0;re<E.mipmaps.length;re++)Ce(Y.__webglFramebuffer[ie][re],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,re);else Ce(Y.__webglFramebuffer[ie],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);S(E)?x(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(Ae){for(let ie=0,re=le.length;ie<re;ie++){const Ee=le[ie],F=n.get(Ee);let ae=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ae=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,F.__webglTexture),it(ae,Ee),Ce(Y.__webglFramebuffer,L,Ee,i.COLOR_ATTACHMENT0+ie,ae,0),S(Ee)&&x(ae)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ie=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,pe.__webglTexture),it(ie,E),E.mipmaps.length>0)for(let re=0;re<E.mipmaps.length;re++)Ce(Y.__webglFramebuffer[re],L,E,i.COLOR_ATTACHMENT0,ie,re);else Ce(Y.__webglFramebuffer,L,E,i.COLOR_ATTACHMENT0,ie,0);S(E)?x(ie):E.mipmaps.length>0&&i.texParameteri(ie,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&ht(L)}function z(L){const E=L.textures;for(let Y=0,pe=E.length;Y<pe;Y++){const le=E[Y];if(S(le)&&le.mipmapsAutoUpdate===!0){const xe=w(L),Ae=n.get(le).__webglTexture;t.bindTexture(xe,Ae),x(xe),t.unbindTexture()}}}const Gt=[];function ot(L){if(L.samples>0){if(Te(L)===!1){const E=L.textures,Y=L.width,pe=L.height;let le=i.COLOR_BUFFER_BIT;const xe=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(L),ie=E.length>1;if(ie)for(let Ee=0;Ee<E.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Ee=0;Ee<E.length;Ee++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Ee]);const F=n.get(E[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,Y,pe,0,0,Y,pe,le,i.NEAREST),l===!0&&(Gt.length=0,Gt.push(i.COLOR_ATTACHMENT0+Ee),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Gt.push(xe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Gt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let Ee=0;Ee<E.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Ee]);const F=n.get(E[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,F,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){const E=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function At(L){return Math.min(s.maxSamples,L.samples)}function Te(L){const E=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Nt(L){const E=o.render.frame;f.get(L)!==E&&(f.set(L,E),L.update())}function Ve(L,E){const Y=L.colorSpace,pe=L.format,le=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Y!==Oo&&Y!==Ii&&(Mt.getTransfer(Y)===Rt?(pe!==ni||le!==On)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):bt("WebGLTextures: Unsupported texture color space:",Y)),E}function qe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=fe,this.resetTextureUnits=ee,this.getTextureUnits=se,this.setTextureUnits=Pe,this.setTexture2D=me,this.setTexture2DArray=Re,this.setTexture3D=Ne,this.setTextureCube=Me,this.rebindTextures=dt,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=Te,this.dispose=H}function kv(i,e){function t(n,s=Ii){let r;const o=Mt.getTransfer(s);if(n===On)return i.UNSIGNED_BYTE;if(n===Wl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_u)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===mu)return i.BYTE;if(n===gu)return i.SHORT;if(n===pr)return i.UNSIGNED_SHORT;if(n===Vl)return i.INT;if(n===si)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===ri)return i.HALF_FLOAT;if(n===xu)return i.ALPHA;if(n===Mu)return i.RGB;if(n===ni)return i.RGBA;if(n===zi)return i.DEPTH_COMPONENT;if(n===Oi)return i.DEPTH_STENCIL;if(n===Su)return i.RED;if(n===ql)return i.RED_INTEGER;if(n===ns)return i.RG;if(n===$l)return i.RG_INTEGER;if(n===Yl)return i.RGBA_INTEGER;if(n===bo||n===Eo||n===wo||n===To)if(o===Rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===el||n===tl||n===nl||n===il)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===el)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sl||n===rl||n===ol||n===al||n===ll||n===No||n===cl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sl||n===rl)return o===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ol)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===al)return r.COMPRESSED_R11_EAC;if(n===ll)return r.COMPRESSED_SIGNED_R11_EAC;if(n===No)return r.COMPRESSED_RG11_EAC;if(n===cl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===_l||n===vl||n===xl||n===Ml||n===Sl||n===yl||n===bl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ul)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ml)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_l)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ml)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===El||n===wl||n===Tl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===El)return o===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Al||n===Cl||n===Uo||n===Rl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Al)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Uo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Bv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Gv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Ou(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Hi({vertexShader:Bv,fragmentShader:zv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new Cr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Hv extends Wi{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,h=null,d=null,u=null,p=null;const v=typeof XRWebGLBinding<"u",g=new Gv,m={},_=t.getContextAttributes();let S=null,x=null;const w=[],b=[],M=new ue;let y=null,A=null;const C=new kn;C.viewport=new kt;const P=new kn;P.viewport=new kt;const N=[C,P],I=new K0;let D=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let me=w[K];return me===void 0&&(me=new ca,w[K]=me),me.getTargetRaySpace()},this.getControllerGrip=function(K){let me=w[K];return me===void 0&&(me=new ca,w[K]=me),me.getGripSpace()},this.getHand=function(K){let me=w[K];return me===void 0&&(me=new ca,w[K]=me),me.getHandSpace()};function $(K){const me=b.indexOf(K.inputSource);if(me===-1)return;const Re=w[me];Re!==void 0&&(Re.update(K.inputSource,K.frame,c||o),Re.dispatchEvent({type:K.type,data:K.inputSource}))}function V(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",j);for(let K=0;K<w.length;K++){const me=b[K];me!==null&&(b[K]=null,w[K].disconnect(me))}D=null,H=null,g.reset();for(const K in m)delete m[K];if(e.setRenderTarget(S),u=null,d=null,h=null,s=null,x=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(M.width,M.height,!1),A!==null){const K=A.camera;K.fov=A.fov,K.zoom=A.zoom,K.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",V),s.addEventListener("inputsourceschange",j),_.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(M),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Ne=null,Me=null;_.depth&&(Me=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=_.stencil?Oi:zi,Ne=_.stencil?Us:si);const ke={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(ke),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new ii(d.textureWidth,d.textureHeight,{format:ni,type:On,depthTexture:new Os(d.textureWidth,d.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const Re={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,Re),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new ii(u.framebufferWidth,u.framebufferHeight,{format:ni,type:On,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),fe.setContext(s),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(K){for(let me=0;me<K.removed.length;me++){const Re=K.removed[me],Ne=b.indexOf(Re);Ne>=0&&(b[Ne]=null,w[Ne].disconnect(Re))}for(let me=0;me<K.added.length;me++){const Re=K.added[me];let Ne=b.indexOf(Re);if(Ne===-1){for(let ke=0;ke<w.length;ke++)if(ke>=b.length){b.push(Re),Ne=ke;break}else if(b[ke]===null){b[ke]=Re,Ne=ke;break}if(Ne===-1)break}const Me=w[Ne];Me&&Me.connect(Re)}}function q(K,me){me===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(me.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let me=K.near,Re=K.far;g.texture!==null&&(g.depthNear>0&&(me=g.depthNear),g.depthFar>0&&(Re=g.depthFar)),I.near=P.near=C.near=me,I.far=P.far=C.far=Re,(D!==I.near||H!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),D=I.near,H=I.far),I.layers.mask=K.layers.mask|6,C.layers.mask=I.layers.mask&-5,P.layers.mask=I.layers.mask&-3;const Ne=K.parent,Me=I.cameras;q(I,Ne);for(let ke=0;ke<Me.length;ke++)q(Me[ke],Ne);I.projectionMatrix.copy(C.projectionMatrix),I.projectionMatrixInverse.copy(C.projectionMatrixInverse),A===null&&K.isPerspectiveCamera&&(A={camera:K,fov:K.fov,zoom:K.zoom}),ee(K,I,Ne)};function ee(K,me,Re){Re===null?K.matrix.copy(me.matrixWorld):(K.matrix.copy(Re.matrixWorld),K.matrix.invert(),K.matrix.multiply(me.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(me.projectionMatrix),K.projectionMatrixInverse.copy(me.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=gr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(K){return m[K]};let se=null;function Pe(K,me){if(f=me.getViewerPose(c||o),p=me,f!==null){const Re=f.views;u!==null&&(e.setRenderTargetFramebuffer(x,u.framebuffer),e.setRenderTarget(x));let Ne=!1;Re.length!==I.cameras.length&&(I.cameras.length=0,Ne=!0);for(let He=0;He<Re.length;He++){const it=Re[He];let ct=null;if(u!==null)ct=u.getViewport(it);else{const Se=h.getViewSubImage(d,it);ct=Se.viewport,He===0&&(e.setRenderTargetTextures(x,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(x))}let ce=N[He];ce===void 0&&(ce=new kn,ce.layers.enable(He),ce.viewport=new kt,N[He]=ce),ce.matrix.fromArray(it.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(it.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(ct.x,ct.y,ct.width,ct.height),He===0&&(I.matrix.copy(ce.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ne===!0&&I.cameras.push(ce)}const Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();const He=h.getDepthInformation(Re[0]);He&&He.isValid&&He.texture&&g.init(He,s.renderState)}if(Me&&Me.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let He=0;He<Re.length;He++){const it=Re[He].camera;if(it){let ct=m[it];ct||(ct=new Ou,m[it]=ct);const ce=h.getCameraImage(it);ct.sourceTexture=ce}}}}for(let Re=0;Re<w.length;Re++){const Ne=b[Re],Me=w[Re];Ne!==null&&Me!==void 0&&Me.update(Ne,me,c||o)}se&&se(K,me),me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:me}),p=null}const fe=new Qu;fe.setAnimationLoop(Pe),this.setAnimationLoop=function(K){se=K},this.dispose=function(){}}}const Vv=new It,ld=new et;ld.set(-1,0,0,0,1,0,0,0,1);function Wv(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Yu(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,S,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),f(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&u(g,m,x)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,_,S):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Pn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Pn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const _=e.get(m),S=_.envMap,x=_.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(Vv.makeRotationFromEuler(x)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ld),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=S*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function u(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Pn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Xv(i,e,t,n){let s={},r={};function o(_,S){const x=S.program;n.uniformBlockBinding(_,x,s[_.id])}function a(_,S){let x=s[_.id];x===void 0&&(p(_),x=l(_),s[_.id]=x,_.addEventListener("dispose",g));const w=S.program;n.updateUBOMapping(_,w);const b=e.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){const S=i.createBuffer(),x=_.__size,w=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,x,w),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(_){const S=s[_.id],x=_.uniforms,w=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let b=0,M=x.length;b<M;b++){const y=x[b];if(Array.isArray(y))for(let A=0,C=y.length;A<C;A++)f(y[A],b,A,w);else f(y,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,S,x,w){if(d(_,S,x,w)===!0){const b=_.__offset,M=_.value;if(Array.isArray(M)){let y=0;for(let A=0;A<M.length;A++){const C=M[A],P=v(C,!0);h(C,_.__data,y),y+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else h(M,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,_.__data)}}function h(_,S,x){typeof _=="number"||typeof _=="boolean"?S[x]=_:_.isMatrix3?(S[x]=_.elements[0],S[x+1]=_.elements[1],S[x+2]=_.elements[2],S[x+3]=0,S[x+4]=_.elements[3],S[x+5]=_.elements[4],S[x+6]=_.elements[5],S[x+7]=0,S[x+8]=_.elements[6],S[x+9]=_.elements[7],S[x+10]=_.elements[8],S[x+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-x),x):_.toArray(S,x)}function d(_,S,x,w){const b=_.value,M=S+"_"+x;if(Array.isArray(b)){w[M]===void 0&&(w[M]=[]);const y=w[M];let A=!1;for(let C=0;C<b.length;C++)u(b[C],y,C)===!0&&(A=!0);return A}return u(b,w,M)}function u(_,S,x){if(S[x]===void 0)return typeof _=="number"||typeof _=="boolean"?S[x]=_:ArrayBuffer.isView(_)?S[x]=_.slice():S[x]=_.clone(),!0;{const w=S[x];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return S[x]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function p(_){const S=_.uniforms;let x=0;const w=16;for(let M=0,y=S.length;M<y;M++){const A=Array.isArray(S[M])?S[M]:[S[M]];for(let C=0,P=A.length;C<P;C++){const N=A[C],I=Array.isArray(N.value)?N.value:[N.value],D=Array.isArray(S[M])||Array.isArray(N.value);let H=x;for(let V=0,j=I.length;V<j;V++){const q=I[V],ee=v(q,D),se=x%w,Pe=se%ee.boundary,fe=se+Pe;x+=Pe,fe!==0&&w-fe<ee.storage&&(x+=w-fe),V===0&&(H=x),x+=ee.storage}const $=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new $((x-H)/Float32Array.BYTES_PER_ELEMENT),N.__offset=H}}const b=x%w;return b>0&&(x+=w-b),_.__size=x,_.__cache={},this}function v(_,S){const x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=16,x.storage=48):_.isMatrix4?(x.boundary=16,x.storage=64):_.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(x.boundary=16,x.storage=_.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function g(_){const S=_.target;S.removeEventListener("dispose",g),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(const _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:m}}const qv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Jn=null;function $v(){return Jn===null&&(Jn=new o0(qv,16,16,ns,ri),Jn.name="DFG_LUT",Jn.minFilter=Rn,Jn.magFilter=Rn,Jn.wrapS=vi,Jn.wrapT=vi,Jn.generateMipmaps=!1,Jn.needsUpdate=!0),Jn}class Yv{constructor(e={}){const{canvas:t=Sf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:u=On}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const v=u,g=new Set([Yl,$l,ql]),m=new Set([On,si,pr,Us,Wl,Xl]),_=new Uint32Array(4),S=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]};let w=null,b=null;const M=[],y=[];let A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let P=!1,N=null,I=null,D=null,H=null;this._outputColorSpace=Sn;let $=0,V=0,j=null,q=-1,ee=null;const se=new kt,Pe=new kt;let fe=null;const K=new gt(0);let me=0,Re=t.width,Ne=t.height,Me=1,ke=null,Et=null;const He=new kt(0,0,Re,Ne),it=new kt(0,0,Re,Ne);let ct=!1;const ce=new _r,Se=new tc;let ye=!1,De=!1;const Ce=new It,je=new U,Be=new kt,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let dt=!1;function vt(){return j===null?Me:1}let z=n;function Gt(T,B){return t.getContext(T,B)}let ot,At,Te,Nt,Ve,qe,L,E,Y,pe,le,xe,Ae,ie,re,Ee,F,ae,ne,we,ge,be,ze;try{const T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Gl}`),t.addEventListener("webglcontextlost",Ie,!1),t.addEventListener("webglcontextrestored",Je,!1),t.addEventListener("webglcontextcreationerror",Z,!1),z===null){const B="webgl2";if(z=Gt(B,T),z===null)throw Gt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}X()}catch(T){throw t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Z,!1),bt("WebGLRenderer: "+T.message),T}function X(){ot=new Jg(z),ot.init(),ge=new kv(z,ot),At=new zg(z,ot,e,ge),Te=new Ov(z,ot),At.reversedDepthBuffer&&d&&Te.buffers.depth.setReversed(!0),I=z.createFramebuffer(),D=z.createFramebuffer(),H=z.createFramebuffer(),Nt=new e_(z),Ve=new yv,qe=new Fv(z,ot,Te,Ve,At,ge,Nt),L=new Zg(C),E=new np(z),be=new kg(z,E),Y=new Qg(z,E,Nt,be),pe=new n_(z,Y,E,be,Nt),ae=new t_(z,At,qe),re=new Gg(Ve),le=new Sv(C,L,ot,At,be,re),xe=new Wv(C,Ve),Ae=new Ev,ie=new Pv(ot),F=new Fg(C,L,Te,pe,p,l),Ee=new Uv(C,pe,At),ze=new Xv(z,Nt,At,Te),ne=new Bg(z,ot,Nt),we=new jg(z,ot,Nt),Nt.programs=le.programs,C.capabilities=At,C.extensions=ot,C.properties=Ve,C.renderLists=Ae,C.shadowMap=Ee,C.state=Te,C.info=Nt}v!==On&&(A=new s_(v,t.width,t.height,a,s,r));const de=new Hv(C,z);this.xr=de,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const T=ot.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=ot.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(T){T!==void 0&&(Me=T,this.setSize(Re,Ne,!1))},this.getSize=function(T){return T.set(Re,Ne)},this.setSize=function(T,B,Q=!0){if(de.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=T,Ne=B,t.width=Math.floor(T*Me),t.height=Math.floor(B*Me),Q===!0&&(t.style.width=T+"px",t.style.height=B+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(Re*Me,Ne*Me).floor()},this.setDrawingBufferSize=function(T,B,Q){Re=T,Ne=B,Me=Q,t.width=Math.floor(T*Q),t.height=Math.floor(B*Q),this.setViewport(0,0,T,B)},this.setEffects=function(T){if(v===On){bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let B=0;B<T.length;B++)if(T[B].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(se)},this.getViewport=function(T){return T.copy(He)},this.setViewport=function(T,B,Q,W){T.isVector4?He.set(T.x,T.y,T.z,T.w):He.set(T,B,Q,W),Te.viewport(se.copy(He).multiplyScalar(vt()).round())},this.getScissor=function(T){return T.copy(it)},this.setScissor=function(T,B,Q,W){T.isVector4?it.set(T.x,T.y,T.z,T.w):it.set(T,B,Q,W),Te.scissor(Pe.copy(it).multiplyScalar(vt()).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(T){Te.setScissorTest(ct=T)},this.setOpaqueSort=function(T){ke=T},this.setTransparentSort=function(T){Et=T},this.getClearColor=function(T){return T.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,Q=!0){let W=0;if(T){let R=!1;if(j!==null){const k=j.texture.format;R=g.has(k)}if(R){const k=j.texture.type,G=m.has(k),te=F.getClearColor(),oe=F.getClearAlpha(),_e=te.r,Xe=te.g,st=te.b;G?(_[0]=_e,_[1]=Xe,_[2]=st,_[3]=oe,z.clearBufferuiv(z.COLOR,0,_)):(S[0]=_e,S[1]=Xe,S[2]=st,S[3]=oe,z.clearBufferiv(z.COLOR,0,S))}else W|=z.COLOR_BUFFER_BIT}B&&(W|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(W|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&z.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),N=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Z,!1),F.dispose(),Ae.dispose(),ie.dispose(),qe.dispose(),Ve.dispose(),L.dispose(),pe.dispose(),Y.dispose(),be.dispose(),ze.dispose(),le.dispose(),de.dispose(),de.removeEventListener("sessionstart",Hs),de.removeEventListener("sessionend",Ge),ci.stop()};function Ie(T){T.preventDefault(),Nc("WebGLRenderer: Context Lost."),P=!0}function Je(){Nc("WebGLRenderer: Context Restored."),P=!1;const T=Nt.autoReset,B=Ee.enabled,Q=Ee.autoUpdate,W=Ee.needsUpdate,R=Ee.type;X(),Nt.autoReset=T,Ee.enabled=B,Ee.autoUpdate=Q,Ee.needsUpdate=W,Ee.type=R}function Z(T){bt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function xt(T){const B=T.target;B.removeEventListener("dispose",xt),pt(B)}function pt(T){$t(T),Ve.remove(T)}function $t(T){const B=Ve.get(T).programs;B!==void 0&&(B.forEach(function(Q){le.releaseProgram(Q)}),T.isShaderMaterial&&le.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,Q,W,R,k){B===null&&(B=ht);const G=R.isMesh&&R.matrixWorld.determinantAffine()<0,te=Qo(T,B,Q,W,R);Te.setMaterial(W,G);let oe=Q.index,_e=1;if(W.wireframe===!0){if(oe=Y.getWireframeAttribute(Q),oe===void 0)return;_e=2}const Xe=Q.drawRange,st=Q.attributes.position;let Ue=Xe.start*_e,mt=(Xe.start+Xe.count)*_e;k!==null&&(Ue=Math.max(Ue,k.start*_e),mt=Math.min(mt,(k.start+k.count)*_e)),oe!==null?(Ue=Math.max(Ue,0),mt=Math.min(mt,oe.count)):st!=null&&(Ue=Math.max(Ue,0),mt=Math.min(mt,st.count));const Vt=mt-Ue;if(Vt<0||Vt===1/0)return;be.setup(R,W,te,Q,oe);let Dt,Lt=ne;if(oe!==null&&(Dt=E.get(oe),Lt=we,Lt.setIndex(Dt)),R.isMesh)W.wireframe===!0?(Te.setLineWidth(W.wireframeLinewidth*vt()),Lt.setMode(z.LINES)):Lt.setMode(z.TRIANGLES);else if(R.isLine){let un=W.linewidth;un===void 0&&(un=1),Te.setLineWidth(un*vt()),R.isLineSegments?Lt.setMode(z.LINES):R.isLineLoop?Lt.setMode(z.LINE_LOOP):Lt.setMode(z.LINE_STRIP)}else R.isPoints?Lt.setMode(z.POINTS):R.isSprite&&Lt.setMode(z.TRIANGLES);if(R.isBatchedMesh)if(ot.get("WEBGL_multi_draw"))Lt.renderMultiDraw(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount);else{const un=R._multiDrawStarts,Oe=R._multiDrawCounts,xn=R._multiDrawCount,wt=oe?E.get(oe).bytesPerElement:1,Xi=Ve.get(W).currentProgram.getUniforms();for(let dn=0;dn<xn;dn++)Xi.setValue(z,"_gl_DrawID",dn),Lt.render(un[dn]/wt,Oe[dn])}else if(R.isInstancedMesh)Lt.renderInstances(Ue,Vt,R.count);else if(Q.isInstancedBufferGeometry){const un=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Oe=Math.min(Q.instanceCount,un);Lt.renderInstances(Ue,Vt,Oe)}else Lt.render(Ue,Vt)};function Nr(T,B,Q,W){N!==null&&T.isNodeMaterial&&N.setObject(W,T),ye===!0&&re.setState(T,Q,!1),T.transparent===!0&&T.side===Cn&&T.forceSinglePass===!1?(T.side=Pn,T.needsUpdate=!0,yi(T,B,W),T.side=ts,T.needsUpdate=!0,yi(T,B,W),T.side=Cn):yi(T,B,W)}this.compile=function(T,B,Q=null){Q===null&&(Q=T),N!==null&&N.renderStart(T,B,Q),b=ie.get(Q),b.init(B),y.push(b),Q.traverseVisible(function(R){R.isLight&&R.layers.test(B.layers)&&(b.pushLight(R),R.castShadow&&b.pushShadow(R))}),T!==Q&&T.traverseVisible(function(R){R.isLight&&R.layers.test(B.layers)&&(b.pushLight(R),R.castShadow&&b.pushShadow(R))}),b.setupLights(),N!==null&&N.updateLights(b.state.lightsArray),De=this.localClippingEnabled,ye=re.init(this.clippingPlanes,De),ye===!0&&re.setGlobalState(this.clippingPlanes,B),N!==null&&Ee.render(b.state.shadowsArray,Q,B);const W=new Set;return T.traverse(function(R){if(!(R.isMesh||R.isPoints||R.isLine||R.isSprite))return;const k=R.material;if(k)if(Array.isArray(k))for(let G=0;G<k.length;G++){const te=k[G];Nr(te,Q,B,R),W.add(te)}else Nr(k,Q,B,R),W.add(k)}),b=y.pop(),N!==null&&N.renderEnd(),W},this.compileAsync=function(T,B,Q=null){const W=this.compile(T,B,Q);return new Promise(R=>{function k(){if(W.forEach(function(G){const oe=Ve.get(G).currentProgram;(oe===void 0||oe.isReady())&&W.delete(G)}),W.size===0){R(T);return}setTimeout(k,10)}ot.get("KHR_parallel_shader_compile")!==null?k():setTimeout(k,10)})};let hn=null;function Ur(T){hn&&hn(T)}function Hs(){ci.stop()}function Ge(){ci.start()}const ci=new Qu;ci.setAnimationLoop(Ur),typeof self<"u"&&ci.setContext(self),this.setAnimationLoop=function(T){hn=T,de.setAnimationLoop(T),T===null?ci.stop():ci.start()},de.addEventListener("sessionstart",Hs),de.addEventListener("sessionend",Ge),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(T,B);const Q=de.enabled===!0&&de.isPresenting===!0,W=A!==null&&(j===null||Q)&&A.begin(C,j);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(B),B=de.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,B,j),b=ie.get(T,y.length),b.init(B),b.state.textureUnits=qe.getTextureUnits(),y.push(b),Ce.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Se.setFromArrayCamera(B):ce.setFromProjectionMatrix(Ce,qn,B.reversedDepth),De=this.localClippingEnabled,ye=re.init(this.clippingPlanes,De),w=Ae.get(T,M.length),w.init(),M.push(w),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){const G=C.xr.getDepthSensingMesh();G!==null&&ls(G,B,-1/0,C.sortObjects)}ls(T,B,0,C.sortObjects),w.finish(),N!==null&&N.updateLights(b.state.lightsArray),C.sortObjects===!0&&w.sort(ke,Et),dt=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,dt&&F.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),ye===!0&&re.beginShadows();const R=b.state.shadowsArray;if(Ee.render(R,T,B),ye===!0&&re.endShadows(),(W&&A.hasRenderPass())===!1){const G=w.opaque,te=w.transmissive;if(b.setupLights(),B.isArrayCamera){const oe=B.cameras;if(te.length>0)for(let _e=0,Xe=oe.length;_e<Xe;_e++){const st=oe[_e];Vs(G,te,T,st)}dt&&F.render(T);for(let _e=0,Xe=oe.length;_e<Xe;_e++){const st=oe[_e];Or(w,T,st,st.viewport)}}else te.length>0&&Vs(G,te,T,B),dt&&F.render(T),Or(w,T,B)}j!==null&&V===0&&(qe.updateMultisampleRenderTarget(j),qe.updateRenderTargetMipmap(j)),W&&A.end(C),T.isScene===!0&&T.onAfterRender(C,T,B),be.resetDefaultState(),q=-1,ee=null,y.pop(),y.length>0?(b=y[y.length-1],qe.setTextureUnits(b.state.textureUnits),ye===!0&&re.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,M.pop(),M.length>0?w=M[M.length-1]:w=null,N!==null&&N.renderEnd()};function ls(T,B,Q,W){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)Q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){const G=B.isArrayCamera?Se:ce;if(!T.frustumCulled||T.intersectsFrustum(G)){W&&Be.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ce);const te=pe.update(T),oe=T.material;oe.visible&&w.push(T,te,oe,Q,Be.z,null,B)}}else if(T.isMesh||T.isLine||T.isPoints){const G=B.isArrayCamera?Se:ce;if(!T.frustumCulled||T.intersectsFrustum(G)){const te=pe.update(T),oe=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Be.copy(T.boundingSphere.center)):(te.boundingSphere===null&&te.computeBoundingSphere(),Be.copy(te.boundingSphere.center)),Be.applyMatrix4(T.matrixWorld).applyMatrix4(Ce)),Array.isArray(oe)){const _e=te.groups;for(let Xe=0,st=_e.length;Xe<st;Xe++){const Ue=_e[Xe],mt=oe[Ue.materialIndex];mt&&mt.visible&&w.push(T,te,mt,Q,Be.z,Ue,B)}}else oe.visible&&w.push(T,te,oe,Q,Be.z,null,B)}}}const k=T.children;for(let G=0,te=k.length;G<te;G++)ls(k[G],B,Q,W)}function Or(T,B,Q,W){const{opaque:R,transmissive:k,transparent:G}=T;b.setupLightsView(Q),ye===!0&&re.setGlobalState(C.clippingPlanes,Q),W&&Te.viewport(se.copy(W)),R.length>0&&cs(R,B,Q),k.length>0&&cs(k,B,Q),G.length>0&&cs(G,B,Q),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Vs(T,B,Q,W){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[W.id]===void 0){const Ue=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[W.id]=new ii(1,1,{generateMipmaps:!0,type:Ue?ri:On,minFilter:Ui,samples:Math.max(4,At.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Mt.workingColorSpace})}const k=b.state.transmissionRenderTarget[W.id],G=W.viewport||se;k.setSize(G.z*C.transmissionResolutionScale,G.w*C.transmissionResolutionScale);const te=C.getRenderTarget(),oe=C.getActiveCubeFace(),_e=C.getActiveMipmapLevel();C.setRenderTarget(k),C.getClearColor(K),me=C.getClearAlpha(),me<1&&C.setClearColor(16777215,.5),C.clear(),dt&&F.render(Q);const Xe=C.toneMapping;C.toneMapping=xi;const st=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),b.setupLightsView(W),ye===!0&&re.setGlobalState(C.clippingPlanes,W),cs(T,Q,W),qe.updateMultisampleRenderTarget(k),qe.updateRenderTargetMipmap(k),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let mt=0,Vt=B.length;mt<Vt;mt++){const Dt=B[mt],{object:Lt,geometry:un,material:Oe,group:xn}=Dt;if(Oe.side===Cn&&Lt.layers.test(W.layers)){const wt=Oe.side;Oe.side=Pn,Oe.needsUpdate=!0,Fr(Lt,Q,W,un,Oe,xn),Oe.side=wt,Oe.needsUpdate=!0,Ue=!0}}Ue===!0&&(qe.updateMultisampleRenderTarget(k),qe.updateRenderTargetMipmap(k))}C.setRenderTarget(te,oe,_e),C.setClearColor(K,me),st!==void 0&&(W.viewport=st),C.toneMapping=Xe}function cs(T,B,Q){const W=B.isScene===!0?B.overrideMaterial:null;for(let R=0,k=T.length;R<k;R++){const G=T[R],{object:te,geometry:oe,group:_e}=G;let Xe=G.material;Xe.allowOverride===!0&&W!==null&&(Xe=W),te.layers.test(Q.layers)&&Fr(te,B,Q,oe,Xe,_e)}}function Fr(T,B,Q,W,R,k){N!==null&&R.isNodeMaterial&&N.setObject(T,R),T.onBeforeRender(C,B,Q,W,R,k),T.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),R.onBeforeRender(C,B,Q,W,T,k),R.transparent===!0&&R.side===Cn&&R.forceSinglePass===!1?(R.side=Pn,R.needsUpdate=!0,C.renderBufferDirect(Q,B,W,R,T,k),R.side=ts,R.needsUpdate=!0,C.renderBufferDirect(Q,B,W,R,T,k),R.side=Cn):C.renderBufferDirect(Q,B,W,R,T,k),T.onAfterRender(C,B,Q,W,R,k)}function kr(T){let B=0;for(const Q of T)Q.texture!==null&&B++;return B}function yi(T,B,Q){B.isScene!==!0&&(B=ht);const W=Ve.get(T),R=b.state.lights,k=b.state.shadowsArray,G=R.state.version,te=le.getParameters(T,R.state,k,B,Q,b.state.lightProbeGridArray),oe=le.getProgramCacheKey(te);let _e=W.programs;W.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?B.environment:null,W.fog=B.fog;const Xe=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;W.envMap=L.get(T.envMap||W.environment,Xe),W.envMapRotation=W.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,_e===void 0&&(T.addEventListener("dispose",xt),_e=new Map,W.programs=_e,W.programVariants=new Map);let st=_e.get(oe);if(st!==void 0){if(W.currentProgram===st&&W.lightsStateVersion===G)return Gr(T,te),st}else te.uniforms=le.getUniforms(T),N!==null&&T.isNodeMaterial&&N.build(T,Q,te),T.onBeforeCompile(te,C),st=le.acquireProgram(te,oe),_e.set(oe,st),W.uniforms=te.uniforms;const Ue=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ue.clippingPlanes=re.uniform),Gr(T,te),W.needsLights=Ws(T),W.lightsStateVersion=G,W.needsLights&&(Ue.ambientLightColor.value=R.state.ambient,Ue.lightProbe.value=R.state.probe,Ue.sunLights.value=R.state.sun,Ue.sunLightShadows.value=R.state.sunShadow,Ue.directionalLights.value=R.state.directional,Ue.directionalLightShadows.value=R.state.directionalShadow,Ue.spotLights.value=R.state.spot,Ue.spotLightShadows.value=R.state.spotShadow,Ue.rectAreaLights.value=R.state.rectArea,Ue.ltc_1.value=R.state.rectAreaLTC1,Ue.ltc_2.value=R.state.rectAreaLTC2,Ue.pointLights.value=R.state.point,Ue.pointLightShadows.value=R.state.pointShadow,Ue.hemisphereLights.value=R.state.hemi,Ue.sunShadowMatrix.value=R.state.sunShadowMatrix,Ue.sunShadowCascade.value=R.state.sunShadowCascade,Ue.directionalShadowMatrix.value=R.state.directionalShadowMatrix,Ue.spotLightMatrix.value=R.state.spotLightMatrix,Ue.spotLightMap.value=R.state.spotLightMap,Ue.pointShadowMatrix.value=R.state.pointShadowMatrix),W.numLightProbeGrids=kr(b.state.lightProbeGridArray),W.currentProgram=st,W.uniformsList=null,st}function Br(T,B,Q,W,R){const k=Ve.get(T),G=k.currentProgram.id+","+W+","+R;let te=k.programVariants.get(G);return te===void 0?(te=yi(T,B,Q),k.programVariants.set(G,te)):(k.currentProgram=te,k.uniformsList=null,k.outputColorSpace=W,k.toneMapping=R),te}function zr(T){if(T.uniformsList===null){const B=T.currentProgram.getUniforms();T.uniformsList=Co.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function Gr(T,B){const Q=Ve.get(T);Q.outputColorSpace=B.outputColorSpace,Q.batching=B.batching,Q.batchingColor=B.batchingColor,Q.instancing=B.instancing,Q.instancingColor=B.instancingColor,Q.instancingMorph=B.instancingMorph,Q.skinning=B.skinning,Q.morphTargets=B.morphTargets,Q.morphNormals=B.morphNormals,Q.morphColors=B.morphColors,Q.morphTargetsCount=B.morphTargetsCount,Q.numClippingPlanes=B.numClippingPlanes,Q.numIntersection=B.numClipIntersection,Q.vertexAlphas=B.vertexAlphas,Q.vertexTangents=B.vertexTangents,Q.toneMapping=B.toneMapping}function Qo(T,B,Q,W,R){B.isScene!==!0&&(B=ht),qe.resetTextureUnits();const k=B.fog,G=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?B.environment:null,te=j===null?C.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Mt.workingColorSpace,oe=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,_e=L.get(W.envMap||G,oe),Xe=W.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,st=!!Q.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ue=!!Q.morphAttributes.position,mt=!!Q.morphAttributes.normal,Vt=!!Q.morphAttributes.color;let Dt=xi;W.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Dt=C.toneMapping);const Lt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,un=Lt!==void 0?Lt.length:0,Oe=Ve.get(W),xn=b.state.lights;if(ye===!0&&(De===!0||T!==ee)){const Ot=T===ee&&W.id===q;re.setState(W,T,Ot)}let wt=!1,Xi=!1;W.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==xn.state.version||R.isBatchedMesh&&Oe.batching===!1||!R.isBatchedMesh&&Oe.batching===!0||R.isBatchedMesh&&Oe.batchingColor===!0&&R._colorsTexture===null||R.isBatchedMesh&&Oe.batchingColor===!1&&R._colorsTexture!==null||R.isInstancedMesh&&Oe.instancing===!1||!R.isInstancedMesh&&Oe.instancing===!0||R.isSkinnedMesh&&Oe.skinning===!1||!R.isSkinnedMesh&&Oe.skinning===!0||R.isInstancedMesh&&Oe.instancingColor===!0&&R.instanceColor===null||R.isInstancedMesh&&Oe.instancingColor===!1&&R.instanceColor!==null||R.isInstancedMesh&&Oe.instancingMorph===!0&&R.morphTexture===null||R.isInstancedMesh&&Oe.instancingMorph===!1&&R.morphTexture!==null||Oe.envMap!==_e||W.fog===!0&&Oe.fog!==k||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==re.numPlanes||Oe.numIntersection!==re.numIntersection)||Oe.vertexAlphas!==Xe||Oe.vertexTangents!==st||Oe.morphTargets!==Ue||Oe.morphNormals!==mt||Oe.morphColors!==Vt||Oe.morphTargetsCount!==un||Oe.numLightProbeGrids!==kr(b.state.lightProbeGridArray)?wt=!0:(Oe.outputColorSpace!==te||Oe.toneMapping!==Dt)&&(Xi=!0):(wt=!0,Oe.__version=W.version);let dn=Oe.currentProgram;(wt===!0||Xi===!0)&&(dn=Xi===!0?Br(W,B,R,te,Dt):yi(W,B,R),N&&W.isNodeMaterial&&N.onUpdateProgram(W,dn,Oe));let Wr=!1,bi=!1,qi=!1;const yt=dn.getUniforms(),sn=Oe.uniforms;if(Te.useProgram(dn.program)&&(Wr=!0,bi=!0,qi=!0),W.id!==q&&(q=W.id,bi=!0),Wr||ee!==T){Te.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),yt.setValue(z,"projectionMatrix",T.projectionMatrix),yt.setValue(z,"viewMatrix",T.matrixWorldInverse);const jt=yt.map.cameraPosition;jt!==void 0&&jt.setValue(z,je.setFromMatrixPosition(T.matrixWorld)),At.logarithmicDepthBuffer&&yt.setValue(z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&yt.setValue(z,"isOrthographic",T.isOrthographicCamera===!0),ee!==T&&(ee=T,bi=!0,qi=!0)}if(Oe.needsLights&&(xn.state.sunShadowMap.length>0&&yt.setValue(z,"sunShadowMap",xn.state.sunShadowMap,qe),xn.state.directionalShadowMap.length>0&&yt.setValue(z,"directionalShadowMap",xn.state.directionalShadowMap,qe),xn.state.spotShadowMap.length>0&&yt.setValue(z,"spotShadowMap",xn.state.spotShadowMap,qe),xn.state.pointShadowMap.length>0&&yt.setValue(z,"pointShadowMap",xn.state.pointShadowMap,qe)),R.isSkinnedMesh){yt.setOptional(z,R,"bindMatrix"),yt.setOptional(z,R,"bindMatrixInverse");const Ot=R.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),yt.setValue(z,"boneTexture",Ot.boneTexture,qe))}R.isBatchedMesh&&(yt.setOptional(z,R,"batchingTexture"),yt.setValue(z,"batchingTexture",R._matricesTexture,qe),yt.setOptional(z,R,"batchingIdTexture"),yt.setValue(z,"batchingIdTexture",R._indirectTexture,qe),yt.setOptional(z,R,"batchingColorTexture"),R._colorsTexture!==null&&yt.setValue(z,"batchingColorTexture",R._colorsTexture,qe));const Gn=Q.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&ae.update(R,Q,dn),(bi||Oe.receiveShadow!==R.receiveShadow)&&(Oe.receiveShadow=R.receiveShadow,yt.setValue(z,"receiveShadow",R.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&B.environment!==null&&(sn.envMapIntensity.value=B.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=$v()),bi){if(yt.setValue(z,"toneMappingExposure",C.toneMappingExposure),Oe.needsLights&&Hr(sn,qi),k&&W.fog===!0&&xe.refreshFogUniforms(sn,k),xe.refreshMaterialUniforms(sn,W,Me,Ne,b.state.transmissionRenderTarget[T.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){const Ot=x;let jt=0;for(const hi of b.state.lightProbeGridArray)hi.texture!==null&&(Ot.textures[jt]=hi.texture,Ot.min[jt]=hi.boundingBox.min,Ot.max[jt]=hi.boundingBox.max,Ot.resolution[jt]=hi.resolution,jt++);for(const hi in Ot)Ot[hi].length=jt;sn.probesSH.value=Ot.textures,sn.probesMin.value=Ot.min,sn.probesMax.value=Ot.max,sn.probesResolution.value=Ot.resolution}Co.upload(z,zr(Oe),sn,qe)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Co.upload(z,zr(Oe),sn,qe),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&yt.setValue(z,"center",R.center),yt.setValue(z,"modelViewMatrix",R.modelViewMatrix),yt.setValue(z,"normalMatrix",R.normalMatrix),yt.setValue(z,"modelMatrix",R.matrixWorld),W.uniformsGroups!==void 0){const Ot=W.uniformsGroups;for(let jt=0,hi=Ot.length;jt<hi;jt++){const yc=Ot[jt];ze.update(yc,dn),ze.bind(yc,dn)}}return dn}function Hr(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.sunLights.needsUpdate=B,T.sunLightShadows.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function Ws(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(T,B,Q){const W=Ve.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ve.get(T.texture).__webglTexture=B,Ve.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Q,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){const Q=Ve.get(T);Q.__webglFramebuffer=B,Q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,Q=0){j=T,$=B,V=Q;let W=null,R=!1,k=!1;if(T){const te=Ve.get(T);if(te.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(z.FRAMEBUFFER,te.__webglFramebuffer),se.copy(T.viewport),Pe.copy(T.scissor),fe=T.scissorTest,Te.viewport(se),Te.scissor(Pe),Te.setScissorTest(fe),q=-1;return}else if(te.__webglFramebuffer===void 0)qe.setupRenderTarget(T);else if(te.__hasExternalTextures)qe.rebindTextures(T,Ve.get(T.texture).__webglTexture,Ve.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Xe=T.depthTexture;if(te.__boundDepthTexture!==Xe){if(Xe!==null&&Ve.has(Xe)&&(T.width!==Xe.image.width||T.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(T)}}const oe=T.texture;(oe.isData3DTexture||oe.isDataArrayTexture||oe.isCompressedArrayTexture)&&(k=!0);const _e=Ve.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(_e[B])?W=_e[B][Q]:W=_e[B],R=!0):T.samples>0&&qe.useMultisampledRTT(T)===!1?W=Ve.get(T).__webglMultisampledFramebuffer:Array.isArray(_e)?W=_e[Q]:W=_e,se.copy(T.viewport),Pe.copy(T.scissor),fe=T.scissorTest}else se.copy(He).multiplyScalar(Me).floor(),Pe.copy(it).multiplyScalar(Me).floor(),fe=ct;if(Q!==0&&(W=I),Te.bindFramebuffer(z.FRAMEBUFFER,W)&&Te.drawBuffers(T,W),Te.viewport(se),Te.scissor(Pe),Te.setScissorTest(fe),R){const te=Ve.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,te.__webglTexture,Q)}else if(k){const te=B;for(let oe=0;oe<T.textures.length;oe++){const _e=Ve.get(T.textures[oe]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+oe,_e.__webglTexture,Q,te)}}else if(T!==null&&Q!==0){const te=Ve.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,te.__webglTexture,Q)}q=-1};function Vr(T){const B=Ve.get(T);return(B.__readFormat!==T.format||B.__readType!==T.type)&&(B.__readFormat=T.format,B.__readType=T.type,B.__formatReadable=At.textureFormatReadable(T.format),B.__typeReadable=At.textureTypeReadable(T.type)),B}this.readRenderTargetPixels=function(T,B,Q,W,R,k,G,te=0){if(!(T&&T.isWebGLRenderTarget)){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let oe=Ve.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&G!==void 0&&(oe=oe[G],Array.isArray(oe)&&(oe=oe[0])),oe){Te.bindFramebuffer(z.FRAMEBUFFER,oe);try{const _e=T.textures[te],Xe=_e.format,st=_e.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+te);const Ue=Vr(_e);if(Ue.__formatReadable===!1){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ue.__typeReadable===!1){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-W&&Q>=0&&Q<=T.height-R&&z.readPixels(B,Q,W,R,ge.convert(Xe),ge.convert(st),k)}finally{const _e=j!==null?Ve.get(j).__webglFramebuffer:null;Te.bindFramebuffer(z.FRAMEBUFFER,_e)}}},this.readRenderTargetPixelsAsync=async function(T,B,Q,W,R,k,G,te=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let oe=Ve.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&G!==void 0&&(oe=oe[G],Array.isArray(oe)&&(oe=oe[0])),oe)if(B>=0&&B<=T.width-W&&Q>=0&&Q<=T.height-R){Te.bindFramebuffer(z.FRAMEBUFFER,oe);const _e=T.textures[te],Xe=_e.format,st=_e.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+te);const Ue=Vr(_e);if(Ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const mt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,mt),z.bufferData(z.PIXEL_PACK_BUFFER,k.byteLength,z.STREAM_READ),z.readPixels(B,Q,W,R,ge.convert(Xe),ge.convert(st),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);const Vt=j!==null?Ve.get(j).__webglFramebuffer:null;Te.bindFramebuffer(z.FRAMEBUFFER,Vt);const Dt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await yf(z,Dt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,mt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,k),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(mt),z.deleteSync(Dt),k}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,Q=0){const W=Math.pow(2,-Q),R=Math.floor(T.image.width*W),k=Math.floor(T.image.height*W),G=B!==null?B.x:0,te=B!==null?B.y:0;qe.setTexture2D(T,0),z.copyTexSubImage2D(z.TEXTURE_2D,Q,0,0,G,te,R,k),Te.unbindTexture()},this.copyTextureToTexture=function(T,B,Q=null,W=null,R=0,k=0){let G,te,oe,_e,Xe,st,Ue,mt,Vt;const Dt=T.isCompressedTexture?T.mipmaps[k]:T.image;if(Q!==null)G=Q.max.x-Q.min.x,te=Q.max.y-Q.min.y,oe=Q.isBox3?Q.max.z-Q.min.z:1,_e=Q.min.x,Xe=Q.min.y,st=Q.isBox3?Q.min.z:0;else{const yt=Math.pow(2,-R);G=Math.floor(Dt.width*yt),te=Math.floor(Dt.height*yt),T.isDataArrayTexture?oe=Dt.depth:T.isData3DTexture?oe=Math.floor(Dt.depth*yt):oe=1,_e=0,Xe=0,st=0}W!==null?(Ue=W.x,mt=W.y,Vt=W.z):(Ue=0,mt=0,Vt=0);const Lt=ge.convert(B.format),un=ge.convert(B.type);let Oe;B.isData3DTexture?(qe.setTexture3D(B,0),Oe=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(qe.setTexture2DArray(B,0),Oe=z.TEXTURE_2D_ARRAY):(qe.setTexture2D(B,0),Oe=z.TEXTURE_2D),Te.activeTexture(z.TEXTURE0),Te.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),Te.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Te.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);const xn=Te.getParameter(z.UNPACK_ROW_LENGTH),wt=Te.getParameter(z.UNPACK_IMAGE_HEIGHT),Xi=Te.getParameter(z.UNPACK_SKIP_PIXELS),dn=Te.getParameter(z.UNPACK_SKIP_ROWS),Wr=Te.getParameter(z.UNPACK_SKIP_IMAGES);Te.pixelStorei(z.UNPACK_ROW_LENGTH,Dt.width),Te.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Dt.height),Te.pixelStorei(z.UNPACK_SKIP_PIXELS,_e),Te.pixelStorei(z.UNPACK_SKIP_ROWS,Xe),Te.pixelStorei(z.UNPACK_SKIP_IMAGES,st);const bi=T.isDataArrayTexture||T.isData3DTexture,qi=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){const yt=Ve.get(T),sn=Ve.get(B),Gn=Ve.get(yt.__renderTarget),Ot=Ve.get(sn.__renderTarget);Te.bindFramebuffer(z.READ_FRAMEBUFFER,Gn.__webglFramebuffer),Te.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let jt=0;jt<oe;jt++)bi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ve.get(T).__webglTexture,R,st+jt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ve.get(B).__webglTexture,k,Vt+jt)),z.blitFramebuffer(_e,Xe,_e+G,Xe+te,Ue,mt,Ue+G,mt+te,z.DEPTH_BUFFER_BIT,z.NEAREST);Te.bindFramebuffer(z.READ_FRAMEBUFFER,null),Te.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(R!==0||T.isRenderTargetTexture||Ve.has(T)){const yt=Ve.get(T),sn=Ve.get(B);Te.bindFramebuffer(z.READ_FRAMEBUFFER,D),Te.bindFramebuffer(z.DRAW_FRAMEBUFFER,H);for(let Gn=0;Gn<oe;Gn++)bi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,yt.__webglTexture,R,st+Gn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,yt.__webglTexture,R),qi?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,sn.__webglTexture,k,Vt+Gn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,sn.__webglTexture,k),R!==0?z.blitFramebuffer(_e,Xe,_e+G,Xe+te,Ue,mt,Ue+G,mt+te,z.COLOR_BUFFER_BIT,z.NEAREST):qi?z.copyTexSubImage3D(Oe,k,Ue,mt,Vt+Gn,_e,Xe,G,te):z.copyTexSubImage2D(Oe,k,Ue,mt,_e,Xe,G,te);Te.bindFramebuffer(z.READ_FRAMEBUFFER,null),Te.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else qi?T.isDataTexture||T.isData3DTexture?z.texSubImage3D(Oe,k,Ue,mt,Vt,G,te,oe,Lt,un,Dt.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(Oe,k,Ue,mt,Vt,G,te,oe,Lt,Dt.data):z.texSubImage3D(Oe,k,Ue,mt,Vt,G,te,oe,Lt,un,Dt):T.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,k,Ue,mt,G,te,Lt,un,Dt.data):T.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,k,Ue,mt,Dt.width,Dt.height,Lt,Dt.data):z.texSubImage2D(z.TEXTURE_2D,k,Ue,mt,G,te,Lt,un,Dt);Te.pixelStorei(z.UNPACK_ROW_LENGTH,xn),Te.pixelStorei(z.UNPACK_IMAGE_HEIGHT,wt),Te.pixelStorei(z.UNPACK_SKIP_PIXELS,Xi),Te.pixelStorei(z.UNPACK_SKIP_ROWS,dn),Te.pixelStorei(z.UNPACK_SKIP_IMAGES,Wr),k===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&z.generateMipmap(Oe),Te.unbindTexture()},this.initRenderTarget=function(T){Ve.get(T).__webglFramebuffer===void 0&&qe.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?qe.setTextureCube(T,0):T.isData3DTexture?qe.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?qe.setTexture2DArray(T,0):qe.setTexture2D(T,0),Te.unbindTexture()},this.resetState=function(){$=0,V=0,j=null,Te.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}}function We(i,e=0){return new gn({color:i,flatShading:!0,metalness:e,roughness:.48})}function J(i,e,t,n=0,s=0,r=0){const o=new nt(e,t);return o.position.set(n,s,r),o.castShadow=o.receiveShadow=!0,i.add(o),o}function ut(i,e,t=.014){const n=new Vu(i.map(([s,r])=>new ue(s,r)));return new rc(n,{depth:e,bevelSize:t,bevelThickness:t,bevelSegments:1}).translate(0,0,-e/2)}function Ht(i,e=16){return new oc(i.map(([t,n])=>new ue(t,n)),e)}function ft(i,e=16,t=0){const n=[],s=[];i.forEach(([o,a,l,c],f)=>{for(let h=0;h<e;h++){const d=h*2*Math.PI/e,u=h%2?1-t:1;n.push(a*Math.sin(d)*u,o,c+l*Math.cos(d)*u);const p=f*e+h,v=f*e+(h+1)%e;f&&s.push(p-e,v-e,p,v-e,v,p)}});const r=new qt;return r.setAttribute("position",new rt(n,3)),r.setIndex(s),r.computeVertexNormals(),r}function Vi(i,e,t,...n){return J(i,new ac(new Fu(n.map(s=>new U(...s))),12,t,6,!1),e)}function ji(i){const e=new Set,t=new Set;i.traverse(n=>{if(n instanceof nt){t.add(n.geometry);for(const s of Array.isArray(n.material)?n.material:[n.material])e.add(s)}}),e.forEach(n=>n.dispose()),t.forEach(n=>n.dispose()),i.removeFromParent()}const cd=["ufo","piano","balloon","whale","magic"],hr={p:"shield",b:"whistle",r:"charge",n:"gallop",k:"slap",q:"judgement"};function Uh(i){return Object.values(hr).some(e=>e===i)}const hc={shield:O("Pawn • Shield and club"),whistle:O("Bishop • On the whistle"),charge:O("Rook • Bull rush"),gallop:O("Knight • Full gallop"),slap:O("King • Royal slap"),judgement:O("Queen • Divine judgement"),ufo:O("UFO • First contact"),piano:O("Piano • The final chord"),balloon:O("Balloon • No ticket"),whale:O("Whale • Making waves"),magic:O("Magician • A rabbit for a queen"),pterodactyl:O("Pterodactyl • Lunch from above"),police:O("Police • Under arrest"),trapdoor:O("Trapdoor • Going down"),pistol:O("Pistol • Black to move")};function Kv(i,e=[],t=Math.random()){const n=hr[i],s=e.at(-1)===n?0:.76;if(t<s)return n;const r=e.slice(-3),o=r.includes("pterodactyl")?1:.97;if(t>=o&&o<1)return"pterodactyl";const l=[...cd,"police","trapdoor"].filter(c=>!r.includes(c));return l[Math.min(l.length-1,Math.floor((t-s)/(o-s)*l.length))]}function Oh(i,e,t){const n=new Pt;e.add(n);const s=We(15838536,.32),r=We(16772546),o=We(1843256),a=We(13055298),l=new on({color:7733234}),c=tt.smoothstep,f=(S,x,w)=>Math.sin(Math.PI*c(S,x,w)),h=t.scale.x,d=t.position.clone(),u=t.rotation.y,p=S=>t.scale.setScalar(h*Math.max(1e-4,1-S));if(i==="ufo"){const S=We(3569543,.36);J(n,Ht([[0,-.17],[.36,-.17],[.57,-.126],[.91,-.037],[.94,.04],[.65,.16],[.435,.21],[0,.21]],24),S),J(n,Ht([[.928,-.01],[.956,.008],[.945,.035]],24),s);const x=We(6545885);x.transparent=!0,x.opacity=.45,x.depthWrite=!1,J(n,ft([[.19,.46,.46,0],[.34,.436,.436,0],[.54,.326,.326,0],[.66,.19,.19,0],[.7,0,0,0]]),x);const w=J(n,ft([[.22,.08,.08,0],[.39,.214,.16,0],[.52,.166,.14,0],[.6,0,0,0]]),We(12445797));for(const A of[-1,1])J(w,new an(.067),o,A*.09,.427,.126).scale.y=1.42;const b=new Pt;n.add(b);for(let A=0;A<16;A++){const C=A*Math.PI/8;J(b,new an(.045),A%2?l:r,.78*Math.sin(C),.118,.78*Math.cos(C))}const M=J(e,new $n(.27,.63,1,16,1,!0),new on({color:5504988,transparent:!0,opacity:.32,depthWrite:!1,side:Cn})),y=[0,1,2].map(()=>J(e,new Dn(.44,.015,5,28),l));return{cues:[[0,"orbit"],[.31,"beam"],[.74,"pop"],[.83,"orbit"]],pose:A=>{const C=c(A,0,.26),P=c(A,.78,1),N=c(A,.34,.75);n.position.set(-4*(1-C)+5*P,1.96+.06*Math.sin(A*16)+P,0),n.rotation.z=.26*(1-C)-.32*P,b.rotation.y=A*6,M.visible=A>.26&&A<.79,M.scale.y=n.position.y-.15,M.position.y=M.scale.y/2,y.forEach((I,D)=>{I.visible=M.visible,I.rotation.x=Math.PI/2,I.position.y=(A*3+D/3)%1*1.78}),t.position.y=d.y+N*1.82,t.rotation.y=u+N*11,p(c(A,.51,.735))}}}if(i==="piano"){const S=[[-.95,-.46],[.95,-.46],[.95,.24],[.79,.4],[.39,.47],[.16,.71],[-.11,.94],[-.59,.98],[-.86,.87],[-.95,.65]];for(const[b,M,y]of[[.62,.39,o],[.83,.03,s],[.885,.055,o]]){const A=J(n,ut(S,M,.019),y,0,b,0);A.rotation.x=-Math.PI/2}for(const b of[-1,1])for(const M of[-.36,.51])J(n,Ht([[.055,.046],[.057,.154],[.077,.29],[.105,.413]],8),o,b*.78,0,M),J(n,new an(.07),s,b*.78,.068,M);J(n,ut([[-.95,0],[.95,0],[.95,.107],[-.95,.107]],.39),o,0,.41,.62);const x=[];for(let b=0;b<21;b++)x.push(J(n,new Zt(.081,.068,.36),r,(b-10)*.087,.56,.655)),[2,6].includes(b%7)||J(n,new Zt(.048,.06,.22),o,(b-9.5)*.087,.62,.57);const w=[-1,0,1].map(b=>{const M=J(e,ut([[0,0],[.1,.04],[.116,.36],[.24,.29],[.25,.36],[.081,.455],[.073,.125],[-.041,.124],[-.1,.055],[-.074,-.005]],.024,.008),s);return M.rotation.z=-b*.27,M});return{cues:[[.03,"fall"],[.385,"chord"],[.55,"bonk"],[.77,"sigh"]],pose:b=>{const M=Math.min(1,b/.39),y=c(b,.31,.39);n.position.y=4.8*(1-M*M)+.29*f(b,.39,.55)+.064*f(b,.55,.63),n.rotation.z=.125*(1-M),n.rotation.y=-.23,t.scale.y=h*(1-.98*y),t.visible=b<.39,x.forEach((A,C)=>A.position.y=.56+.085*f(b,.39+C*.008,.58+C*.008)),w.forEach((A,C)=>{const P=c(b,.39+C*.044,.86+C*.044);A.position.set((C-1)*.52,.92+P*1.27,0),A.scale.setScalar(Math.sin(Math.PI*P))}),n.scale.setScalar(1-c(b,.81,1))}}}if(i==="balloon"){const x=ft([[1.24,.17,.17,0],[1.45,.32,.32,0],[1.92,.68,.68,0],[2.28,.78,.78,0],[2.6,.69,.69,0],[2.84,.49,.49,0],[2.97,.25,.25,0],[3,0,0,0]],32,.065);for(let b=0;b<x.index.count;b+=6)x.addGroup(b,6,Math.floor(b/12)%2);n.add(new nt(x,[a,r])),J(n,Ht([[0,0],[.314,0],[.38,.29],[.39,.33],[.342,.34],[.32,.19]],12),We(11952943));for(const b of[.08,.17,.26,.34])J(n,Ht([[.32+b*.2,b],[.327+b*.2,b+.024]],12),s);for(const b of[-1,1])for(const M of[-1,1])Vi(n,s,.013,[.255*b,.319,.255*M],[.259*b,.99,.259*M],[.445*b,1.92,.445*M]);J(n,Ht([[.19,1.22],[.2,1.28],[.188,1.32]]),s);const w=J(n,ft([[1.03,0,0,0],[1.15,.082,.082,0],[1.27,0,0,0]],8),new on({color:16751138}));return{cues:[[.03,"throne"],[.33,"step"],[.45,"flap"],[.69,"whistle"]],pose:b=>{const M=c(b,0,.24),y=c(b,.41,1);n.scale.setScalar(M),n.position.set(.66*Math.sin(y*3),y*4,0),w.visible=Math.sin(58*b)>.01,n.localToWorld(t.position.set(0,.16,0)),t.parent?.worldToLocal(t.position),t.scale.setScalar(h*(1-.38*M)),t.rotation.z=.1*Math.sin(b*21)}}}if(i==="whale"){const S=We(2389914),x=We(1655906),w=J(n,ft([[-1.42,.09,.105,0],[-1.18,.13,.177,-.06],[-.65,.32,.35,-.1],[0,.49,.5,0],[.47,.492,.53,0],[.79,.402,.435,.047],[.95,.275,.264,.063],[1,.01,.01,.081]],18),S),b=J(w,ut([[-.65,-1.63],[-.55,-1.36],[-.34,-1.19],[0,-1.26],[.34,-1.19],[.55,-1.36],[.65,-1.63],[.34,-1.47],[0,-1.484],[-.34,-1.47]],.075),x);for(const y of[-1,1]){const A=J(w,ut([[0,0],[.4,-.07],[.68,-.46],[.28,-.34]],.048),x,y*.29,0,.18);A.scale.x=y,J(w,new an(.081),r,y*.39,.51,.28),J(w,new an(.048),o,y*.422,.54,.32)}Vi(w,r,.031,[-.39,.62,.258],[0,.72,.462],[.39,.62,.258]);const M=Array.from({length:20},(y,A)=>J(e,new Ut(.064+A%4*.019),A%2?l:r));return{cues:[[.12,"splash"],[.38,"cry"],[.54,"pop"],[.78,"splash"]],pose:y=>{const A=c(y,.09,.91);n.position.set((A-.5)*4,3.8*Math.sin(A*Math.PI)-2.46,0),n.rotation.z=-Math.PI*A,b.rotation.y=.54*Math.sin(y*24),t.position.y=d.y+.832*f(y,.18,.57),p(c(y,.37,.48)),M.forEach((C,P)=>{const N=c(y,.07+P%6*.035,.74+P%4*.07),I=P*2.39;C.position.set(Math.sin(I)*N*1.82,Math.sin(N*Math.PI)*(.67+P%5*.25),Math.cos(I)*N*1.13),C.scale.setScalar(Math.sin(Math.PI*N))})}}}const v=We(5579882);J(n,Ht([[0,0],[.36,0],[.386,.05],[.323,.54],[.58,.565],[.59,.608],[.27,.618],[.279,.16],[0,.156]]),v),J(n,Ht([[.352,.381],[.337,.505]]),a),J(n,new Ut(.093),s,0,.446,.338);const g=new Pt;n.add(g),J(g,ft([[0,.13,.15,0],[.17,.23,.213,0],[.33,.205,.18,0],[.402,.11,.08,0],[.43,0,0,0]],14),r);const m=[-1,1].map(S=>{const x=J(g,ft([[0,.047,.05,0],[.26,.084,.055,0],[.425,.058,.043,0],[.49,0,0,0]],10),r,.087*S,.34);return J(x,ft([[.06,0,0,0],[.24,.047,.022,0],[.414,0,0,0]],8),a,0,0,.041),J(g,new an(.04),o,.093*S,.245,.178),x});J(g,new Ut(.038),a,0,.155,.209);const _=Array.from({length:12},()=>J(e,ut([[0,.15],[.027,.023],[.1,0],[.027,-.02],[0,-.15],[-.026,-.02],[-.1,0],[-.026,.023]],.01,.003),s));return{cues:[[.12,"orbit"],[.39,"pop"],[.56,"chime"],[.84,"step"]],pose:S=>{const x=c(S,.49,.68);n.scale.setScalar(c(S,0,.19)*(1-c(S,.88,1))),p(c(S,.22,.426)),g.position.y=.66*x+.08*f(S,.64,.78),g.scale.setScalar(x),m.forEach((w,b)=>w.rotation.z=(b?1:-1)*(.26+.19*Math.sin(S*43))),_.forEach((w,b)=>{const M=c(S,.37,.81),y=b*2.4;w.position.set(Math.cos(y)*M*1.5,.57+Math.sin(y)*M+M,.35),w.rotation.z=y+M*2,w.scale.setScalar(Math.sin(Math.PI*M))})}}}const Fh={...hc,court:O("Court • King behind bars"),throne:O("Throne • Air taxi"),emotions:O("Expressions • Seven moods"),move:O("Pawn • First step"),jump:O("Knight • The leap")};function Zv(i,e){const t=i.captureStream(30),n=e.recording();n?.stream.getAudioTracks().forEach(r=>t.addTrack(r));const s=()=>{n?.close(),t.getTracks().forEach(r=>r.stop())};try{const r=["video/mp4;codecs=avc1.42001f,mp4a.40.2","video/webm;codecs=vp8,opus","video/webm","video/mp4"].find(c=>MediaRecorder.isTypeSupported(c));if(!r)throw Error("format");const o=new MediaRecorder(t,{mimeType:r,videoBitsPerSecond:6e6}),a=[],l=new Promise(c=>{o.ondataavailable=f=>{f.data.size&&a.push(f.data)},o.onerror=()=>c(void 0),o.onstop=()=>c(a.length?new Blob(a,{type:r}):void 0)});return o.start(),async()=>{try{return o.state!=="inactive"&&o.stop(),await l}finally{s()}}}catch(r){throw s(),r}}function Jv(i,e,t){const n=document.getElementById("menu"),s=document.querySelector(".shell"),r=document.createElement("aside");r.className="panel cinema hidden",r.innerHTML=`
    <header class="panel-heading">
      <h2>${Ct("film")}${O("Cinema")}</h2>
      <button class="tool" data-snapshot title="${O("Save frame as PNG")}" aria-label="${O("Save frame as PNG")}">${Ct("camera")}</button>
      <button class="tool" aria-label="${O("Sound")}" title="${O("Sound")}" id="film-audio"></button>
    </header>
    <div class="reel">
      <label>${O("Scene")}<select id="show">${Object.entries(Fh).map(([b,M])=>`<option value="${b}">${M}</option>`).join("")}</select></label>
      <label>${O("Color")}<select id="cast"><option value="w">${O("White")}</option><option value="b">${O("Black")}</option></select></label>
      <label>${O("Captured piece")}<select id="role"><option value="q">${O("Queen")}</option><option value="n">${O("Knight")}</option><option value="p">${O("Pawn")}</option><option value="r">${O("Rook")}</option><option value="b">${O("Bishop")}</option></select></label>
    </div>
    <div class="film-actions">
      <button class="primary" id="watch">${Ct("play")}${O("Watch")}</button>
      <button id="record">${Ct("record")}${O("Record")}</button>

    </div>
    <div class="film-note" role="status"></div>
    <a hidden id="download">${O("Save video")}</a>
    <button id="leave">${Ct("back")}${O("Back to menu")}</button>`,s.append(r);const o=b=>r.querySelector("#"+b),a=o("show"),l=o("cast"),c=o("role"),f=new Option(O("King"),"k");c.add(f);const h=o("watch"),d=o("record"),u=r.querySelector(".film-note"),p=o("download"),v=typeof MediaRecorder<"u"&&typeof i.canvas.captureStream=="function",g=o("film-audio");let m=!1;const _=()=>[a.value,l.value,c.value];function S(){f.hidden=f.disabled=a.value!=="emotions",f.hidden&&c.value==="k"&&(c.value="q");const b=["pistol","court","throne"].includes(a.value),M=!(a.value in hc)&&a.value!=="emotions";c.parentElement.firstChild.textContent=a.value==="emotions"?O("Character"):O("Captured piece"),b&&(l.value=["throne","pistol"].includes(a.value)?"b":"w"),l.disabled=b||m,c.disabled=M||m,c.parentElement.hidden=M,l.parentElement.hidden=b,g.innerHTML=Wa(e.enabled),g.setAttribute("aria-pressed",String(e.enabled)),d.disabled=!v||m,v||(u.textContent=O("This browser only supports playback."))}function x(){S(),h.innerHTML=Ct("play")+O("Watch"),i.setPlayerColor(l.value),i.preview(..._(),!1)}async function w(b){if(m)return;m=!0;const M=r.querySelectorAll("button,select");M.forEach(A=>A.disabled=b||!A.hasAttribute("data-snapshot"));let y;try{e.unlock(),u.textContent=O(b?"Recording…":"Playing…"),r.classList.toggle("recording",b);let A;if(b){const{exportFilm:C}=await Bd(async()=>{const{exportFilm:P}=await import("./Export-CrMZeJSw.js");return{exportFilm:P}},[],import.meta.url);A=await C(i,e,()=>i.preview(..._()),P=>{u.textContent=O("Encoding MP4 ·")+" "+P+" "+O("frames")}).catch(P=>{console.warn(O("Frame export unavailable"),P)}),A?y=async()=>A:(u.textContent=O("Recording in real time…"),y=Zv(i.canvas,e))}A||await i.preview(..._()),h.innerHTML=Ct("repeat")+O("Replay"),u.textContent=O("Playback finished."),b&&await new Promise(C=>setTimeout(C,370))}catch{u.textContent=O(b?"Recording failed. Try Chromium.":"Could not play this scene.")}finally{if(y){const A=await y().catch(()=>{});if(A){p.href&&URL.revokeObjectURL(p.href);const C=A.type.includes("mp4")?"mp4":"webm";p.href=URL.createObjectURL(A),p.download="funny-chess-"+a.value+"-"+Date.now()+"."+C,p.textContent=O("Download")+" "+C.toUpperCase()+" · "+(A.size/1048576).toFixed(1)+" "+O("MB"),p.hidden=!1,u.textContent=O("Recording ready.")+" "+Fh[a.value]}else u.textContent=O("The browser returned no video.")}m=!1,r.classList.remove("recording"),M.forEach(A=>A.disabled=!1),S()}}for(const b of[a,l,c])b.onchange=x;h.onclick=()=>{w(!1)},d.onclick=()=>{w(!0)},g.onclick=()=>{document.getElementById("sound").click(),S()},o("leave").onclick=()=>{m||(i.cinema=!1,r.classList.add("hidden"),s.classList.remove("screening"),t(),n.classList.remove("hidden"),document.getElementById("cinema").focus())},document.getElementById("cinema").onclick=()=>{i.cinema=!0,n.classList.add("hidden"),s.classList.add("screening"),r.classList.remove("hidden"),x(),a.focus()}}const Gs={shield:2220,slap:2810,whistle:2930,charge:2490,gallop:2860,judgement:3920},kh={shield:.774,slap:.844};function Qv(i,e,t){const n=i.moves.length%2?"b":"w",s=i.start!==null&&e===n?Math.max(0,t-i.start):0;return Math.max(0,i.clock[e]-s)}const tr="quiet-peak-seat:",_o=tr+"recent",Ol=i=>location.origin+location.pathname+"?room="+i+(Bi?"&tg=1":""),La=i=>Bi?iu(i):Ol(i),jv={4001:O("This game is open in another tab."),4003:O("Both seats are taken."),4004:O("This room is missing or has expired.")};class e1{constructor(e,t,n,s){this.update=e,this.render=t,this.notify=n,this.catchUp=s;const r=document.getElementById("resume-room");try{const m=localStorage.getItem(_o);m&&localStorage.getItem(tr+m)&&(r.hidden=!1,r.onclick=()=>location.assign(Ol(m)))}catch{}const o=document.getElementById("lobby"),a=document.getElementById("lobby-title"),l=document.getElementById("lobby-note"),c=document.querySelector("#invite"),f=document.getElementById("join-room"),h=document.getElementById("copy-invite"),d=document.getElementById("share-telegram");d.onclick=()=>Rd(this.id);const u=(m,_)=>{o.classList.remove("hidden"),a.textContent=m,l.textContent=_,f.hidden=h.hidden=c.hidden=d.hidden=!0};this.error=m=>u(O("Room unavailable"),m),this.wait=()=>{u(O("Invite a friend"),O("Send the link. The game starts when your friend joins. The room expires 24 hours after the last move.")),c.hidden=h.hidden=!1,c.value=La(this.id),d.hidden=!Bi&&location.hostname!=="funny-chess.pp.ua"};const p=()=>{this.active=!0,localStorage.setItem(tr+this.id,this.key),history.replaceState(null,"",Ol(this.id)),document.getElementById("menu").classList.add("hidden"),u(O("Connecting…"),O("Waiting for the server.")),this.connect()};document.getElementById("create-room").onclick=async()=>{u(O("Creating room…"),O("Preparing your invite link."));try{const m=document.querySelector("#color").value,_=m==="random"?Math.random()<.5?"w":"b":m;this.key=crypto.randomUUID();const S=document.querySelector("#minutes").value,x=await fetch("/api/rooms",{method:"POST",headers:{"X-Color":_,"X-Minutes":S,"X-Seat":this.key},signal:AbortSignal.timeout(12e3)});if(x.status===429){this.error(O("Too many rooms. Try again in a minute."));return}if(!x.ok)throw Error();this.id=(await x.json()).id,p()}catch{this.error(O("Could not create a room. Check your connection and allow browser storage."))}},document.getElementById("leave-room").onclick=()=>this.leave();const v=async()=>{try{await navigator.clipboard.writeText(La(this.id)),o.classList.contains("hidden")?this.notify(O("Link copied")):l.textContent=O("Copied! Send the link to your friend and keep this tab open.")}catch{c.hidden||o.classList.contains("hidden")?window.prompt(O("Room link"),La(this.id)):(c.select(),l.textContent=O("Copy the selected link."))}};h.onclick=v,document.getElementById("room-link").onclick=v;const g=zl;if(g){if(!/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(g)){this.error(O("Check the room link."));return}this.id=g;try{const m=localStorage.getItem(tr+g);m?(this.key=m,p()):(u(O("You’re invited"),O("Your seat will be saved in this browser. No sign-up required.")),f.hidden=!1,f.onclick=()=>{try{this.key=crypto.randomUUID(),p()}catch{this.error(O("Allow browser storage."))}})}catch{this.error(O("Allow browser storage."))}}}update;render;notify;catchUp;socket;ping;lastSeen=0;retries=0;id="";key="";syncedAt=0;active=!1;online=!1;state;error;wait;queue=Promise.resolve();connect(){const e=new URL("/api/rooms/"+this.id,location.origin);e.protocol=location.protocol==="https:"?"wss:":"ws:";const t=this.socket=new WebSocket(e,this.key);this.lastSeen=Date.now();const n=()=>{this.online=!1,this.render(),t.close()};window.addEventListener("offline",n),this.ping=window.setInterval(()=>{Date.now()-this.lastSeen>45e3?t.close():t.readyState===WebSocket.OPEN&&t.send("ping")},2e4),t.onmessage=s=>{if(this.lastSeen=Date.now(),s.data==="pong")return;if(s.data==="invalid"){this.notify(O("Move rejected. Updating position…")),t.close();return}this.retries=0;const r=JSON.parse(s.data);this.state&&(r.moves.length>this.state.moves.length||r.end)&&this.catchUp();const o=performance.now();this.queue=this.queue.then(async()=>{if(!(this.socket!==t||t.readyState!==WebSocket.OPEN)){this.online=!0,this.state=r,this.syncedAt=o;try{localStorage.setItem(_o,this.id)}catch{}r.ready?document.getElementById("lobby").classList.add("hidden"):this.wait(),await this.update(r)}}).catch(()=>this.error(O("Could not restore the position. Reload the page.")))},t.onclose=s=>{if(window.removeEventListener("offline",n),clearInterval(this.ping),s.code===4004||s.code===4003)try{localStorage.getItem(_o)===this.id&&localStorage.removeItem(_o),localStorage.removeItem(tr+this.id)}catch{}this.online=!1,this.render(),!document.getElementById("lobby").classList.contains("hidden")&&!this.state?.ready&&this.error(O("Restoring connection…"));const r=jv[s.code];if(r){this.error(r);return}if(!this.state&&this.retries>=3){this.error(O("Server unavailable. Try reloading the page."));return}window.setTimeout(()=>this.connect(),Math.min(8e3,700*2**this.retries++))}}left(e){const t=this.state;return t?Qv(t,e,t.now+performance.now()-this.syncedAt):0}send(e,t){return!this.online||!this.state?.ready||this.socket?.readyState!==WebSocket.OPEN?!1:(this.socket.send(JSON.stringify({round:this.state.round,ply:this.state.moves.length,uci:e,action:t})),!0)}leave(){location.replace(location.pathname+(Bi?"?tg=1":""))}}function t1(i){return i!==null?{comment:i,variations:[]}:{variations:[]}}function n1(i,e,t,n,s){const r={move:i,variations:s};return e&&(r.suffix=e),t&&(r.nag=t),n!==null&&(r.comment=n),r}function i1(...i){const[e,...t]=i;let n=e;for(const s of t)s!==null&&(n.variations=[s,...s.variations],s.variations=[],n=s);return e}function s1(i,e){if(e.marker&&e.marker.comment){let t=e.root;for(;;){const n=t.variations[0];if(!n){t.comment=e.marker.comment;break}t=n}}return{headers:i,root:e.root,result:(e.marker&&e.marker.result)??void 0}}function r1(i,e){function t(){this.constructor=i}t.prototype=e.prototype,i.prototype=new t}function Bs(i,e,t,n){var s=Error.call(this,i);return Object.setPrototypeOf&&Object.setPrototypeOf(s,Bs.prototype),s.expected=e,s.found=t,s.location=n,s.name="SyntaxError",s}r1(Bs,Error);function Da(i,e,t){return t=t||" ",i.length>e?i:(e-=i.length,t+=t.repeat(e),i+t.slice(0,e))}Bs.prototype.format=function(i){var e="Error: "+this.message;if(this.location){var t=null,n;for(n=0;n<i.length;n++)if(i[n].source===this.location.source){t=i[n].text.split(/\r\n|\n|\r/g);break}var s=this.location.start,r=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(s):s,o=this.location.source+":"+r.line+":"+r.column;if(t){var a=this.location.end,l=Da("",r.line.toString().length," "),c=t[s.line-1],f=s.line===a.line?a.column:c.length+1,h=f-s.column||1;e+=`
 --> `+o+`
`+l+` |
`+r.line+" | "+c+`
`+l+" | "+Da("",s.column-1," ")+Da("",h,"^")}else e+=`
 at `+o}return e};Bs.buildMessage=function(i,e){var t={literal:function(c){return'"'+s(c.text)+'"'},class:function(c){var f=c.parts.map(function(h){return Array.isArray(h)?r(h[0])+"-"+r(h[1]):r(h)});return"["+(c.inverted?"^":"")+f.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(c){return c.description}};function n(c){return c.charCodeAt(0).toString(16).toUpperCase()}function s(c){return c.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(f){return"\\x0"+n(f)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(f){return"\\x"+n(f)})}function r(c){return c.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(f){return"\\x0"+n(f)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(f){return"\\x"+n(f)})}function o(c){return t[c.type](c)}function a(c){var f=c.map(o),h,d;if(f.sort(),f.length>0){for(h=1,d=1;h<f.length;h++)f[h-1]!==f[h]&&(f[d]=f[h],d++);f.length=d}switch(f.length){case 1:return f[0];case 2:return f[0]+" or "+f[1];default:return f.slice(0,-1).join(", ")+", or "+f[f.length-1]}}function l(c){return c?'"'+s(c)+'"':"end of input"}return"Expected "+a(i)+" but "+l(e)+" found."};function o1(i,e){e=e!==void 0?e:{};var t={},n=e.grammarSource,s={pgn:ls},r=ls,o="[",a='"',l="]",c=".",f="O-O-O",h="O-O",d="0-0-0",u="0-0",p="$",v="{",g="}",m=";",_="(",S=")",x="1-0",w="0-1",b="1/2-1/2",M="*",y=/^[a-zA-Z]/,A=/^[^"]/,C=/^[0-9]/,P=/^[.]/,N=/^[a-zA-Z1-8\-=]/,I=/^[+#]/,D=/^[!?]/,H=/^[^}]/,$=/^[^\r\n]/,V=/^[ \t\r\n]/,j=hn("tag pair"),q=pt("[",!1),ee=pt('"',!1),se=pt("]",!1),Pe=hn("tag name"),fe=$t([["a","z"],["A","Z"]],!1,!1),K=hn("tag value"),me=$t(['"'],!0,!1),Re=hn("move number"),Ne=$t([["0","9"]],!1,!1),Me=pt(".",!1),ke=$t(["."],!1,!1),Et=hn("standard algebraic notation"),He=pt("O-O-O",!1),it=pt("O-O",!1),ct=pt("0-0-0",!1),ce=pt("0-0",!1),Se=$t([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),ye=$t(["+","#"],!1,!1),De=hn("suffix annotation"),Ce=$t(["!","?"],!1,!1),je=hn("NAG"),Be=pt("$",!1),ht=hn("brace comment"),dt=pt("{",!1),vt=$t(["}"],!0,!1),z=pt("}",!1),Gt=hn("rest of line comment"),ot=pt(";",!1),At=$t(["\r",`
`],!0,!1),Te=hn("variation"),Nt=pt("(",!1),Ve=pt(")",!1),qe=hn("game termination marker"),L=pt("1-0",!1),E=pt("0-1",!1),Y=pt("1/2-1/2",!1),pe=pt("*",!1),le=hn("whitespace"),xe=$t([" ","	","\r",`
`],!1,!1),Ae=function(R,k){return s1(R,k)},ie=function(R){return Object.fromEntries(R)},re=function(R,k){return[R,k]},Ee=function(R,k){return{root:R,marker:k}},F=function(R,k){return i1(t1(R),...k.flat())},ae=function(R,k,G,te,oe){return n1(R,k,G,te,oe)},ne=function(R){return R},we=function(R){return R.replace(/[\r\n]+/g," ")},ge=function(R){return R.trim()},be=function(R){return R},ze=function(R,k){return{result:R,comment:k}},X=e.peg$currPos|0,de=[{line:1,column:1}],Ie=X,Je=e.peg$maxFailExpected||[],Z=e.peg$silentFails|0,xt;if(e.startRule){if(!(e.startRule in s))throw new Error(`Can't start parsing from rule "`+e.startRule+'".');r=s[e.startRule]}function pt(R,k){return{type:"literal",text:R,ignoreCase:k}}function $t(R,k,G){return{type:"class",parts:R,inverted:k,ignoreCase:G}}function Nr(){return{type:"end"}}function hn(R){return{type:"other",description:R}}function Ur(R){var k=de[R],G;if(k)return k;if(R>=de.length)G=de.length-1;else for(G=R;!de[--G];);for(k=de[G],k={line:k.line,column:k.column};G<R;)i.charCodeAt(G)===10?(k.line++,k.column=1):k.column++,G++;return de[R]=k,k}function Hs(R,k,G){var te=Ur(R),oe=Ur(k),_e={source:n,start:{offset:R,line:te.line,column:te.column},end:{offset:k,line:oe.line,column:oe.column}};return _e}function Ge(R){X<Ie||(X>Ie&&(Ie=X,Je=[]),Je.push(R))}function ci(R,k,G){return new Bs(Bs.buildMessage(R,k),R,k,G)}function ls(){var R,k,G;return R=X,k=Or(),G=kr(),R=Ae(k,G),R}function Or(){var R,k,G;for(R=X,k=[],G=Vs();G!==t;)k.push(G),G=Vs();return G=W(),R=ie(k),R}function Vs(){var R,k,G,te,oe,_e,Xe;return Z++,R=X,W(),i.charCodeAt(X)===91?(k=o,X++):(k=t,Z===0&&Ge(q)),k!==t?(W(),G=cs(),G!==t?(W(),i.charCodeAt(X)===34?(te=a,X++):(te=t,Z===0&&Ge(ee)),te!==t?(oe=Fr(),i.charCodeAt(X)===34?(_e=a,X++):(_e=t,Z===0&&Ge(ee)),_e!==t?(W(),i.charCodeAt(X)===93?(Xe=l,X++):(Xe=t,Z===0&&Ge(se)),Xe!==t?R=re(G,oe):(X=R,R=t)):(X=R,R=t)):(X=R,R=t)):(X=R,R=t)):(X=R,R=t),Z--,R===t&&Z===0&&Ge(j),R}function cs(){var R,k,G;if(Z++,R=X,k=[],G=i.charAt(X),y.test(G)?X++:(G=t,Z===0&&Ge(fe)),G!==t)for(;G!==t;)k.push(G),G=i.charAt(X),y.test(G)?X++:(G=t,Z===0&&Ge(fe));else k=t;return k!==t?R=i.substring(R,X):R=k,Z--,R===t&&(k=t,Z===0&&Ge(Pe)),R}function Fr(){var R,k,G;for(Z++,R=X,k=[],G=i.charAt(X),A.test(G)?X++:(G=t,Z===0&&Ge(me));G!==t;)k.push(G),G=i.charAt(X),A.test(G)?X++:(G=t,Z===0&&Ge(me));return R=i.substring(R,X),Z--,k=t,Z===0&&Ge(K),R}function kr(){var R,k,G;return R=X,k=yi(),W(),G=Q(),G===t&&(G=null),W(),R=Ee(k,G),R}function yi(){var R,k,G,te;for(R=X,k=Ws(),k===t&&(k=null),G=[],te=Br();te!==t;)G.push(te),te=Br();return R=F(k,G),R}function Br(){var R,k,G,te,oe,_e,Xe,st;if(R=X,W(),zr(),W(),k=Gr(),k!==t){for(G=Qo(),G===t&&(G=null),te=[],oe=Hr();oe!==t;)te.push(oe),oe=Hr();for(oe=W(),_e=Ws(),_e===t&&(_e=null),Xe=[],st=B();st!==t;)Xe.push(st),st=B();R=ae(k,G,te,_e,Xe)}else X=R,R=t;return R}function zr(){var R,k,G,te,oe,_e;for(Z++,R=X,k=[],G=i.charAt(X),C.test(G)?X++:(G=t,Z===0&&Ge(Ne));G!==t;)k.push(G),G=i.charAt(X),C.test(G)?X++:(G=t,Z===0&&Ge(Ne));if(i.charCodeAt(X)===46?(G=c,X++):(G=t,Z===0&&Ge(Me)),G!==t){for(te=W(),oe=[],_e=i.charAt(X),P.test(_e)?X++:(_e=t,Z===0&&Ge(ke));_e!==t;)oe.push(_e),_e=i.charAt(X),P.test(_e)?X++:(_e=t,Z===0&&Ge(ke));k=[k,G,te,oe],R=k}else X=R,R=t;return Z--,R===t&&(k=t,Z===0&&Ge(Re)),R}function Gr(){var R,k,G,te,oe,_e;if(Z++,R=X,k=X,i.substr(X,5)===f?(G=f,X+=5):(G=t,Z===0&&Ge(He)),G===t&&(i.substr(X,3)===h?(G=h,X+=3):(G=t,Z===0&&Ge(it)),G===t&&(i.substr(X,5)===d?(G=d,X+=5):(G=t,Z===0&&Ge(ct)),G===t&&(i.substr(X,3)===u?(G=u,X+=3):(G=t,Z===0&&Ge(ce)),G===t))))if(G=X,te=i.charAt(X),y.test(te)?X++:(te=t,Z===0&&Ge(fe)),te!==t){if(oe=[],_e=i.charAt(X),N.test(_e)?X++:(_e=t,Z===0&&Ge(Se)),_e!==t)for(;_e!==t;)oe.push(_e),_e=i.charAt(X),N.test(_e)?X++:(_e=t,Z===0&&Ge(Se));else oe=t;oe!==t?(te=[te,oe],G=te):(X=G,G=t)}else X=G,G=t;return G!==t?(te=i.charAt(X),I.test(te)?X++:(te=t,Z===0&&Ge(ye)),te===t&&(te=null),G=[G,te],k=G):(X=k,k=t),k!==t?R=i.substring(R,X):R=k,Z--,R===t&&(k=t,Z===0&&Ge(Et)),R}function Qo(){var R,k,G;for(Z++,R=X,k=[],G=i.charAt(X),D.test(G)?X++:(G=t,Z===0&&Ge(Ce));G!==t;)k.push(G),k.length>=2?G=t:(G=i.charAt(X),D.test(G)?X++:(G=t,Z===0&&Ge(Ce)));return k.length<1?(X=R,R=t):R=k,Z--,R===t&&(k=t,Z===0&&Ge(De)),R}function Hr(){var R,k,G,te,oe;if(Z++,R=X,W(),i.charCodeAt(X)===36?(k=p,X++):(k=t,Z===0&&Ge(Be)),k!==t){if(G=X,te=[],oe=i.charAt(X),C.test(oe)?X++:(oe=t,Z===0&&Ge(Ne)),oe!==t)for(;oe!==t;)te.push(oe),oe=i.charAt(X),C.test(oe)?X++:(oe=t,Z===0&&Ge(Ne));else te=t;te!==t?G=i.substring(G,X):G=te,G!==t?R=ne(G):(X=R,R=t)}else X=R,R=t;return Z--,R===t&&Z===0&&Ge(je),R}function Ws(){var R;return R=Vr(),R===t&&(R=T()),R}function Vr(){var R,k,G,te,oe;if(Z++,R=X,i.charCodeAt(X)===123?(k=v,X++):(k=t,Z===0&&Ge(dt)),k!==t){for(G=X,te=[],oe=i.charAt(X),H.test(oe)?X++:(oe=t,Z===0&&Ge(vt));oe!==t;)te.push(oe),oe=i.charAt(X),H.test(oe)?X++:(oe=t,Z===0&&Ge(vt));G=i.substring(G,X),i.charCodeAt(X)===125?(te=g,X++):(te=t,Z===0&&Ge(z)),te!==t?R=we(G):(X=R,R=t)}else X=R,R=t;return Z--,R===t&&(k=t,Z===0&&Ge(ht)),R}function T(){var R,k,G,te,oe;if(Z++,R=X,i.charCodeAt(X)===59?(k=m,X++):(k=t,Z===0&&Ge(ot)),k!==t){for(G=X,te=[],oe=i.charAt(X),$.test(oe)?X++:(oe=t,Z===0&&Ge(At));oe!==t;)te.push(oe),oe=i.charAt(X),$.test(oe)?X++:(oe=t,Z===0&&Ge(At));G=i.substring(G,X),R=ge(G)}else X=R,R=t;return Z--,R===t&&(k=t,Z===0&&Ge(Gt)),R}function B(){var R,k,G,te;return Z++,R=X,W(),i.charCodeAt(X)===40?(k=_,X++):(k=t,Z===0&&Ge(Nt)),k!==t?(G=yi(),G!==t?(W(),i.charCodeAt(X)===41?(te=S,X++):(te=t,Z===0&&Ge(Ve)),te!==t?R=be(G):(X=R,R=t)):(X=R,R=t)):(X=R,R=t),Z--,R===t&&Z===0&&Ge(Te),R}function Q(){var R,k,G;return Z++,R=X,i.substr(X,3)===x?(k=x,X+=3):(k=t,Z===0&&Ge(L)),k===t&&(i.substr(X,3)===w?(k=w,X+=3):(k=t,Z===0&&Ge(E)),k===t&&(i.substr(X,7)===b?(k=b,X+=7):(k=t,Z===0&&Ge(Y)),k===t&&(i.charCodeAt(X)===42?(k=M,X++):(k=t,Z===0&&Ge(pe))))),k!==t?(W(),G=Ws(),G===t&&(G=null),R=ze(k,G)):(X=R,R=t),Z--,R===t&&(k=t,Z===0&&Ge(qe)),R}function W(){var R,k;for(Z++,R=[],k=i.charAt(X),V.test(k)?X++:(k=t,Z===0&&Ge(xe));k!==t;)R.push(k),k=i.charAt(X),V.test(k)?X++:(k=t,Z===0&&Ge(xe));return Z--,k=t,Z===0&&Ge(le),R}if(xt=r(),e.peg$library)return{peg$result:xt,peg$currPos:X,peg$FAILED:t,peg$maxFailExpected:Je,peg$maxFailPos:Ie};if(xt!==t&&X===i.length)return xt;throw xt!==t&&X<i.length&&Ge(Nr()),ci(Je,Ie<i.length?i.charAt(Ie):null,Ie<i.length?Hs(Ie,Ie+1):Hs(Ie,Ie))}const Ro=0xffffffffffffffffn;function Ia(i,e){return(i<<e|i>>64n-e)&0xffffffffffffffffn}function Bh(i,e){return i*e&Ro}function a1(i){return function(){let e=BigInt(i&Ro),t=BigInt(i>>64n&Ro);const n=Bh(Ia(Bh(e,5n),7n),9n);return t^=e,e=(Ia(e,24n)^t^t<<16n)&Ro,t=Ia(t,37n),i=t<<64n|e,n}}const Yo=a1(0xa187eb39cdcaed8f31c4b365b102e01en),l1=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>Yo()))),c1=Array.from({length:8},()=>Yo()),h1=Array.from({length:16},()=>Yo()),Na=Yo(),mn="w",Un="b",Xt="p",Fl="n",Po="b",nr="r",Di="q",Kt="k",Ua="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";class vo{color;from;to;piece;captured;promotion;flags;san;lan;before;after;constructor(e,t){const{color:n,piece:s,from:r,to:o,flags:a,captured:l,promotion:c}=t,f=tn(r),h=tn(o);this.color=n,this.piece=s,this.from=f,this.to=h,this.san=e._moveToSan(t,e._moves({legal:!0})),this.lan=f+h,this.before=e.fen(),e._makeMove(t),this.after=e.fen(),e._undoMove(),this.flags="";for(const d in Qe)Qe[d]&a&&(this.flags+=Ji[d]);l&&(this.captured=l),c&&(this.promotion=c,this.lan+=c)}isCapture(){return this.flags.indexOf(Ji.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(Ji.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(Ji.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(Ji.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(Ji.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(Ji.BIG_PAWN)>-1}}const rn=-1,Ji={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"},Qe={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},kl={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},u1={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},d1={...kl,...u1},$e={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},Oa={b:[16,32,17,15],w:[-16,-32,-17,-15]},zh={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},f1=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],p1=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],m1={p:1,n:2,b:4,r:8,q:16,k:32},g1="pnbrqkPNBRQK",Gh=[Fl,Po,nr,Di],_1=7,v1=6,x1=1,M1=0,xo={[Kt]:Qe.KSIDE_CASTLE,[Di]:Qe.QSIDE_CASTLE},Ri={w:[{square:$e.a1,flag:Qe.QSIDE_CASTLE},{square:$e.h1,flag:Qe.KSIDE_CASTLE}],b:[{square:$e.a8,flag:Qe.QSIDE_CASTLE},{square:$e.h8,flag:Qe.KSIDE_CASTLE}]},S1={b:x1,w:v1},Fa="--";function es(i){return i>>4}function Sr(i){return i&15}function hd(i){return"0123456789".indexOf(i)!==-1}function tn(i){const e=Sr(i),t=es(i);return"abcdefgh".substring(e,e+1)+"87654321".substring(t,t+1)}function Zs(i){return i===mn?Un:mn}function y1(i){const e=i.split(/\s+/);if(e.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};const t=parseInt(e[5],10);if(isNaN(t)||t<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};const n=parseInt(e[4],10);if(isNaN(n)||n<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(e[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(e[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(e[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};const s=e[0].split("/");if(s.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let o=0;o<s.length;o++){let a=0,l=!1;for(let c=0;c<s[o].length;c++)if(hd(s[o][c])){if(l)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};a+=parseInt(s[o][c],10),l=!0}else{if(!/^[prnbqkPRNBQK]$/.test(s[o][c]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};a+=1,l=!1}if(a!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(e[3][1]=="3"&&e[1]=="w"||e[3][1]=="6"&&e[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};const r=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(const{color:o,regex:a}of r){if(!a.test(e[0]))return{ok:!1,error:`Invalid FEN: missing ${o} king`};if((e[0].match(a)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${o} kings`}}return Array.from(s[0]+s[7]).some(o=>o.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function b1(i,e){const t=i.from,n=i.to,s=i.piece;let r=0,o=0,a=0;for(let l=0,c=e.length;l<c;l++){const f=e[l].from,h=e[l].to,d=e[l].piece;s===d&&t!==f&&n===h&&(r++,es(t)===es(f)&&o++,Sr(t)===Sr(f)&&a++)}return r>0?o>0&&a>0?tn(t):a>0?tn(t).charAt(1):tn(t).charAt(0):""}function Pi(i,e,t,n,s,r=void 0,o=Qe.NORMAL){const a=es(n);if(s===Xt&&(a===_1||a===M1))for(let l=0;l<Gh.length;l++){const c=Gh[l];i.push({color:e,from:t,to:n,piece:s,captured:r,promotion:c,flags:o|Qe.PROMOTION})}else i.push({color:e,from:t,to:n,piece:s,captured:r,flags:o})}function Hh(i){let e=i.charAt(0);return e>="a"&&e<="h"?i.match(/[a-h]\d.*[a-h]\d/)?void 0:Xt:(e=e.toLowerCase(),e==="o"?Kt:e)}function ka(i){return i.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}class uc{_board=new Array(128);_turn=mn;_header={};_kings={w:rn,b:rn};_epSquare=-1;_halfMoves=0;_moveNumber=0;_history=[];_comments={};_castling={w:0,b:0};_hash=0n;_positionCount=new Map;constructor(e=Ua,{skipValidation:t=!1}={}){this.load(e,{skipValidation:t})}clear({preserveHeaders:e=!1}={}){this._board=new Array(128),this._kings={w:rn,b:rn},this._turn=mn,this._castling={w:0,b:0},this._epSquare=rn,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=e?this._header:{...d1},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(e,{skipValidation:t=!1,preserveHeaders:n=!1}={}){let s=e.split(/\s+/);if(s.length>=2&&s.length<6){const a=["-","-","0","1"];e=s.concat(a.slice(-(6-s.length))).join(" ")}if(s=e.split(/\s+/),!t){const{ok:a,error:l}=y1(e);if(!a)throw new Error(l)}const r=s[0];let o=0;this.clear({preserveHeaders:n});for(let a=0;a<r.length;a++){const l=r.charAt(a);if(l==="/")o+=8;else if(hd(l))o+=parseInt(l,10);else{const c=l<"a"?mn:Un;this._put({type:l.toLowerCase(),color:c},tn(o)),o++}}this._turn=s[1],s[2].indexOf("K")>-1&&(this._castling.w|=Qe.KSIDE_CASTLE),s[2].indexOf("Q")>-1&&(this._castling.w|=Qe.QSIDE_CASTLE),s[2].indexOf("k")>-1&&(this._castling.b|=Qe.KSIDE_CASTLE),s[2].indexOf("q")>-1&&(this._castling.b|=Qe.QSIDE_CASTLE),this._epSquare=s[3]==="-"?rn:$e[s[3]],this._halfMoves=parseInt(s[4],10),this._moveNumber=parseInt(s[5],10),this._hash=this._computeHash(),this._updateSetup(e),this._incPositionCount()}fen({forceEnpassantSquare:e=!1}={}){let t=0,n="";for(let o=$e.a8;o<=$e.h1;o++){if(this._board[o]){t>0&&(n+=t,t=0);const{color:a,type:l}=this._board[o];n+=a===mn?l.toUpperCase():l.toLowerCase()}else t++;o+1&136&&(t>0&&(n+=t),o!==$e.h1&&(n+="/"),t=0,o+=8)}let s="";this._castling[mn]&Qe.KSIDE_CASTLE&&(s+="K"),this._castling[mn]&Qe.QSIDE_CASTLE&&(s+="Q"),this._castling[Un]&Qe.KSIDE_CASTLE&&(s+="k"),this._castling[Un]&Qe.QSIDE_CASTLE&&(s+="q"),s=s||"-";let r="-";if(this._epSquare!==rn)if(e)r=tn(this._epSquare);else{const o=this._epSquare+(this._turn===mn?16:-16),a=[o+1,o-1];for(const l of a){if(l&136)continue;const c=this._turn;if(this._board[l]?.color===c&&this._board[l]?.type===Xt){this._makeMove({color:c,from:l,to:this._epSquare,piece:Xt,captured:Xt,flags:Qe.EP_CAPTURE});const f=!this._isKingAttacked(c);if(this._undoMove(),f){r=tn(this._epSquare);break}}}}return[n,this._turn,s,r,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(e){if(!this._board[e])return 0n;const{color:t,type:n}=this._board[e],s={w:0,b:1}[t],r={p:0,n:1,b:2,r:3,q:4,k:5}[n];return l1[s][r][e]}_epKey(){return this._epSquare===rn?0n:c1[this._epSquare&7]}_castlingKey(){const e=this._castling.w>>5|this._castling.b>>3;return h1[e]}_computeHash(){let e=0n;for(let t=$e.a8;t<=$e.h1;t++){if(t&136){t+=7;continue}this._board[t]&&(e^=this._pieceKey(t))}return e^=this._epKey(),e^=this._castlingKey(),this._turn==="b"&&(e^=Na),e}_updateSetup(e){this._history.length>0||(e!==Ua?(this._header.SetUp="1",this._header.FEN=e):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(Ua)}get(e){return this._board[$e[e]]}findPiece(e){const t=[];for(let n=$e.a8;n<=$e.h1;n++){if(n&136){n+=7;continue}!this._board[n]||this._board[n]?.color!==e.color||this._board[n].color===e.color&&this._board[n].type===e.type&&t.push(tn(n))}return t}put({type:e,color:t},n){return this._put({type:e,color:t},n)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(e,t){this._hash^=this._pieceKey(e),this._board[e]=t,this._hash^=this._pieceKey(e)}_put({type:e,color:t},n){if(g1.indexOf(e.toLowerCase())===-1||!(n in $e))return!1;const s=$e[n];if(e==Kt&&!(this._kings[t]==rn||this._kings[t]==s))return!1;const r=this._board[s];return r&&r.type===Kt&&(this._kings[r.color]=rn),this._set(s,{type:e,color:t}),e===Kt&&(this._kings[t]=s),!0}_clear(e){this._hash^=this._pieceKey(e),delete this._board[e]}remove(e){const t=this.get(e);return this._clear($e[e]),t&&t.type===Kt&&(this._kings[t.color]=rn),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),t}_updateCastlingRights(){this._hash^=this._castlingKey();const e=this._board[$e.e1]?.type===Kt&&this._board[$e.e1]?.color===mn,t=this._board[$e.e8]?.type===Kt&&this._board[$e.e8]?.color===Un;(!e||this._board[$e.a1]?.type!==nr||this._board[$e.a1]?.color!==mn)&&(this._castling.w&=-65),(!e||this._board[$e.h1]?.type!==nr||this._board[$e.h1]?.color!==mn)&&(this._castling.w&=-33),(!t||this._board[$e.a8]?.type!==nr||this._board[$e.a8]?.color!==Un)&&(this._castling.b&=-65),(!t||this._board[$e.h8]?.type!==nr||this._board[$e.h8]?.color!==Un)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===rn)return;const e=this._epSquare+(this._turn===mn?-16:16),t=this._epSquare+(this._turn===mn?16:-16),n=[t+1,t-1];if(this._board[e]!==null||this._board[this._epSquare]!==null||this._board[t]?.color!==Zs(this._turn)||this._board[t]?.type!==Xt){this._hash^=this._epKey(),this._epSquare=rn;return}const s=r=>!(r&136)&&this._board[r]?.color===this._turn&&this._board[r]?.type===Xt;n.some(s)||(this._hash^=this._epKey(),this._epSquare=rn)}_attacked(e,t,n){const s=[];for(let r=$e.a8;r<=$e.h1;r++){if(r&136){r+=7;continue}if(this._board[r]===void 0||this._board[r].color!==e)continue;const o=this._board[r],a=r-t;if(a===0)continue;const l=a+119;if(f1[l]&m1[o.type]){if(o.type===Xt){if(a>0&&o.color===mn||a<=0&&o.color===Un)if(n)s.push(tn(r));else return!0;continue}if(o.type==="n"||o.type==="k")if(n){s.push(tn(r));continue}else return!0;const c=p1[l];let f=r+c,h=!1;for(;f!==t;){if(this._board[f]!=null){h=!0;break}f+=c}if(!h)if(n){s.push(tn(r));continue}else return!0}}return n?s:!1}attackers(e,t){return t?this._attacked(t,$e[e],!0):this._attacked(this._turn,$e[e],!0)}_isKingAttacked(e){const t=this._kings[e];return t===-1?!1:this._attacked(Zs(e),t)}hash(){return this._hash.toString(16)}isAttacked(e,t){return this._attacked(t,$e[e])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){const e={b:0,n:0,r:0,q:0,k:0,p:0},t=[];let n=0,s=0;for(let r=$e.a8;r<=$e.h1;r++){if(s=(s+1)%2,r&136){r+=7;continue}const o=this._board[r];o&&(e[o.type]=o.type in e?e[o.type]+1:1,o.type===Po&&t.push(s),n++)}if(n===2)return!0;if(n===3&&(e[Po]===1||e[Fl]===1))return!0;if(n===e[Po]+2){let r=0;const o=t.length;for(let a=0;a<o;a++)r+=t[a];if(r===0||r===o)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:e=!1,square:t=void 0,piece:n=void 0}={}){const s=this._moves({square:t,piece:n});return e?s.map(r=>new vo(this,r)):s.map(r=>this._moveToSan(r,s))}_moves({legal:e=!0,piece:t=void 0,square:n=void 0}={}){const s=n?n.toLowerCase():void 0,r=t?.toLowerCase(),o=[],a=this._turn,l=Zs(a);let c=$e.a8,f=$e.h1,h=!1;if(s)if(s in $e)c=f=$e[s],h=!0;else return[];for(let u=c;u<=f;u++){if(u&136){u+=7;continue}if(!this._board[u]||this._board[u].color===l)continue;const{type:p}=this._board[u];let v;if(p===Xt){if(r&&r!==p)continue;v=u+Oa[a][0],this._board[v]||(Pi(o,a,u,v,Xt),v=u+Oa[a][1],S1[a]===es(u)&&!this._board[v]&&Pi(o,a,u,v,Xt,void 0,Qe.BIG_PAWN));for(let g=2;g<4;g++)v=u+Oa[a][g],!(v&136)&&(this._board[v]?.color===l?Pi(o,a,u,v,Xt,this._board[v].type,Qe.CAPTURE):v===this._epSquare&&Pi(o,a,u,v,Xt,Xt,Qe.EP_CAPTURE))}else{if(r&&r!==p)continue;for(let g=0,m=zh[p].length;g<m;g++){const _=zh[p][g];for(v=u;v+=_,!(v&136);){if(!this._board[v])Pi(o,a,u,v,p);else{if(this._board[v].color===a)break;Pi(o,a,u,v,p,this._board[v].type,Qe.CAPTURE);break}if(p===Fl||p===Kt)break}}}}if((r===void 0||r===Kt)&&(!h||f===this._kings[a])){if(this._castling[a]&Qe.KSIDE_CASTLE){const u=this._kings[a],p=u+2;!this._board[u+1]&&!this._board[p]&&!this._attacked(l,this._kings[a])&&!this._attacked(l,u+1)&&!this._attacked(l,p)&&Pi(o,a,this._kings[a],p,Kt,void 0,Qe.KSIDE_CASTLE)}if(this._castling[a]&Qe.QSIDE_CASTLE){const u=this._kings[a],p=u-2;!this._board[u-1]&&!this._board[u-2]&&!this._board[u-3]&&!this._attacked(l,this._kings[a])&&!this._attacked(l,u-1)&&!this._attacked(l,p)&&Pi(o,a,this._kings[a],p,Kt,void 0,Qe.QSIDE_CASTLE)}}if(!e||this._kings[a]===-1)return o;const d=[];for(let u=0,p=o.length;u<p;u++)this._makeMove(o[u]),this._isKingAttacked(a)||d.push(o[u]),this._undoMove();return d}move(e,{strict:t=!1}={}){let n=null;if(typeof e=="string")n=this._moveFromSan(e,t);else if(e===null)n=this._moveFromSan(Fa,t);else if(typeof e=="object"){const r=this._moves();for(let o=0,a=r.length;o<a;o++)if(e.from===tn(r[o].from)&&e.to===tn(r[o].to)&&(!("promotion"in r[o])||e.promotion===r[o].promotion)){n=r[o];break}}if(!n)throw typeof e=="string"?new Error(`Invalid move: ${e}`):new Error(`Invalid move: ${JSON.stringify(e)}`);if(this.isCheck()&&n.flags&Qe.NULL_MOVE)throw new Error("Null move not allowed when in check");const s=new vo(this,n);return this._makeMove(n),this._incPositionCount(),s}_push(e){this._history.push({move:e,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(e,t){this._hash^=this._pieceKey(e),this._board[t]=this._board[e],delete this._board[e],this._hash^=this._pieceKey(t)}_makeMove(e){const t=this._turn,n=Zs(t);if(this._push(e),e.flags&Qe.NULL_MOVE){t===Un&&this._moveNumber++,this._halfMoves++,this._turn=n,this._epSquare=rn;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),e.captured&&(this._hash^=this._pieceKey(e.to)),this._movePiece(e.from,e.to),e.flags&Qe.EP_CAPTURE&&(this._turn===Un?this._clear(e.to-16):this._clear(e.to+16)),e.promotion&&(this._clear(e.to),this._set(e.to,{type:e.promotion,color:t})),this._board[e.to].type===Kt){if(this._kings[t]=e.to,e.flags&Qe.KSIDE_CASTLE){const s=e.to-1,r=e.to+1;this._movePiece(r,s)}else if(e.flags&Qe.QSIDE_CASTLE){const s=e.to+1,r=e.to-2;this._movePiece(r,s)}this._castling[t]=0}if(this._castling[t]){for(let s=0,r=Ri[t].length;s<r;s++)if(e.from===Ri[t][s].square&&this._castling[t]&Ri[t][s].flag){this._castling[t]^=Ri[t][s].flag;break}}if(this._castling[n]){for(let s=0,r=Ri[n].length;s<r;s++)if(e.to===Ri[n][s].square&&this._castling[n]&Ri[n][s].flag){this._castling[n]^=Ri[n][s].flag;break}}if(this._hash^=this._castlingKey(),e.flags&Qe.BIG_PAWN){let s;t===Un?s=e.to-16:s=e.to+16,!(e.to-1&136)&&this._board[e.to-1]?.type===Xt&&this._board[e.to-1]?.color===n||!(e.to+1&136)&&this._board[e.to+1]?.type===Xt&&this._board[e.to+1]?.color===n?(this._epSquare=s,this._hash^=this._epKey()):this._epSquare=rn}else this._epSquare=rn;e.piece===Xt?this._halfMoves=0:e.flags&(Qe.CAPTURE|Qe.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,t===Un&&this._moveNumber++,this._turn=n,this._hash^=Na}undo(){const e=this._hash,t=this._undoMove();if(t){const n=new vo(this,t);return this._decPositionCount(e),n}return null}_undoMove(){const e=this._history.pop();if(e===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();const t=e.move;this._kings=e.kings,this._turn=e.turn,this._castling=e.castling,this._epSquare=e.epSquare,this._halfMoves=e.halfMoves,this._moveNumber=e.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=Na;const n=this._turn,s=Zs(n);if(t.flags&Qe.NULL_MOVE)return t;if(this._movePiece(t.to,t.from),t.piece&&(this._clear(t.from),this._set(t.from,{type:t.piece,color:n})),t.captured)if(t.flags&Qe.EP_CAPTURE){let r;n===Un?r=t.to-16:r=t.to+16,this._set(r,{type:Xt,color:s})}else this._set(t.to,{type:t.captured,color:s});if(t.flags&(Qe.KSIDE_CASTLE|Qe.QSIDE_CASTLE)){let r,o;t.flags&Qe.KSIDE_CASTLE?(r=t.to+1,o=t.to-1):(r=t.to-2,o=t.to+1),this._movePiece(o,r)}return t}pgn({newline:e=`
`,maxWidth:t=0}={}){const n=[];let s=!1;for(const d in this._header)this._header[d]&&n.push(`[${d} "${this._header[d]}"]`+e),s=!0;s&&this._history.length&&n.push(e);const r=d=>{const u=this._comments[this.fen()];if(typeof u<"u"){const p=d.length>0?" ":"";d=`${d}${p}{${u}}`}return d},o=[];for(;this._history.length>0;)o.push(this._undoMove());const a=[];let l="";for(o.length===0&&a.push(r(""));o.length>0;){l=r(l);const d=o.pop();if(!d)break;if(!this._history.length&&d.color==="b"){const u=`${this._moveNumber}. ...`;l=l?`${l} ${u}`:u}else d.color==="w"&&(l.length&&a.push(l),l=this._moveNumber+".");l=l+" "+this._moveToSan(d,this._moves({legal:!0})),this._makeMove(d)}if(l.length&&a.push(r(l)),a.push(this._header.Result||"*"),t===0)return n.join("")+a.join(" ");const c=function(){return n.length>0&&n[n.length-1]===" "?(n.pop(),!0):!1},f=function(d,u){for(const p of u.split(" "))if(p){if(d+p.length>t){for(;c();)d--;n.push(e),d=0}n.push(p),d+=p.length,n.push(" "),d++}return c()&&d--,d};let h=0;for(let d=0;d<a.length;d++){if(h+a[d].length>t&&a[d].includes("{")){h=f(h,a[d]);continue}h+a[d].length>t&&d!==0?(n[n.length-1]===" "&&n.pop(),n.push(e),h=0):d!==0&&(n.push(" "),h++),n.push(a[d]),h+=a[d].length}return n.join("")}header(...e){for(let t=0;t<e.length;t+=2)typeof e[t]=="string"&&typeof e[t+1]=="string"&&(this._header[e[t]]=e[t+1]);return this._header}setHeader(e,t){return this._header[e]=t??kl[e]??null,this.getHeaders()}removeHeader(e){return e in this._header?(this._header[e]=kl[e]||null,!0):!1}getHeaders(){const e={};for(const[t,n]of Object.entries(this._header))n!==null&&(e[t]=n);return e}loadPgn(e,{strict:t=!1,newlineChar:n=`\r?
`}={}){n!==`\r?
`&&(e=e.replace(new RegExp(n,"g"),`
`));const s=o1(e);this.reset();const r=s.headers;let o="";for(const c in r)c.toLowerCase()==="fen"&&(o=r[c]),this.header(c,r[c]);if(!t)o&&this.load(o,{preserveHeaders:!0});else if(r.SetUp==="1"){if(!("FEN"in r))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(r.FEN,{preserveHeaders:!0})}let a=s.root;for(;a;){if(a.move){const c=this._moveFromSan(a.move,t);if(c==null)throw new Error(`Invalid move in PGN: ${a.move}`);this._makeMove(c),this._incPositionCount()}a.comment!==void 0&&(this._comments[this.fen()]=a.comment),a=a.variations[0]}const l=s.result;l&&Object.keys(this._header).length&&this._header.Result!==l&&this.setHeader("Result",l)}_moveToSan(e,t){let n="";if(e.flags&Qe.KSIDE_CASTLE)n="O-O";else if(e.flags&Qe.QSIDE_CASTLE)n="O-O-O";else{if(e.flags&Qe.NULL_MOVE)return Fa;if(e.piece!==Xt){const s=b1(e,t);n+=e.piece.toUpperCase()+s}e.flags&(Qe.CAPTURE|Qe.EP_CAPTURE)&&(e.piece===Xt&&(n+=tn(e.from)[0]),n+="x"),n+=tn(e.to),e.promotion&&(n+="="+e.promotion.toUpperCase())}return this._makeMove(e),this.isCheck()&&(this.isCheckmate()?n+="#":n+="+"),this._undoMove(),n}_moveFromSan(e,t=!1){let n=ka(e);if(t||(n==="0-0"?n="O-O":n==="0-0-0"&&(n="O-O-O")),n==Fa)return{color:this._turn,from:0,to:0,piece:"k",flags:Qe.NULL_MOVE};let s=Hh(n),r=this._moves({legal:!0,piece:s});for(let d=0,u=r.length;d<u;d++)if(n===ka(this._moveToSan(r[d],r)))return r[d];if(t)return null;let o,a,l,c,f,h=!1;if(a=n.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),a?(o=a[1],l=a[2],c=a[3],f=a[4],l.length==1&&(h=!0)):(a=n.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),a&&(o=a[1],l=a[2],c=a[3],f=a[4],l.length==1&&(h=!0))),s=Hh(n),r=this._moves({legal:!0,piece:o||s}),!c)return null;for(let d=0,u=r.length;d<u;d++)if(l){if((!o||o.toLowerCase()==r[d].piece)&&$e[l]==r[d].from&&$e[c]==r[d].to&&(!f||f.toLowerCase()==r[d].promotion))return r[d];if(h){const p=tn(r[d].from);if((!o||o.toLowerCase()==r[d].piece)&&$e[c]==r[d].to&&(l==p[0]||l==p[1])&&(!f||f.toLowerCase()==r[d].promotion))return r[d]}}else if(n===ka(this._moveToSan(r[d],r)).replace("x",""))return r[d];return null}ascii(){let e=`   +------------------------+
`;for(let t=$e.a8;t<=$e.h1;t++){if(Sr(t)===0&&(e+=" "+"87654321"[es(t)]+" |"),this._board[t]){const n=this._board[t].type,r=this._board[t].color===mn?n.toUpperCase():n.toLowerCase();e+=" "+r+" "}else e+=" . ";t+1&136&&(e+=`|
`,t+=8)}return e+=`   +------------------------+
`,e+="     a  b  c  d  e  f  g  h",e}perft(e){const t=this._moves({legal:!1});let n=0;const s=this._turn;for(let r=0,o=t.length;r<o;r++)this._makeMove(t[r]),this._isKingAttacked(s)||(e-1>0?n+=this.perft(e-1):n++),this._undoMove();return n}setTurn(e){return this._turn==e?!1:(this.move("--"),!0)}turn(){return this._turn}board(){const e=[];let t=[];for(let n=$e.a8;n<=$e.h1;n++)this._board[n]==null?t.push(null):t.push({square:tn(n),type:this._board[n].type,color:this._board[n].color}),n+1&136&&(e.push(t),t=[],n+=8);return e}squareColor(e){if(e in $e){const t=$e[e];return(es(t)+Sr(t))%2===0?"light":"dark"}return null}history({verbose:e=!1}={}){const t=[],n=[];for(;this._history.length>0;)t.push(this._undoMove());for(;;){const s=t.pop();if(!s)break;e?n.push(new vo(this,s)):n.push(this._moveToSan(s,this._moves())),this._makeMove(s)}return n}_getPositionCount(e){return this._positionCount.get(e)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(e){const t=this._positionCount.get(e)??0;t===1?this._positionCount.delete(e):this._positionCount.set(e,t-1)}_pruneComments(){const e=[],t={},n=s=>{s in this._comments&&(t[s]=this._comments[s])};for(;this._history.length>0;)e.push(this._undoMove());for(n(this.fen());;){const s=e.pop();if(!s)break;this._makeMove(s),n(this.fen())}this._comments=t}getComment(){return this._comments[this.fen()]}setComment(e){this._comments[this.fen()]=e.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){const e=this._comments[this.fen()];return delete this._comments[this.fen()],e}getComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>({fen:e,comment:this._comments[e]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>{const t=this._comments[e];return delete this._comments[e],{fen:e,comment:t}})}setCastlingRights(e,t){for(const s of[Kt,Di])t[s]!==void 0&&(t[s]?this._castling[e]|=xo[s]:this._castling[e]&=~xo[s]);this._updateCastlingRights();const n=this.getCastlingRights(e);return(t[Kt]===void 0||t[Kt]===n[Kt])&&(t[Di]===void 0||t[Di]===n[Di])}getCastlingRights(e){return{[Kt]:(this._castling[e]&xo[Kt])!==0,[Di]:(this._castling[e]&xo[Di])!==0}}moveNumber(){return this._moveNumber}}const Es="quiet-peak-game-v1";class rs{localPair=!1;chess=new uc;playerColor="w";difficulty="student";phase="human";theme="sunset";newGame(e,t,n=!1){this.localPair=n,this.chess.reset(),this.playerColor=e,this.difficulty=t,this.phase=this.isHumanTurn()?"human":"engine",this.save()}isHumanTurn(){return this.localPair||this.chess.turn()===this.playerColor}legalMoves(e){return this.chess.moves(e?{square:e,verbose:!0}:{verbose:!0})}move(e,t,n){try{return this.chess.move({from:e,to:t,promotion:n})}catch{return null}}moveUci(e){return this.move(e.slice(0,2),e.slice(2,4),e[4])}needsPromotion(e,t){return this.legalMoves(e).some(n=>n.to===t&&!!n.promotion)}undoDecision(){const e=this.chess.history({verbose:!0});if(!e.length)return 0;if(this.localPair)return this.chess.undo(),this.phase="human",this.save(),1;let t=0;return e.at(-1)?.color!==this.playerColor&&(this.chess.undo(),t+=1),this.chess.history({verbose:!0}).at(-1)?.color===this.playerColor&&(this.chess.undo(),t+=1),this.phase=this.isHumanTurn()?"human":"engine",this.save(),t}result(){return this.chess.isCheckmate()?{title:this.chess.turn()!==this.playerColor?"Перемога":"Поразка",reason:"Мат"}:this.chess.isStalemate()?{title:"Нічия",reason:"Пат"}:this.chess.isInsufficientMaterial()?{title:"Нічия",reason:"Недостатньо матеріалу"}:this.chess.isThreefoldRepetition()?{title:"Нічия",reason:"Триразове повторення позиції"}:this.chess.isDrawByFiftyMoves()?{title:"Нічия",reason:"Правило 50 ходів"}:null}save(){const e={version:1,playerColor:this.playerColor,difficulty:this.difficulty,moves:this.chess.history({verbose:!0}).map(t=>`${t.from}${t.to}${t.promotion??""}`),theme:this.theme};try{localStorage.setItem(this.localPair?Es+"-pair":Es,JSON.stringify(e))}catch{}}static hasSave(e=!1){try{return!!localStorage.getItem(e?Es+"-pair":Es)}catch{return!1}}load(e=!1){try{const t=JSON.parse(localStorage.getItem(e?Es+"-pair":Es)??"");if(t.version!==1||!Array.isArray(t.moves))return!1;this.chess.reset();for(const n of t.moves)if(!this.moveUci(n))throw new Error("invalid saved move");return this.localPair=e,this.playerColor=t.playerColor,this.difficulty=t.difficulty,this.theme=t.theme??"sunset",this.phase=this.result()?"finished":this.isHumanTurn()?"human":"engine",!0}catch{return!1}}}function E1(i){const e='700 62px "Inter Variable", sans-serif',t=document.fonts.load(e,"ABCDEFGH12345678");for(let n=0;n<4;n++){const s=document.createElement("canvas");s.width=2048,s.height=128;const r=s.getContext("2d"),o=r.createLinearGradient(0,0,0,128);for(const[d,u]of[[0,"#3b1b16"],[.11,"#aa6541"],[.42,"#79422a"],[.8,"#5d301e"],[1,"#371d17"]])o.addColorStop(d,u);r.fillStyle=o,r.fillRect(0,0,2048,128);for(let d=0;d<100;d++){r.strokeStyle=d%3?"#3a160d48":"#f4af6c33",r.lineWidth=.6+1.3*(d%5)/5,r.beginPath();for(let u=0;u<=2048;u+=4){const p=d*1.35+6*Math.sin(u*.006+n+d*.024)+2*Math.cos(u*.018+d*.07);r.lineTo(u,p)}r.stroke()}const a=new Nu(s);a.colorSpace=Sn,a.anisotropy=4;const l=()=>{r.font=e,r.textAlign="center",r.textBaseline="middle",r.fillStyle="#ffe2a2";const d=["ABCDEFGH","12345678","HGFEDCBA","87654321"][n];for(let u=0;u<8;u++)r.fillText(d[u],1024+(u-3.5)*2048/9.25,65);a.needsUpdate=!0};t.then(l,l);const c=new qt;c.setAttribute("position",new rt([-4.18,0,4.18,4.18,0,4.18,4.625,0,4.625,-4.625,0,4.625],3)),c.setAttribute("uv",new rt([.048,1,.952,1,1,0,0,0],2)),c.setIndex([0,2,1,0,3,2]),c.computeVertexNormals();const f=J(i,c,new gn({map:a,roughness:.55}),0,-.008);f.rotation.y=n*Math.PI/2;const h=J(i,ut([[-4.62,-.09],[4.62,-.09],[4.62,-.028],[4.57,0],[-4.57,0],[-4.62,-.028]],.04,.008),We(10049588));h.rotation.y=n*Math.PI/2,h.translateZ(4.62),h.position.y=-.018}}function w1(i,e,t){const n=(I,D=0)=>new gn({color:I,metalness:D,roughness:.48}),s=n(8406576),r=n(4728617),o=n(16760661,.28),a=n(5466494,.26),l=n(1186089),c=n(10039107),f=(I,D,H,$)=>{const V=new Pt;return V.position.set(D,H,$),I.add(V),V};function h(I,D,H,$,V,j){const q=new nt(D,H);return q.position.set($,V,j),q.castShadow=q.receiveShadow=!0,I.add(q),q}const d=(I,D,H,$,V,j,q,ee)=>h(I,new Zt(j,q,ee),D,H,$,V),u=f(i,0,.37,0);d(u,r,0,-.14,0,4.9,.21,3.8),d(u,o,0,-.06,0,4.94,.035,3.84),d(u,s,0,-.02,0,4.98,.04,3.88),d(u,c,1,.008,.23,1.96,.016,3.28);for(const I of[.09,1.91])d(u,o,I,.019,.23,.028,.008,3.28);const p=f(u,-1.13,0,-.57);d(p,r,0,.36,0,1.94,.72,1.2),d(p,s,0,.37,.605,1.68,.46,.045),d(p,o,0,.7,0,2.06,.044,1.27),d(p,s,0,.77,0,2.1,.1,1.3);for(const I of[-.9,.9])d(p,o,I,.36,.61,.038,.64,.04);h(p,new Ut(.2),o,0,.37,.66).scale.z=.45,e.position.set(-.34,.82,-.08),e.rotation.y=.48,p.add(e);const v=h(p,new $n(.24,.26,.09,12),r,.58,.865,.32);v.receiveShadow=!0;const g=f(p,-.1,1.115,.32);h(g,new an(.106),n(16772297),0,0,0),d(g,s,.33,0,0,.68,.078,.082),h(g,new $n(.14,.14,.41,10),r,.68,0,0);for(const I of[-.13,.13])h(g,new $n(.146,.146,.043,10),o,.68,I,0);const m=f(u,1,.016,.27);m.add(t);const _=f(t,0,.735,.155),S=new on({color:16774362}),x=[-1,1].map(I=>(h(_,new bn(.081,12,8),S,.082*I,0,0),h(_,new bn(.038,8,6),l,.082*I,0,.064))),w=new Xo(16766618,3.2,3.5);w.position.set(-.38,1.56,1.45),m.add(w);const b=f(m,0,6.6,0);b.name="cage";for(const I of[-.75,.75]){for(const D of[-.75,.75]){d(b,a,I,.93,D,.087,1.86,.087);for(const H of[.12,1.76])d(b,o,I,H,D,.112,.12,.112)}for(const D of[.055,1.84])d(b,a,I,D,0,.11,.11,1.5),d(b,a,0,D,I,1.6,.11,.11);for(const D of[-.45,-.15,.15,.45])d(b,a,I,.93,D,.048,1.8,.048)}for(const I of[-.45,-.15,.15,.45])d(b,a,I,.93,-.75,.046,1.8,.046),d(b,a,I,1.84,0,.046,.054,1.5);const M=f(b,-.717,0,.81);M.name="gate";for(const I of[0,.28,.52,.92,1.17,1.43])d(M,a,I,.94,0,.046,1.65,.05);for(const I of[.15,1.74])d(M,a,.715,I,0,1.48,.078,.085);for(const I of[.32,1.53])h(M,new $n(.064,.064,.19,8),o,0,I,0);const y=f(b,.66,.82,.92);y.name="lock";const A=h(y,new Dn(.098,.028,6,14),a,0,.115,0);d(y,o,0,0,0,.33,.28,.14),d(y,l,0,-.015,.075,.04,.092,.012),h(y,new bn(.044,8,6),l,0,.026,.076);const C=Array.from({length:16},(I,D)=>h(m,new Ut(.062),D%2?o:S,0,0,0)),P=tt.smoothstep,N=(I,D,H)=>Math.sin(Math.PI*P(I,D,H));return I=>{g.rotation.z=.18+.88*P(I,.01,.15)-1.06*P(I,.15,.22)+.19*N(I,.22,.29),e.rotation.z=-.12*N(I,.14,.27);const D=tt.clamp((I-.285)/.165,0,1),H=.148*N(I,.45,.515)+.042*N(I,.515,.55);b.visible=I>.285,b.position.y=6.6*(1-D*D)+H;const $=P(I,.54,.675),V=P(I,.675,.73);t.position.z=.345*$-.435*V+.09*P(I,.76,.84),t.position.y=.095*N(I,.22,.32)+.064*N(I,.56,.67)+.085*N(I,.685,.8),t.rotation.y=-.88+.9*P(I,.19,.33)+.22*N(I,.49,.59),t.rotation.x=-.19*N(I,.24,.45)+.18*N(I,.54,.68)-.28*N(I,.68,.8)+.24*P(I,.84,.96),t.rotation.z=.12*N(I,.45,.5)-.095*N(I,.5,.56),_.scale.y=1+.38*N(I,.28,.45)-.94*N(I,.435,.5)-.9*N(I,.705,.766)-.37*P(I,.86,.96),_.rotation.x=-t.rotation.x-.17;for(const j of x)j.position.y=.04*N(I,.24,.46)-.012*P(I,.8,.93),j.position.x=Math.sign(j.position.x)*.082+.032*N(I,.74,.92);M.rotation.y=-1.78*(1-P(I,.635,.72))-.085*N(I,.72,.765),y.visible=I>=.755,y.position.y=.82+.48*(1-P(I,.755,.825)),y.scale.setScalar(P(I,.755,.81)+.13*N(I,.81,.86)),A.position.y=.115+.1*(1-P(I,.82,.85)),y.rotation.z=.18*N(I,.85,.89)-.07*N(I,.89,.93),C.forEach((j,q)=>{const ee=P(I,.45,.59),se=q*Math.PI/8,Pe=.78/Math.max(Math.abs(Math.cos(se)),Math.abs(Math.sin(se)))+.49*ee;j.position.set(Math.cos(se)*Pe,.06+(.23+.09*(q%3))*Math.sin(ee*Math.PI),Math.sin(se)*Pe),j.scale.setScalar(Math.sin(Math.PI*ee)),j.visible=ee>0&&ee<1})}}function Vh(i){const e=new Pt,t=new Pt;e.add(t);const n=1518416,s=3440081,r=16760907,o=15970432,a=1120293;function l(u,p,v,g,m,_){const S=new nt(p,new gn({color:v,flatShading:!0}));return S.position.set(g,m,_),S.castShadow=!0,u.add(S),S}function c(u,p,v,g,m,_,S,x){return l(u,new Zt(v,g,m),p,_,S,x)}l(t,new $n(.195,.17,.36,8),s,0,.49,0),l(t,new $n(.182,.18,.07,8),a,0,.36,0),c(t,r,.085,.05,.03,0,.36,.176),c(t,n,.052,.21,.03,0,.53,.18),l(t,new Ut(.055),r,.103,.58,.161),l(t,new an(.218),o,0,.83,0),c(t,a,.355,.072,.062,0,.86,.161),c(t,a,.125,.027,.04,0,.764,.188),l(t,new $n(.247,.197,.133,10),n,0,1.027,0),c(t,n,.36,.038,.21,0,.957,.15),l(t,new Ut(.053),r,0,1.03,.22);const f=l(t,new bn(.062,8,5),16777215,0,1.11,0),h=[-1,1].map(u=>{const p=new Pt,v=new Pt;return e.add(p),t.add(v),p.position.set(u*.09,.33,0),v.position.set(u*.2,.61,0),c(p,n,.124,.24,.14,0,-.119,0),c(p,a,.14,.095,.217,0,-.28,.032),c(v,s,.11,.235,.12,0,-.102,0),l(v,new an(.075),o,0,-.246,0),{leg:p,arm:v,side:u}});function d(u,p,v,g){t.position.y=.045*Math.abs(Math.sin(u))*p-.07*Math.sin(v*Math.PI),t.rotation.z=.065*Math.sin(u)*p,t.rotation.x=.16*p,f.material.emissive.setHex(i<0?2128639:16721221),f.material.emissiveIntensity=g*2,f.material.color.setHex(i<0?3308287:14891088);for(const{leg:m,arm:_,side:S}of h){const x=Math.sin(u)*S*p;m.rotation.x=x*.79;const w=S===-i?v:0;_.rotation.x=-x*.83*(1-w),_.rotation.z=S*(.14+w*1.52)}}return{root:e,pose:d,sign:i}}function Wh(i){const e=document.createElement("canvas"),t=e.width=4096,n=e.height=1024,s=e.getContext("2d"),r=s.createLinearGradient(0,0,0,380);r.addColorStop(0,i?"#192847":"#779bb4"),r.addColorStop(.33,i?"#805f87":"#ffb688"),r.addColorStop(.56,i?"#bd8b95":"#ffdfb4"),r.addColorStop(1,i?"#566487":"#adbdcb"),s.fillStyle=r,s.fillRect(0,0,t,n);function o(c,...f){s.beginPath(),s.moveTo(f[0],f[1]);for(let h=2;h<f.length;h+=2)s.lineTo(f[h],f[h+1]);s.closePath(),s.fillStyle=c,s.fill()}(i?[["#976e89","#635879"],["#645779","#38466b"],["#425777","#203755"],["#29425a","#132941"]]:[["#e3ac98","#a48692"],["#c28f83","#766f86"],["#848597","#465e76"],["#536f78","#2b495c"]]).forEach(([c,f],h)=>{const d=26-4*h,u=t/d,p=365+h*92;for(let g=-2;g<=d+1;g++){const m=(g+d)%d,_=(g+.18*Math.sin(m*4.8))*u,S=179+h*90+58*Math.sin(m*2.7+h)+29*Math.cos(m*5.7),x=_+u*(.46+.22*Math.cos(m*3.71));o(f,_-u*.72,p,x,S,_+u*1.65,p),o(c,_-u*.72,p,x,S,_+u*.25,S+65,_+u*.43,S+88,_-u*.12,p),o(c,x,S,_+u*.9,S+(p-S)*.4,_+u*.61,S+43),h<2&&S<210&&o(i?"#c5a4b8":"#ffe5cf",x,S,x+u*.22,S+(p-S)*.2,x+4,S+19,x-10,S+35,x-8,S+21,x-u*.32,S+(p-S)*.27)}const v=s.createLinearGradient(0,p-112,0,p);v.addColorStop(0,"transparent"),v.addColorStop(1,i?"#526188":"#b0c1c9"),s.fillStyle=v,s.fillRect(0,p-112,t,n)});for(let c=-1;c<=257;c++){const f=(c+256)%256,h=c*16,d=560+57*Math.sin(f*Math.PI/16)+28*Math.cos(f*Math.PI/8),u=35+65*Math.pow(Math.sin(f*2.12),4);for(let p=0;p<3;p++){const v=d-u+p*u*.23,g=u*(.1+.043*p);o(i?"#112638":"#223e4b",h,v,h-g,v+u*.58,h+g,v+u*.58)}s.fillRect(h-8,d-3,16,n)}const l=new Nu(e);return l.wrapS=Io,l.colorSpace=Sn,l}const Xh={type:"change"},dc={type:"start"},ud={type:"end"},Mo=new ec,qh=new jn,T1=Math.cos(70*tt.DEG2RAD),Yt=new U,Tn=2*Math.PI,Tt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ba=1e-6;class A1 extends ep{constructor(e,t=null){super(e,t),this.state=Tt.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Fi.ROTATE,MIDDLE:Fi.DOLLY,RIGHT:Fi.PAN},this.touches={ONE:Ts.ROTATE,TWO:Ts.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new zn,this._lastTargetPosition=new U,this._quat=new zn().setFromUnitVectors(e.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Go,this._sphericalDelta=new Go,this._scale=1,this._panOffset=new U,this._rotateStart=new ue,this._rotateEnd=new ue,this._rotateDelta=new ue,this._panStart=new ue,this._panEnd=new ue,this._panDelta=new ue,this._dollyStart=new ue,this._dollyEnd=new ue,this._dollyDelta=new ue,this._dollyDirection=new U,this._mouse=new ue,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=R1.bind(this),this._onPointerDown=C1.bind(this),this._onPointerUp=P1.bind(this),this._onContextMenu=F1.bind(this),this._onMouseWheel=I1.bind(this),this._onKeyDown=N1.bind(this),this._onTouchStart=U1.bind(this),this._onTouchMove=O1.bind(this),this._onMouseDown=L1.bind(this),this._onMouseMove=D1.bind(this),this._interceptControlDown=k1.bind(this),this._interceptControlUp=B1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Tt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Xh),this.update(),this.state=Tt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;Yt.copy(t).sub(this.target),Yt.applyQuaternion(this._quat),this._spherical.setFromVector3(Yt),this.autoRotate&&this.state===Tt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Tn:n>Math.PI&&(n-=Tn),s<-Math.PI?s+=Tn:s>Math.PI&&(s-=Tn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Yt.setFromSpherical(this._spherical),Yt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Yt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Yt.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new U(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new U(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Yt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Mo.origin.copy(this.object.position),Mo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Mo.direction))<T1?this.object.lookAt(this.target):(qh.setFromNormalAndCoplanarPoint(this.object.up,this.target),Mo.intersectPlane(qh,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ba||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ba||this._lastTargetPosition.distanceToSquared(this.target)>Ba?(this.dispatchEvent(Xh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Tn/60*this.autoRotateSpeed*e:Tn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Yt.setFromMatrixColumn(t,0),Yt.multiplyScalar(-e),this._panOffset.add(Yt)}_panUp(e,t){this.screenSpacePanning===!0?Yt.setFromMatrixColumn(t,1):(Yt.setFromMatrixColumn(t,0),Yt.crossVectors(this.object.up,Yt)),Yt.multiplyScalar(e),this._panOffset.add(Yt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Yt.copy(s).sub(this.target);let r=Yt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Tn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Tn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Tn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Tn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ue,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function C1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function R1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function P1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ud),this.state=Tt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function L1(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Fi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Tt.DOLLY;break;case Fi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Tt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Tt.ROTATE}break;case Fi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Tt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Tt.PAN}break;default:this.state=Tt.NONE}this.state!==Tt.NONE&&this.dispatchEvent(dc)}function D1(i){switch(this.state){case Tt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Tt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Tt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function I1(i){this.enabled===!1||this.enableZoom===!1||this.state!==Tt.NONE||(i.preventDefault(),this.dispatchEvent(dc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(ud))}function N1(i){this.enabled!==!1&&this._handleKeyDown(i)}function U1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ts.ROTATE:if(this.enableRotate===!1){this.state=Tt.NONE;break}this._handleTouchStartRotate(i),this.state=Tt.TOUCH_ROTATE;break;case Ts.PAN:if(this.enablePan===!1){this.state=Tt.NONE;break}this._handleTouchStartPan(i),this.state=Tt.TOUCH_PAN;break;default:this.state=Tt.NONE}break;case 2:switch(this.touches.TWO){case Ts.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Tt.TOUCH_DOLLY_PAN;break;case Ts.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Tt.TOUCH_DOLLY_ROTATE;break;default:this.state=Tt.NONE}break;default:this.state=Tt.NONE}this.state!==Tt.NONE&&this.dispatchEvent(dc)}function O1(i){switch(this._trackPointer(i),this.state){case Tt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Tt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Tt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Tt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Tt.NONE}}function F1(i){this.enabled!==!1&&i.preventDefault()}function k1(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function B1(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function St(i,e=0,t=0,n=0){const s=new Pt;return s.position.set(e,t,n),i.add(s),s}function os(i,e=.42){return Array.from({length:2*i},(t,n)=>{const s=n*Math.PI/i,r=n%2?e:1;return[r*Math.sin(s),r*Math.cos(s)]})}function z1(i,e){const t=St(i,.197,.321,.217);t.name="shield",t.rotation.set(-.12,.51,-.09);const n=We(e?14721354:11980799,.45),s=We(e?615775:4794726,.17),r=We(e?6698012:1905964),o=We(e?16773073:16752472,.23),a=[[-.153,.104],[-.067,.126],[0,.16],[.067,.126],[.153,.104],[.15,-.011],[.125,-.086],[.083,-.126],[0,-.183],[-.083,-.126],[-.125,-.086],[-.15,-.011]];J(t,ut(a,.036,.006),r),J(t,ut(a,.014,.006),n,0,0,.022),J(t,ut(a,.009,.002),s,0,0,.035).scale.set(.873,.877,1),J(t,ut(os(4,.4),.09,.025),n,0,0,.045).scale.set(.071,.098,.067),J(t,new Ut(.034),o,0,0,.054).scale.set(.84,1.3,.52);for(const l of[-1,1]){for(const[f,h]of[[.119,.081],[.087,-.073]])J(t,new an(.012),n,l*f,h,.043);const c=J(t,ut([[0,-.14],[.085,-.075],[0,-.112]],.004,.001),o,0,0,.042);c.scale.x=l}Vi(t,r,.017,[-.072,0,-.03],[0,0,-.09],[.072,0,-.03])}function G1(i,e){const t=We(e?9318957:13207096),n=We(e?12089123:10472925,.55),s=We(1513256),r=St(i,0,.42,.165);r.name="lanyard";for(const c of[-1,1])Vi(r,t,.009,[c*.154,.11,-.16],[c*.14,.06,-.045],[c*.077,-.02,.022],[0,-.074,.042]);const o=St(r,0,-.096,.051);o.name="whistle",o.rotation.x=.48;const a=J(o,Ht([[0,-.055],[.042,-.055],[.046,-.044],[.046,.044],[.042,.055],[0,.055]],12),n);a.rotation.z=Math.PI/2;for(const c of[-1,1])J(o,new Dn(.031,.006,5,12),s,c*.057,0,0).rotation.y=Math.PI/2;const l=J(o,ut([[-.036,0],[.036,0],[.025,.095],[-.025,.095]],.033,.004),n,0,.022,0);l.rotation.x=-.72,J(o,new Zt(.046,.016,.026),s,0,.052,-.013).rotation.x=-.72,J(o,new Dn(.019,.006,5,10),n,0,0,.051)}function H1(i,e){const t=St(i),n=We(e?12013603:14653762,.36),s=We(16773075),r=We(10693158);for(const o of[-1,1]){const a=St(t,o*.223,.739,.04);a.rotation.y=o*Math.PI/2,J(a,ft([[-.027,.073,.059,0],[.053,.089,.092,.057],[.115,.071,.074,.142],[.187,.048,.045,.204],[.283,.017,.023,.228],[.353,0,0,.22]],9),s),J(a,ft([[-.044,.088,.08,0],[.017,.104,.116,.023],[.061,.091,.088,.064]],9),n);const l=J(t,ut([[0,0],[.105,.074],[.256,.036],[.205,-.002],[.231,-.053],[.103,.012]],.019,.005),r,-.18,.645,-.04);l.rotation.y=o*.78+Math.PI,l.position.z=o*.072}return J(t,Ht([[.295,.616],[.312,.636],[.316,.68],[.306,.703]],20),r),J(t,new Dn(.072,.014,7,18),n,0,.356,.24),t}function $h(i,e){const t=We(e?7550507:1840944),n=We(1446950),s=We(e?16365392:10406379,.35),r=[-1,1].map(o=>{const a=St(i);return J(a,ft([[.002,.049,.097,.032],[.019,.056,.104,.032],[.032,.053,.101,.031]],9),n),J(a,ft([[.029,.056,.103,.033],[.066,.054,.094,.035],[.089,.046,.048,0],[.17,.047,.05,0],[.202,.039,.037,0],[.21,0,0,0]],9),t),J(a,ft([[.103,.049,.052,0],[.114,.052,.054,0],[.122,.048,.052,0]],9),s),J(a,new Ut(.025),s,0,.079,.062).scale.z=.58,{side:o,foot:a}});return(o,a,l,c,f,h,d=0)=>{for(const{side:u,foot:p}of r){const v=(c+(u>0?1:0))%2/2,g=v>.5?Math.sin((v-.5)*Math.PI*2):0,m=f*(v<.5?.5-2*v:tt.smoothstep(v,.5,1)-.5);p.visible=o>.006,p.scale.setScalar(o),p.rotation.set(g*(.56-2.7*(v-.66)),h,.088*u*g,"YXZ"),p.position.set(a+o*(m*Math.sin(h)+u*.115*Math.cos(h)),d+.096*g*o,l+o*(m*Math.cos(h)-u*.115*Math.sin(h)))}return o*(.135+.047*Math.abs(Math.sin(c*Math.PI)))}}const V1={p:[.267,.45],r:[.346,.72],n:[.325,.33],b:[.311,.78],q:[.36,.91],k:[.38,.99]},Ko={p:.83,r:.916,n:1.199,b:1.289,q:1.324,k:1.479};function Yh(i,e){const t=new Pt,n=e==="w";t.userData.color=e;const s=We(n?16772035:3425892),r=We(n?13272887:9289181,.38),o=We(n?7419928:1318972),a=We(n?1540727:12015955,.2),[l,c]=V1[i],f=[[0,0],[l*.91,0],[l,.04],[l,.093],[l*.86,.13],[l*.8,.151],[l*.76,.193],[l*.66,.206]],h=i==="r"?[[.21,.26],[.22,.55],[.29,.62],[.313,.69],[.313,.74],[.205,.74],[.205,.665],[0,.665]]:i==="n"?[[.214,.26],[.236,.29],[.21,c],[0,c]]:[[l*.54,.259],[l*.43,c*.71],[l*.48,c-.102],[l*.72,c-.044],[l*.74,c],[0,c]],d=i==="n"?St(t):t;i==="n"&&(d.name="plinth"),J(d,Ht([...f,...h]),s),J(d,Ht([[l*1.004,.05],[l*1.008,.076],[l,.082]]),r);const u=i==="r"?.306:l*.75;if(J(d,Ht([[u*.93,c-.047],[u*1.03,c-.03],[u*1.03,c-.011],[u*.94,c+.002]]),r),i==="p")z1(t,n),J(t,ft([[.421,.106,.106,0],[.52,.194,.194,0],[.64,.211,.211,0],[.74,.167,.167,0],[.81,.086,.086,0],[.83,0,0,0]],14),s);else if(i==="r"){for(let p=0;p<6;p++){const v=new Pt;t.add(v),v.rotation.y=p*Math.PI/3,J(v,ut([[-.103,0],[.103,0],[.092,.147],[.07,.171],[-.07,.171],[-.092,.147]],.106,.01),s,0,.735,.251),J(v,ut([[-.025,0],[0,.035],[.025,0],[0,-.035]],.01,.003),r,0,.82,.318)}J(t,Ht([[.209,.233],[.219,.284],[.218,.324]]),o)}else if(i==="n"){const p=St(t,0,.33,0);p.name="neck";const v=St(p,0,-.33,0);v.name="horse",J(v,ft([[.28,.21,.205,0],[.4,.205,.226,-.025],[.57,.157,.18,-.086],[.72,.126,.159,-.075],[.85,.137,.164,-.045],[.98,.12,.143,0],[1.047,.062,.105,0],[1.06,0,0,0]],12),s);const g=J(v,ft([[-.3,.105,.094,0],[-.263,.117,.11,0],[-.168,.097,.088,0],[.035,.152,.147,0],[.145,.144,.139,0],[.233,.086,.091,0],[.248,0,0,0]],12),s,0,.872,.13);g.rotation.x=-1.05;const m=J(g,ft([[-.412,0,0,.023],[-.406,.068,.052,.022],[-.378,.112,.094,.009],[-.336,.127,.106,0],[-.296,.115,.104,-.003],[-.256,.11,.1,0],[-.248,0,0,0]],14),We(n?14989452:5334409));m.name="muzzle";const _=J(v,ut([[.03,1.017],[-.103,1.075],[-.21,1],[-.187,.977],[-.292,.882],[-.247,.87],[-.343,.748],[-.297,.73],[-.378,.567],[-.331,.56],[-.35,.405],[-.236,.452],[-.18,.74]],.091),o);_.rotation.y=-Math.PI/2;for(const S of[-1,1]){J(v,ft([[.989,.061,.079,0],[1.076,.054,.072,-.009],[1.199,0,0,.037]],7),s,S*.088),Vi(v,r,.013,[S*.116,1.026,-.058],[S*.159,.86,.089],[S*.101,.725,.342]),J(v,new Ut(.034),a,S*.157,.847,.098);const x=J(m,new bn(.024,9,7),o,S*.063,-.375,.081);x.rotation.set(.68,.4*S,.27*S),x.scale.set(.76,1.1,.29)}J(g,Ht([[.116,-.246],[.116,-.207]],12),r)}else if(i==="b"){G1(t,n);const p=J(t,ut([[-.109,0],[-.182,.13],[-.139,.257],[-.012,.442],[.096,.311],[-.038,.141],[-.008,.113],[.128,.261],[.181,.14],[.109,0]],.174,.011),s,0,.766);p.rotation.y=.27,J(t,new Ut(.054),r,0,1.235)}else if(i==="q"){J(t,ft([[c-.04,.222,.222,0],[1.04,.264,.264,0],[1.12,.154,.154,0],[1.18,0,0,0]],16,.09),s);for(let p=0;p<8;p++){const v=new Pt;t.add(v),v.rotation.y=p*Math.PI/4;const g=J(v,ut([[-.075,0],[.075,0],[.084,.15],[0,.305],[-.084,.15]],.038,.008),r,0,.908,.209);g.rotation.x=.37,J(v,new an(.041),a,0,1.2,.322)}J(t,new an(.094),r,0,1.23)}else J(t,ft([[.946,.22,.22,0],[1.057,.267,.267,0],[1.135,.19,.19,0],[1.183,.08,.08,0],[1.2,0,0,0]],16,.08),s),J(t,ut([[-.055,0],[.055,0],[.04,.13],[.15,.12],[.15,.214],[.04,.204],[.05,.306],[-.05,.306],[-.04,.204],[-.15,.214],[-.15,.12],[-.04,.13]],.083),r,0,1.163),J(t,new Ut(.055),a,0,1.332,.058);return t.traverse(p=>{p instanceof nt&&(p.castShadow=!0)}),t.scale.setScalar(.92),t}function So(i,e){return Math.atan2(-i,-e)}const dd={p:[.637,.186],n:[.927,.157],b:[.596,.148],q:[.714,.158],k:[.765,.164],r:[.51,.207]},W1={p:.211,r:.218,b:.147,n:.152,q:.167,k:.178};function X1(i,e,t){const n=e==="n",s=St(i.getObjectByName("horse")??i);s.name="face";const[r,o]=dd[e];s.position.set(0,r,o);const a=new on({color:1445665}),l=new on({color:16775647}),c=new on({color:13236991}),f=new on({color:2520728}),h=i.userData.color==="b"?new on({color:12110820}):a,d=[-1,1].map(S=>{const x=new Pt;s.add(x),x.position.x=S*(n?.122:.073),x.rotation.y=S*(n?1.06:.18),x.rotation.x=-.16,n&&x.scale.setScalar(.81);const w=J(x,new bn(.072,10,7),l);w.scale.z=.72;const b=J(x,new bn(.037,9,6),a,0,0,.043),M=J(x,ut([[-.052,.005],[-.025,.018],[.022,.017],[.052,.008],[.046,-.006],[-.01,0],[-.045,-.008]],.009,.002),h,0,.092,n?.035:.055),y=J(x,new Dn(.051,.011,7,16,Math.PI),h,0,0,.049);y.scale.set(1,.51,1);const A=J(b,new bn(.012,6,5),c,-.011,.012,.033),C=J(b,new Ds(.021,.032,14),f,0,0,.031),P=J(x,new bn(.012,6,5),c,S*.026,-.058,.031);return P.scale.set(1.37,.54,.67),{eye:w,iris:b,brow:M,lid:y,shine:A,color:C,tear:P,s:S}}),u=new Pt;s.add(u),u.position.set(0,n?-.253:-.094,n?.339:.037),n&&(u.rotation.x=.32);const p=J(u,new Dn(.051,.012,5,12,Math.PI),a),v=J(u,new Ds(.012,.036,10),a),g=J(u,new Bo(.046,14),a),m=J(u,new Ds(.044,.051,14),new on({color:13737090}),0,0,.002),_=J(u,new Bo(.022,10),new on({color:11818584}),0,-.021,.003);return _.scale.set(1.15,.42,1),s.traverse(S=>{S instanceof nt&&(S.castShadow=!1)}),(S,x)=>{const w=S+t*3.71,b=Math.pow(Math.max(0,Math.cos(w*1.72)),220),M=x==="check"||x==="shock",y=x==="happy"||x==="wink",A=x==="awe",C=A||M||x==="wonder"||x==="down";for(const{eye:P,iris:N,brow:I,lid:D,shine:H,color:$,tear:V,s:j}of d){const q=x==="sleep"||x==="brace"||x==="wink"&&j===1,ee=A?1.19+.04*Math.sin(w*6):q?0:x==="wink"?1:Math.max(0,(C?1.22:y?.84:1)-b);D.visible=ee<.24,D.rotation.z=x==="sleep"?Math.PI:x==="brace"?j*.31:0,P.visible=N.visible=!D.visible,P.scale.y=ee,N.scale.y=ee,N.position.x=A?-.01*j:n?-j*.018:.014*Math.sin(w*2.35),N.position.y=A?.039+.002*Math.sin(w*18):q?0:x==="down"?-.023:C?.022:0,H.visible=$.visible=V.visible=A,I.rotation.z=j*(A?-.32:M?-.47:x==="alert"||x==="brace"?.38:.05*Math.sin(w)),I.position.y=A?.119+.003*Math.cos(w*16):C?.115:q?.067:.093}p.visible=!C,p.rotation.z=x==="brace"||x==="sleep"?0:Math.PI,p.scale.y=y?.85:.29,v.visible=C&&!A,v.scale.setScalar(M?1:.64),g.visible=m.visible=_.visible=A,g.scale.set(1.37,.79+.09*Math.sin(w*7),1),m.scale.copy(g.scale),u.position.y=(n?-.253:-.094)-(A?.013:0)}}const za=tt.smoothstep,Kh=Math.PI*2,gi=.323,Li=.308,Zh=.27;function fd(i,e){const t=i.getObjectByName("plinth"),n=i.getObjectByName("neck"),s=St(i,0,.32,0),r=St(s,0,-.32,0),o=We(e?16772035:3425892),a=We(e?7419928:1054771),l=We(e?13337405:10337766,.35),c=We(e?548958:7938866),f=We(2629689),h=J(r,ft([[-.49,0,0,0],[-.441,.14,.151,0],[-.347,.2,.208,0],[-.245,.19,.196,.013],[-.075,.174,.165,.027],[.09,.212,.211,.014],[.222,.211,.22,0],[.315,.153,.165,0],[.373,0,0,0]],12),o,0,.341,-.17);h.rotation.x=Math.PI/2;for(const v of[-1,1]){const g=J(r,ut([[-.17,.102],[-.082,.15],[.153,.086],[.129,-.093],[.078,-.14],[-.112,-.135]],.016,.005),c,v*.18,.41,-.285);g.rotation.y=v*Math.PI/2,J(r,new Ut(.052),l,v*.2,.36,-.271).scale.x=.36,Vi(r,l,.013,[v*.194,.474,-.133],[v*.204,.302,-.161],[v*.203,.285,-.39],[v*.198,.425,-.458])}J(r,ft([[.48,.166,.19,-.292],[.545,.154,.174,-.309],[.614,.112,.156,-.31],[.626,0,0,-.31]],10),a);const d=St(r,0,.425,-.558);J(d,ft([[0,0,0,0],[.025,.052,.059,.095],[.083,.076,.088,.183],[.146,.093,.092,.259],[.266,.072,.062,.328],[.319,.042,.049,.39],[.335,0,0,.491]],9,.13),a);for(const v of[-1,1]){const g=J(d,ft([[.02,.024,.044,.089],[.093,.052,.072,.19],[.17,.048,.057,.304],[.229,.027,.049,.414],[.241,0,0,.505]],7),a,.047*v);g.rotation.z=.108*v}d.rotation.x=-2.83;const u=Array.from({length:4},(v,g)=>{const m=g<2,_=g%2?1:-1,S=St(r,_*.116,.326,m?.043:-.489),x=St(S,0,-gi,0),w=St(x,0,-Li,0);return J(S,ft([[-gi-.016,.046,.048,0],[-.261,.055,.061,.003],[-.142,.075,.088,m?-.019:.018],[-.032,.094,.132,0],[.097,.071,.089,0],[.131,0,0,0]],8),o),J(x,ft([[-Li-.01,.036,.044,0],[-.208,.037,.04,-.015],[-.08,.04,.05,-.015],[.01,.058,.068,0],[.051,0,0,0]],8),o),J(x,ft([[-.269,.042,.049,-.003],[-.238,.043,.049,-.009]],8),l),J(w,ft([[-.07,0,0,.024],[-.069,.059,.084,.024],[-.047,.06,.082,.026],[.008,.044,.052,0],[.02,0,0,0]],8),f),{hip:S,knee:x,ankle:w,front:m,phase:[0,.13,.56,.67][g]}});function p(v,g,m,_=.174){const S=za(v,0,1);t.scale.setScalar(Math.max(.001,1-za(v,.02,.78))),t.visible=v<.78,s.visible=v>.01,s.scale.setScalar(Math.max(.001,S));const x=Math.sin(g*Kh);n.rotation.x=S*(.118*x*(1-m)-.21*m),d.rotation.x=-3.13+.14*x+.319*m,d.rotation.z=.24*Math.sin(g*Kh-.3);const w=(.027+.027*x)*(1-m);for(const{hip:b,knee:M,ankle:y,front:A,phase:C}of u){const P=((g+C)%1+1)%1,N=.42,I=Math.max(0,(P-N)/(1-N)),D=_*(P<N?1-2*P/N:-1+2*za(I,0,1)),H=tt.lerp(D,A?.25:-.244,m),$=(A?.16:.137)*Math.sin(Math.PI*I),V=.326+Zh-.069+w-tt.lerp($,.204,m),j=Math.min(gi+Li-.001,Math.hypot(V,H)),q=A?1:-1,ee=Math.atan2(H,V),se=Math.acos(tt.clamp((j*j+gi*gi-Li*Li)/(2*gi*j),-1,1)),Pe=Math.acos(tt.clamp((j*j-gi*gi-Li*Li)/(2*gi*Li),-1,1));b.rotation.x=-ee-q*se,M.rotation.x=q*Pe,y.rotation.x=-b.rotation.x-M.rotation.x+.41*(m+$)}return i.scale.y*S*(Zh+w)}return{pose:p,dispose(){ji(s),t.scale.setScalar(1),t.visible=!0,n.rotation.x=0}}}function Ni(i,e,t){return i+Math.atan2(Math.sin(e-i),Math.cos(e-i))*t}const ve=tt.smoothstep,An=tt.lerp,lt=(i,e,t)=>tt.clamp((i-e)/(t-e),0,1),Ft=(i,e,t)=>Math.sin(Math.PI*ve(i,e,t)),Bn=i=>4*i*(1-i),Yn=Math.PI*2;function vn(i){return new on({color:i,toneMapped:!1,side:Cn})}function Lo(i,e,t){const n=new Hi({uniforms:{tint:{value:new gt(e)},strength:{value:0}},transparent:!0,blending:Xa,depthWrite:!1,side:Cn,vertexShader:`varying vec2 v;
      void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;
      uniform vec3 tint;
      uniform float strength;
      void main(){
        float d=length(v);
        float a=pow(max(0.,1.-d),3.);
        gl_FragColor=vec4(tint,a*strength);
      }`}),s=J(i,new Cr(t*2,t*2),n);return s.castShadow=s.receiveShadow=!1,{mesh:s,shine(r){s.visible=r>.002,n.uniforms.strength.value=r}}}function Pr(i,e=16764498,t=14){const n=St(i),s=vn(e),r=vn(16774869),o=Array.from({length:t},(l,c)=>{const f=c%3===0?ut(os(5,.51),.21,.025):new Ut(1),h=J(n,f,c%3===1?r:s);h.castShadow=!1;const d=2.4*c;return{mesh:h,x:Math.cos(d),y:Math.sin(d),z:.4*Math.cos(c*13.4),speed:.45+.5*(c*17%11)/11}}),a=Lo(n,e,.85);return a.mesh.position.z=.06,(l,c,f,h,d=1)=>{n.position.set(c,f,h),n.visible=l>0&&l<1,n.scale.setScalar(d),a.shine(1-ve(l,0,.49)),o.forEach(({mesh:u,x:p,y:v,z:g,speed:m},_)=>{const S=(.11+l*(2-l))*m,x=.072*(1-l)*ve(l,0,.074);u.position.set(S*p,S*v-.41*l*l+S*.32,S*g),u.rotation.set(.34*l,l*1.1,_+l*3),_%3?u.scale.set(.36*x,x*(.7+1.3*(1-l)),x*.41):u.scale.setScalar(x)})}}function Si(i,e=10){const t=St(i),n=We(14005638),s=We(14994339),r=Array.from({length:e},(o,a)=>{const l=J(t,new Ar(1,0),a%2?n:s);return l.castShadow=!1,l});return(o,a,l,c=1)=>{t.visible=o>0&&o<1,t.position.set(a,.004,l),t.scale.setScalar(c),r.forEach((f,h)=>{const d=lt(o,h%4*.06,.82+h%3*.08),u=.16+(.37+.14*(h%3))*d*(2-d),p=Math.sin(d*Math.PI)*.084*(.75+h%3*.24);f.position.set(Math.cos(h*2.4)*u,p*.72+.11*d,Math.sin(h*2.4)*u),f.rotation.set(h,d,h-d),f.scale.set(1.3*p,p,p)})}}function pd(i,e){const t=St(i,0,.018,0),n=vn(e);n.transparent=!0,n.depthWrite=!1;for(let s=0;s<2;s++){const r=J(t,new Ds(.93-s*.17,1-s*.2,48),n);r.rotation.x=-Math.PI/2,r.castShadow=!1}return(s,r)=>{t.visible=s>0&&s<1,t.scale.setScalar(.14+r*s*(2-s)),n.opacity=.76*(1-s)}}function md(i,e,t,n,s){const r=lt(e,0,.68),o=lt(e,.68,1),a=e*(1.28-.28*e),l=i.userData.type,c=Ko[l],f={p:.277,r:.356,b:.32,n:.45,q:.39,k:.39}[l];i.scale.multiplyScalar(1-ve(e,.641,.99));const h=-Math.PI*(s*r+.5*o),d=.5*c*i.scale.x,u=d*Math.abs(Math.cos(h))+f*i.scale.x*Math.abs(Math.sin(h)),p=An(d,f*i.scale.x,r)+n*Bn(r),v=Math.max(p,u)+n*.26*Bn(o);i.position.set(a*t+d*Math.sin(h),v-d*Math.cos(h),.11*a),i.rotation.set(0,An(-.43,4.52,a),h,"ZXY"),i.visible=e<.99}function q1(i,e){const t=St(i),n=We(e?15310135:10381774,.44),s=We(e?9584147:2429753,.23),r=vn(e?16776417:15711487),o=vn(e?5636069:16733946),a=We(e?16773045:5773216,.18),l=We(e?16760411:2100807,.26);a.emissive.setHex(e?10386231:3737711),l.emissive.setHex(e?6437640:1638966);const c=[[0,0],[.117,.274],[.117,.98],[.164,1.067],[.119,1.185],[0,1.21]];for(const h of[-1,1]){const d=St(t);d.scale.x=h,J(d,ut(c,.047,.003),h>0?a:l),J(d,ut([[0,.04],[.108,.277],[.108,.984],[.128,1.018],[.129,.271]],.013,.002),r,0,0,.026),J(d,ut([[0,.189],[.039,.323],[.039,.823],[.074,.89],[.018,1],[0,.992]],.006,.002),s,0,0,.032);for(let u=0;u<3;u++){const p=J(d,ut([[.05,0],[.287,.05],[.542,.258],[.479,.081],[.276,-.051],[.1,-.108]],.065,.006),u===1?a:n,0,1.194-u*.057,.007+u*.008);p.scale.x=1-u*.178,p.rotation.z=-u*.147}}for(const h of[.46,.62,.78])J(t,ut([[0,-.061],[.022,0],[0,.061],[-.022,0]],.008,.001),r,0,h,.04);J(t,Ht([[0,1.18],[.086,1.214],[.057,1.301],[.049,1.53],[.069,1.55],[0,1.58]],10),s);for(let h=0;h<4;h++)J(t,new Dn(.051,.012,6,12),n,0,1.323+h*.059).rotation.x=1.42;return J(t,new Ut(.088),o,0,1.618).scale.y=1.32,J(t,ut(os(4,.59),.28,.022),n,0,1.14,.033).scale.set(.191,.245,.238),J(t,new Ut(.112),o,0,1.14,.113).scale.set(.81,1.39,.51),J(t,ut(os(4,.185),.014,.002),r,.081,1.21,.17).scale.set(.05,.13,.06),t}function $1(i,e){const t=St(i),n=We(e?16764267:6890162,.26),s=vn(e?16775109:14263807),r=vn(e?16756290:9320703);for(const o of[.385,.514,.557,.801]){const a=J(t,new Dn(o,o===.514?.028:.008,5,64),o===.514?n:s);a.castShadow=!1}for(let o=0;o<16;o++){const a=St(t);a.rotation.z=o*Yn/16;const l=J(a,ut([[0,.535],[-.054,.672],[0,.785],[.054,.672]],.015,.002),o%2?n:r);if(l.castShadow=!1,J(a,new Ut(.038),s,0,.673,.018).scale.set(.54,1.45,.64),o%2===0){const f=J(a,ut([[0,.767],[.038,.84],[0,1.058],[-.038,.84]],.014,.002),n);f.castShadow=!1}}return t}function Y1(i,e){const t=St(i),n=We(e?11874626:4527214,.06),s=We(e?16761182:13214719,.28),r=We(e?16773079:10381774,.12);for(const p of[n,s,r])p.side=Cn;const o=[0,.075,.137,.233,.43,.58,.74,.88,.92,.968,1],a=26,l=new ki(new Float32Array(o.length*(a+1)*3),3);l.setUsage(xf);const c=[[],[],[]];for(let p=1;p<o.length;p++)for(let v=0;v<a;v++){const g=v+p*(a+1),m=v===0||v===a-1||p===2||p===9?1:p===1||p===10?2:0;c[m].push(g-a-1,g,g+1,g-a-1,g+1,g-a)}const f=new qt;f.setAttribute("position",l),f.setIndex(c.flat());let h=0;for(const[p,v]of c.entries())f.addGroup(h,v.length,p),h+=v.length;const d=new nt(f,[n,s,r]);return d.frustumCulled=!1,d.castShadow=!0,d.receiveShadow=!0,t.add(d),J(t,new Ut(.052),s,0,.481,.21).scale.set(1,1.37,.65),J(t,new Ut(.032),vn(e?4582853:15569407),0,.481,.242),(p,v,g)=>{if(t.visible=g>.01,!!t.visible){t.position.copy(p.position),t.rotation.copy(p.rotation),t.scale.copy(p.scale);for(let m=0;m<=a;m++){const _=m/a;for(const[S,x]of o.entries()){const w=x*g,b=An(.39,1.117,w),M=b+_*(Yn-2*b),y=.029*Math.sin(7*Yn*_+.45*Math.sin(v*8)),A=w*w*(.72+.21*Math.sin(v*17-4*w+5*_)),C=.186+.243*w+y*(.28+w);l.setXYZ(m+S*(a+1),Math.sin(M)*C-.23*A,.53-.693*w+A*.116+.042*Math.sin(3*Yn*_-13*v)*w,C*Math.cos(M)-.301*A)}}l.needsUpdate=!0,f.computeVertexNormals()}}}function K1(i,e,t,n,s){const r=Ko[t.userData.type]*t.scale.y,o=q1(i,n),a=$1(i,n),l=Y1(i,n),c=n?16761952:7805951,f=n?16774869:14061823,h=Pr(i,f,29),d=pd(i,c),u=Lo(i,c,2.4),p=Lo(o,f,.87);p.mesh.position.set(0,1.14,.168);const v=Lo(i,f,2.5);v.mesh.position.set(0,.66,.3);const g=new Xo(c,0,4.2,1.6);i.add(g);const m=St(i,0,.012,0);m.rotation.x=-Math.PI/2;const _=vn(f),S=vn(c),x=vn(c);x.transparent=!0,x.depthWrite=!1;for(const y of[.44,.56,.59]){const A=J(m,new Dn(y,.008,5,44),_);A.castShadow=!1}for(let y=0;y<10;y++){const A=St(m);A.rotation.z=y*Yn/10,J(A,ut([[0,.64],[.027,.728],[0,.84],[-.027,.728]],.008,.001),S).castShadow=!1}const w=Array.from({length:11},(y,A)=>{const C=2.4*A,P=A%3?.046:.164,N=J(i,ut([[-P,0],[P,0],[.071,4.4],[-.071,4.4]],.002,0),x,Math.cos(C)*.52,.012,-.2-Math.abs(Math.sin(C))*.32);return N.castShadow=!1,N}),b=Array.from({length:38},(y,A)=>{const C=J(i,A%4?new Ut(.032):ut(os(4,.25),.014,.001),A%3?_:S);return C.castShadow=!1,C}),M=n?"choir":"abyss";return{duration:Gs.judgement,sample:.59,cues:[[.012,M],[.168,"beam"],[.306,"sigh"],[.435,"chime"],[.594,"draw"],[.637,"swing"],[.69,"thunder"],[.74,"clang"],[.844,"chime"]],pose(y){const A=ve(y,0,.23)*(1-ve(y,.704,.923)),C=ve(y,.131,.276)*(1-ve(y,.356,.526)),P=ve(y,.36,.549)*(1-ve(y,.745,.94)),N=lt(y,.613,.69),I=ve(y,.04,.235)*(1-ve(y,.758,.972)),D=Ft(y,.705,.806),H=lt(y,.705,1),$=ve(y,.865,1),V=Ft(y,.36,.613);e.position.set(-1.04*(1-$),.29*A+.036*A*Math.sin(y*Yn*3)+.135*Bn($),0),e.rotation.set(-.122*A+.173*D,.39+.21*A,.085*A-.188*D),l(e,y,A),e.userData.mood=y<.18?"alert":y<.48?"brace":y<.77?"alert":y<.816?"wink":"happy",t.userData.mood=y<.09?"idle":y<.18?"wonder":y<.69?"awe":"brace";const j=ve(y,.08,.28)*(1-ve(y,.646,.69)),q=lt(y,.69,.742),ee=2*(1.446-r)*.052/(.077*(r-.026)),se=ve(q,0,1)+ee*q*(1-q)*(1-q);t.rotation.set(-.174*j,-.4+.41*j,.016*Math.sin(y*112)*j),t.position.set(0,.033*j,0),t.scale.multiplyScalar(1-se),t.visible=y<.742,a.position.set(0,2.216+.12*V,-.24),a.rotation.set(-.36+.19*P,0,.46*y+1.06*N),a.scale.setScalar(ve(y,.297,.475)*(1-ve(y,.698,.844))),o.position.set(0,An(1.446+.213*V,r,N*N)-(r-.026)*se,-.009),o.rotation.y=.18-.57*V+.23*N,o.scale.setScalar(ve(y,.387,.553)*(1-ve(y,.797,.91))),o.visible=y>.387&&y<.91,m.rotation.z=y*1.65,m.scale.setScalar(I+.26*D),u.mesh.position.set(0,2.11,-.39),u.shine(P*.96),v.shine(D),p.shine(P),g.position.set(-.13,1.52+.58*P-.63*D,.39),g.intensity=I*(n?1.06:1.88)+D*4,x.opacity=(.062+.15*D)*I,w.forEach((fe,K)=>{fe.rotation.z=.074*Math.sin(K+y*2)*(1-N)}),b.forEach((fe,K)=>{const me=(y*.83+K*.67)%1,Re=K*2.39+y*2.38,Ne=.37+.069*(K%7)+H*1.64;fe.position.set(Math.sin(Re)*Ne,An(me*2.35,.2+H*(2.5+1.2*Math.sin(K)),ve(y,.703,.8)),Math.cos(Re)*Ne),fe.rotation.set(y*2+K,0,y*3+K);const Me=I*(.35+.66*Math.sin(Math.PI*me))*(K%4?1:.061);fe.scale.set(Me,Me*(1.7+H),Me)}),h(lt(y,.703,.9),0,.46,.16,1.65),d(lt(y,.708,.91),1.84);const Pe=.049*Math.sin(H*51)*D;return{x:An(-.48+.274*P+.47*$,0,C),y:An(.746+.808*P,s+.137,C)+Pe,width:An(2.62+.77*P,1.26,C),height:An(2.06+1.79*P,1.14,C),pan:-.19+.23*j+.28*P+.14*H,tilt:.268-.299*C-.15*P+.08*H}}}}function fc(i,e,t){const n=t==="king",s=t==="guard",r=St(i),o=St(r),a=St(r),l=St(r);r.name=s?"left-arm":"right-arm",o.name="shoulder",a.name="elbow",l.name=s?"left-hand":"right-hand",r.position.set((s?1:-1)*(n?.155:.127),n?.56:.35,n?.053:.046);const c=n?.329:s?.163:.249,f=n?.349:s?.171:.273,h=n?1:s?.69:.81,d=We(e?n?11021632:1398353:n?5384578:6431552),u=We(e?n?7345702:737599:n?3611485:4724013),p=We(e||n?16364624:12770559,.36),v=We(e?16773075:12900079),g=We(e?758910:10514905,.25);n&&(J(r,ft([[-.068,.068,.071,0],[-.016,.121,.121,0],[.033,.127,.123,0],[.077,.103,.105,0],[.095,.056,.076,0],[.099,0,0,0]],12),d),J(r,ft([[.019,.13,.129,0],[.032,.134,.131,0],[.044,.125,.124,0]],12),p),J(r,new Ut(.034),p,-.045,.012,.124).scale.set(.81,1.22,.43)),J(o,ft([[-.073,0,0,0],[-.05,.081,.081,0],[.027,.118,.118,0],[.09,.105,.105,0],[.13,.089,.089,0],[.142,.072,.072,0]],16,.135),d).scale.setScalar(h);const _=(P,N,I)=>{J(P,Ht([[I-.007,N-.011],[I,N-.006],[I,N+.006],[I-.006,N+.01]],12),p)};_(o,.12*h,.098*h),J(o,Ht([[.091*h,.085*h],[.076*h,c*.69],[.068*h,c]],12),u),J(a,new bn(.078*h,12,8),u),J(a,Ht([[.07*h,0],[.087*h,.05],[.076*h,f*.67],[.057*h,f]],12),d),J(a,Ht([[.075*h,f-.145*h],[.099*h,f-.134*h],[.091*h,f-.053*h],[.072*h,f-.025*h],[.058*h,f]],12),u);for(const[P,N]of[[.13,.102],[.05,.093]])_(a,f-P*h,N*h);n&&J(a,new Ut(.035),g,0,f-.09,.093),J(a,new bn(.062*h,10,7),v,0,f);const S=new U,x=new U,w=new U(0,1,0),b=new U,M=new zn,y=new zn,A=new U;function C(P,N=0){if(r.visible=P>.001,!r.visible)return;r.scale.setScalar(P),s||(M.copy(i.quaternion).invert(),l.position.sub(i.position).applyQuaternion(M).divide(i.scale),l.quaternion.premultiply(M)),S.subVectors(l.position,r.position);const I=tt.clamp(S.length(),.094,c+f-.003);S.normalize(),l.position.copy(S).multiplyScalar(I);const D=(I*I+c*c-f*f)/(2*I),H=Math.sqrt(Math.max(0,c*c-D*D));if(s?x.set(.87,-1,-.08):n?x.set(-.83,-1,-.14):x.set(-.74,-.16-1.11*N,-1.34+1.13*N),x.addScaledVector(S,-x.dot(S)).normalize(),a.position.copy(S).multiplyScalar(D).addScaledVector(x,H),o.quaternion.setFromUnitVectors(w,b.copy(a.position).normalize()),a.quaternion.setFromUnitVectors(w,b.subVectors(l.position,a.position).normalize()),n){A.copy(w).applyQuaternion(l.quaternion);const $=A.angleTo(b),V=Math.max(0,$-.51);if(V>0){const j=V*V/((V+.2)*$);y.setFromUnitVectors(A,b).slerp(Z1,1-j),l.quaternion.premultiply(y)}}}return{hand:l,silk:v,reach:C,dispose:()=>ji(r)}}const Z1=new zn;function J1(i,e){const t=i.getObjectByName("shield"),n=t.position.clone(),s=t.rotation.clone(),{hand:r,silk:o,reach:a,dispose:l}=fc(i,e,"guard");J(r,ft([[-.074,0,0,0],[-.059,.054,.047,0],[.04,.061,.055,0],[.065,.039,.037,0],[.071,0,0,0]],10),o),r.add(t),t.position.set(0,0,.089),t.rotation.set(0,0,0);const c=new U;return{pose(f,h,d){r.rotation.set(s.x+.198*f,s.y-.42*f+.084*h,s.z+.157*f-.096*d),r.position.copy(n),r.position.x+=.107*h-.092*f,r.position.y+=.157*f+.043*h-.037*d,r.position.z+=.161*f+.058*h,r.position.sub(c.copy(t.position).applyQuaternion(r.quaternion)),a(1)},dispose(){i.add(t),t.position.copy(n),t.rotation.copy(s),l()}}}function Q1(i,e){J(i,ft([[-.05,0,0,0],[-.022,.069,.056,0],[.043,.114,.068,0],[.105,.147,.069,0],[.156,.146,.058,0],[.19,.12,.038,0],[.2,0,0,0]],14),e);const t=[.15,.191,.205,.179].map((s,r)=>{const o=St(i,(r-1.5)*.069,.145,0),a=r===0?.035:.038,l=J(o,ft([[-.035,a*.7,a*.78,0],[.018,a*1.07,a*1.12,0],[s*.52,a,a,.009],[s*.78,a*.94,a*.95,.019],[s-.012,a*.76,a*.81,.026],[s+.003,a*.48,a*.49,.03],[s+.007,0,0,.03]],10),e);return l.scale.z=1.025,o}),n=St(i,.093,.055,.016);return n.name="right-thumb",J(n,ft([[-.038,.021,.022,0],[.022,.057,.058,.007],[.079,.042,.046,.017],[.121,.038,.038,.033],[.14,.026,.026,.044],[.149,0,0,.049]],10),e),s=>{t.forEach((r,o)=>{r.rotation.z=(1.5-o)*.134*(1-s),r.rotation.x=.021+(1.374-o*.178)*s}),n.rotation.z=-1.055+.48*s,n.rotation.x=.24+.69*s}}function j1(i,e){const t=J(i,ft([[-.104,0,0,0],[-.087,.059,.055,0],[-.057,.079,.075,0],[.049,.079,.074,0],[.085,.06,.053,0],[.096,0,0,0]],12),e,.046);t.rotation.z=-.074;for(let s=0;s<4;s++){const r=J(i,ft([[-.065,0,0,0],[-.052,.022,.025,0],[-.011,.025,.033,.005],[.026,.025,.03,0],[.054,.024,.024,-.027],[.069,.017,.02,-.054],[.071,0,0,-.074]],9),e,-.009,.067-s*.044,.057);r.rotation.z=Math.PI*.5-.053,r.scale.y=1-s*.045}const n=J(i,ft([[-.036,0,0,0],[.007,.036,.032,0],[.07,.032,.035,.01],[.104,.028,.026,.007],[.119,0,0,.004]],10),e,.079,.066,.059);n.name="right-thumb",n.rotation.z=1.98}const gd=i=>i==="shield"||i==="slap";function _d(i,e){const{x:t,z:n}=i.rotation,s=Math.hypot(Math.sin(t),Math.cos(t)*Math.sin(n));i.position.y=Math.max(i.position.y,.91*i.scale.y*e*s)}function ex({stage:i,actor:e,target:t,white:n,continues:s}){const r=J1(e,n),{hand:o,silk:a,reach:l,dispose:c}=fc(e,n,"pawn");j1(o,a);const f=We(n?10372636:4400711),h=We(n?16760403:11059950,.3),d=We(n?6300947:1972275);J(o,Ht([[0,-.139],[.053,-.122],[.047,-.075],[.04,.094],[.088,.416],[.104,.539],[.097,.589],[.054,.63],[0,.636]],10),f);for(const[_,S]of[[-.102,.051],[.087,.047],[.471,.102],[.565,.107]])J(o,Ht([[S-.007,_-.021],[S,_-.012],[S,_+.01],[S-.006,_+.016]],10),_>.44?h:d);const u=J(o,ut(os(4,.25),.01,.003),vn(16770723),0,.511,.11),p=Pr(i),v=Si(i),g=Si(i,6),m=Ko[t.userData.type]*t.scale.y;return{duration:Gs.shield,sample:.394,cues:[[.077,"step"],[.139,"clang"],[.293,"draw"],[.44,"swing"],[.529,"bonk"],[.644,"pop"],[.836,"step"],[.875,"step"],[.996,"step"]],pose(_){const S=ve(_,0,.147)*(1-ve(_,.218,.36)),x=ve(_,.217,.364)*(1-ve(_,.416,.504)),w=ve(_,.432,.552),b=Ft(_,.528,.646),M=ve(_,.405,.53)*(1-ve(_,.566,.713)),y=s?0:ve(_,.748,1),A=s?0:2*lt(_,.748,1),C=ve(_,.183,.309)*(1-ve(_,.667,.772)),P=lt(_,.637,.929),N=ve(_,.528,.582)*(1-ve(_,.604,.662)),I=Bn(lt(_,.36,.704))*(.178+.963*(m-.763));e.position.set((1.02+.071*x-.116*M)*(1-y),I+.022*S+.117*Math.abs(Math.sin(A*Math.PI)),0),e.rotation.set(-.072*x,-.37+.245*S+.161*x-.215*M,-.063*x+.065*M-.047*b),_d(e,.267),e.userData.mood=_<.157?"brace":_<.53?"alert":_<.667?"shock":"happy",r.pose(S,C,b);const D=ve(_,.205,.367)*(1-ve(_,.614,.733)),H=ve(_,.419,.516)*(1-ve(_,.548,.629)),$=ve(_,.458,.528)*(1-ve(_,.557,.614)),V=e.position.y+.301+.266*D;o.position.set(An(e.position.x-.375-.042*D+.043*x,.504,H)+.054*b,An(V,m-.096,$)-.121*N+.067*b,.109-.208*x-.058*H+.165*b),o.rotation.set(-.077*x,-.049,.294-.835*x+1.013*w-1.298*ve(_,.557,.63)+.254*ve(_,.645,.752)),l(C,ve(_,.486,.528)*(1-ve(_,.556,.617))),u.scale.setScalar(.061*Ft(_,.278,.44)),t.userData.mood=_<.176?"idle":_<.469?"awe":_<.64?"brace":"shock",t.scale.y*=1-.646*N,t.scale.x*=1+.34*N,t.rotation.x=-.14*Ft(_,.214,.505),!s&&_>=.637&&md(t,P,1.246,.795,1.5),p(lt(_,.529,.711),-.087,m,.18,.81),v(lt(_,.545,.748),0,0,.8),g(lt(_,.834,.955),1.02,0,.437);const j=s?0:ve(_,.557,.77)*(1-ve(_,.821,.985));return{x:-.5+.38*j+.5*y,y:.668+.122*x+.296*j+.526*I-.034*Ft(_,.537,.58),width:2.38+1.07*j,height:1.868+.79*j+.69*I,pan:.122-.246*w,tilt:.216+.081*b}},dispose(){r.dispose(),c()}}}function tx({stage:i,actor:e,target:t,white:n,face:s,continues:r}){const{hand:o,silk:a,reach:l,dispose:c}=fc(e,n,"king"),f=Q1(o,a),h=Pr(i,16759630,18),d=St(i),u=vn(16765532);for(let _=0;_<5;_++){const S=Yn*_/5;J(d,ut(os(5),.09,.009),u,.288*Math.cos(S),.046*Math.sin(2*S),.288*Math.sin(S)).scale.setScalar(.066)}const p=t.userData.type,v=Ko[p]*t.scale.y+.091,g=W1[p]*t.scale.x,m=g+(p==="n"?.263:.287);return{duration:Gs.slap,sample:.348,cues:[[.107,"draw"],[.297,"check"],[.438,"swing"],[.5,"slap"],[.607,"chime"],[.728,"fall"],[.99,"step"]],pose(_){const S=ve(_,.03,.184),x=Ft(_,.202,.481),w=ve(_,.441,.52),b=S*(1-ve(_,.728,.828)),M=lt(_,.509,.769),y=r?0:lt(_,.756,.905),A=r?0:ve(_,.804,1),C=ve(_,.396,.506)*(1-ve(_,.534,.692)),P=Ft(_,.5,.572);e.position.set((1.026+.058*x-.164*C)*(1-A),.127*Bn(A),0),e.rotation.set(-.09*Ft(_,0,.3),-.388+.264*x-.385*C,-.072*x+.126*C),_d(e,.38),e.userData.mood=_<.539?"alert":_<.606?"wink":"happy";const N=ve(_,.528,.707),I=Ft(_,.502,.626),D=ve(_,.409,.514)*(1-N),H=.394+.091*S+.185*x-.138*N,$=ve(_,.457,.566),V=.063*Ft(_,.403,.508);o.position.set(An(e.position.x-.456-.051*S+.084*N,m,D)+V+.037*I,An(H,s-.073,C)-.054*I,.094-.226*x-.316*C+.486*$*(1-N));const j=ve(_,.486,.573);o.rotation.set(.186-.195*I,.331-.271*x-.55*w+1.24*j-.284*N,.334-.123*x+.728*w+.156*I-.337*N,"YXZ"),f(.72*(1-S)+.082*x+.122*I+.425*N),l(b),t.userData.mood=_<.168?"idle":_<.489?"awe":_<.547?"brace":"shock",t.rotation.x=-.146*Ft(_,.124,.508),t.rotation.z=-.233*P+.123*Math.sin(28*M)*Math.sin(Math.PI*M);const q=1-Math.pow(1-Math.pow(M,1.54),2.8);t.rotation.y=-.431+Yn*2*q+Yn*y;const ee=.265*ve(_,.502,.557)*(r?1-ve(_,.611,.769):1);t.position.set(ee+.805*y,.249*Bn(M)+.19*Bn(y),0),t.scale.multiplyScalar(1-ve(y,0,1)),t.visible=y<1,d.position.copy(t.position),d.position.y+=v,d.rotation.y=M*Yn,d.scale.setScalar(ve(_,.538,.609)*(1-ve(_,.762,.841))),h(lt(_,.5,.64),-g,s,.156,.75);const se=ve(_,.47,.628)*(1-ve(_,.828,.973));return{x:-.494+.286*ve(_,.436,.671)+.208*A,y:.705+.128*se-.029*P,width:2.387+.551*se,height:1.936+.34*se,pan:-.082+.223*S-.24*w,tilt:.166+.145*M}},dispose:c}}function nx({stage:i,actor:e,target:t,white:n}){const s=e.getObjectByName("lanyard"),r=e.getObjectByName("whistle"),o=vn(16764484),a=vn(16775629),l=[0,1,2,3].map(u=>{const p=J(i,new Dn(.144,.012,6,16,1.94),u%2?a:o);return p.rotation.z=-.97,p.castShadow=!1,p}),c=Si(i),f=Si(i),h=$h(i,n),d=$h(i,!n);return{duration:Gs.whistle,sample:.287,cues:[[.138,"cuffs"],[.211,"referee"],[.34,"referee"],[.47,"pop"],[.54,"step"],[.588,"step"],[.65,"step"],[.72,"step"],[.788,"step"],[.852,"step"],[.976,"step"]],pose(u){const p=ve(u,.02,.187)*(1-ve(u,.398,.531)),v=Ft(u,.21,.31)+Ft(u,.339,.451),g=lt(u,.487,.884),m=lt(u,.456,.984),_=m*4,S=g*g*2.1,x=Bn(lt(u,.329,.487)),w=ve(u,.408,.483)*(1-ve(u,.901,.993)),b=-1.041*(1-m)+.039*v,M=h(w,b,0,_,.263,1.39);e.position.set(b,M+.021*v,0),e.rotation.set(-.084*p+.185*v,.449+.155*v+.277*m,-.062*Math.sin(_*Math.PI)),e.userData.mood=u<.199?"alert":u<.414?"brace":u<.779?"alert":u<.848?"wink":"happy",s.position.set(0,.42+.153*p,.165+.072*p),s.rotation.z=.087*Math.sin(_*Math.PI),r.rotation.x=.48-.997*p,r.scale.setScalar(1+.377*p),t.userData.mood=u<.18?"idle":u<.368?"shock":u<.48?"awe":"check";const y=1-ve(g,.718,1),A=d(ve(u,.425,.488)*y,S-.062*x,0,g*7,.6*g,1.55,.316*x);t.position.set(S-.062*x,.316*x+A,0),t.rotation.set(-.163*x,-.419+2.104*ve(u,.396,.532)-1.748*Ft(u,.561,.726),.144*x-.198*ve(g,0,.297)+.075*Math.sin(g*Math.PI*7)),t.scale.multiplyScalar(y),t.visible=g<1,l.forEach((P,N)=>{const I=.205+Math.floor(N/2)*.128+N%2*.038,D=lt(u,I,I+.153);P.position.set(-.766+.488*D,.477+.056*D,.219),P.scale.setScalar(.12+1.17*Math.sin(D*Math.PI)),P.visible=D>0&&D<1}),c(lt(u,.476,.659),0,0,.596),f(lt(u,.669,.864),.51,.01,.546);const C=ve(u,.527,.816)*(1-ve(u,.819,1));return{x:-.518+.52*m+.667*C,y:.654-.043*p+.063*x+.076*w,width:2.443+.52*C,height:1.891+.268*x,pan:.138-.257*m,tilt:.185+.11*m}},dispose(){s.position.set(0,.42,.165),s.rotation.z=0,r.rotation.x=.48,r.scale.setScalar(1)}}}function ix({stage:i,actor:e,target:t,white:n,face:s}){const r=H1(i,n),o=Si(i),a=Pr(i),l=Si(i),c=Si(i,7),f=Array.from({length:10},()=>{const h=vn(16773081);h.transparent=!0,h.depthWrite=!1;const d=J(i,new Ar(.052,0),h);return d.castShadow=!1,{mesh:d,smoke:h}});return{duration:Gs.charge,sample:.373,cues:[[.048,"clang"],[.16,"step"],[.219,"snort"],[.26,"step"],[.364,"step"],[.435,"swing"],[.523,"slam"],[.55,"bonk"],[.808,"step"],[.926,"step"]],pose(h){const d=ve(h,0,.147)*(1-ve(h,.719,.901)),u=ve(h,.038,.238)*(1-ve(h,.4,.52)),p=lt(h,.373,.532),v=p*p,g=Ft(h,.521,.69),m=lt(h,.523,.943),_=lt(h,.55,.92),S=Ft(h,.105,.161)+Ft(h,.206,.26)+Ft(h,.304,.368),x=-1.047-.262*u+.554*v+.493*ve(_,0,1);e.position.set(x,.054*S+.128*g,0),e.rotation.set(0,.48+.64*u+.628*Ft(h,.372,.61),-.083*u-.136*v+.226*g+.136*_),e.userData.mood=h<.508?"alert":h<.599?"brace":"happy",r.position.copy(e.position),r.position.y+=.001,r.rotation.copy(e.rotation),r.scale.setScalar(.92*d),f.forEach(({mesh:b,smoke:M},y)=>{const A=lt(h,.219+y%5*.021,.39+y%5*.021);b.position.set(x+.221+.372*A,.311-.093*Bn(A)+.113*A*A,(y<5?-1:1)*(.043+.287*A)),M.opacity=.69*(1-A),b.scale.setScalar(.2+1.35*A),b.visible=A>0&&A<1}),t.userData.mood=h<.103?"idle":h<.376?"awe":h<.545?"brace":"shock",t.rotation.x=-.136*u,h>=.523&&md(t,m,1.87,.939,2.5),o(lt(h,.336,.596),-1.43,0,.918),a(lt(h,.519,.724),-.124,Math.max(.572,s),.19),l(lt(h,.619,.957),-.444,-.049,.81),c(lt(h,.808,.954),1.54,.06,.65);const w=ve(h,.455,.707)*(1-ve(h,.817,1));return{x:-.52-.101*u+1.133*ve(h,.431,.744)-.613*ve(h,.814,1),y:.669-.109*u+.38*Bn(m)+.046*g,width:2.578+1.176*w,height:1.873+1.16*Bn(m),pan:.183-.182*v-.063*m,tilt:.131+.142*m}}}}function sx({stage:i,actor:e,target:t,white:n}){const s=fd(e,n),r=Si(i),o=Si(i),a=Pr(i),l=pd(i,n?16767892:10338303);return{duration:Gs.gallop,sample:.522,cues:[[.064,"step"],[.208,"hoof"],[.303,"hoof"],[.389,"hoof"],[.444,"swing"],[.648,"slam"],[.717,"hoof"],[.792,"hoof"],[.903,"chime"]],pose(c){const f=ve(c,.016,.196)*(1-ve(c,.78,.953)),h=lt(c,.167,.432),d=lt(c,.432,.658),u=Bn(d),p=h*2.06+d*.43+lt(c,.658,.862)*1.33,v=lt(c,.66,.934),g=Ft(c,.654,.715),m=lt(c,.188,.95),_=Ft(c,.042,.254),S=-2.095+.84*h+.983*d+.272*ve(v,0,1),x=s.pose(f,p,u,An(.106,.06,d));e.position.set(S,x+1.234*u+.079*_-.027*g,0),e.rotation.set(0,.644+.683*f+.157*h-.692*v,.218*_+.202*Math.sin(d*Yn)-.087*g),e.userData.mood=c<.629?"alert":c<.71?"brace":"happy",t.userData.mood=c<.16?"idle":c<.349?"shock":c<.548?"awe":"brace",t.rotation.x=-.158*Ft(c,.262,.57);const w=ve(c,.606,.656);return t.scale.y*=1-.94*w,t.scale.x*=1+.33*w,t.visible=c<.658,r(lt(c,.363,.586),-1.416,-.074,.796),o(lt(c,.646,.903),-.132,0,1.23),a(lt(c,.638,.806),0,.167,.167),l(lt(c,.65,.847),1.054),{x:-1.336+1.129*ve(c,.213,.682)+.207*v,y:.791+.527*u-.07*g,width:4.209-1.653*m,height:2.095+1.168*u,pan:.061+.242*h-.337*v,tilt:.21-.127*u+.113*g}},dispose:s.dispose}}function rx(i,e,t,n,s,r,o=!1){const a=e.scale.x,l=t.scale.x,c=dd[t.userData.type][0]*l,f={actor:e,target:t,stage:n,white:s,face:c,continues:o},h=i==="judgement"?K1(n,e,t,s,c):{shield:ex,whistle:nx,charge:ix,gallop:sx,slap:tx}[i](f);n.scale.x=r;const d=o?i==="shield"?kh.shield:kh.slap:1,u=h.cues.filter(([p])=>!o||p<.63).map(([p,v])=>[p/d,v]);return{...h,cues:u,duration:h.duration*d,pose(p){const v=p*d;e.scale.setScalar(a),t.scale.setScalar(l),e.rotation.set(0,.478,0,"ZXY"),t.rotation.set(0,-.431,0,"ZXY"),t.position.set(0,0,0),t.visible=!0;const g=h.pose(v);for(const m of[e,t])m===e&&gd(i)||(m.position.x*=r,m.rotation.y*=r,m.rotation.z*=r);return g.x*=r,g.pan*=r,g}}}const ox=new U(0,1,0);function Ga(i){const e=new U(0,0,1).applyQuaternion(i.quaternion);return Math.atan2(e.x,e.z)}function Jh(i,e,t,n,s,r,o,a,l=!1){const c=t.parent,f=St(r);f.position.copy(n.position).setY(.11);const d=f.position.clone().sub(t.position).setY(0).normalize().clone().cross(ox),u=o.position.clone().sub(f.position).setY(0).normalize(),p=gd(i)||d.dot(u)<0?-1:1;d.multiplyScalar(p),f.rotation.y=Math.atan2(d.x,d.z);const v=St(f);f.updateWorldMatrix(!0,!1);const g=[];for(const fe of s){if(fe===t||fe===n)continue;const K=f.worldToLocal(fe.position.clone()),me=K.x*p,Re=me>(i==="gallop"?-2.91:-1.85)&&me<2.45&&K.z>-.48&&K.z<3.31;(Re||K.length()<3.54)&&g.push({model:fe,inside:Re,mood:fe.userData.mood,y:fe.position.y,yaw:fe.rotation.y,look:Math.atan2(f.position.x-fe.position.x,f.position.z-fe.position.z),delay:(Math.abs(me)*.025+Math.abs(K.z)*.015)%.13})}f.attach(t),f.attach(n);const m=Ga(t),_=Ga(n),S=t.position.clone(),x=n.position.clone(),w=rx(i,t,n,v,e,p,l),b=new U,M=new U,y=fe=>{b.set(fe.x,fe.y,0).applyQuaternion(f.quaternion).add(f.position);const me=Math.max(fe.height,fe.width/o.aspect)/(2*Math.tan(o.fov*Math.PI/360));return M.set(fe.pan,fe.tilt,1).setLength(me).applyQuaternion(f.quaternion),{center:b,arm:M}},A=new Xo(e?16767916:12768767,0,4.6,1.8);A.position.set(-.6*p,1.65,1.66),f.add(A);function C(fe){A.intensity=.68*fe;for(const{model:K,y:me,mood:Re,inside:Ne,look:Me,yaw:ke}of g)Ne&&(K.position.y=me-1.6*fe,K.visible=fe<.999),K.rotation.y=Ni(ke,Me,fe),K.userData.mood=fe>.5?"alert":Re}const P=y(w.pose(0)),N=t.position.clone(),I=t.rotation.y,D=n.rotation.y,H=N.distanceTo(S);function $(fe){const K=ve(fe,0,.98);C(ve(fe,.15,.87)),t.position.lerpVectors(S,N,K),t.position.y+=Math.min(.29,H*.16)*Math.abs(Math.sin(K*Math.PI)),t.rotation.y=Ni(m,I,K),n.position.lerpVectors(x,new U,K),n.rotation.y=Ni(_,D,K)}$(0);const V=i==="shield"?"bonk":i==="slap"?"slap":void 0,j=w.cues.find(([,fe])=>fe===V)?.[0]??{whistle:.24,charge:.523,gallop:.651,judgement:.711,shield:.529,slap:.5}[i];function q(fe){const K=w.pose(fe);for(const{model:Ne,delay:Me,inside:ke}of g){if(ke)continue;const Et=fe-Me,He=i==="judgement"||i==="gallop";Ne.userData.mood=Et>j+.205?"wink":Et>j?"shock":He&&Et>.207?"awe":Et>.09?"alert":"idle"}const{center:me,arm:Re}=y(K);return o.position.copy(me).add(Re),o.lookAt(me),{center:me,arm:Re}}let ee=!1;function se(fe=!1){ee||(ee=!0,w.dispose?.(),c.attach(t),fe?c.attach(n):n.removeFromParent(),ji(f))}function Pe(){se(),C(0)}return{act:w,start:P,enter:$,pose:q,detach:se,finish:Pe,heading:()=>Ga(t),returnView(fe){a||C(1-ve(fe,.18,.84))}}}const yr="abcdefgh";function Js(i){const e=yr.indexOf(i[0]??""),t=Number(i[1]);if(e<0||t<1||t>8)throw new Error(`Некоректне поле: ${i}`);return{x:e-3.5,z:4.5-t}}function ax(i,e){const t=Math.floor(i+4),n=8-Math.floor(e+4);return t<0||t>7||n<1||n>8?null:`${yr[t]}${n}`}function Ha(i){const e=yr.indexOf(i[0]??""),t=Number(i[1]);return(e+t)%2===0}const Qi={light:13084539,dark:5402216,frame:4796457,brass:13473361,sky:8887980};class lx{constructor(e,t){this.mount=e,this.audio=t,this.renderer=new Yv({antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,innerWidth<700?1.5:2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=su,this.renderer.outputColorSpace=Sn,this.renderer.toneMapping=Hl,this.renderer.toneMappingExposure=1.05,this.renderer.domElement.id="chess-canvas",this.renderer.domElement.tabIndex=0,this.renderer.domElement.setAttribute("aria-label",O("3D chessboard. Select a piece, then a destination square.")),e.append(this.renderer.domElement),this.controls=new A1(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.enablePan=!1,this.controls.minDistance=9,this.controls.maxDistance=60,this.controls.minPolarAngle=.35,this.controls.maxPolarAngle=1.28,this.controls.mouseButtons.LEFT=Fi.PAN,this.controls.mouseButtons.RIGHT=Fi.ROTATE,this.camera.position.set(7.7,9.5,10.4),this.controls.target.set(0,.25,0),this.scene.add(this.root,this.decor,this.effects),this.createEnvironment(),this.createBoard(),this.bindInput(),this.resize(),this.resetCamera(),new ResizeObserver(()=>this.resize()).observe(e),this.animate()}mount;audio;scene=new Qf;camera=new kn(36,1,.3,80);renderer;controls;raycaster=new Z0;pointer=new ue;boardMeshes=new Map;pieces=new Map;actors=new Map;pool=new Map;idle=0;celebration=0;checked=null;cinema=!1;motion="full";reactions=!0;finales=!0;skipping=!1;get motionOff(){return!this.cinema&&(this.motion==="off"||this.reduced.matches)}get fullScenes(){return this.cinema||!this.motionOff&&this.motion!=="moves"}skip(){!this.cinema&&this.filming&&(this.skipping=!0,this.advance?.(performance.now()))}frameWriter;still;stillDuel;recent=[];get canvas(){return this.renderer.domElement}snapshot(){const e=document.createElement("canvas");return e.width=this.canvas.width,e.height=this.canvas.height,this.renderer.render(this.scene,this.camera),e.getContext("2d").drawImage(this.canvas,0,0),e}root=new Pt;decor=new Pt;effects=new Pt;skies={sunset:Wh(!1),blue:Wh(!0)};look=new U;animationFrame=0;playerColor="w";handler=null;selected=null;legal=new Set;lastMove=null;onSelect(e){this.handler=e}setPlayerColor(e){this.playerColor=e,this.resetCamera()}createEnvironment(){this.scene.background=this.skies.sunset,this.scene.fog=new ar(8887980,18,45);const e=new ch(12114943,1.66);e.position.set(4,6,-5),this.scene.add(e);const t=new q0(12178396,2502971,1.65);this.scene.add(t);const n=new ch(16763277,3.2);n.position.set(-7,12,8),n.castShadow=!0,n.shadow.mapSize.set(innerWidth<700?1024:2048,innerWidth<700?1024:2048),n.shadow.camera.left=-7,n.shadow.camera.right=7,n.shadow.camera.top=7,n.shadow.camera.bottom=-7,n.shadow.camera.near=2,n.shadow.camera.far=28,n.shadow.bias=-45e-5,n.shadow.normalBias=.025,this.scene.add(n);const s=new nt(new Zt(10.08,.55,10.08),new gn({color:5858923,roughness:.92}));s.position.y=-.55,s.receiveShadow=!0,this.decor.add(s)}createBoard(){E1(this.root);const e=new gn({color:Qi.frame,roughness:.62}),t=new gn({color:Qi.brass,roughness:.3,metalness:.85}),n=new nt(new Zt(9.25,.38,9.25),e);n.position.y=-.23,n.castShadow=!0,n.receiveShadow=!0,this.root.add(n);for(let r=0;r<4;r++){const o=new Pt;o.rotation.y=r*Math.PI/2,this.root.add(o);const a=We(14461026,.32);for(const c of[4.23,4.52])Vi(o,a,.012,[-c,.001,c],[0,.001,c],[c,.001,c]);const l=new nt(ut([[-.16,0],[0,.16],[.16,0],[0,-.16]],.018,.006),a);l.rotation.x=-Math.PI/2,l.position.set(4.375,.008,4.375),o.add(l)}const s=new nt(new Zt(8.36,.07,8.36),t);s.position.y=.002,s.receiveShadow=!0,this.root.add(s);for(let r=0;r<8;r+=1)for(let o=1;o<=8;o+=1){const a=`${yr[r]}${o}`,l=new gn({color:Ha(a)?Qi.light:Qi.dark,roughness:Ha(a)?.58:.72,emissive:0}),c=new nt(new Zt(.995,.11,.995),l),{x:f,z:h}=Js(a);c.position.set(f,.055,h),c.receiveShadow=!0,c.userData.square=a,this.boardMeshes.set(a,c),this.root.add(c)}}sync(e){this.stillDuel?.(),this.stillDuel=void 0,!this.cinema&&e.moveNumber()===1&&e.turn()==="w"&&(this.recent=[]),this.still&&(ji(this.still),this.still=void 0),this.effects.clear();for(const n of this.pieces.values()){n.removeFromParent();const s=this.pool.get(n.userData.key)??[];s.push(n),this.pool.set(n.userData.key,s)}this.pieces.clear(),this.checked=null,this.idle=performance.now();const t=e.inCheck();for(let n=0;n<8;n+=1)for(let s=1;s<=8;s+=1){const r=`${yr[n]}${s}`,o=e.get(r);if(!o)continue;const a=o.color+o.type,l=this.pool.get(a)?.pop()??Yh(o.type,o.color);this.actors.has(l)||this.actors.set(l,X1(l,o.type,n+s*8)),l.scale.setScalar(.92),l.visible=!0,l.userData.key=a,l.userData.mood=null,t&&o.type==="k"&&o.color===e.turn()&&(this.checked=r);const{x:c,z:f}=Js(r);l.position.set(c,.11,f),l.rotation.set(0,So(c,f),0,"XYZ"),l.userData.square=r,l.userData.type=o.type,l.traverse(h=>{h.userData.pieceRoot=l}),this.pieces.set(r,l),this.root.add(l)}}createPiece(e,t){return Yh(e,t)}emote(e){const t=this.motionOff||!this.reactions&&!this.filming&&!this.cinema?0:e/1e3;for(const[n,s]of this.pieces){if(!s.parent||!s.visible)continue;const r=!t&&!this.cinema&&!this.filming?"idle":s.userData.mood??(this.checked===n?"check":this.selected===n?"alert":this.legal.has(n)?"shock":this.lastMove?.[1]===n&&e<this.celebration?"happy":e-this.idle>15e3&&s.userData.type==="p"?"sleep":"idle");this.actors.get(s)?.(t,r),!this.filming&&!this.advance&&!this.still&&!this.stillDuel&&!this.frameWriter&&(s.rotation.z=r==="check"?.055*Math.sin(t*34):r==="sleep"?.105*Math.sin(t*2):0,s.position.y=.11+(r==="happy"&&t?.106*Math.abs(Math.sin((this.celebration-e)*.009)):0))}}preview(e,t,n,s=!0){const r=new uc,o=t==="w"?"f6":"f2",a=Object.keys(hr).find(h=>hr[h]===e),l=e==="gallop"?t==="w"?"d3":"d7":e==="shield"||e==="whistle"?t==="w"?"d4":"d6":"e4";if(e!=="court"&&e!=="throne"&&(r.clear(),r.put({type:a??(e==="jump"?"n":e==="move"?"p":e==="emotions"?n:"r"),color:t},l),e!=="jump"&&e!=="move"&&e!=="emotions"&&r.put({type:n,color:t==="w"?"b":"w"},"e5")),this.sync(r),this.setHighlights(null,[],null),e==="jump"){const{x:h,z:d}=Js(o);if(this.trackKnight(.5,.5,h,d,0,0),!s)return Promise.resolve()}const c=Math.min(1,this.camera.aspect),f=this.direction();for(const h of this.pieces.values())(e==="emotions"||e!=="court"&&e!=="throne"&&e!=="move"&&e!=="jump")&&(h.rotation.y=Math.atan2(f.x,f.z)+(h.userData.type==="n"?.59:0));if(!s){if(e==="court"||e==="throne")return Promise.resolve();const h=this.pieces.get("e5"),d=this.direction();if(h&&Uh(e)){const u=Jh(e,t==="w",this.pieces.get(l),h,this.pieces.values(),this.effects,this.camera,!0);this.stillDuel=u.finish;const{center:p}=u.pose(u.act.sample);return this.controls.minDistance=1.1,this.controls.minPolarAngle=.22,this.controls.maxPolarAngle=1.68,this.controls.target.copy(p),this.controls.update(),Promise.resolve()}if(h&&cd.includes(e)){const u=this.still=new Pt;u.position.copy(h.position),u.rotation.y=Math.atan2(d.x,d.z),this.effects.add(u);const p={ufo:.41,piano:.331,balloon:.38,magic:.7,whale:.49};Oh(e,u,h).pose(p[e]),h.userData.mood="shock",this.controls.target.set(.5,e==="balloon"?1.64:1.28,-.5),d.y=.38}else this.controls.target.set(.5,.71,e==="emotions"?.5:0);return this.controls.minDistance=2.5,this.camera.position.copy(this.controls.target).add(d.setLength((e==="emotions"?3.2:6)/c)),this.controls.update(),Promise.resolve()}if(e==="emotions"){const h=this.pieces.get("e4"),d=["idle","alert","shock","check","happy","sleep","awe"];return this.tween(6300,u=>{const p=u*d.length,v=d[Math.min(d.length-1,Math.floor(p))];h.userData.mood=v,h.rotation.order="YXZ",h.rotation.x=-.19*tt.smoothstep(p,5.91,6.32),h.rotation.z=v==="check"?.09*Math.sin(u*152):v==="sleep"?.16*Math.sin(u*13):0,h.position.y=.11+(v==="happy"?.21*Math.abs(Math.sin(p*Math.PI*2)):0)},[[.15,"step"],[.29,"pop"],[.43,"check"],[.58,"chime"],[.72,"sigh"],[.855,"choir"]])}return e==="court"||e==="throne"?this.playVictory(e==="court"?"w":"b"):e==="jump"||e==="move"?this.animateMove("e4",e==="jump"?o:t==="w"?"e5":"e3").then(()=>this.audio.play("move")):this.animateCapture(l,"e5",t,!1,e)}createAbsurdWeapon(e){const t=new Pt;if(e==="w"){const n=new gn({color:10048306,roughness:.82}),s=new nt(new nc(.09,.72,4,7),n);s.position.y=.36;const r=new nt(new an(.15,0),n);r.position.y=.78,t.add(s,r),t.userData.kind="club"}else{const n=new gn({color:1514272,metalness:.75,roughness:.3}),s=new nt(new Zt(.13,.13,.48),n);s.position.z=.17;const r=new nt(new Zt(.12,.28,.16),n);r.position.set(0,-.16,0),r.rotation.x=-.3;const o=new nt(new Zt(.14,.14,.045),new gn({color:15306294,emissive:5906688}));o.position.z=.43;const a=new nt(new Zt(.04,.05,.08),n);a.position.set(0,.09,.16);const l=new nt(new As(.18,.42,7),new on({color:16766044,transparent:!0,opacity:.9}));l.position.z=.67,l.rotation.x=Math.PI/2,l.scale.setScalar(.001),l.userData.flash=!0,t.add(s,r,o,a,l),t.userData.kind="pistol"}return t.traverse(n=>{n instanceof nt&&(n.castShadow=!0)}),t}setHighlights(e,t,n){n&&n!==this.lastMove&&(this.celebration=performance.now()+1050),this.idle=performance.now(),this.selected=e,this.legal=new Set(t),n!==void 0&&(this.lastMove=n);for(const[s,r]of this.boardMeshes){const o=r.material;if(o.color.setHex(Ha(s)?Qi.light:Qi.dark),o.emissive.setHex(0),this.lastMove?.includes(s)&&o.emissive.setHex(3942934),this.legal.has(s)){const a=this.pieces.has(s)||e&&this.pieces.get(e)?.userData.type==="p"&&e[0]!==s[0];o.color.setHex(a?11818058:4364131),o.emissive.setHex(a?4199696:733212)}s===this.selected&&(o.color.setHex(12749625),o.emissive.setHex(4270344))}}advance;restoreView;reduced=matchMedia("(prefers-reduced-motion: reduce)");get filming(){return!!this.restoreView}direction(){const e=this.camera.position.clone().sub(this.controls.target);return e.y=0,e.normalize().setY(.94).normalize()}async film(e,t,n){const s=this.camera.position.clone(),r=this.controls.target.clone(),o=this.camera.quaternion.clone();this.controls.enabled=!1,this.restoreView=()=>{this.camera.position.copy(s),this.camera.quaternion.copy(o),this.controls.enabled=!0,this.restoreView=void 0};try{const a=await e();if(n&&this.cinema)return s.copy(this.camera.position),o.copy(this.camera.quaternion),r.copy(n),a;const l=this.camera.position.clone(),c=this.camera.quaternion.clone(),f=n&&this.dolly(n,r,s);return await this.tween(740,h=>{const d=h*h*(3-2*h);f?f(d):(this.camera.position.lerpVectors(l,s,d),this.camera.quaternion.slerpQuaternions(c,o,d)),t?.(d)}),a}finally{this.controls.target.copy(r),this.skipping=!1,this.restoreView()}}view(e,t){this.camera.position.copy(e).add(t),this.camera.lookAt(e)}dolly(e,t,n){const s=new U,r=new U,o=new Go().setFromVector3(s.subVectors(this.camera.position,e)),a=new Go().setFromVector3(s.subVectors(n,t));return l=>{r.lerpVectors(e,t,l),s.setFromSphericalCoords(o.radius*Math.pow(a.radius/o.radius,l),tt.lerp(o.phi,a.phi,l),Ni(o.theta,a.theta,l)),this.view(r,s)}}async approach(e,t,n,s){const r=this.camera.position.clone(),o=this.camera.quaternion.clone(),a=e.clone().add(t),l=new zn().setFromRotationMatrix(new It().lookAt(a,e,this.camera.up));await this.tween(n,c=>{const f=c*c*(3-2*c);s?.(f),this.camera.position.lerpVectors(r,a,f),this.camera.quaternion.slerpQuaternions(o,l,f)})}trackKnight(e,t,n,s,r,o){const a=new U(n-e,0,s-t).normalize(),l=new U(-a.z,0,a.x),c=.22+.58*r;this.controls.minDistance=2,this.controls.maxPolarAngle=1.62,this.controls.target.set(tt.lerp(e,n,c),.843+.89*o,tt.lerp(t,s,c));const f=Math.max(2.377+1.123*o,3.8/this.camera.aspect),h=l.addScaledVector(a,.26-.23*r).setY(.228+.104*r).setLength(f/.701);this.camera.position.copy(this.controls.target).add(h),this.controls.update()}async animateMove(e,t){const n=this.pieces.get(e);if(!n||this.motionOff)return;const s=n.position.clone(),r=Js(t);if(n.userData.type==="n"&&!this.filming){const c=fd(n,n.userData.key[0]==="w"),f=n.rotation.y,h=Math.atan2(r.x-s.x,r.z-s.z),d=So(r.x,r.z),u=tt.smoothstep;try{await this.tween(this.cinema?1640:1120,p=>{const v=u(p,.071,.902),g=tt.clamp((p-.206)/.522,0,1),m=4*g*(1-g);this.cinema&&this.trackKnight(s.x,s.z,r.x,r.z,v,m);const _=u(p,0,.165)*(1-u(p,.784,1)),S=c.pose(_,3.8*p,m),x=Ni(Ni(f,h,u(p,0,.185)),d,u(p,.765,1)),w=-.253*Math.sin(g*2*Math.PI)+.106*Math.sin(v*4*Math.PI)*(1-m);n.rotation.set(w,x,0,"YXZ"),n.position.set(tt.lerp(s.x,r.x,v),.11+S+1.54*m,tt.lerp(s.z,r.z,v))},[[.06,"hoof"],[.174,"hoof"],[.246,"swing"],[.729,"hoof"],[.854,"hoof"]])}finally{c.dispose()}return}const o=n.rotation.y,a=So(r.x,r.z)-o,l=Math.atan2(Math.sin(a),Math.cos(a));await this.tween(330,c=>{const f=c*c*(3-2*c);n.rotation.y=o+l*f,n.position.x=tt.lerp(s.x,r.x,f),n.position.z=tt.lerp(s.z,r.z,f),n.position.y=.11+Math.sin(Math.PI*c)*.3})}async animateCapture(e,t,n,s=!1,r){const o=s?`${t[0]}${e[1]}`:t,a=this.pieces.get(o),l=this.pieces.get(e);if(!a||!l||this.motionOff)return null;if(!this.fullScenes)return await this.animateMove(e,t),null;const c=r??Kv(l.userData.type,this.recent);if(this.cinema||(this.recent=[...this.recent.slice(-2),c]),a.userData.mood="idle",l.userData.mood="alert",Uh(c))return await this.signature(c,l,a,n,t,s),c;const f=l.userData.type;return c!=="pistol"&&(f==="p"||f==="k")?(await this.signature(hr[f],l,a,n,t,s,c),c):this.film(async()=>{const h=l.position.clone(),d=a.position.clone().setY(.85);if(n==="w"&&h.distanceTo(a.position)>1.05){const A=a.position.clone().add(h.clone().sub(a.position).setLength(1)),C=l.userData.type==="n";await this.tween(C?550:440,P=>{l.position.lerpVectors(h,A,tt.smoothstep(P,.12,.88)),l.position.y+=(C?1.8:.23)*Math.sin(Math.PI*P)})}const u=l.position.clone().lerp(d,.5).setY(.95),p=this.direction(),v=Math.min(1,this.camera.aspect),g=l.position.clone().sub(a.position),m=Math.abs(g.dot(new U(p.z,0,-p.x).normalize())),_=Math.abs(g.dot(p)),S=_*.5+Math.max((m*.5+.8)/v,_*.47+1)/.31,x=p.clone().multiplyScalar(5.4/v),w=l.rotation.y,b=(A,C)=>{const P=A.rotation.y,N=Math.atan2(p.x,p.z)+C*(A.userData.type==="n"?.72:.32)-P,I=Math.atan2(Math.sin(N),Math.cos(N));return D=>{A.rotation.y=P+I*D}},M=b(l,-1),y=b(a,1);if(await this.approach(u,p.clone().multiplyScalar(Math.max(5.4/v,S)),680,A=>{M(A),y(A)}),await this.animateAttack(e,o,n),await this.approach(d,x,390),c==="pistol"){const A=a.scale.x;await this.tween(390,C=>{a.userData.mood="brace",a.scale.setScalar(A*(1-C*C)),a.rotation.z=.62*C*C}),a.removeFromParent()}else await this.bonusExit(c,a,p,l);return l.userData.mood="happy",await this.approach(u,p.clone().multiplyScalar(Math.max(5.4/v,S)),530,A=>M(1-A)),l.rotation.y=w,await this.animateMove(e,t),c})}bonusExit(e,t,n,s){return e==="pterodactyl"?this.pterodactylAbduction(t,n,s):e==="police"?this.policeArrest(t,n,s):e==="trapdoor"?this.trapdoorExit(t):this.special(e,t,n,s)}async signature(e,t,n,s,r,o,a){const l=Jh(e,s==="w",t,n,this.pieces.values(),this.effects,this.camera,this.cinema,!!a),{act:c,start:f}=l,h=new U,d=Js(r);let u=0;try{await this.film(async()=>{if(this.cinema){l.enter(1),l.pose(0);const g=f.arm.clone();await this.tween(294,m=>{this.view(f.center,g.copy(f.arm).multiplyScalar(1+.071*(1-m)*(1-m)))})}else{const g=this.dolly(this.controls.target,f.center,f.center.clone().add(f.arm));await this.tween(720,m=>{const _=m*m*(3-2*m);l.enter(m),g(_)})}await this.tween(c.duration,l.pose,c.cues);const p=l.pose(1);if(h.copy(p.center),a){const g=p.arm.clone().setY(0).normalize().setY(.59).normalize();l.detach(!0),h.copy(n.position).setY(.85);const m=g.clone().multiplyScalar(5.4/Math.min(1,this.camera.aspect));await this.approach(h,m,390),await this.bonusExit(a,n,g,t),t.userData.mood="happy",h.set(d.x,.78,d.z),await this.approach(h,m,292),await this.animateMove(t.userData.square,r),u=l.heading();return}if(this.cinema){const g=p.arm.clone(),m=h.clone(),_=new U(d.x,e==="shield"?.56:.752,d.z),S=t.rotation.y,x=S<0?-.13:.13;await this.tween(558,w=>{const b=w*w*(3-2*w);h.lerpVectors(m,_,b),t.rotation.y=Ni(S,e==="gallop"?x*4:x,b),this.view(h,g.copy(p.arm).multiplyScalar(1-.15*b))});return}l.detach(),u=l.heading();const v=t.position.clone();o&&await this.tween(374,g=>{const m=g*g*(3-2*g);t.position.set(tt.lerp(v.x,d.x,m),.11+Math.sin(Math.PI*g)*.192,tt.lerp(v.z,d.z,m))})},p=>{l.returnView(p),t.rotation.set(0,Ni(u,So(d.x,d.z),tt.smoothstep(p,.12,.95)),0,"XYZ")},h)}finally{l.finish()}}async special(e,t,n,s){const r=new Pt;r.position.copy(t.position),r.rotation.y=Math.atan2(n.x,n.z),this.effects.add(r);try{const o=Oh(e,r,t),a=r.position.clone(),l=n.clone(),c=Math.min(1,this.camera.aspect),f={ufo:[.31,"wonder",.74,"shock","wink"],piano:[.32,"wonder",.49,"brace","shock"],balloon:[.33,"down",.69,"happy","wonder"],whale:[.38,"down",.78,"shock","brace"],magic:[.39,"alert",.56,"wink","happy"]},[h,d,u,p,v]=f[e];await this.tween(2850,g=>{s.userData.mood=g<h?d:g<u?p:v,t.userData.mood=g<h?d:g<u?"shock":"brace";const m=tt.smoothstep(g,0,.24),_={balloon:1.67,ufo:1.38,whale:1.1,piano:.79,magic:.72}[e],S={balloon:5.75,ufo:5.23,whale:5.32,piano:4.7,magic:3.85}[e];a.y=tt.lerp(.85,_,m),l.copy(n).setY(n.y-.38*m).normalize().multiplyScalar(tt.lerp(5.4,S,m)/c),l.applyAxisAngle(new U(0,1,0),e==="piano"?.55*m:0),this.view(a,l),o.pose(g)},o.cues)}finally{ji(r),t.removeFromParent()}}async animateAttack(e,t,n){const s=this.pieces.get(e),r=this.pieces.get(t);if(!s||!r)return;const o=this.createAbsurdWeapon(n),a=o.children.find(S=>S.userData.flash),l=r.position.clone().sub(s.position).normalize(),c=new U(l.z,0,-l.x),f=c.clone();f.dot(this.direction())<0&&f.negate();const h=r.position.clone();h.y+=new is().setFromObject(r).getSize(new U).y*.82;const d=new nt(new Ar(.14,0),new on({color:16764498,transparent:!0,opacity:0}));d.position.copy(h),this.effects.add(o,d);const u=n==="w",p=r.quaternion.clone(),v=r.rotation.clone(),g=new U,m=new U(0,1,0),_=tt.smoothstep;try{await this.tween(u?1150:1080,S=>{r.userData.mood=S<.28?"idle":S<.55?"shock":S<.73?"brace":"shock",s.userData.mood=u&&S>.54?S<.73?"brace":"wink":"alert";const x=_(S,0,.32),w=_(S,.79,1),b=x*(1-w),M=Math.sin(Math.PI*_(S,.59,.78));if(o.scale.setScalar(_(S,0,.18)*(1-_(S,.87,1))),o.position.copy(s.position).addScaledVector(f,.36+.09*Math.sin(x*Math.PI)),u){o.position.addScaledVector(l,(-.08+.36*_(S,.38,.59))*b),o.position.y=tt.lerp(.4,h.y+.14,b),g.subVectors(h,o.position).normalize();const y=_(S,.395,.6),A=.4-.92*_(S,.08,.39)+2.26*y-.94*_(S,.63,.95);g.y=0,g.normalize().multiplyScalar(Math.sin(A)).addScaledVector(m,Math.cos(A)),o.quaternion.setFromUnitVectors(m,g)}else o.position.y+=.27+.54*b+.13*Math.sin(b*Math.PI),o.position.addScaledVector(l,-.24+.32*b-.1*M),o.rotation.set(.95*(1-b)-.18*M,Math.atan2(l.x,l.z),-.42*(1-b),"YXZ"),a&&a.scale.setScalar(M);d.material.opacity=M,d.scale.setScalar(1+1.6*M),r.quaternion.setFromAxisAngle(c,.21*M).multiply(p)},u?[[.39,"swing"],[.59,"bonk"]]:[[.09,"draw"],[.59,"pop"]])}finally{r.rotation.copy(v),this.effects.remove(o,d);for(const S of[o,d])S.traverse(x=>{x instanceof nt&&(x.geometry.dispose(),x.material.dispose())})}}createPterodactyl(){const e=new Pt,t=new gn({color:9326194,roughness:.72,side:Cn}),n=new nt(new an(.27),t);n.scale.set(1,.86,2.7),n.castShadow=!0;const s=new nt(new an(.24),t);s.position.set(0,.085,.77);const r=new nt(new As(.145,.61,6),t);r.rotation.x=-1,r.position.set(0,.255,.53),e.add(n,s);const o=ut([[0,.29],[.67,.67],[1.35,.49],[2.28,-.38],[1.43,-.14],[1.04,-.31],[.82,-.18],[.46,-.39],[0,-.32]],.036,.009);o.rotateX(Math.PI/2);const a=new Pt;a.add(new nt(o,t));for(const[d,u]of[[2.28,-.38],[1.04,-.31],[.46,-.39]])Vi(a,We(14983270),.025,[0,.04,.16],[.64,.046,.53],[d,.04,u]);const l=a.clone();l.scale.x=-1,e.add(a,l);const c=new nt(new As(.12,.55,5),new gn({color:14988895}));c.position.z=1.25,c.rotation.x=Math.PI/2,e.add(c),c.position.set(0,.065,1.14),e.add(r);const f=new on({color:16770723}),h=new on({color:2495785});for(const d of[-1,1]){const u=new nt(new bn(.073,8,6),f);u.position.set(.19*d,.14,.82);const p=new nt(new bn(.038,7,5),h);p.position.set(.244*d,.14,.85);const v=new nt(new As(.07,.24,5),f);v.rotation.x=Math.PI,v.position.set(.105*d,-.195,0),e.add(u,p,v)}return e.scale.setScalar(.85),e}async pterodactylAbduction(e,t,n){const s=this.createPterodactyl(),r=e.position.clone(),o=new U(t.z,0,-t.x).normalize(),a=new is().setFromObject(e).getSize(new U).y+.22,l=e.rotation.y,c=r.clone(),f=new U,h=s.children.slice(2,4);this.effects.add(s),await this.tween(2050,d=>{n&&(n.userData.mood=d<.49?"wonder":d<.65?"brace":"shock"),e.userData.mood=d<.49?"wonder":"shock";const u=tt.smoothstep(d,0,.49),p=tt.smoothstep(d,.52,1),v=6*(u-1)+4*p;s.position.copy(r).addScaledVector(o,v),s.position.y+=a+2.7*(1-u)**2+3.4*p*p,s.rotation.set(-Math.atan(.9*(u-1)+1.7*p),Math.atan2(o.x,o.z),0,"YXZ"),h.forEach((g,m)=>g.rotation.z=(m?-1:1)*Math.sin(d*32)*.46),e.position.copy(r).addScaledVector(o,4*p),e.position.y+=3.4*p*p,e.rotation.y=l+.22*Math.sin(p*Math.PI*2),c.copy(e.position),c.y+=tt.lerp(.74,a*.6,u),this.view(c,f.copy(t).multiplyScalar((5.4+1.7*u)/Math.min(1,this.camera.aspect)))},[[.02,"flap"],[.12,"cry"],[.23,"flap"],[.43,"flap"],[.63,"flap"],[.82,"flap"]]),e.removeFromParent(),ji(s)}async policeArrest(e,t,n){const s=[Vh(-1),Vh(1)],r=e.position.clone(),o=t.clone().setY(0).normalize(),a=new U(o.z,0,-o.x),l=Math.atan2(o.x,o.z),c=new Xo(3767551,0,2.4);this.effects.add(c,...s.map(u=>u.root));const f=tt.smoothstep,h=r.clone(),d=t.clone().multiplyScalar(5.4/Math.min(1,this.camera.aspect));try{await this.tween(2850,u=>{n.userData.mood=u<.44?"alert":u<.59?"wink":"happy",e.userData.mood=u<.44?"shock":"down";const p=f(u,0,.37),v=f(u,.31,.48),g=f(u,.44,.55),m=f(u,.59,1),_=Math.min(1,Math.sin(p*Math.PI)*2.8+Math.sin(m*Math.PI)*3),S=Math.PI*(5*p+7*m),x=.5+.5*Math.cos(u*10*Math.PI);h.copy(r).addScaledVector(o,m*3.4),e.position.copy(h),e.position.y+=.21*g+.05*_*Math.abs(Math.sin(S)),e.rotation.z=.095*g*Math.sin(S);for(const{root:w,pose:b,sign:M}of s)w.position.copy(h).addScaledVector(a,M*(.625+2.55*(1-p))),w.position.addScaledVector(o,-.32*(1-p)),w.rotation.y=l-M*(1-v)*1.44,b(S+M*.2,_,g,M<0?x:1-x);c.position.copy(h).addScaledVector(a,.6*(1-2*x)),c.position.y+=1.3,c.color.setHex(x>.5?3242751:16726096),c.intensity=p*(1-m)*2,h.addScaledVector(o,-m*m*m*2.35).setY(.85),this.view(h,d)},[[0,"siren"],[.09,"step"],[.16,"step"],[.23,"step"],[.3,"step"],[.36,"whistle"],[.51,"cuffs"],[.6,"siren"],[.68,"step"],[.74,"step"],[.79,"step"],[.84,"step"],[.9,"step"]])}finally{e.removeFromParent();for(const{root:u}of s)u.traverse(p=>{p instanceof nt&&(p.geometry.dispose(),p.material.dispose())});this.effects.clear()}}async trapdoorExit(e){const t=new nt(new Dn(.45,.08,6,16),new gn({color:16757566,emissive:7548928}));t.rotation.x=Math.PI/2,t.position.copy(e.position),t.position.y=.12,this.effects.add(t);const n=e.position.y;await this.tween(720,s=>{e.rotation.y=s*Math.PI*5,e.scale.setScalar(tt.lerp(.92,.03,s)),e.position.y=n-Math.pow(s,2)*.7,t.scale.setScalar(1+Math.sin(s*Math.PI)*.45)},[[0,"portal"],[.84,"pop"]]),this.root.remove(e),ji(t)}async playVictory(e){if(!this.fullScenes||!this.cinema&&!this.finales)return;const t=new Pt,n=this.direction(),s=Math.min(1,this.camera.aspect);this.pieces.forEach(r=>r.visible=!1),this.effects.add(t);try{await this.film(async()=>{if(e==="b"){const d=new Pt,u=new gn({color:9839698}),p=new gn({color:16760138}),v=(m,_,S,x,w,b,M)=>{const y=new nt(new Zt(m,_,S),M);y.position.set(x,w,b),d.add(y)};v(1,.17,.92,0,.24,0,u),v(1,1.12,.13,0,.72,-.44,u);for(const m of[-.48,.48])v(.09,1.45,.1,m,.73,-.44,p),v(.09,.6,.1,m,.3,.38,p),v(.13,.1,.95,m,.61,0,p);const g=this.createPiece("k","w");g.position.y=.325,d.add(g),d.rotation.y=Math.atan2(n.x,n.z),d.position.y=.11,t.add(d),await this.approach(new U(0,1,0),n.clone().multiplyScalar(5.4/s),750),this.audio.play("throne"),await this.pterodactylAbduction(d,n);return}t.rotation.y=Math.atan2(n.x,n.z);const r=w1(t,this.createPiece("k","w"),this.createPiece("k","b")),o=new U(0,1.43,0),a=n.clone().setY(.22).normalize(),l=Math.max(6.6,8.55/this.camera.aspect);r(0),await this.approach(o,a.clone().multiplyScalar(l),720);const c=new U(n.z,0,-n.x).normalize(),f=new U,h=new U;await this.tween(4700,d=>{r(d);const u=tt.smoothstep(d,.465,.81),p=.064*Math.sin(tt.smoothstep(d,.45,.53)*Math.PI*2);f.copy(o).addScaledVector(c,u).addScaledVector(n,.33*u),f.y+=p-.21*u,h.copy(a).multiplyScalar(tt.lerp(l,Math.max(4.65,3.55/s),u)),this.view(f,h)},[[.22,"gavel"],[.32,"swing"],[.45,"clang"],[.58,"step"],[.65,"step"],[.72,"slam"],[.85,"cuffs"],[.88,"sigh"]])})}finally{this.pieces.forEach(o=>o.visible=!0);const r=new Set;t.traverse(o=>{o instanceof nt&&(o.geometry.dispose(),r.add(o.material))}),r.forEach(o=>o.dispose()),this.effects.clear()}}async tween(e,t,n=[]){if(!this.cinema&&this.motion==="fast"&&(e/=2),this.skipping){t(1);return}let s=0;const r=this.frameWriter;if(r){const o=r.time;do{const a=Math.min(1,(r.time-o)/e);for(;s<n.length&&n[s][0]<=a;)this.audio.play(n[s++][1]);if(t(a),this.draw(r.time),await r.frame(this.canvas),a===1)return}while(!0)}return new Promise(o=>{const a=performance.now();this.advance=l=>{const c=this.skipping?1:tt.clamp((l-a)/e,0,1);for(;!this.skipping&&s<n.length&&n[s][0]<=c;){const[f,h]=n[s++];(h!=="step"||c-f<.08)&&this.audio.play(h)}t(c),c===1&&(this.advance=void 0,o())}})}setTheme(e){this.scene.background=this.skies[e],this.scene.fog=new ar(e==="blue"?3229530:Qi.sky,18,45),this.renderer.toneMappingExposure=e==="blue"?.78:1.05}resetCamera(){this.controls.minPolarAngle=.35,this.controls.maxPolarAngle=1.28,this.controls.minDistance=9;const e=this.playerColor==="w"?1:-1;this.controls.target.set(0,.25,0),this.camera.position.set(7.7*e,9.25,10.4*e).setLength(this.boardDistance()).add(this.controls.target),this.controls.update()}topCamera(){this.camera.position.set(0,14.5/Math.min(1,this.camera.aspect),.01),this.controls.target.set(0,0,0),this.controls.update()}flipCamera(){this.camera.position.x*=-1,this.camera.position.z*=-1,this.controls.update()}boardDistance(){return Math.max(16.9,20.1/this.camera.aspect)}bindInput(){this.renderer.domElement.addEventListener("contextmenu",e=>e.preventDefault()),this.renderer.domElement.addEventListener("pointerup",e=>{if(e.button!==0||!this.handler)return;const t=this.renderer.domElement.getBoundingClientRect();this.pointer.x=(e.clientX-t.left)/t.width*2-1,this.pointer.y=-((e.clientY-t.top)/t.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera);const n=this.raycaster.intersectObjects([...this.pieces.values(),...this.boardMeshes.values()],!0);for(const r of n){const a=r.object.userData.pieceRoot?.userData.square??r.object.userData.square;if(a){this.handler(a);return}}const s=new jn(new U(0,1,0),0).intersectLine(new j0(this.camera.position,this.raycaster.ray.at(50,new U)),new U);if(s){const r=ax(s.x,s.z);r&&this.handler(r)}}),this.renderer.domElement.addEventListener("keydown",e=>{e.key==="Escape"&&this.setHighlights(null,[])})}resize(){if(this.frameWriter)return;const e=Math.max(1,this.mount.clientWidth),t=Math.max(1,this.mount.clientHeight),n=this.boardDistance();if(this.camera.aspect=e/t,!this.filming){const s=this.camera.position.clone().sub(this.controls.target);this.camera.position.copy(this.controls.target).add(s.multiplyScalar(this.boardDistance()/n))}this.camera.fov=39,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t,!1)}animate=()=>{this.animationFrame=requestAnimationFrame(this.animate),!this.frameWriter&&(this.advance?.(performance.now()),this.filming||this.controls.update(),this.draw(performance.now()))};draw(e){const t=this.scene.fog;t instanceof ar&&(t.near=Math.max(18,this.camera.position.length()+4),t.far=t.near+27),this.emote(e);const n=this.scene.background;this.camera.getWorldDirection(this.look),n.repeat.x=Math.min(1,this.camera.aspect*.24),n.offset.x=Math.atan2(this.look.x,-this.look.z)/(2*Math.PI)-n.repeat.x*.5,this.renderer.render(this.scene,this.camera)}dispose(){cancelAnimationFrame(this.animationFrame),this.controls.dispose(),this.skies.sunset.dispose(),this.skies.blue.dispose(),this.renderer.dispose()}}const cx={student:{skill:0,time:180},tactician:{skill:7,time:500},master:{skill:16,time:1200}};class hx{worker=null;ready=null;generation=0;mode="stockfish";init(){if(this.ready)return this.ready;const e=new Promise((t,n)=>{try{const s=new Worker("./engine/stockfish-19-lite-single.js");this.worker=s;const r=window.setTimeout(()=>n(new Error("engine timeout")),8e3);s.addEventListener("message",o=>{String(o.data).includes("uciok")&&s.postMessage("isready"),String(o.data).includes("readyok")&&(clearTimeout(r),t())}),s.addEventListener("error",()=>n(new Error("engine load failed")),{once:!0}),s.postMessage("uci")}catch(s){n(s)}}).catch(()=>{this.mode="reserve",this.worker?.terminate(),this.worker=null});return this.ready=e,e}async choose(e,t){const n=++this.generation;if(await this.init(),n!==this.generation)return null;if(!this.worker)return this.reserveMove(e,t);const s=cx[t];return new Promise(r=>{const o=this.worker,a=window.setTimeout(()=>{c(),o.terminate(),this.worker=null,this.mode="reserve",r(this.reserveMove(e,t))},s.time+6e3),l=f=>{const h=String(f.data).match(/^bestmove\s+(\S+)/);h&&(c(),r(n===this.generation&&h[1]!=="(none)"?h[1]??null:null))},c=()=>{clearTimeout(a),o.removeEventListener("message",l)};o.addEventListener("message",l),o.postMessage(`setoption name Skill Level value ${s.skill}`),o.postMessage(`position fen ${e}`),o.postMessage(`go movetime ${s.time}`)})}abort(){this.generation+=1,this.worker?.postMessage("stop")}dispose(){this.abort(),this.worker?.terminate(),this.worker=null}reserveMove(e,t){const n=new uc(e),s=n.moves({verbose:!0});if(!s.length)return null;const r={p:100,n:320,b:330,r:500,q:900,k:0},o=s.map(l=>{let c=l.captured?r[l.captured]??0:0;return l.promotion&&(c+=r[l.promotion]??0),n.move(l),n.inCheck()&&(c+=45),n.undo(),{uci:`${l.from}${l.to}${l.promotion??""}`,score:c+Math.random()*25}}).sort((l,c)=>c.score-l.score),a=t==="student"?Math.min(5,o.length):t==="tactician"?Math.min(2,o.length):1;return o[Math.floor(Math.random()*a)]?.uci??null}}const ux={hoof:[[183,86,.092,.103],[421,258,.068,.046],[147,76,.112,.085,.064],[362,228,.072,.036,.066]],slap:[[690,153,.062,.053],[248,78,.167,.112,.008],[162,85,.11,.038,.113]],referee:[[1720,2100,.281,.036,0,"sine"],[1751,2127,.272,.03,.002,"sine"],[3610,4120,.192,.011,.026,"sine"]],snort:[[116,61,.346,.083],[152,89,.309,.031,.072]],thunder:[[127,28,.76,.121],[64,32,1.15,.095,.077],[97,38,.865,.068,.242]],choir:[[330,330,1.48,.026],[440,441,1.67,.035],[554,555,1.59,.03,.04],[659,662,1.33,.028,.14],[880,884,1.16,.019,.24]],abyss:[[110,82,1.72,.045],[165,123,1.64,.045,.02],[218,166,1.46,.025,.06],[331,247,1.52,.022,.09]],orbit:[[210,980,.48,.04,0,"sine"],[220,1030,.48,.034,.02,"sine"]],beam:[[320,1220,.88,.04],[644,2440,.88,.024],[400,1330,.68,.03,.19]],fall:[[1440,106,.95,.055,0,"sine"]],chord:[[131,129,1,.12],[165,163,1.1,.09],[196,192,1,.08],[262,253,1,.065],[494,310,.54,.04,.05]],splash:[[68,200,.29,.1],[208,53,.42,.07,.07],[630,245,.29,.05,.22],[325,811,.18,.04,.34]],chime:[[523,525,.34,.06],[659,655,.35,.06,.09],[784,785,.42,.055,.18],[1046,1044,.58,.055,.27]],move:[[240,105,.11,.08]],capture:[[156,60,.16,.1]],check:[[520,620,.23,.05]],swing:[[270,920,.19,.035]],bonk:[[145,54,.24,.14],[640,225,.19,.05,.02]],draw:[[720,1150,.1,.036],[1060,620,.09,.03,.09]],pop:[[950,120,.2,.08,0,"sine"],[190,70,.15,.08]],flap:[[126,44,.22,.07],[205,85,.17,.025,.04]],cry:[[540,1370,.26,.045],[1370,390,.44,.05,.22]],siren:[[480,825,.32,.045,0,"sine"],[825,480,.32,.04,.3,"sine"]],step:[[165,65,.09,.065],[280,90,.075,.025,.025]],cuffs:[[1280,950,.08,.048],[1880,1530,.12,.038,.068]],slam:[[125,54,.21,.115],[620,510,.16,.05],[835,795,.23,.036,.03]],sigh:[[330,145,.48,.045,0,"sine"],[169,78,.45,.03,.05]],whistle:[[880,1380,.15,.05,0,"sine"],[1380,1120,.16,.046,.16,"sine"]],portal:[[820,68,.65,.065,0,"sine"],[440,49,.55,.045,.1]],gavel:[[215,78,.18,.15],[460,190,.11,.06],[160,75,.18,.04,.12]],clang:[[94,42,.35,.15],[430,410,.55,.055],[691,675,.42,.045],[1190,1150,.31,.025]],throne:[[295,295,.2,.05],[370,370,.22,.055,.16],[440,440,.39,.05,.32]]},dx={step:[[490,.86,.066,.094]],hoof:[[1070,1.6,.062,.195],[710,1.43,.08,.146,.065]],slap:[[1800,.61,.082,.29],[3920,.91,.047,.155,.014],[1130,.89,.137,.053,.105]],swing:[[985,.79,.193,.112,0,.112]],snort:[[507,1.25,.25,.19,0,.048],[780,1.39,.328,.13,.087,.063]],referee:[[2650,.91,.226,.069]],bonk:[[732,1.28,.136,.171],[1630,1.18,.065,.123,.007]],slam:[[196,.83,.31,.217],[956,.67,.168,.126,.008]],thunder:[[1659,.62,.192,.128],[479,.68,.513,.219,.024],[136,.76,1.16,.36,.073,.052],[212,1.06,.828,.216,.28,.112]],choir:[[2470,.61,1.43,.021,0,.46]],abyss:[[327,.72,1.64,.144,0,.53]]},Qh=new WeakMap;function fx(i){let e=Qh.get(i);if(!e){e=i.createBuffer(1,i.sampleRate*2,i.sampleRate);const t=e.getChannelData(0);let n=73517;for(let s=0;s<t.length;s++)n=Math.imul(n,1664525)+1013904223|0,t[s]=n/2147483648;Qh.set(i,e)}return e}class px{soundtrack;enabled=!0;context;master;unlock(){!this.enabled||!window.AudioContext||(this.context||(this.context=new AudioContext,this.master=this.context.createGain(),this.master.connect(this.context.destination)),this.context.state==="suspended"&&this.context.resume().catch(()=>{}))}recording(){if(this.unlock(),!this.enabled||!this.context||!this.master)return;const e=this.context.createMediaStreamDestination(),t=this.master;return t.connect(e),{stream:e.stream,close:()=>t.disconnect(e)}}toggle(){return this.enabled=!this.enabled,this.unlock(),this.master&&this.context&&this.master.gain.setTargetAtTime(this.enabled?1:0,this.context.currentTime,.008),this.enabled}play(e){if(this.soundtrack){this.soundtrack(e);return}const t=this.context;!this.enabled||!t||!this.master||t.state!=="running"||this.schedule(e,t,this.master,t.currentTime)}schedule(e,t,n,s){for(const[a,l,c,f,h=0,d=.003]of dx[e]??[]){const u=s+h,p=t.createBufferSource(),v=t.createBiquadFilter(),g=t.createGain();p.buffer=fx(t),v.type="bandpass",v.frequency.value=a,v.Q.value=l,g.gain.setValueAtTime(0,u),g.gain.linearRampToValueAtTime(f,u+d),g.gain.exponentialRampToValueAtTime(1e-4,u+c),p.connect(v).connect(g).connect(n),p.start(u,h,c)}const r=ux[e],o=e==="choir"||e==="abyss";for(const[a,l,c,f,h=0,d="triangle"]of r){const u=s+h,p=t.createOscillator(),v=t.createGain();p.type=d,p.frequency.setValueAtTime(a,u),p.frequency.exponentialRampToValueAtTime(l,u+c),v.gain.setValueAtTime(0,u),v.gain.linearRampToValueAtTime(f,u+(o?.312:.008)),(o||e==="referee")&&v.gain.setValueAtTime(f*.93,u+c*.62),v.gain.exponentialRampToValueAtTime(1e-4,u+c),p.connect(v).connect(n),p.start(u),p.stop(u+c+.01)}}}const vd=document.querySelector("#app");if(!vd)throw new Error(O("Missing application root"));vd.innerHTML=`
  <main class="shell">
    <div class="scene" id="scene"></div>
    <button hidden id="skip-scene">${O("Skip")} ${_i('<path d="M5 5l10 7-10 7zM19 5v14"/>')}</button>
    <aside class="panel game-panel" aria-label="${O("Game panel")}">
      <header class="panel-heading">
        <h1>${Ec}Funny Chess</h1>
        ${Ac}
        <button id="snapshot" class="tool" data-snapshot title="${O("Save screenshot as PNG")}" aria-label="${O("Save screenshot as PNG")}">${Ct("camera")}</button>
        <button id="theme" class="tool" aria-label="${O("Change lighting")}" title="${O("Change lighting")}">${Ct("moon")}</button>
        <button id="sound" class="tool" title="${O("Sound")}" aria-label="${O("Sound")}"></button>
      </header>
      <div class="game-summary">
        <div class="opponent">
          <div class="avatar" aria-hidden="true">${Ct("bot")}</div>
          <div><strong>${O("Oleksa")}</strong><span id="engine-level"></span></div>
        </div>
        <div class="status">
          <strong id="turn-status" role="status"></strong>
          <span id="last-status"></span>
        </div>
      </div>
      <div id="clock-pair" hidden>
        <div>${O("White")} <span id="clock-w"></span></div>
        <div>${O("Black")} <span id="clock-b"></span></div>
      </div>
      <section class="history" aria-label="${O("Move list")}">
        <div class="move-columns"><span>№</span><span>${O("White")}</span><span>${O("Black")}</span></div>
        <div class="moves" id="moves"></div>
      </section>
      <div class="captured" id="captured" aria-label="${O("Captured pieces")}"></div>
      <div id="match-controls" hidden>
        <button id="draw">${O("Draw")}</button><button id="resign">${Ct("flag")}${O("Resign")}</button>
        <button id="decline" hidden>${O("Decline")}</button>
      </div>
      <div class="actions">
        <button id="room-link" hidden>${Ct("link")}${O("Invite")}</button>
        <button id="undo" title="${O("Undo move")}">${Ct("undo")}${O("Undo")}</button>
        <button id="hint" title="${O("Show a possible move")}">${Ct("hint")}${O("Hint")}</button>
        <button id="camera" title="${O("Change view")}">${Ct("orbit")}${O("Camera")}</button>
      </div>
      <button id="menu-button">${Ct("back")}${O("Back to menu")}</button>
    </aside>
    <div class="menu" id="menu">
      <section class="menu-card">
        <header class="menu-heading">
          <img width="34" height="34" src="./favicon.svg" alt="">
          <h2>Funny Chess</h2>
          <button id="menu-sound" aria-label="${O("Sound")}" title="${O("Sound")}"></button>
          ${Ac}
        </header>
        <div id="account" hidden>
          <div class="player"><span id="portrait" hidden></span><strong id="nick">${O("Guest")}</strong>
            <button id="login">${O("Sign in with Telegram")}</button>
          </div>
          <small id="account-note" role="status"></small>
        </div>
        <div class="settings">
          <label>${_i('<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>')}${O("Language")}<select id="language"></select></label>
          <label>${_i('<circle cx="12" cy="12" r="9"/><path fill="currentColor" d="M12 3a9 9 0 0 0 0 18Z"/>')}${O("Your color")}<select id="color"><option value="w">${O("White")}</option><option value="b">${O("Black")}</option><option value="random">${O("Random")}</option></select></label>
          <label>${_i('<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>')}${O("Friend timer")}<select id="minutes"><option value="0">${O("Untimed")}</option><option value="3">3 ${O("min")}</option><option value="5">5 ${O("min")}</option><option value="10">10 ${O("min")}</option></select></label>
          <label>${_i('<path d="M4 19v-3h3v3zm6 0v-8h3v8zm6 0V5h3v14z"/>')}${O("AI level")}<select id="difficulty"><option value="student">${O("Beginner")}</option><option value="tactician">${O("Tactician")}</option><option value="master">${O("Master")}</option></select></label>
        </div>
        <div class="menu-buttons">
          <button class="primary" id="new-game">${_i('<path d="M6 4v16l13-8z" fill="currentColor"/>')}${O("New game")}</button>
          <button id="create-room">${_i('<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-1a7 5 0 0 1 14 0v1M16 5a3.5 3.5 0 0 1 0 6.5M18 15q4 1 4 5"/>')}${O("Play with a friend")}</button>
          <button id="pair">${Ct("user")}${O("Two on one device")}</button>
          <button id="resume-pair" hidden>${O("Resume local game")}</button>
          <button id="cinema">${Ct("film")}${O("Cinema")}</button>
          <button id="continue" hidden>${O("Resume vs AI")}</button>
          <button id="resume-room" hidden>${O("Return to room")}</button>
          <button id="friend-back" hidden>${Ct("back")}${O("Back to menu")}</button>
        </div>
      </section>
    </div>
    <div class="menu hidden" id="lobby" role="dialog" aria-modal="true" aria-labelledby="lobby-title">
      <section class="menu-card">
        <header class="menu-heading">${Ec}<h2 id="lobby-title"></h2></header>
        <p id="lobby-note" role="status"></p>
        <div class="menu-buttons">
          <input readonly hidden id="invite" aria-label="${O("Room link")}">
          <button hidden class="primary" id="copy-invite">${Ct("copy")}${O("Copy link")}</button>
          <button hidden id="share-telegram">${Ct("send")}${O("Invite via Telegram")}</button>
          <button hidden class="primary" id="join-room">${O("Join game")}</button>
          <button id="leave-room">${Ct("back")}${O("Back to menu")}</button>
        </div>
      </section>
    </div>
    <div class="modal hidden" id="promotion" role="dialog" aria-modal="true" aria-labelledby="promotion-title">
      <section class="modal-card"><h2 id="promotion-title">${O("Promote pawn")}</h2>
        <div class="promotion-options">
          <button data-piece="q"><span aria-hidden="true">♛</span>${O("Queen")}</button>
          <button data-piece="r"><span aria-hidden="true">♜</span>${O("Rook")}</button>
          <button data-piece="b"><span aria-hidden="true">♝</span>${O("Bishop")}</button>
          <button data-piece="n"><span aria-hidden="true">♞</span>${O("Knight")}</button>
        </div>
      </section>
    </div>
    <dialog class="modal-card" id="resign-dialog" aria-labelledby="resign-title">
      <h2 id="resign-title">${O("Resign?")}</h2>
      <p>${O("Your opponent will win this game.")}</p>
      <form method="dialog"><button value="cancel" autofocus>${O("Cancel")}</button><button class="primary" value="resign">${O("Resign")}</button></form>
    </dialog>
    <div class="modal hidden" id="result" role="dialog" aria-modal="true" aria-labelledby="result-title">
      <section class="modal-card">
        <h2 id="result-title"></h2><p id="result-reason"></p>
        <div class="menu-buttons">
          <button class="primary" id="rematch">${O("Rematch")}</button>
          <button id="save-png" data-snapshot>${Ct("camera")}${O("Save screenshot as PNG")}</button>
          <button id="save-pgn">${Ct("download")}${O("Save moves as PGN")}</button>
          <button id="result-menu">${Ct("back")}${O("Back to menu")}</button>
        </div>
      </section>
    </div>
    <div class="toast hidden" id="toast" role="status"></div>
    <div class="sr-only" id="announcer" aria-live="polite"></div>
  </main>`;const Fe=i=>{const e=document.getElementById(i);if(!e)throw new Error(`${O("Missing element")} #${i}`);return e},he=new rs,oi=new hx,En=new px,Ze=new lx(Fe("scene"),En),br=Od(Ze,En);window.addEventListener("pointerdown",()=>En.unlock(),!0);window.addEventListener("keydown",()=>En.unlock(),!0);let yn=null,zt=!1,Kn=!1,jh=0,ir=0,wn=null;const ai=Fe("menu"),Rs=Fe("promotion"),Lr=Fe("result"),Qn=Fe("turn-status"),mx=Fe("last-status"),xd=Fe("announcer");let eu;function Ln(i){clearTimeout(eu);const e=Fe("toast");e.textContent=i,e.classList.remove("hidden"),eu=window.setTimeout(()=>e.classList.add("hidden"),2200)}function gx(i){return{student:O("Beginner"),tactician:O("Tactician"),master:O("Master")}[i]}function Md(){const i=_t.state;if(i?.minutes)for(const e of["w","b"]){const t=Math.ceil(_t.left(e)/1e3),n=Fe("clock-"+e);n.textContent=Math.floor(t/60)+":"+String(t%60).padStart(2,"0"),n.classList.toggle("running",i.start!==null&&(i.moves.length%2?"b":"w")===e),n.classList.toggle("low",t<=20)}}function _x(){const i=_t.state;if(!i)return;Fe("clock-pair").hidden=!i.minutes,Md(),Fe("match-controls").hidden=!i.ready||!!i.end;const e=!!i.offered&&i.offered!==i.color,t=Fe("draw");t.textContent=e?O("Accept draw"):i.offered?O("Draw offered"):O("Draw"),t.disabled=i.offered===i.color||!_t.online||Kn||zt,Fe("decline").hidden=!e,Fe("resign").hidden=e;for(const s of["resign","decline"])Fe(s).disabled=!_t.online||Kn||zt;const n=Fe("rematch");if(n.textContent=i.rematch===i.color?O("Waiting for friend…"):i.rematch?O("Accept rematch"):O("Offer rematch"),n.disabled=!_t.online||i.rematch===i.color||Kn||zt,document.querySelector(".opponent strong").textContent=_t.online?i.connected?O("Friend online"):O("Friend offline"):O("Connection lost"),i.end&&!he.result()){const s=i.end.winner===null?O("Draw"):i.end.winner===i.color?O("Victory"):O("Defeat");Fe("result-title").textContent=s,Fe("result-reason").textContent=Wo(i.end.reason),Lr.classList.remove("hidden"),Qn.textContent=s}}function Sd(i){return he.localPair&&he.chess.isCheckmate()?he.chess.turn()==="w"?O("Black wins"):O("White wins"):Wo(i)}function nn(){const i=he.chess.history({verbose:!0}),e=Fe("moves");e.innerHTML="";for(let s=0;s<i.length;s+=2){const r=document.createElement("span");r.textContent=`${s/2+1}.`;const o=document.createElement("span");o.textContent=i[s]?.san??"";const a=document.createElement("span");a.textContent=i[s+1]?.san??"",s+2>=i.length&&((i[s+1]?a:o).className="latest"),e.append(r,o,a)}const t={p:"♟",n:"♞",b:"♝",r:"♜",q:"♛"};Fe("captured").textContent=i.filter(s=>s.captured).map(s=>t[s.captured??""]??"").join(" "),_t.active?Fe("engine-level").textContent=he.playerColor==="w"?O("You play White"):O("You play Black"):he.localPair?Fe("engine-level").textContent="":Fe("engine-level").textContent=`${gx(he.difficulty)} • ${oi.mode==="stockfish"?"Stockfish":O("backup AI")}`,Fe("theme").innerHTML=Ct(he.theme==="blue"?"sun":"moon"),Fe("theme").title=he.theme==="blue"?O("Evening sky"):O("Blue hour"),Qn.dataset.color=he.chess.turn();const n=he.result();n?Qn.textContent=`${Sd(n.title)} — ${Wo(n.reason)}`:he.localPair?Qn.textContent=(he.chess.turn()==="w"?O("White to move"):O("Black to move"))+(he.chess.inCheck()?" · "+O("Check."):""):_t.active&&!_t.online?Qn.textContent=O("Reconnecting…"):_t.active&&Kn?Qn.textContent=O("Confirming move…"):_t.active&&(zt||!he.isHumanTurn())?Qn.textContent=O(zt?"Moving…":"Friend’s turn"):zt||!he.isHumanTurn()?Qn.textContent=O("Oleksa is thinking…"):Qn.textContent=he.chess.inCheck()?O("Your turn — check!"):O("Your turn"),mx.textContent=i.length?`${O("Last move:")} ${i.at(-1)?.san??""}`:O("Starting position"),_t.active&&_x(),requestAnimationFrame(()=>e.scrollTo({top:e.scrollHeight,left:e.scrollWidth}))}async function pc(i,e=!1){br.skip.hidden=!e;const t=["camera","undo","hint","menu-button"].map(n=>Fe(n));t.forEach(n=>n.disabled=!0);try{await i()}finally{br.skip.hidden=!0,t.forEach(n=>n.disabled=!1)}}async function mc(i,e){_t.active||he.save(),await pc(async()=>{if(i.captured){const t=await Ze.animateCapture(i.from,i.to,i.color,i.isEnPassant(),e);t&&Ln(hc[t])}else await Ze.animateMove(i.from,i.to);Ze.sync(he.chess),wn=[i.from,i.to],Ze.setHighlights(null,[],wn)},!!i.captured&&Ze.fullScenes)}async function Zo(){const i=he.result();if(!i)return!1;if(he.phase="finished",_t.active||he.save(),br.dialog.close(),he.chess.isCheckmate()&&Ze.fullScenes&&Ze.finales){const e=he.chess.turn()==="b"?"w":"b";Ln(O(e==="w"?"The chess court is in session!":"Did someone call an air taxi for the throne?")),await pc(()=>Ze.playVictory(e),!0)}return Fe("result-title").textContent=Sd(i.title),Fe("result-reason").textContent=`${Wo(i.reason)}. ${O("Moves:")} ${Math.ceil(he.chess.history().length/2)}.`,Lr.classList.remove("hidden"),En.play(he.chess.isCheckmate()?"check":"move"),nn(),!0}async function tu(i,e,t){if(zt||Kn)return;if(_t.active){if(yn=null,Ze.setHighlights(null,[],wn),!he.legalMoves(i).some(s=>s.to===e&&s.promotion===t)){Ln(O("Illegal move"));return}Kn=_t.send(i+e+(t??"")),Kn||Ln(O("Waiting for connection")),nn();return}const n=he.move(i,e,t);if(!n){Ln(O("Illegal move"));return}zt=!0,he.phase="animating",yn=null,Ze.setHighlights(null,[]),await mc(n),En.play(n.captured?"capture":he.chess.inCheck()?"check":"move"),he.save(),zt=!1,nn(),xd.textContent=`${n.san}. ${he.chess.inCheck()?O("Check."):""}`,await Zo()||await gc()}async function gc(){if(he.isHumanTurn()||he.result()){he.phase="human",nn();return}zt=!0,he.phase="engine",nn();const i=await oi.choose(he.chess.fen(),he.difficulty);if(!i||he.isHumanTurn()){zt=!1,nn();return}const e=he.moveUci(i);if(!e){zt=!1,Ln(O("The engine returned an illegal move"));return}he.phase="animating",await mc(e),En.play(e.captured?"capture":he.chess.inCheck()?"check":"move"),he.save(),zt=!1,he.phase="human",nn(),await Zo()}Jv(Ze,En,()=>{Ze.setPlayerColor(he.playerColor),Ze.sync(he.chess),Ze.setHighlights(null,[],wn)});Ze.onSelect(i=>{if(Ze.cinema||_t.state?.end||Kn||_t.active&&(!_t.online||!_t.state?.ready)||zt||he.phase==="finished"||!he.isHumanTurn()||!ai.classList.contains("hidden"))return;const e=he.chess.get(i);if(!yn){if(e?.color!==he.chess.turn())return;yn=i;const n=he.legalMoves(i).map(s=>s.to);Ze.setHighlights(yn,n,wn),xd.textContent=`${O("Selected square")} ${i}`;return}if(e?.color===he.chess.turn()){yn=i,Ze.setHighlights(yn,he.legalMoves(i).map(n=>n.to),wn);return}const t=yn;if(!he.legalMoves(t).some(n=>n.to===i)){Ln(O("Choose a highlighted square"));return}yn=null,he.needsPromotion(t,i)?(he.phase="promotion",Rs.classList.remove("hidden"),Rs.querySelector("button")?.focus(),Rs.querySelectorAll("[data-piece]").forEach(n=>{n.onclick=()=>{Rs.classList.add("hidden"),tu(t,i,n.dataset.piece)}})):tu(t,i)});function yd(){ir=0,document.querySelector(".actions").classList.toggle("online-actions",he.localPair),Fe("hint").hidden=he.localPair,document.querySelector(".opponent strong").textContent=he.localPair?O("Two on one device"):O("Oleksa"),document.querySelector(".avatar").innerHTML=Ct(he.localPair?"user":"bot")}function _c(i,e,t=!1){oi.abort(),he.newGame(i,e,t),yd(),wn=null,yn=null,zt=!1,Ze.setPlayerColor(i),Ze.setTheme(he.theme),Ze.sync(he.chess),Ze.setHighlights(null,[],null),ai.classList.add("hidden"),Lr.classList.add("hidden"),nn(),gc()}Fe("new-game").addEventListener("click",()=>{const i=Fe("color").value,e=i==="random"?Math.random()<.5?"w":"b":i;_c(e,Fe("difficulty").value)});const Dr=Fe("continue");Dr.hidden=!rs.hasSave();Fe("pair").onclick=()=>_c("w","student",!0);const Ir=Fe("resume-pair");Ir.hidden=!rs.hasSave(!0);Ir.onclick=()=>bd(!0);Dr.onclick=()=>bd(!1);function bd(i){if(!he.load(i)){Ln(O("Saved game is corrupted"));return}yd(),yn=null;const e=he.chess.history({verbose:!0}).at(-1);wn=e?[e.from,e.to]:null,Ze.setHighlights(null,[],wn),Ze.setPlayerColor(he.playerColor),Ze.setTheme(he.theme),Ze.sync(he.chess),ai.classList.add("hidden"),nn(),(async()=>await Zo()||await gc())()}Fe("undo").addEventListener("click",()=>{if(oi.abort(),zt=!1,!he.undoDecision()){Ln(O("No moves to undo"));return}yn=null,wn=null,Ze.sync(he.chess),Ze.setHighlights(null,[],null),nn()});Fe("hint").addEventListener("click",async()=>{if(!(zt||_t.active||he.localPair||he.phase!=="human"||!he.isHumanTurn())){zt=!0,Qn.textContent=O("Analyzing…");try{await pc(async()=>{const i=await oi.choose(he.chess.fen(),"master"),e=he.legalMoves().find(t=>t.lan===i);if(!e||oi.mode!=="stockfish"){Ln(O("Hint unavailable"));return}yn=e.from,Ze.setHighlights(e.from,[e.to],wn),Ln(O("Try")+" "+e.from+"–"+e.to+(e.promotion?"="+e.promotion.toUpperCase():""))})}finally{zt=!1,nn()}}});Fe("camera").addEventListener("click",()=>{ir=(ir+1)%3,ir===1?Ze.topCamera():ir===2?Ze.flipCamera():Ze.resetCamera()});const Bl=Fe("menu-sound");function Ed(){Bl.innerHTML=Wa(En.enabled),Bl.setAttribute("aria-pressed",String(En.enabled)),Fe("sound").innerHTML=Wa(En.enabled),Fe("sound").setAttribute("aria-pressed",String(En.enabled))}Ed();Bl.onclick=()=>Fe("sound").click();Fe("sound").addEventListener("click",()=>{En.toggle(),Ed(),br.save(),ai.classList.contains("hidden")&&Ln(En.enabled?O("Sound on"):O("Sound off"))});Fe("theme").addEventListener("click",()=>{he.theme=he.theme==="sunset"?"blue":"sunset",Ze.setTheme(he.theme),!_t.active&&ai.classList.contains("hidden")&&he.save(),nn()});Fe("menu-button").addEventListener("click",()=>{if(_t.active)return _t.leave();oi.abort(),zt=!1,ai.classList.remove("hidden"),Dr.hidden=!rs.hasSave(),Ir.hidden=!rs.hasSave(!0)});function Jo(i){zt||Kn||!_t.online||(Kn=_t.send(void 0,i),nn())}Fe("draw").onclick=()=>Jo(_t.state?.offered?"accept":"draw");Fe("decline").onclick=()=>Jo("decline");const Er=Fe("resign-dialog");Fe("resign").onclick=()=>{Er.returnValue="cancel",Er.showModal()};Er.onclose=()=>{Er.returnValue==="resign"&&!_t.state?.end&&Jo("resign")};Fe("rematch").onclick=()=>_t.active?Jo("rematch"):_c(he.playerColor,he.difficulty,he.localPair);Fe("save-pgn").addEventListener("click",()=>{const i=_t.state?.end;!i&&he.chess.isGameOver()&&he.chess.setHeader("Result",he.chess.isCheckmate()?he.chess.turn()==="w"?"0-1":"1-0":"1/2-1/2"),i&&he.chess.setHeader("Result",i.winner===null?"1/2-1/2":i.winner==="w"?"1-0":"0-1");const e=new Blob([he.chess.pgn()],{type:"application/x-chess-pgn"}),t=document.createElement("a");t.href=URL.createObjectURL(e),t.download="funny-chess.pgn",t.click(),URL.revokeObjectURL(t.href)});Fe("result-menu").addEventListener("click",()=>{if(_t.active)return _t.leave();Lr.classList.add("hidden"),ai.classList.remove("hidden"),Dr.hidden=!rs.hasSave(),Ir.hidden=!rs.hasSave(!0)});window.addEventListener("beforeunload",()=>oi.dispose());new URLSearchParams(location.search).has("testMode")&&(window.__quietPeakTest={capture:async i=>{ai.classList.add("hidden"),he.chess.load("7k/8/8/4q3/4R3/8/8/7K w - - 0 1"),Ze.sync(he.chess);try{await Ze.animateCapture("e4","e5","w",!1,i)}finally{Ze.sync(he.chess)}},victory:async(i="w")=>{ai.classList.add("hidden"),await Ze.playVictory(i)}});async function vx(i){const e=jh!==i.round;if(e){he.localPair=!1,jh=i.round,wn=null,Lr.classList.add("hidden"),document.querySelector(".shell").classList.add("multiplayer"),oi.abort(),he.chess.reset(),he.playerColor=i.color,Ze.setPlayerColor(i.color),Ze.sync(he.chess);for(const n of["undo","hint"])Fe(n).hidden=!0;Fe("room-link").hidden=!1,document.querySelector(".avatar").innerHTML=Ct("user"),document.querySelector(".actions").classList.add("online-actions")}Kn=!1;const t=he.chess.history().length;if(i.end&&(br.dialog.close(),Er.close("cancel"),Rs.classList.add("hidden"),he.phase="finished",yn=null,Ze.setHighlights(null,[],wn)),!e&&i.moves.length===t){nn();return}yn=null,Rs.classList.add("hidden"),zt=!0;try{for(const n of i.moves.slice(t)){const s=he.moveUci(n.uci);if(!s)throw Error("Invalid room history");wn=[s.from,s.to],!e&&i.moves.length===t+1&&(Ze.setHighlights(null,[]),await mc(s,n.exit),i.minutes&&!i.end&&he.isHumanTurn()&&i.start!==null&&i.start>i.now&&_t.send(void 0,"viewed"),En.play(s.captured?"capture":he.chess.inCheck()?"check":"move"))}Ze.sync(he.chess),Ze.setHighlights(null,[],wn),he.phase=i.end?"finished":"human",await Zo()}finally{zt=!1,nn()}}Id(Ze,Ln);const _t=new e1(vx,nn,Ln,()=>Ze.skip());window.setInterval(Md,250);Ze.sync(he.chess);nn();Cd();Ad();Pd();if(!_t.active&&(jo==="cinema"||jo==="friend")){const i=new URL(location.href);if(i.searchParams.delete("mode"),history.replaceState(history.state,"",i),jo==="cinema")Fe("cinema").click();else{const e=Fe("friend-back"),t=Fe("create-room"),n=ai.querySelector("h2"),s=[Fe("difficulty").closest("label"),Fe("new-game"),Fe("cinema"),Fe("pair"),Ir,Dr,Fe("resume-room")].filter(r=>!r.hidden);s.forEach(r=>r.hidden=!0),n.textContent=O("Play with a friend"),t.classList.add("primary"),t.lastChild.textContent=O("Create room"),e.hidden=!1,e.onclick=()=>{s.forEach(r=>r.hidden=!1),n.textContent="Funny Chess",t.classList.remove("primary"),t.lastChild.textContent=O("Play with a friend"),e.hidden=!0,t.focus()}}}!_t.active&&!zl&&oi.init().then(nn);
