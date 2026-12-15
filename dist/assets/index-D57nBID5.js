(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const pa={en:"English",uk:"Українська",ru:"Русский"},so="funny-chess-language";function Fu(){const i=new URLSearchParams(location.search).get("lang");let e=null;try{e=localStorage.getItem(so),i&&Object.hasOwn(pa,i)&&localStorage.setItem(so,i)}catch{}const t=i&&Object.hasOwn(pa,i)?i:e;return t==="uk"||t==="ru"?t:"en"}const ps=typeof location>"u"?"en":Fu(),xh={"Missing application root":{uk:"Відсутній кореневий елемент застосунку",ru:"Нет корневого элемента приложения"},"Game panel":{uk:"Панель партії",ru:"Панель партии"},"Save screenshot as PNG":{uk:"Зберегти знімок PNG",ru:"Сохранить снимок PNG"},"Change lighting":{uk:"Змінити освітлення",ru:"Сменить освещение"},Sound:{uk:"Звук",ru:"Звук"},Oleksa:{uk:"Олекса",ru:"Олекса"},White:{uk:"Білі",ru:"Белые"},Black:{uk:"Чорні",ru:"Чёрные"},"Move list":{uk:"Запис партії",ru:"Запись партии"},"Captured pieces":{uk:"Взяті фігури",ru:"Взятые фигуры"},Draw:{uk:"Нічия",ru:"Ничья"},Resign:{uk:"Здатися",ru:"Сдаться"},Decline:{uk:"Відхилити",ru:"Отклонить"},Invite:{uk:"Запросити",ru:"Пригласить"},"Undo move":{uk:"Скасувати хід",ru:"Отменить ход"},Undo:{uk:"Назад",ru:"Назад"},"Show a possible move":{uk:"Показати можливий хід",ru:"Показать возможный ход"},Hint:{uk:"Підказка",ru:"Подсказка"},"Change view":{uk:"Змінити ракурс",ru:"Сменить ракурс"},Camera:{uk:"Камера",ru:"Камера"},"Back to menu":{uk:"До меню",ru:"В меню"},Guest:{uk:"Гість",ru:"Гость"},"Sign in with Telegram":{uk:"Увійти через Telegram",ru:"Войти через Telegram"},"Your color":{uk:"Ваш колір",ru:"Ваш цвет"},Random:{uk:"Випадково",ru:"Случайно"},"Friend timer":{uk:"Час із другом",ru:"Время с другом"},Untimed:{uk:"Без годинника",ru:"Без часов"},min:{uk:"хв",ru:"мин"},"AI level":{uk:"Рівень ШІ",ru:"Уровень ИИ"},Beginner:{uk:"Учень",ru:"Новичок"},Tactician:{uk:"Тактик",ru:"Тактик"},Master:{uk:"Майстер",ru:"Мастер"},"New game":{uk:"Нова партія",ru:"Новая партия"},"Play with a friend":{uk:"Грати з другом",ru:"Играть с другом"},Cinema:{uk:"Кінотеатр",ru:"Кинотеатр"},"Resume vs AI":{uk:"Продовжити партію з ШІ",ru:"Продолжить партию с ИИ"},"Return to room":{uk:"Повернутися в кімнату",ru:"Вернуться в комнату"},"Room link":{uk:"Посилання на кімнату",ru:"Ссылка на комнату"},"Copy link":{uk:"Скопіювати посилання",ru:"Копировать ссылку"},"Invite via Telegram":{uk:"Запросити в Telegram",ru:"Пригласить в Telegram"},"Join game":{uk:"Приєднатися до гри",ru:"Присоединиться к игре"},"Promote pawn":{uk:"Перетворення пішака",ru:"Превращение пешки"},Queen:{uk:"Ферзь",ru:"Ферзь"},Rook:{uk:"Тура",ru:"Ладья"},Bishop:{uk:"Слон",ru:"Слон"},Knight:{uk:"Кінь",ru:"Конь"},"Resign?":{uk:"Здатися?",ru:"Сдаться?"},"Your opponent will win this game.":{uk:"Партія завершиться перемогою суперника.",ru:"Соперник выиграет эту партию."},Cancel:{uk:"Скасувати",ru:"Отмена"},Rematch:{uk:"Реванш",ru:"Реванш"},"Save moves as PGN":{uk:"Зберегти ходи PGN",ru:"Сохранить ходы PGN"},"Missing element":{uk:"Відсутній елемент",ru:"Нет элемента"},"Accept draw":{uk:"Прийняти нічию",ru:"Принять ничью"},"Draw offered":{uk:"Нічию запропоновано",ru:"Ничья предложена"},"Waiting for friend…":{uk:"Чекаємо на друга…",ru:"Ждём друга…"},"Accept rematch":{uk:"Прийняти реванш",ru:"Принять реванш"},"Offer rematch":{uk:"Запропонувати реванш",ru:"Предложить реванш"},"Connection lost":{uk:"Зв’язок втрачено",ru:"Связь потеряна"},"Friend online":{uk:"Друг у грі",ru:"Друг в игре"},"Friend offline":{uk:"Друг не в мережі",ru:"Друг не в сети"},Victory:{uk:"Перемога",ru:"Победа"},Defeat:{uk:"Поразка",ru:"Поражение"},"You play White":{uk:"Ви граєте білими",ru:"Вы играете белыми"},"You play Black":{uk:"Ви граєте чорними",ru:"Вы играете чёрными"},"backup AI":{uk:"резервний ШІ",ru:"резервный ИИ"},"Evening sky":{uk:"Вечірнє небо",ru:"Вечернее небо"},"Blue hour":{uk:"Синя година",ru:"Синий час"},"Reconnecting…":{uk:"Відновлюємо зв’язок…",ru:"Восстанавливаем связь…"},"Confirming move…":{uk:"Підтверджуємо хід…",ru:"Подтверждаем ход…"},"Moving…":{uk:"Хід…",ru:"Ход…"},"Friend’s turn":{uk:"Хід друга",ru:"Ход друга"},"Oleksa is thinking…":{uk:"Олекса думає…",ru:"Олекса думает…"},"Your turn":{uk:"Ваш хід",ru:"Ваш ход"},"check!":{uk:"шах!",ru:"шах!"},"Last move:":{uk:"Останній хід:",ru:"Последний ход:"},"Starting position":{uk:"Початкова позиція",ru:"Начальная позиция"},"The chess court is in session!":{uk:"Великий шаховий суд розпочато!",ru:"Шахматный суд объявляю открытым!"},"Did someone call an air taxi for the throne?":{uk:"Трон замовляв авіатаксі?",ru:"Трон заказывал аэротакси?"},"Moves:":{uk:"Ходів:",ru:"Ходов:"},Checkmate:{uk:"Мат",ru:"Мат"},"Illegal move":{uk:"Цей хід неможливий",ru:"Недопустимый ход"},"Waiting for connection":{uk:"Очікуємо на з’єднання",ru:"Ожидаем подключения"},"Check.":{uk:"Шах.",ru:"Шах."},"The engine returned an illegal move":{uk:"Рушій повернув некоректний хід",ru:"Движок вернул недопустимый ход"},"Selected square":{uk:"Обрано поле",ru:"Выбрано поле"},"Choose a highlighted square":{uk:"Оберіть позначене поле",ru:"Выберите отмеченное поле"},"Saved game is corrupted":{uk:"Збереження пошкоджене",ru:"Сохранение повреждено"},"No moves to undo":{uk:"Немає ходу для скасування",ru:"Нечего отменять"},Try:{uk:"Спробуйте",ru:"Попробуйте"},"Sound on":{uk:"Звук увімкнено",ru:"Звук включён"},"Sound off":{uk:"Звук вимкнено",ru:"Звук выключен"},"Create room":{uk:"Створити кімнату",ru:"Создать комнату"},"Court • King behind bars":{uk:"Суд • Король за ґратами",ru:"Суд • Король за решёткой"},"Throne • Air taxi":{uk:"Трон • Авіатаксі",ru:"Трон • Аэротакси"},"Expressions • Six moods":{uk:"Емоції • Шість настроїв",ru:"Эмоции • Шесть настроений"},"Pawn • First step":{uk:"Пішак • Перший крок",ru:"Пешка • Первый шаг"},"Knight • The leap":{uk:"Кінь • Стрибок",ru:"Конь • Прыжок"},"Save frame as PNG":{uk:"Зберегти кадр PNG",ru:"Сохранить кадр PNG"},Scene:{uk:"Епізод",ru:"Эпизод"},Color:{uk:"Колір",ru:"Цвет"},"Captured piece":{uk:"Кого забирають",ru:"Кого забирают"},Pawn:{uk:"Пішак",ru:"Пешка"},Watch:{uk:"Переглянути",ru:"Смотреть"},Record:{uk:"Записати",ru:"Записать"},"Save video":{uk:"Зберегти відео",ru:"Сохранить видео"},Character:{uk:"Персонаж",ru:"Персонаж"},"This browser only supports playback.":{uk:"У цьому браузері доступний лише перегляд.",ru:"В этом браузере доступен только просмотр."},"Recording…":{uk:"Триває запис…",ru:"Идёт запись…"},"Playing…":{uk:"Триває показ…",ru:"Идёт показ…"},"Encoding MP4 ·":{uk:"Створюємо MP4 ·",ru:"Создаём MP4 ·"},frames:{uk:"кадрів",ru:"кадров"},"Frame export unavailable":{uk:"Покадровий експорт недоступний",ru:"Покадровый экспорт недоступен"},"Recording in real time…":{uk:"Запис у реальному часі…",ru:"Запись в реальном времени…"},Replay:{uk:"Повторити",ru:"Повторить"},"Playback finished.":{uk:"Показ завершено.",ru:"Показ завершён."},"Recording failed. Try Chromium.":{uk:"Не вдалося записати відео. Спробуйте Chromium.",ru:"Не удалось записать видео. Попробуйте Chromium."},"Could not play this scene.":{uk:"Не вдалося показати сцену.",ru:"Не удалось показать сцену."},Download:{uk:"Завантажити",ru:"Скачать"},MB:{uk:"МБ",ru:"МБ"},"Recording ready.":{uk:"Запис готовий.",ru:"Запись готова."},"The browser returned no video.":{uk:"Браузер не повернув відео.",ru:"Браузер не вернул видео."},"This game is open in another tab.":{uk:"Партію відкрито в іншій вкладці.",ru:"Партия открыта в другой вкладке."},"Both seats are taken.":{uk:"Обидва місця вже зайняті.",ru:"Оба места уже заняты."},"This room is missing or has expired.":{uk:"Кімната не існує або термін її дії минув.",ru:"Комната не существует или срок её действия истёк."},"Room unavailable":{uk:"Кімната недоступна",ru:"Комната недоступна"},"Invite a friend":{uk:"Запросіть друга",ru:"Пригласите друга"},"Send the link. The game starts when your friend joins. The room expires 24 hours after the last move.":{uk:"Надішліть посилання. Партія почнеться, коли друг приєднається. Кімната діє 24 години після останнього ходу.",ru:"Отправьте ссылку. Партия начнётся, когда друг присоединится. Комната действует 24 часа после последнего хода."},"Connecting…":{uk:"Підключення…",ru:"Подключение…"},"Waiting for the server.":{uk:"Очікуємо на відповідь сервера.",ru:"Ожидаем ответа сервера."},"Creating room…":{uk:"Створюємо кімнату…",ru:"Создаём комнату…"},"Preparing your invite link.":{uk:"Готуємо посилання для друга.",ru:"Готовим ссылку для друга."},"Too many rooms. Try again in a minute.":{uk:"Забагато кімнат. Спробуйте за хвилину.",ru:"Слишком много комнат. Попробуйте через минуту."},"Could not create a room. Check your connection and allow browser storage.":{uk:"Не вдалося створити кімнату. Перевірте з’єднання та дозвіл на зберігання даних у браузері.",ru:"Не удалось создать комнату. Проверьте соединение и разрешите хранение данных в браузере."},"Link copied":{uk:"Посилання скопійовано",ru:"Ссылка скопирована"},"Copied! Send the link to your friend and keep this tab open.":{uk:"Скопійовано! Надішліть посилання другу й залиште цю вкладку відкритою.",ru:"Готово! Отправьте ссылку другу и оставьте вкладку открытой."},"Copy the selected link.":{uk:"Скопіюйте виділене посилання.",ru:"Скопируйте выделенную ссылку."},"Check the room link.":{uk:"Перевірте посилання на кімнату.",ru:"Проверьте ссылку на комнату."},"You’re invited":{uk:"Вас запрошено",ru:"Вас пригласили"},"Your seat will be saved in this browser. No sign-up required.":{uk:"Місце закріпиться за цим браузером. Реєстрація не потрібна.",ru:"Место закрепится за этим браузером. Регистрация не нужна."},"Allow browser storage.":{uk:"Дозвольте зберігання даних у браузері.",ru:"Разрешите хранение данных в браузере."},"Move rejected. Updating position…":{uk:"Хід відхилено. Оновлюємо позицію…",ru:"Ход отклонён. Обновляем позицию…"},"Could not restore the position. Reload the page.":{uk:"Не вдалося відновити позицію. Оновіть сторінку.",ru:"Не удалось восстановить позицию. Обновите страницу."},"Restoring connection…":{uk:"Відновлюємо з’єднання…",ru:"Восстанавливаем соединение…"},"Server unavailable. Try reloading the page.":{uk:"Сервер не відповідає. Спробуйте оновити сторінку.",ru:"Сервер не отвечает. Попробуйте обновить страницу."},"First sign-in creates a profile with your name and photo.":{uk:"Перший вхід створить профіль із ніком і фото.",ru:"При первом входе создаётся профиль с ником и фото."},"Sign out":{uk:"Вийти",ru:"Выйти"},"Reopen the game via @FunnyChessGameBot.":{uk:"Відкрий гру заново через @FunnyChessGameBot.",ru:"Откройте игру заново через @FunnyChessGameBot."},"Sign-in canceled.":{uk:"Вхід скасовано.",ru:"Вход отменён."},"Sign-in failed. Reopen the game and try again.":{uk:"Не вдалося підтвердити вхід. Відкрий гру заново й повтори спробу.",ru:"Не удалось войти. Откройте игру заново и повторите попытку."},"Could not sign out. Try again.":{uk:"Не вдалося вийти. Спробуй ще раз.",ru:"Не удалось выйти. Попробуйте ещё раз."},"PNG screenshot":{uk:"Знімок PNG",ru:"Снимок PNG"},"Funny Chess screenshot":{uk:"Знімок Funny Chess",ru:"Снимок Funny Chess"},Close:{uk:"Закрити",ru:"Закрыть"},"Download PNG":{uk:"Завантажити PNG",ru:"Скачать PNG"},Share:{uk:"Поділитися",ru:"Поделиться"},"Could not save the PNG. Try again.":{uk:"Не вдалося створити знімок PNG. Спробуйте ще раз.",ru:"Не удалось создать снимок PNG. Попробуйте ещё раз."},"♟ Play Funny Chess with me! I’m waiting at the board.":{uk:"♟ Зіграємо у Funny Chess? Твій суперник уже за дошкою!",ru:"♟ Сыграем в Funny Chess? Я уже за доской!"},"UFO • First contact":{uk:"НЛО • Контакт на дошці",ru:"НЛО • Контакт на доске"},"Piano • The final chord":{uk:"Рояль • Останній акорд",ru:"Рояль • Последний аккорд"},"Balloon • No ticket":{uk:"Повітряна куля • Без квитка",ru:"Воздушный шар • Без билета"},"Whale • Making waves":{uk:"Кит • Море по коліна",ru:"Кит • Море по колено"},"Magician • A rabbit for a queen":{uk:"Фокусник • Кролик замість ферзя",ru:"Фокусник • Кролик вместо ферзя"},"Pterodactyl • Lunch from above":{uk:"Птеродактиль • Обід з неба",ru:"Птеродактиль • Обед с неба"},"Police • Under arrest":{uk:"Поліція • Шаховий арешт",ru:"Полиция • Шахматный арест"},"Trapdoor • Going down":{uk:"Пастка • Мінус поверх",ru:"Ловушка • Этажом ниже"},"Pistol • Black to move":{uk:"Пістолет • Хід чорних",ru:"Пистолет • Ход чёрных"},"3D chessboard. Select a piece, then a destination square.":{uk:"Тривимірна шахова дошка. Клацніть фігуру, потім поле призначення.",ru:"Трёхмерная шахматная доска. Выберите фигуру, затем поле назначения."},Stalemate:{uk:"Пат",ru:"Пат"},"Insufficient material":{uk:"Недостатньо матеріалу",ru:"Недостаточно материала"},"Threefold repetition":{uk:"Триразове повторення позиції",ru:"Троекратное повторение позиции"},"Fifty-move rule":{uk:"Правило 50 ходів",ru:"Правило 50 ходов"},"Time expired":{uk:"Час вичерпано",ru:"Время истекло"},Resignation:{uk:"Здача",ru:"Сдача"},"Draw by agreement":{uk:"За згодою гравців",ru:"По соглашению игроков"},"Draw by chess rules":{uk:"Нічия за правилами шахів",ru:"Ничья по правилам шахмат"},"Game over":{uk:"Партію завершено",ru:"Партия завершена"},"Your turn — check!":{uk:"Ваш хід — шах!",ru:"Ваш ход — шах!"},"No moves yet":{uk:"Ще немає ходів",ru:"Ходов пока нет"},Language:{uk:"Мова",ru:"Язык"},"Telegram is unavailable. You can play as a guest.":{uk:"Telegram недоступний. Можна грати як гість.",ru:"Telegram недоступен. Можно играть как гость."},Player:{uk:"Гравець",ru:"Игрок"},"Confirm sign-in in Telegram and return here.":{uk:"Підтвердь вхід у Telegram і повернися сюди.",ru:"Подтверди вход в Telegram и вернись сюда."},"Verifying your profile…":{uk:"Перевіряємо профіль…",ru:"Проверяем профиль…"},"Welcome to the Funny Chess team!":{uk:"Вітаємо в команді Funny Chess!",ru:"Добро пожаловать в команду Funny Chess!"},"Allow cookies to stay signed in.":{uk:"Дозволь файли cookie, щоб залишатися в профілі.",ru:"Разреши файлы cookie, чтобы оставаться в профиле."},"Sign-in timed out. Allow pop-ups and try again.":{uk:"Час входу вичерпано. Дозволь спливні вікна й спробуй ще раз.",ru:"Время входа истекло. Разреши всплывающие окна и попробуй снова."}};function F(i){return ps==="en"?i:xh[i][ps]}const Ou=["Draw","Victory","Defeat","Checkmate","Stalemate","Insufficient material","Threefold repetition","Fifty-move rule","Time expired","Resignation","Draw by agreement","Draw by chess rules","Game over"];function Hs(i){const e=Ou.find(t=>xh[t].uk===i);return e?F(e):i}function ku(){document.documentElement.lang=ps,document.documentElement.style.setProperty("--empty-moves",JSON.stringify(F("No moves yet"))),document.documentElement.style.setProperty("--history-label",JSON.stringify(F("Move list")));const i=document.querySelector("#language");for(const[n,s]of Object.entries(pa))i.add(new Option(s,n));i.value=ps;const e=document.querySelectorAll("#color,#minutes,#difficulty"),t=so+"-settings";try{const n=JSON.parse(sessionStorage.getItem(t)??"null");sessionStorage.removeItem(t);for(const s of e)Array.from(s.options).some(r=>r.value===n?.[s.id])&&(s.value=n[s.id])}catch{}i.onchange=()=>{const n=new URL(location.href);document.getElementById("friend-back").hidden||n.searchParams.set("mode","friend");try{sessionStorage.setItem(t,JSON.stringify(Object.fromEntries(Array.from(e,s=>[s.id,s.value])))),localStorage.setItem(so,i.value),n.searchParams.delete("lang")}catch{n.searchParams.set("lang",i.value)}location.replace(n.href)}}const Vs=new URLSearchParams(location.search),$l=Vs.get("tgWebAppStartParam"),Ei=Vs.get("tg")==="1"||Vs.has("tgWebAppStartParam")||new URLSearchParams(location.hash.slice(1)).has("tgWebAppVersion"),hl=Vs.get("room")||($l?.startsWith("room_")?$l.slice(5):null),bo=Ei&&!hl?Vs.get("mode"):null;function Bu(){if(!Ei)return;document.documentElement.classList.add("telegram");const i=()=>{const e=window.Telegram?.WebApp;e&&(e.ready(),e.expand(),e.isVersionAtLeast?.("7.7")&&e.disableVerticalSwipes?.())};window.Telegram?.WebApp?i():document.getElementById("telegram-sdk")?.addEventListener("load",i,{once:!0})}function Sh(i){return"https://t.me/FunnyChessGameBot?startapp=room_"+encodeURIComponent(i)}function zu(i){const t="https://t.me/share/url?"+new URLSearchParams({url:Sh(i),text:F("♟ Play Funny Chess with me! I’m waiting at the board.")}),n=window.Telegram?.WebApp;n?.openTelegramLink&&n.isVersionAtLeast?.("6.1")?n.openTelegramLink(t):window.open(t,"_blank","noopener,noreferrer")}function Gu(){const i=document.getElementById("account"),e=document.querySelector("#login"),t=document.getElementById("nick"),n=document.getElementById("portrait"),s=document.getElementById("account-note"),r=Ei,o=crypto.randomUUID(),a=()=>window.Telegram?.WebApp?.initData;async function l(v,m){const g=await fetch("/api/account",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:v,mini:r,proof:m,language:ps,challenge:o}),signal:AbortSignal.timeout(15e3)});if(!g.ok)throw Error("Account unavailable");return g.json()}function c(v){if(i.hidden=!1,e.disabled=!1,t.textContent=v?.name??F("Guest"),s.textContent=v?"":F("First sign-in creates a profile with your name and photo."),e.textContent=F(v?"Sign out":"Sign in with Telegram"),n.hidden=!v,n.replaceChildren(),v){const m=Array.from(v.name.replace(/^@/,""))[0]?.toUpperCase()??"♟";if(n.textContent=m,v.avatar){const g=new Image;g.alt="",g.referrerPolicy="no-referrer",g.onerror=()=>{g.parentNode===n&&(n.textContent=m)},g.src=v.avatar,n.replaceChildren(g)}}}async function d(v){if(!v){e.disabled=!1,s.textContent=F(r?"Reopen the game via @FunnyChessGameBot.":"Sign-in canceled.");return}e.disabled=!0,s.textContent=F("Verifying your profile…");try{const{profile:m,created:g}=await l("login",v);if(!m)throw Error();f(m),g&&(s.textContent=F("Welcome to the Funny Chess team!"));const x=await l("status",r?v:void 0).catch(()=>null);x&&!x.profile&&t.textContent===m.name&&(s.textContent=F("Allow cookies to stay signed in."))}catch{r||await u().catch(()=>{}),e.disabled=!1,s.textContent=F("Sign-in failed. Reopen the game and try again.")}}function f(v){c(v),e.onclick=async()=>{e.disabled=!0;try{await l("logout"),i.hidden=!0,await u()}catch{s.textContent=F("Could not sign out. Try again."),e.disabled=!1}}}async function u(){let v=await l("status");if(r&&v.resume&&a()&&(v=await l("status",a())),v.profile)return f(v.profile);if(r){c(),e.onclick=()=>{d(a())};return}const{client_id:m,nonce:g}=v;if(!m||!g)return;const x=()=>{c(),e.onclick=()=>{e.disabled=!0,s.textContent=F("Confirm sign-in in Telegram and return here.");let S=!0;const T=setTimeout(()=>{S=!1,e.disabled=!1,s.textContent=F("Sign-in timed out. Allow pop-ups and try again.")},12e4);window.Telegram?.Login?.auth({client_id:m,nonce:g,scope:v.welcome?["profile","write"]:["profile"],lang:ps},E=>{S&&(S=!1,clearTimeout(T),d(E?.id_token))})}};if(window.Telegram?.Login)return x();const M=document.createElement("script");M.src="https://oauth.telegram.org/js/telegram-login.js?6",M.onload=x,M.onerror=()=>{c(),s.textContent=F("Telegram is unavailable. You can play as a guest."),e.disabled=!0},document.head.append(M)}const h=()=>{u().catch(()=>{i.hidden=!0})},p=document.getElementById("telegram-sdk");r&&p&&!window.Telegram?.WebApp?p.addEventListener("load",h,{once:!0}):h()}async function Hu(i){const{width:e,height:t}=i,n=i.getContext("2d"),s=Math.round(Math.min(e*.039,t*.034)),r="650 "+s+'px "Inter Variable", sans-serif',o=new Image;o.src="./favicon.svg";const a="Funny Chess";await Promise.all([o.decode(),document.fonts.load(r,a).catch(()=>[])]);const l=n.createLinearGradient(0,t-s*3.6,0,t);l.addColorStop(0,"rgba(0,0,0,0)"),l.addColorStop(1,"rgba(0,0,0,.58)"),n.fillStyle=l,n.fillRect(0,t-s*3.6,e,s*3.6),n.font=r;const c=Math.round(s*1.35),d=Math.round((e-c-s*.3-n.measureText(a).width)/2),f=Math.round(t-s*1.3);return n.globalAlpha=.91,n.shadowColor="rgba(0,0,0,.65)",n.shadowBlur=s*.22,n.drawImage(o,d,f-c/2,c,c),n.fillStyle="#fff",n.textBaseline="middle",n.fillText(a,d+c+s*.3,f+s*.06),new Promise((u,h)=>i.toBlob(p=>p?u(p):h(new Error("PNG export failed")),"image/png"))}function Vu(i){const e=new File([i],"funny-chess-"+Date.now()+".png",{type:"image/png"}),t=URL.createObjectURL(e),n=document.createElement("a");if(n.href=t,n.download=e.name,!Ei){document.body.append(n),n.click(),n.remove(),window.setTimeout(()=>URL.revokeObjectURL(t),6e4);return}const s=document.createElement("dialog");s.className="modal-card snapshot-preview",s.setAttribute("aria-label",F("PNG screenshot"));const r=new Image;r.src=t,r.alt=F("Funny Chess screenshot");const o=document.createElement("button");if(o.textContent=F("Close"),o.onclick=()=>s.close(),n.textContent=F("Download PNG"),s.append(r,n),navigator.canShare?.({files:[e]})){const a=document.createElement("button");a.textContent=F("Share"),a.onclick=async()=>{try{await navigator.share({files:[e]})}catch(l){l instanceof DOMException&&l.name==="AbortError"||(a.hidden=!0)}},s.append(a)}s.append(o),s.onclose=()=>{s.remove(),URL.revokeObjectURL(t)},document.body.append(s),s.showModal()}function Wu(i,e){for(const t of document.querySelectorAll("[data-snapshot]"))t.onclick=async()=>{if(!i.frameWriter)try{Vu(await Hu(i.snapshot()))}catch{e(F("Could not save the PNG. Try again."))}}}const Fi=i=>`<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${i}</svg>`,Xu={back:"M20 12H4m7-7-7 7 7 7",undo:"M9 5 3 11l6 6M3 11h11a6 6 0 0 1 6 6v2",camera:"M3 7h4l2-3h6l2 3h4v13H3z M16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0",orbit:"M2 12a10 5 0 1 0 20 0 10 5 0 1 0-20 0M12 3v18m-3-3 3 3 3-3",hint:"M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9z M10 21h4",moon:"M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z",sun:"M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1",sound:"M3 9h4l5-4v14l-5-4H3z M16 9a5 5 0 0 1 0 6m3-9a9 9 0 0 1 0 12",mute:"M3 9h4l5-4v14l-5-4H3z M16 10l5 5m0-5-5 5",bot:"M12 3v4M5 7h14v12H5z M2 11v4m20-4v4M9 12v2m6-2v2",user:"M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0",link:"M10 14l4-4M7 11l-2 2a4.25 4.25 0 0 0 6 6l2-2m4-4 2-2a4.25 4.25 0 0 0-6-6l-2 2",copy:"M9 9h11v12H9zM5 15H3V3h11v2",send:"M3 11 21 3l-5 18-5-6-3 3v-5l8-6-6 7",play:"M6 4v16l13-8z",repeat:"M3 11a9 9 0 1 1 2 7M3 4v7h7",record:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",film:"M3 4h18v16H3zM7 4v16M17 4v16M3 9h4m10 0h4M3 15h4m10 0h4",download:"M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5",flag:"M5 21V4m0 1c6-6 8 4 15-1v10c-7 5-9-5-15 1"},bt=i=>Fi(`<path d="${Xu[i]}"/>`),ma=i=>bt(i?"sound":"mute"),Yl='<img width="26" height="26" src="./favicon.svg" alt="">',qu="modulepreload",$u=function(i,e){return new URL(i,e).href},Kl={},Yu=function(e,t,n){let s=Promise.resolve();if(t&&t.length>0){let c=function(d){return Promise.all(d.map(f=>Promise.resolve(f).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const o=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),l=a?.nonce||a?.getAttribute("nonce");s=c(t.map(d=>{if(d=$u(d,n),d in Kl)return;Kl[d]=!0;const f=d.endsWith(".css"),u=f?'[rel="stylesheet"]':"";if(n)for(let p=o.length-1;p>=0;p--){const v=o[p];if(v.href===d&&(!f||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${u}`))return;const h=document.createElement("link");if(h.rel=f?"stylesheet":qu,f||(h.as="script"),h.crossOrigin="",h.href=d,l&&h.setAttribute("nonce",l),document.head.appendChild(h),f)return new Promise((p,v)=>{h.addEventListener("load",p),h.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${d}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})};const ul="187",yi={ROTATE:0,DOLLY:1,PAN:2},ls={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ku=0,Zl=1,Zu=2,Kr=1,Mh=2,Ds=3,Bi=0,vn=1,In=2,ds=0,Os=1,Jl=2,Ql=3,jl=4,Ju=5,as=100,Qu=101,ju=102,ed=103,td=104,nd=200,id=201,sd=202,rd=203,yh=204,Eh=205,od=206,ad=207,ld=208,cd=209,hd=210,ud=211,dd=212,fd=213,pd=214,ga=0,_a=1,va=2,Ws=3,xa=4,Sa=5,Ma=6,ya=7,bh=0,md=1,gd=2,si=0,wh=1,Th=2,Ah=3,dl=4,Rh=5,Ch=6,Ph=7,Lh=300,ms=301,Xs=302,wo=303,To=304,ro=1e3,ii=1001,Ea=1002,Zt=1003,_d=1004,vr=1005,gn=1006,Ao=1007,Si=1008,En=1009,Dh=1010,Ih=1011,qs=1012,fl=1013,$n=1014,Wn=1015,Yn=1016,pl=1017,ml=1018,gs=1020,Nh=35902,Uh=35899,Fh=1021,Oh=1022,Xn=1023,bi=1026,Mi=1027,kh=1028,gl=1029,zi=1030,_l=1031,vl=1033,Zr=33776,Jr=33777,Qr=33778,jr=33779,ba=35840,wa=35841,Ta=35842,Aa=35843,Ra=36196,Ca=37492,Pa=37496,La=37488,Da=37489,oo=37490,Ia=37491,Na=37808,Ua=37809,Fa=37810,Oa=37811,ka=37812,Ba=37813,za=37814,Ga=37815,Ha=37816,Va=37817,Wa=37818,Xa=37819,qa=37820,$a=37821,Ya=36492,Ka=36494,Za=36495,Ja=36283,Qa=36284,ao=36285,ja=36286,vd=3200,el=0,xd=1,xi="",dn="srgb",lo="srgb-linear",co="linear",Mt="srgb",Ro=7680,Sd=519,Md=512,yd=513,Ed=514,Bh=515,bd=516,wd=517,zh=518,Gh=519,Td=35044,ec="300 es",Un=2e3,$s=2001;function Ad(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ho(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rd(){const i=ho("canvas");return i.style.display="block",i}const tc={};function nc(...i){const e="THREE."+i.shift();console.log(e,...i)}function Hh(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qe(...i){i=Hh(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function gt(...i){i=Hh(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function eo(...i){const e=i.join(" ");e in tc||(tc[e]=!0,qe(...i))}function Cd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Pd={[ga]:ga,[va]:Ma,[xa]:xa,[Ws]:Sa,[_a]:_a,[Ma]:va,[ya]:ya,[Sa]:Ws};class Ti{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ic=1234567;const ks=Math.PI/180,Ys=180/Math.PI;function Wi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function $e(i,e,t){return Math.max(e,Math.min(t,i))}function xl(i,e){return(i%e+e)%e}function Ld(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Dd(i,e,t){return i!==e?(t-i)/(e-i):0}function Bs(i,e,t){return(1-t)*i+t*e}function Id(i,e,t,n){return Bs(i,e,1-Math.exp(-t*n))}function Nd(i,e=1){return e-Math.abs(xl(i,e*2)-e)}function Ud(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Fd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Od(i,e){return i+Math.floor(Math.random()*(e-i+1))}function kd(i,e){return i+Math.random()*(e-i)}function Bd(i){return i*(.5-Math.random())}function zd(i){i!==void 0&&(ic=i);let e=ic+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Gd(i){return i*ks}function Hd(i){return i*Ys}function Vd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Wd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Vh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xd(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),d=o((e+n)/2),f=r((e-n)/2),u=o((e-n)/2),h=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*d,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*d,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*d,a*c);break;case"XZX":i.set(a*d,l*p,l*h,a*c);break;case"YXY":i.set(l*h,a*d,l*p,a*c);break;case"ZYZ":i.set(l*p,l*h,a*d,a*c);break;default:qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Sl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wh(i,e){if(e.constructor===Float32Array)return i;const t=Sl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Xh(i,e){if(e.constructor===Float32Array)return i;const t=Sl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Dt={DEG2RAD:ks,RAD2DEG:Ys,generateUUID:Wi,clamp:$e,euclideanModulo:xl,mapLinear:Ld,inverseLerp:Dd,lerp:Bs,damp:Id,pingpong:Nd,smoothstep:Ud,smootherstep:Fd,randInt:Od,randFloat:kd,randFloatSpread:Bd,seededRandom:zd,degToRad:Gd,radToDeg:Hd,isPowerOfTwo:Vd,ceilPowerOfTwo:Wd,floorPowerOfTwo:Vh,setQuaternionFromProperEuler:Xd,normalize:Xh,denormalize:Wh},Hl=class Hl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Hl.prototype.isVector2=!0;let he=Hl;class oi{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],d=n[s+2],f=n[s+3],u=r[o+0],h=r[o+1],p=r[o+2],v=r[o+3];if(f!==v||l!==u||c!==h||d!==p){let m=l*u+c*h+d*p+f*v;m<0&&(u=-u,h=-h,p=-p,v=-v,m=-m);let g=1-a;if(m<.9995){const x=Math.acos(m),M=Math.sin(x);g=Math.sin(g*x)/M,a=Math.sin(a*x)/M,l=l*g+u*a,c=c*g+h*a,d=d*g+p*a,f=f*g+v*a}else{l=l*g+u*a,c=c*g+h*a,d=d*g+p*a,f=f*g+v*a;const x=1/Math.sqrt(l*l+c*c+d*d+f*f);l*=x,c*=x,d*=x,f*=x}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],d=n[s+3],f=r[o],u=r[o+1],h=r[o+2],p=r[o+3];return e[t]=a*p+d*f+l*h-c*u,e[t+1]=l*p+d*u+c*f-a*h,e[t+2]=c*p+d*h+a*u-l*f,e[t+3]=d*p-a*f-l*u-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),d=a(s/2),f=a(r/2),u=l(n/2),h=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*d*f+c*h*p,this._y=c*h*f-u*d*p,this._z=c*d*p+u*h*f,this._w=c*d*f-u*h*p;break;case"YXZ":this._x=u*d*f+c*h*p,this._y=c*h*f-u*d*p,this._z=c*d*p-u*h*f,this._w=c*d*f+u*h*p;break;case"ZXY":this._x=u*d*f-c*h*p,this._y=c*h*f+u*d*p,this._z=c*d*p+u*h*f,this._w=c*d*f-u*h*p;break;case"ZYX":this._x=u*d*f-c*h*p,this._y=c*h*f+u*d*p,this._z=c*d*p-u*h*f,this._w=c*d*f+u*h*p;break;case"YZX":this._x=u*d*f+c*h*p,this._y=c*h*f+u*d*p,this._z=c*d*p-u*h*f,this._w=c*d*f-u*h*p;break;case"XZY":this._x=u*d*f-c*h*p,this._y=c*h*f-u*d*p,this._z=c*d*p+u*h*f,this._w=c*d*f+u*h*p;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],d=t[6],f=t[10],u=n+a+f;if(u>0){const h=.5/Math.sqrt(u+1);this._w=.25/h,this._x=(d-l)*h,this._y=(r-c)*h,this._z=(o-s)*h}else if(n>a&&n>f){const h=2*Math.sqrt(1+n-a-f);this._w=(d-l)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+c)/h}else if(a>f){const h=2*Math.sqrt(1+a-n-f);this._w=(r-c)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(l+d)/h}else{const h=2*Math.sqrt(1+f-n-a);this._w=(o-s)/h,this._x=(r+c)/h,this._y=(l+d)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+o*a+s*c-r*l,this._y=s*d+o*l+r*a-n*c,this._z=r*d+o*c+n*l-s*a,this._w=o*d-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Vl=class Vl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),d=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*d,this.y=n+l*d+a*c-r*f,this.z=s+l*f+r*d-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Co.copy(this).projectOnVector(e),this.sub(Co)}reflect(e){return this.sub(Co.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Vl.prototype.isVector3=!0;let I=Vl;const Co=new I,sc=new oi,Wl=class Wl{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){const d=this.elements;return d[0]=e,d[1]=s,d[2]=a,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],d=n[4],f=n[7],u=n[2],h=n[5],p=n[8],v=s[0],m=s[3],g=s[6],x=s[1],M=s[4],S=s[7],T=s[2],E=s[5],_=s[8];return r[0]=o*v+a*x+l*T,r[3]=o*m+a*M+l*E,r[6]=o*g+a*S+l*_,r[1]=c*v+d*x+f*T,r[4]=c*m+d*M+f*E,r[7]=c*g+d*S+f*_,r[2]=u*v+h*x+p*T,r[5]=u*m+h*M+p*E,r[8]=u*g+h*S+p*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8];return t*o*d-t*a*c-n*r*d+n*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],f=d*o-a*c,u=a*l-d*r,h=c*r-o*l,p=t*f+n*u+s*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=f*v,e[1]=(s*c-d*n)*v,e[2]=(a*n-s*o)*v,e[3]=u*v,e[4]=(d*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=h*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return eo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Po.makeScale(e,t)),this}rotate(e){return eo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Po.makeRotation(-e)),this}translate(e,t){return eo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Po.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Wl.prototype.isMatrix3=!0;let Je=Wl;const Po=new Je,rc=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oc=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qd(){const i={enabled:!0,workingColorSpace:lo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mt&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xi?co:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[lo]:{primaries:e,whitePoint:n,transfer:co,toXYZ:rc,fromXYZ:oc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:rc,fromXYZ:oc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),i}const dt=qd();function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let $i;class $d{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{$i===void 0&&($i=ho("canvas")),$i.width=e.width,$i.height=e.height;const s=$i.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=$i}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ho("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ri(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ri(t[n]/255)*255):t[n]=ri(t[n]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Yd=0;class Ml{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Wi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Lo(s[o].image)):r.push(Lo(s[o]))}else r=Lo(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Lo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$d.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}let Kd=0;const Do=new I;class cn extends Ti{constructor(e=cn.DEFAULT_IMAGE,t=cn.DEFAULT_MAPPING,n=ii,s=ii,r=gn,o=Si,a=Xn,l=En,c=cn.DEFAULT_ANISOTROPY,d=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Wi(),this.name="",this.source=new Ml(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Do).x}get height(){return this.source.getSize(Do).y}get depth(){return this.source.getSize(Do).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ro:e.x=e.x-Math.floor(e.x);break;case ii:e.x=e.x<0?0:1;break;case Ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ro:e.y=e.y-Math.floor(e.y);break;case ii:e.y=e.y<0?0:1;break;case Ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Lh;cn.DEFAULT_ANISOTROPY=1;const Xl=class Xl{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],d=l[4],f=l[8],u=l[1],h=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(d-u)<.01&&Math.abs(f-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(f+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+h+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,S=(h+1)/2,T=(g+1)/2,E=(d+u)/4,_=(f+v)/4,y=(p+m)/4;return M>S&&M>T?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=E/n,r=_/n):S>T?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=E/s,r=y/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=_/r,s=y/r),this.set(n,s,r,t),this}let x=Math.sqrt((m-p)*(m-p)+(f-v)*(f-v)+(u-d)*(u-d));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(f-v)/x,this.z=(u-d)/x,this.w=Math.acos((c+h+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Xl.prototype.isVector4=!0;let Ct=Xl;class Zd extends Ti{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new cn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ml(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qn extends Zd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class qh extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jd extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const mo=class mo{constructor(e,t,n,s,r,o,a,l,c,d,f,u,h,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,d,f,u,h,p,v,m)}set(e,t,n,s,r,o,a,l,c,d,f,u,h,p,v,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=d,g[10]=f,g[14]=u,g[3]=h,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new mo().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Yi.setFromMatrixColumn(e,0).length(),r=1/Yi.setFromMatrixColumn(e,1).length(),o=1/Yi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const u=o*d,h=o*f,p=a*d,v=a*f;t[0]=l*d,t[4]=-l*f,t[8]=c,t[1]=h+p*c,t[5]=u-v*c,t[9]=-a*l,t[2]=v-u*c,t[6]=p+h*c,t[10]=o*l}else if(e.order==="YXZ"){const u=l*d,h=l*f,p=c*d,v=c*f;t[0]=u+v*a,t[4]=p*a-h,t[8]=o*c,t[1]=o*f,t[5]=o*d,t[9]=-a,t[2]=h*a-p,t[6]=v+u*a,t[10]=o*l}else if(e.order==="ZXY"){const u=l*d,h=l*f,p=c*d,v=c*f;t[0]=u-v*a,t[4]=-o*f,t[8]=p+h*a,t[1]=h+p*a,t[5]=o*d,t[9]=v-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const u=o*d,h=o*f,p=a*d,v=a*f;t[0]=l*d,t[4]=p*c-h,t[8]=u*c+v,t[1]=l*f,t[5]=v*c+u,t[9]=h*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const u=o*l,h=o*c,p=a*l,v=a*c;t[0]=l*d,t[4]=v-u*f,t[8]=p*f+h,t[1]=f,t[5]=o*d,t[9]=-a*d,t[2]=-c*d,t[6]=h*f+p,t[10]=u-v*f}else if(e.order==="XZY"){const u=o*l,h=o*c,p=a*l,v=a*c;t[0]=l*d,t[4]=-f,t[8]=c*d,t[1]=u*f+v,t[5]=o*d,t[9]=h*f-p,t[2]=p*f-h,t[6]=a*d,t[10]=v*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qd,e,jd)}lookAt(e,t,n){const s=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),hi.crossVectors(n,xn),hi.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),hi.crossVectors(n,xn)),hi.normalize(),xr.crossVectors(xn,hi),s[0]=hi.x,s[4]=xr.x,s[8]=xn.x,s[1]=hi.y,s[5]=xr.y,s[9]=xn.y,s[2]=hi.z,s[6]=xr.z,s[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],d=n[1],f=n[5],u=n[9],h=n[13],p=n[2],v=n[6],m=n[10],g=n[14],x=n[3],M=n[7],S=n[11],T=n[15],E=s[0],_=s[4],y=s[8],P=s[12],R=s[1],D=s[5],k=s[9],N=s[13],L=s[2],W=s[6],Z=s[10],q=s[14],le=s[3],Y=s[7],ne=s[11],ae=s[15];return r[0]=o*E+a*R+l*L+c*le,r[4]=o*_+a*D+l*W+c*Y,r[8]=o*y+a*k+l*Z+c*ne,r[12]=o*P+a*N+l*q+c*ae,r[1]=d*E+f*R+u*L+h*le,r[5]=d*_+f*D+u*W+h*Y,r[9]=d*y+f*k+u*Z+h*ne,r[13]=d*P+f*N+u*q+h*ae,r[2]=p*E+v*R+m*L+g*le,r[6]=p*_+v*D+m*W+g*Y,r[10]=p*y+v*k+m*Z+g*ne,r[14]=p*P+v*N+m*q+g*ae,r[3]=x*E+M*R+S*L+T*le,r[7]=x*_+M*D+S*W+T*Y,r[11]=x*y+M*k+S*Z+T*ne,r[15]=x*P+M*N+S*q+T*ae,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],d=e[2],f=e[6],u=e[10],h=e[14],p=e[3],v=e[7],m=e[11],g=e[15],x=l*h-c*u,M=a*h-c*f,S=a*u-l*f,T=o*h-c*d,E=o*u-l*d,_=o*f-a*d;return t*(v*x-m*M+g*S)-n*(p*x-m*T+g*E)+s*(p*M-v*T+g*_)-r*(p*S-v*E+m*_)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],d=e[10];return t*(o*d-a*c)-n*(r*d-a*l)+s*(r*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],f=e[9],u=e[10],h=e[11],p=e[12],v=e[13],m=e[14],g=e[15],x=t*a-n*o,M=t*l-s*o,S=t*c-r*o,T=n*l-s*a,E=n*c-r*a,_=s*c-r*l,y=d*v-f*p,P=d*m-u*p,R=d*g-h*p,D=f*m-u*v,k=f*g-h*v,N=u*g-h*m,L=x*N-M*k+S*D+T*R-E*P+_*y;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const W=1/L;return e[0]=(a*N-l*k+c*D)*W,e[1]=(s*k-n*N-r*D)*W,e[2]=(v*_-m*E+g*T)*W,e[3]=(u*E-f*_-h*T)*W,e[4]=(l*R-o*N-c*P)*W,e[5]=(t*N-s*R+r*P)*W,e[6]=(m*S-p*_-g*M)*W,e[7]=(d*_-u*S+h*M)*W,e[8]=(o*k-a*R+c*y)*W,e[9]=(n*R-t*k-r*y)*W,e[10]=(p*E-v*S+g*x)*W,e[11]=(f*S-d*E-h*x)*W,e[12]=(a*P-o*D-l*y)*W,e[13]=(t*D-n*P+s*y)*W,e[14]=(v*M-p*T-m*x)*W,e[15]=(d*T-f*M+u*x)*W,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,d=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,d*a+n,d*l-s*o,0,c*l-s*a,d*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,d=o+o,f=a+a,u=r*c,h=r*d,p=r*f,v=o*d,m=o*f,g=a*f,x=l*c,M=l*d,S=l*f,T=n.x,E=n.y,_=n.z;return s[0]=(1-(v+g))*T,s[1]=(h+S)*T,s[2]=(p-M)*T,s[3]=0,s[4]=(h-S)*E,s[5]=(1-(u+g))*E,s[6]=(m+x)*E,s[7]=0,s[8]=(p+M)*_,s[9]=(m-x)*_,s[10]=(1-(u+v))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Yi.set(s[0],s[1],s[2]).length();const a=Yi.set(s[4],s[5],s[6]).length(),l=Yi.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Pn.copy(this);const c=1/o,d=1/a,f=1/l;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=d,Pn.elements[5]*=d,Pn.elements[6]*=d,Pn.elements[8]*=f,Pn.elements[9]*=f,Pn.elements[10]*=f,t.setFromRotationMatrix(Pn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Un,l=!1){const c=this.elements,d=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),h=(n+s)/(n-s);let p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===Un)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===$s)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Un,l=!1){const c=this.elements,d=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),h=-(n+s)/(n-s);let p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===Un)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===$s)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};mo.prototype.isMatrix4=!0;let Tt=mo;const Yi=new I,Pn=new Tt,Qd=new I(0,0,0),jd=new I(1,1,1),hi=new I,xr=new I,xn=new I,ac=new Tt,lc=new oi;class wi{constructor(e=0,t=0,n=0,s=wi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],d=s[9],f=s[2],u=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin($e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$e(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-$e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,h),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ac.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ac,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lc.setFromEuler(this),this.setFromQuaternion(lc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}wi.DEFAULT_ORDER="XYZ";class yl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ef=0;const cc=new I,Ki=new oi,Qn=new Tt,Sr=new I,Ts=new I,tf=new I,nf=new oi,hc=new I(1,0,0),uc=new I(0,1,0),dc=new I(0,0,1),fc={type:"added"},sf={type:"removed"},Zi={type:"childadded",child:null},Io={type:"childremoved",child:null};class Qt extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=Wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Qt.DEFAULT_UP.clone();const e=new I,t=new wi,n=new oi,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Tt},normalMatrix:{value:new Je}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=Qt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ki.setFromAxisAngle(e,t),this.quaternion.multiply(Ki),this}rotateOnWorldAxis(e,t){return Ki.setFromAxisAngle(e,t),this.quaternion.premultiply(Ki),this}rotateX(e){return this.rotateOnAxis(hc,e)}rotateY(e){return this.rotateOnAxis(uc,e)}rotateZ(e){return this.rotateOnAxis(dc,e)}translateOnAxis(e,t){return cc.copy(e).applyQuaternion(this.quaternion),this.position.add(cc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hc,e)}translateY(e){return this.translateOnAxis(uc,e)}translateZ(e){return this.translateOnAxis(dc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Sr.copy(e):Sr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(Ts,Sr,this.up):Qn.lookAt(Sr,Ts,this.up),this.quaternion.setFromRotationMatrix(Qn),s&&(Qn.extractRotation(s.matrixWorld),Ki.setFromRotationMatrix(Qn),this.quaternion.premultiply(Ki.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(gt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fc),Zi.child=e,this.dispatchEvent(Zi),Zi.child=null):gt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sf),Io.child=e,this.dispatchEvent(Io),Io.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fc),Zi.child=e,this.dispatchEvent(Zi),Zi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,e,tf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,nf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),d=o(e.images),f=o(e.shapes),u=o(e.skeletons),h=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),h.length>0&&(n.animations=h),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const l=[];for(const c in a){const d=a[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Qt.DEFAULT_UP=new I(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class St extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const rf={type:"move"};class No{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new St,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new St,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new St,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const d=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=d.position.distanceTo(f.position),h=.02,p=.005;c.inputState.pinching&&u>h+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=h-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(rf)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new St;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const $h={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},Mr={h:0,s:0,l:0};function Uo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class ft{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=xl(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Uo(o,r,e+1/3),this.g=Uo(o,r,e),this.b=Uo(o,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=dn){function n(r){r!==void 0&&parseFloat(r)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dn){const n=$h[e.toLowerCase()];return n!==void 0?this.setHex(n,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ri(e.r),this.g=ri(e.g),this.b=ri(e.b),this}copyLinearToSRGB(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dn){return dt.workingToColorSpace(sn.copy(this),e),Math.round($e(sn.r*255,0,255))*65536+Math.round($e(sn.g*255,0,255))*256+Math.round($e(sn.b*255,0,255))}getHexString(e=dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(sn.copy(this),t);const n=sn.r,s=sn.g,r=sn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const d=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=d<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=dn){dt.workingToColorSpace(sn.copy(this),e);const t=sn.r,n=sn.g,s=sn.b;return e!==dn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ui),this.setHSL(ui.h+e,ui.s+t,ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ui),e.getHSL(Mr);const n=Bs(ui.h,Mr.h,t),s=Bs(ui.s,Mr.s,t),r=Bs(ui.l,Mr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const sn=new ft;ft.NAMES=$h;class uo{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ft(e),this.near=t,this.far=n}clone(){return new uo(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class of extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wi,this.environmentIntensity=1,this.environmentRotation=new wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ln=new I,jn=new I,Fo=new I,ei=new I,Ji=new I,Qi=new I,pc=new I,Oo=new I,ko=new I,Bo=new I,zo=new Ct,Go=new Ct,Ho=new Ct;class Nn{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ln.subVectors(e,t),s.cross(Ln);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ln.subVectors(s,t),jn.subVectors(n,t),Fo.subVectors(e,t);const o=Ln.dot(Ln),a=Ln.dot(jn),l=Ln.dot(Fo),c=jn.dot(jn),d=jn.dot(Fo),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;const u=1/f,h=(c*l-a*d)*u,p=(o*d-a*l)*u;return r.set(1-h-p,p,h)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ei.x),l.addScaledVector(o,ei.y),l.addScaledVector(a,ei.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return zo.setScalar(0),Go.setScalar(0),Ho.setScalar(0),zo.fromBufferAttribute(e,t),Go.fromBufferAttribute(e,n),Ho.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(zo,r.x),o.addScaledVector(Go,r.y),o.addScaledVector(Ho,r.z),o}static isFrontFacing(e,t,n,s){return Ln.subVectors(n,t),jn.subVectors(e,t),Ln.cross(jn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ln.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),Ln.cross(jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Nn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Nn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Nn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Nn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Nn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;Ji.subVectors(s,n),Qi.subVectors(r,n),Oo.subVectors(e,n);const l=Ji.dot(Oo),c=Qi.dot(Oo);if(l<=0&&c<=0)return t.copy(n);ko.subVectors(e,s);const d=Ji.dot(ko),f=Qi.dot(ko);if(d>=0&&f<=d)return t.copy(s);const u=l*f-d*c;if(u<=0&&l>=0&&d<=0&&l-d>0)return o=l/(l-d),t.copy(n).addScaledVector(Ji,o);Bo.subVectors(e,r);const h=Ji.dot(Bo),p=Qi.dot(Bo);if(p>=0&&h<=p)return t.copy(r);const v=h*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Qi,a);const m=d*p-h*f;if(m<=0&&f-d>=0&&h-p>=0)return pc.subVectors(r,s),a=(f-d)/(f-d+(h-p)),t.copy(s).addScaledVector(pc,a);const g=1/(m+v+u);return o=v*g,a=u*g,t.copy(n).addScaledVector(Ji,o).addScaledVector(Qi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Gi{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Dn):Dn.fromBufferAttribute(r,o),Dn.applyMatrix4(e.matrixWorld),this.expandByPoint(Dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yr.copy(n.boundingBox)),yr.applyMatrix4(e.matrixWorld),this.union(yr)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Dn),Dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(As),Er.subVectors(this.max,As),ji.subVectors(e.a,As),es.subVectors(e.b,As),ts.subVectors(e.c,As),di.subVectors(es,ji),fi.subVectors(ts,es),Pi.subVectors(ji,ts);let t=[0,-di.z,di.y,0,-fi.z,fi.y,0,-Pi.z,Pi.y,di.z,0,-di.x,fi.z,0,-fi.x,Pi.z,0,-Pi.x,-di.y,di.x,0,-fi.y,fi.x,0,-Pi.y,Pi.x,0];return!Vo(t,ji,es,ts,Er)||(t=[1,0,0,0,1,0,0,0,1],!Vo(t,ji,es,ts,Er))?!1:(br.crossVectors(di,fi),t=[br.x,br.y,br.z],Vo(t,ji,es,ts,Er))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ti=[new I,new I,new I,new I,new I,new I,new I,new I],Dn=new I,yr=new Gi,ji=new I,es=new I,ts=new I,di=new I,fi=new I,Pi=new I,As=new I,Er=new I,br=new I,Li=new I;function Vo(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Li.fromArray(i,r);const a=s.x*Math.abs(Li.x)+s.y*Math.abs(Li.y)+s.z*Math.abs(Li.z),l=e.dot(Li),c=t.dot(Li),d=n.dot(Li);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}const Ut=new I,wr=new he;let af=0;class Oi extends Ti{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:af++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Td,this.updateRanges=[],this.gpuType=Wn,this.version=0,this._normalizationScale=e!==void 0?Sl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wr.fromBufferAttribute(this,t),wr.applyMatrix3(e),this.setXY(t,wr.x,wr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Wh(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Xh(e,this.array)}}class Yh extends Oi{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Kh extends Oi{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class at extends Oi{constructor(e,t,n){super(new Float32Array(e),t,n)}}const lf=new Gi,Rs=new I,Wo=new I;class El{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):lf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Rs.subVectors(e,this.center);const t=Rs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Rs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Rs.copy(e.center).add(Wo)),this.expandByPoint(Rs.copy(e.center).sub(Wo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let cf=0;const Tn=new Tt,Xo=new Qt,ns=new I,Sn=new Gi,Cs=new Gi,Vt=new I;class $t extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=Wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ad(e)?Kh:Yh)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,n){return Tn.makeTranslation(e,t,n),this.applyMatrix4(Tn),this}scale(e,t,n){return Tn.makeScale(e,t,n),this.applyMatrix4(Tn),this}lookAt(e){return Xo.lookAt(e),Xo.updateMatrix(),this.applyMatrix4(Xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ns).negate(),this.translate(ns.x,ns.y,ns.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new at(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new El);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Cs.setFromBufferAttribute(a),this.morphTargetsRelative?(Vt.addVectors(Sn.min,Cs.min),Sn.expandByPoint(Vt),Vt.addVectors(Sn.max,Cs.max),Sn.expandByPoint(Vt)):(Sn.expandByPoint(Cs.min),Sn.expandByPoint(Cs.max))}Sn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Vt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Vt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)Vt.fromBufferAttribute(a,c),l&&(ns.fromBufferAttribute(e,c),Vt.add(ns)),s=Math.max(s,n.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Oi(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new I,l[P]=new I;const d=new I,f=new I,u=new I,h=new he,p=new he,v=new he,m=new I,g=new I;function x(P,R,D){c[P]=c[R]=c[D]=1,d.fromBufferAttribute(n,P),f.fromBufferAttribute(n,R),u.fromBufferAttribute(n,D),h.fromBufferAttribute(r,P),p.fromBufferAttribute(r,R),v.fromBufferAttribute(r,D),f.sub(d),u.sub(d),p.sub(h),v.sub(h);const k=1/(p.x*v.y-v.x*p.y);isFinite(k)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(k),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-v.x).multiplyScalar(k),a[P].add(m),a[R].add(m),a[D].add(m),l[P].add(g),l[R].add(g),l[D].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,R=M.length;P<R;++P){const D=M[P],k=D.start,N=D.count;for(let L=k,W=k+N;L<W;L+=3)x(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const S=new I,T=new I,E=new I,_=new I;function y(P){E.fromBufferAttribute(s,P),_.copy(E);const R=a[P];S.copy(R),S.sub(E.multiplyScalar(E.dot(R))).normalize(),T.crossVectors(_,R);const k=T.dot(l[P])<0?-1:1;o.setXYZW(P,S.x,S.y,S.z,k)}for(let P=0,R=n.count;P<R;++P)c[P]&&y(P);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Oi(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,h=n.count;u<h;u++)n.setXYZ(u,0,0,0);const s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,d=new I,f=new I;if(e)for(let u=0,h=e.count;u<h;u+=3){const p=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(d),l.add(d),c.add(d),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,h=t.count;u<h;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(a,l){const c=a.array,d=a.itemSize,f=a.normalized,u=new c.constructor(l.length*d);let h=0,p=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?h=l[v]*a.data.stride+a.offset:h=l[v]*d;for(let g=0;g<d;g++)u[p++]=c[h++]}return new Oi(u,d,f)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new $t,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let d=0,f=c.length;d<f;d++){const u=c[d],h=e(u,n);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let f=0,u=c.length;f<u;f++){const h=c[f];d.push(h.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(t))}const r=e.morphAttributes;for(const c in r){const d=[],f=r[c];for(let u=0,h=f.length;u<h;u++)d.push(f[u].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,d=o.length;c<d;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const qo=new I,hf=new I,uf=new Je;class Hn{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=qo.subVectors(n,t).cross(hf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(qo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||uf.getNormalMatrix(e),s=this.coplanarPoint(qo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let df=0;class ir extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=Wi(),this.name="",this.type="Material",this.blending=Os,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yh,this.blendDst=Eh,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ro,this.stencilZFail=Ro,this.stencilZPass=Ro,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ft().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Hn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new he().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new he().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const ni=new I,$o=new I,Tr=new I,Ar=new I;class bl{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ni.copy(this.origin).addScaledVector(this.direction,t),ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){$o.copy(e).add(t).multiplyScalar(.5),Tr.copy(t).sub(e).normalize(),Ar.copy(this.origin).sub($o);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Tr),a=Ar.dot(this.direction),l=-Ar.dot(Tr),c=Ar.lengthSq(),d=Math.abs(1-o*o);let f,u,h,p;if(d>0)if(f=o*l-a,u=o*a-l,p=r*d,f>=0)if(u>=-p)if(u<=p){const v=1/d;f*=v,u*=v,h=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),h=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),h=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),h=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),h=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),h=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),h=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy($o).addScaledVector(Tr,u),h}intersectSphere(e,t){if(e.radius<0)return null;ni.subVectors(e.center,this.origin);const n=ni.dot(this.direction),s=ni.dot(ni)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l;const c=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),d>=0?(r=(e.min.y-u.y)*d,o=(e.max.y-u.y)*d):(r=(e.max.y-u.y)*d,o=(e.min.y-u.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ni)!==null}intersectTriangle(e,t,n,s,r){const o=this.origin,a=this.direction,l=a.x,c=a.y,d=a.z,f=e.x-o.x,u=e.y-o.y,h=e.z-o.z,p=t.x-o.x,v=t.y-o.y,m=t.z-o.z,g=n.x-o.x,x=n.y-o.y,M=n.z-o.z,S=Math.abs(l),T=Math.abs(c),E=Math.abs(d);let _,y,P,R,D,k,N,L,W,Z,q,le;if(S>=T&&S>=E?(P=l,k=f,W=p,le=g,l>=0?(_=c,y=d,R=u,D=h,N=v,L=m,Z=x,q=M):(_=d,y=c,R=h,D=u,N=m,L=v,Z=M,q=x)):T>=E?(P=c,k=u,W=v,le=x,c>=0?(_=d,y=l,R=h,D=f,N=m,L=p,Z=M,q=g):(_=l,y=d,R=f,D=h,N=p,L=m,Z=g,q=M)):(P=d,k=h,W=m,le=M,d>=0?(_=l,y=c,R=f,D=u,N=p,L=v,Z=g,q=x):(_=c,y=l,R=u,D=f,N=v,L=p,Z=x,q=g)),P===0)return null;const Y=_/P,ne=y/P,ae=1/P,Ae=R-Y*k,Be=D-ne*k,j=N-Y*W,be=L-ne*W,Ce=Z-Y*le,Fe=q-ne*le,we=Ce*be-Fe*j,ze=Ae*Fe-Be*Ce,yt=j*Be-be*Ae;if(s){if(we<0||ze<0||yt<0)return null}else if((we<0||ze<0||yt<0)&&(we>0||ze>0||yt>0))return null;const He=we+ze+yt;if(He===0)return null;const Qe=ae*(we*k+ze*W+yt*le);return(He>0?Qe<0:Qe>0)?null:this.at(Qe/He,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Fn extends ir{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const mc=new Tt,Di=new bl,Rr=new El,gc=new I,Cr=new I,Pr=new I,Lr=new I,Yo=new I,Dr=new I,_c=new I,Ir=new I;class et extends Qt{constructor(e=new $t,t=new Fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){Dr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const d=a[l],f=r[l];d!==0&&(Yo.fromBufferAttribute(f,e),o?Dr.addScaledVector(Yo,d):Dr.addScaledVector(Yo.sub(t),d))}t.add(Dr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rr.copy(n.boundingSphere),Rr.applyMatrix4(r),Di.copy(e.ray).recast(e.near),!(Rr.containsPoint(Di.origin)===!1&&(Di.intersectSphere(Rr,gc)===null||Di.origin.distanceToSquared(gc)>(e.far-e.near)**2))&&(mc.copy(r).invert(),Di.copy(e.ray).applyMatrix4(mc),!(n.boundingBox!==null&&Di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Di)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,f=r.attributes.normal,u=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){const m=u[p],g=o[m.materialIndex],x=Math.max(m.start,h.start),M=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let S=x,T=M;S<T;S+=3){const E=a.getX(S),_=a.getX(S+1),y=a.getX(S+2);s=Nr(this,g,e,n,c,d,f,E,_,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let m=p,g=v;m<g;m+=3){const x=a.getX(m),M=a.getX(m+1),S=a.getX(m+2);s=Nr(this,o,e,n,c,d,f,x,M,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){const m=u[p],g=o[m.materialIndex],x=Math.max(m.start,h.start),M=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let S=x,T=M;S<T;S+=3){const E=S,_=S+1,y=S+2;s=Nr(this,g,e,n,c,d,f,E,_,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,h.start),v=Math.min(l.count,h.start+h.count);for(let m=p,g=v;m<g;m+=3){const x=m,M=m+1,S=m+2;s=Nr(this,o,e,n,c,d,f,x,M,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function ff(i,e,t,n,s,r,o,a){let l;if(e.side===vn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Bi,a),l===null)return null;Ir.copy(a),Ir.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Ir);return c<t.near||c>t.far?null:{distance:c,point:Ir.clone(),object:i}}function Nr(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Cr),i.getVertexPosition(l,Pr),i.getVertexPosition(c,Lr);const d=ff(i,e,t,n,Cr,Pr,Lr,_c);if(d){const f=new I;Nn.getBarycoord(_c,Cr,Pr,Lr,f),s&&(d.uv=Nn.getInterpolatedAttribute(s,a,l,c,f,new he)),r&&(d.uv1=Nn.getInterpolatedAttribute(r,a,l,c,f,new he)),o&&(d.normal=Nn.getInterpolatedAttribute(o,a,l,c,f,new I),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new I,materialIndex:0};Nn.getNormal(Cr,Pr,Lr,u.normal),d.face=u,d.barycoord=f}return d}class pf extends cn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Zt,d=Zt,f,u){super(null,o,a,l,c,d,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ii=new El,mf=new he(.5,.5),Ur=new I;class Ks{constructor(e=new Hn,t=new Hn,n=new Hn,s=new Hn,r=new Hn,o=new Hn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Un,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],d=r[4],f=r[5],u=r[6],h=r[7],p=r[8],v=r[9],m=r[10],g=r[11],x=r[12],M=r[13],S=r[14],T=r[15];if(s[0].setComponents(c-o,h-d,g-p,T-x).normalize(),s[1].setComponents(c+o,h+d,g+p,T+x).normalize(),s[2].setComponents(c+a,h+f,g+v,T+M).normalize(),s[3].setComponents(c-a,h-f,g-v,T-M).normalize(),n)s[4].setComponents(l,u,m,S).normalize(),s[5].setComponents(c-l,h-u,g-m,T-S).normalize();else if(s[4].setComponents(c-l,h-u,g-m,T-S).normalize(),t===Un)s[5].setComponents(c+l,h+u,g+m,T+S).normalize();else if(t===$s)s[5].setComponents(l,u,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(e){Ii.center.set(0,0,0);const t=mf.distanceTo(e.center);return Ii.radius=.7071067811865476+t,Ii.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Ur.x=s.normal.x>0?e.max.x:e.min.x,Ur.y=s.normal.y>0?e.max.y:e.min.y,Ur.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ur)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const vc=new Tt;class wl{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];vc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ks),n[s].setFromProjectionMatrix(vc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ks),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new wl().copy(this)}}class Zh extends cn{constructor(e=[],t=ms,n,s,r,o,a,l,c,d){super(e,t,n,s,r,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Jh extends cn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _s extends cn{constructor(e,t,n=$n,s,r,o,a=Zt,l=Zt,c,d=bi,f=1){if(d!==bi&&d!==Mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:f};super(u,s,r,o,a,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ml(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Qh extends _s{constructor(e,t=$n,n=ms,s,r,o=Zt,a=Zt,l,c=bi){const d={width:e,height:e,depth:1},f=[d,d,d,d,d,d];super(e,e,t,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class jh extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class qt extends $t{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],d=[],f=[];let u=0,h=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(f,2));function p(v,m,g,x,M,S,T,E,_,y,P){const R=S/_,D=T/y,k=S/2,N=T/2,L=E/2,W=_+1,Z=y+1;let q=0,le=0;const Y=new I;for(let ne=0;ne<Z;ne++){const ae=ne*D-N;for(let Ae=0;Ae<W;Ae++){const Be=Ae*R-k;Y[v]=Be*x,Y[m]=ae*M,Y[g]=L,c.push(Y.x,Y.y,Y.z),Y[v]=0,Y[m]=0,Y[g]=E>0?1:-1,d.push(Y.x,Y.y,Y.z),f.push(Ae/_),f.push(1-ne/y),q+=1}}for(let ne=0;ne<y;ne++)for(let ae=0;ae<_;ae++){const Ae=u+ae+W*ne,Be=u+ae+W*(ne+1),j=u+(ae+1)+W*(ne+1),be=u+(ae+1)+W*ne;l.push(Ae,Be,be),l.push(Be,j,be),le+=6}a.addGroup(h,le,P),h+=le,u+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Tl extends $t{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],l=[],c=[],d=t/2,f=Math.PI/2*e,u=t,h=2*f+u,p=n*2+r,v=s+1,m=new I,g=new I;for(let x=0;x<=p;x++){let M=0,S=0,T=0,E=0;if(x<=n){const P=x/n,R=P*Math.PI/2;S=-d-e*Math.cos(R),T=e*Math.sin(R),E=-e*Math.cos(R),M=P*f}else if(x<=n+r){const P=(x-n)/r;S=-d+P*t,T=e,E=0,M=f+P*u}else{const P=(x-n-r)/n,R=P*Math.PI/2;S=d+e*Math.sin(R),T=e*Math.cos(R),E=e*Math.sin(R),M=f+u+P*f}const _=Math.max(0,Math.min(1,M/h));let y=0;x===0?y=.5/s:x===p&&(y=-.5/s);for(let P=0;P<=s;P++){const R=P/s,D=R*Math.PI*2,k=Math.sin(D),N=Math.cos(D);g.x=-T*N,g.y=S,g.z=T*k,a.push(g.x,g.y,g.z),m.set(-T*N,E,T*k),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+y,_)}if(x>0){const P=(x-1)*v;for(let R=0;R<s;R++){const D=P+R,k=P+R+1,N=x*v+R,L=x*v+R+1;o.push(D,k,N),o.push(k,L,N)}}}this.setIndex(o),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tl(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class On extends $t{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const d=[],f=[],u=[],h=[];let p=0;const v=[],m=n/2;let g=0;x(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(d),this.setAttribute("position",new at(f,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(h,2));function x(){const S=new I,T=new I;let E=0;const _=(t-e)/n;for(let y=0;y<=r;y++){const P=[],R=y/r,D=R*(t-e)+e;for(let k=0;k<=s;k++){const N=k/s,L=N*l+a,W=Math.sin(L),Z=Math.cos(L);T.x=D*W,T.y=-R*n+m,T.z=D*Z,f.push(T.x,T.y,T.z),S.set(W,_,Z).normalize(),u.push(S.x,S.y,S.z),h.push(N,1-R),P.push(p++)}v.push(P)}for(let y=0;y<s;y++)for(let P=0;P<r;P++){const R=v[P][y],D=v[P+1][y],k=v[P+1][y+1],N=v[P][y+1];(e>0||P!==0)&&(d.push(R,D,N),E+=3),(t>0||P!==r-1)&&(d.push(D,k,N),E+=3)}c.addGroup(g,E,0),g+=E}function M(S){const T=p,E=new he,_=new I;let y=0;const P=S===!0?e:t,R=S===!0?1:-1;for(let k=1;k<=s;k++)f.push(0,m*R,0),u.push(0,R,0),h.push(.5,.5),p++;const D=p;for(let k=0;k<=s;k++){const L=k/s*l+a,W=Math.cos(L),Z=Math.sin(L);_.x=P*Z,_.y=m*R,_.z=P*W,f.push(_.x,_.y,_.z),u.push(0,R,0),E.x=W*.5+.5,E.y=Z*.5*R+.5,h.push(E.x,E.y),p++}for(let k=0;k<s;k++){const N=T+k,L=D+k;S===!0?d.push(L,L+1,N):d.push(L+1,L,N),y+=3}c.addGroup(g,y,S===!0?1:2),g+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new On(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class cs extends On{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new cs(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class sr extends $t{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),c(n),d(),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(r.slice(),3)),this.setAttribute("uv",new at(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const M=new I,S=new I,T=new I;for(let E=0;E<t.length;E+=3)h(t[E+0],M),h(t[E+1],S),h(t[E+2],T),l(M,S,T,x)}function l(x,M,S,T){const E=T+1,_=[];for(let y=0;y<=E;y++){_[y]=[];const P=x.clone().lerp(S,y/E),R=M.clone().lerp(S,y/E),D=E-y;for(let k=0;k<=D;k++)k===0&&y===E?_[y][k]=P:_[y][k]=P.clone().lerp(R,k/D)}for(let y=0;y<E;y++)for(let P=0;P<2*(E-y)-1;P++){const R=Math.floor(P/2);P%2===0?(u(_[y][R+1]),u(_[y+1][R]),u(_[y][R])):(u(_[y][R+1]),u(_[y+1][R+1]),u(_[y+1][R]))}}function c(x){const M=new I;for(let S=0;S<r.length;S+=3)M.x=r[S+0],M.y=r[S+1],M.z=r[S+2],M.normalize().multiplyScalar(x),r[S+0]=M.x,r[S+1]=M.y,r[S+2]=M.z}function d(){const x=new I;for(let M=0;M<r.length;M+=3){x.x=r[M+0],x.y=r[M+1],x.z=r[M+2];const S=m(x)/2/Math.PI+.5,T=g(x)/Math.PI+.5;o.push(S,1-T)}p(),f()}function f(){for(let x=0;x<o.length;x+=6){const M=o[x+0],S=o[x+2],T=o[x+4],E=Math.max(M,S,T),_=Math.min(M,S,T);E>.9&&_<.1&&(M<.2&&(o[x+0]+=1),S<.2&&(o[x+2]+=1),T<.2&&(o[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function h(x,M){const S=x*3;M.x=e[S+0],M.y=e[S+1],M.z=e[S+2]}function p(){const x=new I,M=new I,S=new I,T=new I,E=new he,_=new he,y=new he;for(let P=0,R=0;P<r.length;P+=9,R+=6){x.set(r[P+0],r[P+1],r[P+2]),M.set(r[P+3],r[P+4],r[P+5]),S.set(r[P+6],r[P+7],r[P+8]),E.set(o[R+0],o[R+1]),_.set(o[R+2],o[R+3]),y.set(o[R+4],o[R+5]),T.copy(x).add(M).add(S).divideScalar(3);const D=m(T);v(E,R+0,x,D),v(_,R+2,M,D),v(y,R+4,S,D)}}function v(x,M,S,T){T<0&&x.x===1&&(o[M]=x.x-1),S.x===0&&S.z===0&&(o[M]=T/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sr(e.vertices,e.indices,e.radius,e.detail)}}class an extends sr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new an(e.radius,e.detail)}}class Kn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const d=n[s],u=n[s+1]-d,h=(o-d)/u;return(s+h)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new he:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new I,s=[],r=[],o=[],a=new I,l=new Tt;for(let h=0;h<=e;h++){const p=h/e;s[h]=this.getTangentAt(p,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE;const d=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=c&&(c=d,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos($e(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(a,p))}o[h].crossVectors(s[h],r[h])}if(t===!0){let h=Math.acos($e(r[0].dot(r[e]),-1,1));h/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(h=-h);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],h*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Al extends Kn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new he){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,h=c-this.aY;l=u*d-h*f+this.aX,c=u*f+h*d+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class gf extends Al{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Rl(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,d,f){let u=(o-r)/c-(a-r)/(c+d)+(a-o)/d,h=(a-o)/d-(l-o)/(d+f)+(l-a)/f;u*=d,h*=d,s(o,a,u,h)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const xc=new I,Sc=new I,Ko=new Rl,Zo=new Rl,Jo=new Rl;class eu extends Kn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,d;this.closed||a>0?c=s[(a-1)%r]:(Sc.subVectors(s[0],s[1]).add(s[0]),c=Sc);const f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?d=s[(a+2)%r]:(xc.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=xc),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(f),h),v=Math.pow(f.distanceToSquared(u),h),m=Math.pow(u.distanceToSquared(d),h);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Ko.initNonuniformCatmullRom(c.x,f.x,u.x,d.x,p,v,m),Zo.initNonuniformCatmullRom(c.y,f.y,u.y,d.y,p,v,m),Jo.initNonuniformCatmullRom(c.z,f.z,u.z,d.z,p,v,m)}else this.curveType==="catmullrom"&&(Ko.initCatmullRom(c.x,f.x,u.x,d.x,this.tension),Zo.initCatmullRom(c.y,f.y,u.y,d.y,this.tension),Jo.initCatmullRom(c.z,f.z,u.z,d.z,this.tension));return n.set(Ko.calc(l),Zo.calc(l),Jo.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Mc(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function _f(i,e){const t=1-i;return t*t*e}function vf(i,e){return 2*(1-i)*i*e}function xf(i,e){return i*i*e}function zs(i,e,t,n){return _f(i,e)+vf(i,t)+xf(i,n)}function Sf(i,e){const t=1-i;return t*t*t*e}function Mf(i,e){const t=1-i;return 3*t*t*i*e}function yf(i,e){return 3*(1-i)*i*i*e}function Ef(i,e){return i*i*i*e}function Gs(i,e,t,n,s){return Sf(i,e)+Mf(i,t)+yf(i,n)+Ef(i,s)}class tu extends Kn{constructor(e=new he,t=new he,n=new he,s=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new he){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Gs(e,s.x,r.x,o.x,a.x),Gs(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class bf extends Kn{constructor(e=new I,t=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new I){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Gs(e,s.x,r.x,o.x,a.x),Gs(e,s.y,r.y,o.y,a.y),Gs(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class nu extends Kn{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class wf extends Kn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class iu extends Kn{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(zs(e,s.x,r.x,o.x),zs(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class su extends Kn{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(zs(e,s.x,r.x,o.x),zs(e,s.y,r.y,o.y),zs(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ru extends Kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],d=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Mc(a,l.x,c.x,d.x,f.x),Mc(a,l.y,c.y,d.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new he().fromArray(s))}return this}}var fo=Object.freeze({__proto__:null,ArcCurve:gf,CatmullRomCurve3:eu,CubicBezierCurve:tu,CubicBezierCurve3:bf,EllipseCurve:Al,LineCurve:nu,LineCurve3:wf,QuadraticBezierCurve:iu,QuadraticBezierCurve3:su,SplineCurve:ru});class Tf extends Kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fo[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const d=l[c];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new fo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class yc extends Tf{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new nu(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new iu(this.currentPoint.clone(),new he(e,t),new he(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new tu(this.currentPoint.clone(),new he(e,t),new he(n,s),new he(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new ru(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){const c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){const c=new Al(e,t,n,s,r,o,a,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ou extends yc{constructor(e){super(e),this.uuid=Wi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new yc().fromJSON(s))}return this}}function Af(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=au(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Df(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let d=a,f=l;for(let u=t;u<s;u+=t){const h=i[u],p=i[u+1];h<a&&(a=h),p<l&&(l=p),h>d&&(d=h),p>f&&(f=p)}c=Math.max(d-a,f-l),c=c!==0?32767/c:0}return Zs(r,o,t,a,l,c,0),o}function au(i,e,t,n,s){let r;if(s===Vf(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Ec(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Ec(o/n|0,i[o],i[o+1],r);return r&&vs(r,r.next)&&(Qs(r),r=r.next),r}function Hi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(vs(t,t.next)||Pt(t.prev,t,t.next)===0)){if(Qs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Zs(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Of(i,n,s,r);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?Cf(i,n,s,r):Rf(i)){e.push(l.i,i.i,c.i),Qs(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Pf(Hi(i),e),Zs(i,e,t,n,s,r,2)):o===2&&Lf(i,e,t,n,s,r):Zs(Hi(i),e,t,n,s,r,1);break}}}function Rf(i){const e=i.prev,t=i,n=i.next;if(Pt(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,d=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),h=Math.max(a,l,c);let p=n.next;for(;p!==e;){if(p.x>=d&&p.x<=u&&p.y>=f&&p.y<=h&&Is(s,a,r,l,o,c,p.x,p.y)&&Pt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Cf(i,e,t,n){const s=i.prev,r=i,o=i.next;if(Pt(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,d=s.y,f=r.y,u=o.y,h=Math.min(a,l,c),p=Math.min(d,f,u),v=Math.max(a,l,c),m=Math.max(d,f,u),g=tl(h,p,e,t,n),x=tl(v,m,e,t,n);let M=i.prevZ,S=i.nextZ;for(;M&&M.z>=g&&S&&S.z<=x;){if(M.x>=h&&M.x<=v&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Is(a,d,l,f,c,u,M.x,M.y)&&Pt(M.prev,M,M.next)>=0||(M=M.prevZ,S.x>=h&&S.x<=v&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&Is(a,d,l,f,c,u,S.x,S.y)&&Pt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;M&&M.z>=g;){if(M.x>=h&&M.x<=v&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Is(a,d,l,f,c,u,M.x,M.y)&&Pt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;S&&S.z<=x;){if(S.x>=h&&S.x<=v&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&Is(a,d,l,f,c,u,S.x,S.y)&&Pt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Pf(i,e){let t=i;do{const n=t.prev,s=t.next.next;!vs(n,s)&&cu(n,t,t.next,s)&&Js(n,s)&&Js(s,n)&&(e.push(n.i,t.i,s.i),Qs(t),Qs(t.next),t=i=s),t=t.next}while(t!==i);return Hi(t)}function Lf(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&zf(o,a)){let l=hu(o,a);o=Hi(o,o.next),l=Hi(l,l.next),Zs(o,e,t,n,s,r,0),Zs(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Df(i,e,t,n){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=au(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Bf(c))}s.sort(If);for(let r=0;r<s.length;r++)t=Nf(s[r],t);return t}function If(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Nf(i,e){const t=Uf(i,e);if(!t)return e;const n=hu(t,i);return Hi(n,n.next),Hi(t,t.next)}function Uf(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,o;if(vs(i,t))return t;do{if(vs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let d=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&lu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const f=Math.abs(s-t.y)/(n-t.x);Js(t,i)&&(f<d||f===d&&(t.x>o.x||t.x===o.x&&Ff(o,t)))&&(o=t,d=f)}t=t.next}while(t!==a);return o}function Ff(i,e){return Pt(i.prev,i,e.prev)<0&&Pt(e.next,i,i.next)<0}function Of(i,e,t,n){let s=i;do s.z===0&&(s.z=tl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,kf(s)}function kf(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function tl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Bf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function lu(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Is(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&lu(i,e,t,n,s,r,o,a)}function zf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Gf(i,e)&&(Js(i,e)&&Js(e,i)&&Hf(i,e)&&(Pt(i.prev,i,e.prev)||Pt(i,e.prev,e))||vs(i,e)&&Pt(i.prev,i,i.next)>0&&Pt(e.prev,e,e.next)>0)}function Pt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function vs(i,e){return i.x===e.x&&i.y===e.y}function cu(i,e,t,n){const s=Or(Pt(i,e,t)),r=Or(Pt(i,e,n)),o=Or(Pt(t,n,i)),a=Or(Pt(t,n,e));return!!(s!==r&&o!==a||s===0&&Fr(i,t,e)||r===0&&Fr(i,n,e)||o===0&&Fr(t,i,n)||a===0&&Fr(t,e,n))}function Fr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Or(i){return i>0?1:i<0?-1:0}function Gf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&cu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Js(i,e){return Pt(i.prev,i,i.next)<0?Pt(i,e,i.next)>=0&&Pt(i,i.prev,e)>=0:Pt(i,e,i.prev)<0||Pt(i,i.next,e)<0}function Hf(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function hu(i,e){const t=nl(i.i,i.x,i.y),n=nl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ec(i,e,t,n){const s=nl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Qs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function nl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Vf(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Wf{static triangulate(e,t,n=2){return Af(e,t,n)}}class hs{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return hs.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];bc(e),wc(n,e);let o=e.length;t.forEach(bc);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,wc(n,t[l]);const a=Wf.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function bc(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function wc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Cl extends $t{constructor(e=new ou([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new at(s,3)),this.setAttribute("uv",new at(r,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:h-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Xf;let M,S=!1,T,E,_,y;if(g){M=g.getSpacedPoints(d),S=!0,u=!1;const oe=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(d,oe),E=new I,_=new I,y=new I}u||(m=0,h=0,p=0,v=0);const P=a.extractPoints(c);let R=P.shape;const D=P.holes;if(!hs.isClockWise(R)){R=R.reverse();for(let oe=0,me=D.length;oe<me;oe++){const ge=D[oe];hs.isClockWise(ge)&&(D[oe]=ge.reverse())}}function N(oe){const ge=10000000000000001e-36;let Re=oe[0];for(let ye=1;ye<=oe.length;ye++){const Ze=ye%oe.length,Ne=oe[Ze],rt=Ne.x-Re.x,ot=Ne.y-Re.y,ht=rt*rt+ot*ot,z=Math.max(Math.abs(Ne.x),Math.abs(Ne.y),Math.abs(Re.x),Math.abs(Re.y)),Lt=ge*z*z;if(ht<=Lt){oe.splice(Ze,1),ye--;continue}Re=Ne}}N(R),D.forEach(N);const L=D.length,W=R;for(let oe=0;oe<L;oe++){const me=D[oe];R=R.concat(me)}function Z(oe,me,ge){return me||gt("ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(me,ge)}const q=R.length;function le(oe,me,ge){let Re,ye,Ze;const Ne=oe.x-me.x,rt=oe.y-me.y,ot=ge.x-oe.x,ht=ge.y-oe.y,z=Ne*Ne+rt*rt,Lt=Ne*ht-rt*ot;if(Math.abs(Lt)>Number.EPSILON){const nt=Math.sqrt(z),xt=Math.sqrt(ot*ot+ht*ht),Se=me.x-rt/nt,At=me.y+Ne/nt,Ge=ge.x-ht/xt,We=ge.y+ot/xt,C=((Ge-Se)*ht-(We-At)*ot)/(Ne*ht-rt*ot);Re=Se+Ne*C-oe.x,ye=At+rt*C-oe.y;const b=Re*Re+ye*ye;if(b<=2)return new he(Re,ye);Ze=Math.sqrt(b/2)}else{let nt=!1;Ne>Number.EPSILON?ot>Number.EPSILON&&(nt=!0):Ne<-Number.EPSILON?ot<-Number.EPSILON&&(nt=!0):Math.sign(rt)===Math.sign(ht)&&(nt=!0),nt?(Re=-rt,ye=Ne,Ze=Math.sqrt(z)):(Re=Ne,ye=rt,Ze=Math.sqrt(z/2))}return new he(Re/Ze,ye/Ze)}const Y=[];for(let oe=0,me=W.length,ge=me-1,Re=oe+1;oe<me;oe++,ge++,Re++)ge===me&&(ge=0),Re===me&&(Re=0),Y[oe]=le(W[oe],W[ge],W[Re]);const ne=[];let ae,Ae=Y.concat();for(let oe=0,me=L;oe<me;oe++){const ge=D[oe];ae=[];for(let Re=0,ye=ge.length,Ze=ye-1,Ne=Re+1;Re<ye;Re++,Ze++,Ne++)Ze===ye&&(Ze=0),Ne===ye&&(Ne=0),ae[Re]=le(ge[Re],ge[Ze],ge[Ne]);ne.push(ae),Ae=Ae.concat(ae)}let Be;if(m===0)Be=hs.triangulateShape(W,D);else{const oe=[],me=[];for(let ge=0;ge<m;ge++){const Re=ge/m,ye=h*Math.cos(Re*Math.PI/2),Ze=p*Math.sin(Re*Math.PI/2)+v;for(let Ne=0,rt=W.length;Ne<rt;Ne++){const ot=Z(W[Ne],Y[Ne],Ze);ze(ot.x,ot.y,-ye),Re===0&&oe.push(ot)}for(let Ne=0,rt=L;Ne<rt;Ne++){const ot=D[Ne];ae=ne[Ne];const ht=[];for(let z=0,Lt=ot.length;z<Lt;z++){const nt=Z(ot[z],ae[z],Ze);ze(nt.x,nt.y,-ye),Re===0&&ht.push(nt)}Re===0&&me.push(ht)}}Be=hs.triangulateShape(oe,me)}const j=Be.length,be=p+v;for(let oe=0;oe<q;oe++){const me=u?Z(R[oe],Ae[oe],be):R[oe];S?(_.copy(T.normals[0]).multiplyScalar(me.x),E.copy(T.binormals[0]).multiplyScalar(me.y),y.copy(M[0]).add(_).add(E),ze(y.x,y.y,y.z)):ze(me.x,me.y,0)}for(let oe=1;oe<=d;oe++)for(let me=0;me<q;me++){const ge=u?Z(R[me],Ae[me],be):R[me];S?(_.copy(T.normals[oe]).multiplyScalar(ge.x),E.copy(T.binormals[oe]).multiplyScalar(ge.y),y.copy(M[oe]).add(_).add(E),ze(y.x,y.y,y.z)):ze(ge.x,ge.y,f/d*oe)}for(let oe=m-1;oe>=0;oe--){const me=oe/m,ge=h*Math.cos(me*Math.PI/2),Re=p*Math.sin(me*Math.PI/2)+v;for(let ye=0,Ze=W.length;ye<Ze;ye++){const Ne=Z(W[ye],Y[ye],Re);ze(Ne.x,Ne.y,f+ge)}for(let ye=0,Ze=D.length;ye<Ze;ye++){const Ne=D[ye];ae=ne[ye];for(let rt=0,ot=Ne.length;rt<ot;rt++){const ht=Z(Ne[rt],ae[rt],Re);S?ze(ht.x,ht.y+M[d-1].y,M[d-1].x+ge):ze(ht.x,ht.y,f+ge)}}}Ce(),Fe();function Ce(){const oe=s.length/3;if(u){let me=0,ge=q*me;for(let Re=0;Re<j;Re++){const ye=Be[Re];yt(ye[2]+ge,ye[1]+ge,ye[0]+ge)}me=d+m*2,ge=q*me;for(let Re=0;Re<j;Re++){const ye=Be[Re];yt(ye[0]+ge,ye[1]+ge,ye[2]+ge)}}else{for(let me=0;me<j;me++){const ge=Be[me];yt(ge[2],ge[1],ge[0])}for(let me=0;me<j;me++){const ge=Be[me];yt(ge[0]+q*d,ge[1]+q*d,ge[2]+q*d)}}n.addGroup(oe,s.length/3-oe,0)}function Fe(){const oe=s.length/3;let me=0;we(W,me),me+=W.length;for(let ge=0,Re=D.length;ge<Re;ge++){const ye=D[ge];we(ye,me),me+=ye.length}n.addGroup(oe,s.length/3-oe,1)}function we(oe,me){let ge=oe.length;for(;--ge>=0;){const Re=ge;let ye=ge-1;ye<0&&(ye=oe.length-1);for(let Ze=0,Ne=d+m*2;Ze<Ne;Ze++){const rt=q*Ze,ot=q*(Ze+1),ht=me+Re+rt,z=me+ye+rt,Lt=me+ye+ot,nt=me+Re+ot;He(ht,z,Lt,nt)}}}function ze(oe,me,ge){l.push(oe),l.push(me),l.push(ge)}function yt(oe,me,ge){Qe(oe),Qe(me),Qe(ge);const Re=s.length/3,ye=x.generateTopUV(n,s,Re-3,Re-2,Re-1);st(ye[0]),st(ye[1]),st(ye[2])}function He(oe,me,ge,Re){Qe(oe),Qe(me),Qe(Re),Qe(me),Qe(ge),Qe(Re);const ye=s.length/3,Ze=x.generateSideWallUV(n,s,ye-6,ye-3,ye-2,ye-1);st(Ze[0]),st(Ze[1]),st(Ze[3]),st(Ze[1]),st(Ze[2]),st(Ze[3])}function Qe(oe){s.push(l[oe*3+0]),s.push(l[oe*3+1]),s.push(l[oe*3+2])}function st(oe){r.push(oe.x),r.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return qf(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new fo[s.type]().fromJSON(s)),new Cl(n,e.options)}}const Xf={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],d=e[s*3+1];return[new he(r,o),new he(a,l),new he(c,d)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],d=e[n*3+1],f=e[n*3+2],u=e[s*3],h=e[s*3+1],p=e[s*3+2],v=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-d)<Math.abs(o-c)?[new he(o,1-l),new he(c,1-f),new he(u,1-p),new he(v,1-g)]:[new he(a,1-l),new he(d,1-f),new he(h,1-p),new he(m,1-g)]}};function qf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Pl extends sr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Pl(e.radius,e.detail)}}class Ll extends $t{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=$e(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],d=1/t,f=new I,u=new he,h=new I,p=new I,v=new I;let m=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,h.x=g*1,h.y=-m,h.z=g*0,v.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,h.x=g*1,h.y=-m,h.z=g*0,p.copy(h),h.x+=v.x,h.y+=v.y,h.z+=v.z,h.normalize(),l.push(h.x,h.y,h.z),v.copy(p)}for(let x=0;x<=t;x++){const M=n+x*d*s,S=Math.sin(M),T=Math.cos(M);for(let E=0;E<=e.length-1;E++){f.x=e[E].x*S,f.y=e[E].y,f.z=e[E].x*T,o.push(f.x,f.y,f.z),u.x=x/t,u.y=E/(e.length-1),a.push(u.x,u.y);const _=l[3*E+0]*S,y=l[3*E+1],P=l[3*E+0]*T;c.push(_,y,P)}}for(let x=0;x<t;x++)for(let M=0;M<e.length-1;M++){const S=M+x*e.length,T=S,E=S+e.length,_=S+e.length+1,y=S+1;r.push(T,E,y),r.push(_,y,E)}this.setIndex(r),this.setAttribute("position",new at(o,3)),this.setAttribute("uv",new at(a,2)),this.setAttribute("normal",new at(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ll(e.points,e.segments,e.phiStart,e.phiLength)}}class Rn extends sr{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Rn(e.radius,e.detail)}}class go extends $t{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,d=l+1,f=e/a,u=t/l,h=[],p=[],v=[],m=[];for(let g=0;g<d;g++){const x=g*u-o;for(let M=0;M<c;M++){const S=M*f-r;p.push(S,-x,0),v.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<a;x++){const M=x+c*g,S=x+c*(g+1),T=x+1+c*(g+1),E=x+1+c*g;h.push(M,S,E),h.push(S,T,E)}this.setIndex(h),this.setAttribute("position",new at(p,3)),this.setAttribute("normal",new at(v,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new go(e.width,e.height,e.widthSegments,e.heightSegments)}}class Dl extends $t{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],d=[];let f=e;const u=(t-e)/s,h=new I,p=new he;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const g=r+m/n*o;h.x=f*Math.cos(g),h.y=f*Math.sin(g),l.push(h.x,h.y,h.z),c.push(0,0,1),p.x=(h.x/t+1)/2,p.y=(h.y/t+1)/2,d.push(p.x,p.y)}f+=u}for(let v=0;v<s;v++){const m=v*(n+1);for(let g=0;g<n;g++){const x=g+m,M=x,S=x+n+1,T=x+n+2,E=x+1;a.push(M,S,E),a.push(S,T,E)}}this.setIndex(a),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dl(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class kn extends $t{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const d=[],f=new I,u=new I,h=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){const x=[],M=g/n,S=o+M*a,T=e*Math.cos(S),E=Math.sqrt(e*e-T*T);let _=0;g===0&&o===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let y=0;y<=t;y++){const P=y/t,R=s+P*r;f.x=-E*Math.cos(R),f.y=T,f.z=E*Math.sin(R),p.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),m.push(P+_,1-M),x.push(c++)}d.push(x)}for(let g=0;g<n;g++)for(let x=0;x<t;x++){const M=d[g][x+1],S=d[g][x],T=d[g+1][x],E=d[g+1][x+1];(g!==0||o>0)&&h.push(M,S,E),(g!==n-1||l<Math.PI)&&h.push(S,T,E)}this.setIndex(h),this.setAttribute("position",new at(p,3)),this.setAttribute("normal",new at(v,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ms extends $t{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],d=[],f=[],u=new I,h=new I,p=new I;for(let v=0;v<=n;v++){const m=o+v/n*a;for(let g=0;g<=s;g++){const x=g/s*r;h.x=(e+t*Math.cos(m))*Math.cos(x),h.y=(e+t*Math.cos(m))*Math.sin(x),h.z=t*Math.sin(m),c.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),p.subVectors(h,u).normalize(),d.push(p.x,p.y,p.z),f.push(g/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){const g=(s+1)*v+m-1,x=(s+1)*(v-1)+m-1,M=(s+1)*(v-1)+m,S=(s+1)*v+m;l.push(g,x,S),l.push(x,M,S)}this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ms(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Il extends $t{constructor(e=new su(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new I,l=new I,c=new he;let d=new I;const f=[],u=[],h=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new at(f,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(h,2));function v(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),x(),g()}function m(M){d=e.getPointAt(M/t,d);const S=o.normals[M],T=o.binormals[M];for(let E=0;E<=s;E++){const _=E/s*Math.PI*2,y=Math.sin(_),P=-Math.cos(_);l.x=P*S.x+y*T.x,l.y=P*S.y+y*T.y,l.z=P*S.z+y*T.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=d.x+n*l.x,a.y=d.y+n*l.y,a.z=d.z+n*l.z,f.push(a.x,a.y,a.z)}}function g(){for(let M=1;M<=t;M++)for(let S=1;S<=s;S++){const T=(s+1)*(M-1)+(S-1),E=(s+1)*M+(S-1),_=(s+1)*M+S,y=(s+1)*(M-1)+S;p.push(T,E,y),p.push(E,_,y)}}function x(){for(let M=0;M<=t;M++)for(let S=0;S<=s;S++)c.x=M/t,c.y=S/s,h.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Il(new fo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function xs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Tc(s))s.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Tc(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function un(i){const e={};for(let t=0;t<i.length;t++){const n=xs(i[t]);for(const s in n)e[s]=n[s]}return e}function Tc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function $f(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function uu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}const Yf={clone:xs,merge:un};var Kf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Vi extends ir{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kf,this.fragmentShader=Zf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xs(e.uniforms),this.uniformsGroups=$f(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ft().setHex(s.value);break;case"v2":this.uniforms[n].value=new he().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ct().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Je().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Tt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Jf extends Vi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class on extends ir{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=el,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Qf extends ir{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class jf extends ir{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Nl extends Qt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ft(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class ep extends Nl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ft(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Qo=new Tt,Ac=new I,Rc=new I;class du{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=En,this.map=null,this.mapPass=null,this.matrix=new Tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ks,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Ac.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ac),Rc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Qo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Qo,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===$s||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Qo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const kr=new I,Br=new oi,zn=new I;class fu extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(kr,Br,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kr,Br,zn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(kr,Br,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kr,Br,zn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const pi=new I,Cc=new he,Pc=new he;class An extends fu{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ys*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ks*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ys*2*Math.atan(Math.tan(ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(pi.x,pi.y).multiplyScalar(-e/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-e/pi.z)}getViewSize(e,t){return this.getViewBounds(e,Cc,Pc),t.subVectors(Pc,Cc)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ks*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class tp extends du{constructor(){super(new An(90,1,.5,500)),this.isPointLightShadow=!0}}class pu extends Nl{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new tp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class mu extends fu{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class np extends du{constructor(){super(new mu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Lc extends Nl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new np}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const is=-90,ss=1;class il extends Qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new An(is,ss,e,t);s.layers=this.layers,this.add(s);const r=new An(is,ss,e,t);r.layers=this.layers,this.add(r);const o=new An(is,ss,e,t);o.layers=this.layers,this.add(o);const a=new An(is,ss,e,t);a.layers=this.layers,this.add(a);const l=new An(is,ss,e,t);l.layers=this.layers,this.add(l);const c=new An(is,ss,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===$s)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,d]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(f,u,h),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class ip extends An{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Dc=new Tt;class sp{constructor(e,t,n=0,s=1/0){this.ray=new bl(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new yl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):gt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Dc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Dc),this}intersectObject(e,t=!0,n=[]){return sl(e,this,n,t),n.sort(Ic),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)sl(e[s],this,n,t);return n.sort(Ic),n}}function Ic(i,e){return i.distance-e.distance}function sl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)sl(r[o],e,t,!0)}}class Nc{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=$e(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos($e(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const Uc=new I,zr=new I,rs=new I,os=new I,jo=new I,rp=new I,op=new I;class ap{constructor(e=new I,t=new I){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Uc.subVectors(e,this.start),zr.subVectors(this.end,this.start);const n=zr.dot(zr);if(n===0)return 0;let r=zr.dot(Uc)/n;return t&&(r=$e(r,0,1)),r}closestPointToPoint(e,t,n){const s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=rp,n=op){const s=10000000000000001e-32;let r,o;const a=this.start,l=e.start,c=this.end,d=e.end;rs.subVectors(c,a),os.subVectors(d,l),jo.subVectors(a,l);const f=rs.dot(rs),u=os.dot(os),h=os.dot(jo);if(f<=s&&u<=s)return t.copy(a),n.copy(l),t.distanceToSquared(n);if(f<=s)r=0,o=h/u,o=$e(o,0,1);else{const p=rs.dot(jo);if(u<=s)o=0,r=$e(-p/f,0,1);else{const v=rs.dot(os),m=f*u-v*v;m!==0?r=$e((v*h-p*u)/m,0,1):r=0,o=(v*r+h)/u,o<0?(o=0,r=$e(-p/f,0,1)):o>1&&(o=1,r=$e((v-p)/f,0,1))}}return t.copy(a).addScaledVector(rs,r),n.copy(l).addScaledVector(os,o),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class lp extends Ti{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Fc(i,e,t,n){const s=cp(n);switch(t){case Fh:return i*e;case kh:return i*e/s.components*s.byteLength;case gl:return i*e/s.components*s.byteLength;case zi:return i*e*2/s.components*s.byteLength;case _l:return i*e*2/s.components*s.byteLength;case Oh:return i*e*3/s.components*s.byteLength;case Xn:return i*e*4/s.components*s.byteLength;case vl:return i*e*4/s.components*s.byteLength;case Zr:case Jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qr:case jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wa:case Aa:return Math.max(i,16)*Math.max(e,8)/4;case ba:case Ta:return Math.max(i,8)*Math.max(e,8)/2;case Ra:case Ca:case La:case Da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Pa:case oo:case Ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ua:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Fa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Oa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ka:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ba:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case za:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ga:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Va:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case qa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case $a:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ya:case Ka:case Za:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ja:case Qa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ao:case ja:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cp(i){switch(i){case En:case Dh:return{byteLength:1,components:1};case qs:case Ih:case Yn:return{byteLength:2,components:1};case pl:case ml:return{byteLength:2,components:4};case $n:case fl:case Wn:return{byteLength:4,components:1};case Nh:case Uh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ul}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ul);function gu(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function hp(i){const e=new WeakMap;function t(a,l){const c=a.array,d=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,d),a.onUploadCallback();let h;if(c instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=i.SHORT;else if(c instanceof Uint32Array)h=i.UNSIGNED_INT;else if(c instanceof Int32Array)h=i.INT;else if(c instanceof Int8Array)h=i.BYTE;else if(c instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){const d=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,d);else{f.sort((h,p)=>h.start-p.start);let u=0;for(let h=1;h<f.length;h++){const p=f[u],v=f[h];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,f[u]=v)}f.length=u+1;for(let h=0,p=f.length;h<p;h++){const v=f[h];i.bufferSubData(c,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var up=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dp=`#ifdef USE_ALPHAHASH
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
#endif`,fp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_p=`#ifdef USE_AOMAP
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
#endif`,vp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xp=`#ifdef USE_BATCHING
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
#endif`,Sp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ep=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bp=`#ifdef USE_IRIDESCENCE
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
#endif`,wp=`#ifdef USE_BUMPMAP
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
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Np=`#define PI 3.141592653589793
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
} // validated`,Up=`vec3 transformedNormal = objectNormal;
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
#endif`,Fp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Op=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hp=`#ifdef USE_ENVMAP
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
#endif`,Vp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Wp=`#ifdef USE_ENVMAP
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
#endif`,Xp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jp=`#ifdef USE_GRADIENTMAP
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
}`,Qp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,nm=`#ifdef USE_ENVMAP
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
#endif`,im=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,am=`PhysicalMaterial material;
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
#endif`,lm=`uniform sampler2D dfgLUT;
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
}`,cm=`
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
#endif`,hm=`#if defined( RE_IndirectDiffuse )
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
#endif`,um=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_m=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sm=`#if defined( USE_POINTS_UV )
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
#endif`,Mm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ym=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Em=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bm=`#if defined( USE_MORPHCOLORS )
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
#endif`,wm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tm=`#ifdef USE_MORPHTARGETS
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
#endif`,Am=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Im=`#ifdef USE_NORMALMAP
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
#endif`,Nm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Um=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Om=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,km=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ym=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Km=`float getShadowMask() {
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
}`,Zm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jm=`#ifdef USE_SKINNING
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
#endif`,Qm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jm=`#ifdef USE_SKINNING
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
#endif`,e0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,t0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,n0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,i0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,s0=`#ifdef USE_TRANSMISSION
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
#endif`,r0=`#ifdef USE_TRANSMISSION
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
#endif`,o0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const h0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,u0=`uniform sampler2D t2D;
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
}`,d0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f0=`uniform float backgroundBlurriness;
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
}`,p0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g0=`#include <common>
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
}`,_0=`#if DEPTH_PACKING == 3200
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
}`,v0=`#define DISTANCE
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
}`,x0=`#define DISTANCE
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
}`,S0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,M0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y0=`uniform float scale;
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
}`,E0=`uniform vec3 diffuse;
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
}`,b0=`#include <common>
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
}`,w0=`uniform vec3 diffuse;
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
}`,T0=`#define LAMBERT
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
}`,A0=`#define LAMBERT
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
}`,R0=`#define MATCAP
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
}`,C0=`#define MATCAP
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
}`,P0=`#define NORMAL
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
}`,L0=`#define NORMAL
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
}`,D0=`#define PHONG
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
}`,I0=`#define PHONG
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
}`,N0=`#define STANDARD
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
}`,U0=`#define STANDARD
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
}`,F0=`#define TOON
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
}`,O0=`#define TOON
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
}`,k0=`uniform float size;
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
}`,B0=`uniform vec3 diffuse;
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
}`,z0=`#include <common>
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
}`,G0=`uniform vec3 color;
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
}`,H0=`uniform float rotation;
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
}`,V0=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:up,alphahash_pars_fragment:dp,alphamap_fragment:fp,alphamap_pars_fragment:pp,alphatest_fragment:mp,alphatest_pars_fragment:gp,aomap_fragment:_p,aomap_pars_fragment:vp,batching_pars_vertex:xp,batching_vertex:Sp,begin_vertex:Mp,beginnormal_vertex:yp,bsdfs:Ep,iridescence_fragment:bp,bumpmap_pars_fragment:wp,clipping_planes_fragment:Tp,clipping_planes_pars_fragment:Ap,clipping_planes_pars_vertex:Rp,clipping_planes_vertex:Cp,color_fragment:Pp,color_pars_fragment:Lp,color_pars_vertex:Dp,color_vertex:Ip,common:Np,defaultnormal_vertex:Up,displacementmap_pars_vertex:Fp,displacementmap_vertex:Op,emissivemap_fragment:kp,emissivemap_pars_fragment:Bp,colorspace_fragment:zp,colorspace_pars_fragment:Gp,envmap_fragment:Hp,envmap_common_pars_fragment:Vp,envmap_pars_fragment:Wp,envmap_pars_vertex:Xp,envmap_physical_pars_fragment:nm,envmap_vertex:qp,fog_vertex:$p,fog_pars_vertex:Yp,fog_fragment:Kp,fog_pars_fragment:Zp,gradientmap_pars_fragment:Jp,lightmap_pars_fragment:Qp,lights_lambert_fragment:jp,lights_lambert_pars_fragment:em,lights_pars_begin:tm,lights_toon_fragment:im,lights_toon_pars_fragment:sm,lights_phong_fragment:rm,lights_phong_pars_fragment:om,lights_physical_fragment:am,lights_physical_pars_fragment:lm,lights_fragment_begin:cm,lights_fragment_maps:hm,lights_fragment_end:um,lightprobes_pars_fragment:dm,logdepthbuf_fragment:fm,logdepthbuf_pars_fragment:pm,logdepthbuf_pars_vertex:mm,logdepthbuf_vertex:gm,map_fragment:_m,map_pars_fragment:vm,map_particle_fragment:xm,map_particle_pars_fragment:Sm,metalnessmap_fragment:Mm,metalnessmap_pars_fragment:ym,morphinstance_vertex:Em,morphcolor_vertex:bm,morphnormal_vertex:wm,morphtarget_pars_vertex:Tm,morphtarget_vertex:Am,normal_fragment_begin:Rm,normal_fragment_maps:Cm,normal_pars_fragment:Pm,normal_pars_vertex:Lm,normal_vertex:Dm,normalmap_pars_fragment:Im,clearcoat_normal_fragment_begin:Nm,clearcoat_normal_fragment_maps:Um,clearcoat_pars_fragment:Fm,iridescence_pars_fragment:Om,opaque_fragment:km,packing:Bm,premultiplied_alpha_fragment:zm,project_vertex:Gm,dithering_fragment:Hm,dithering_pars_fragment:Vm,roughnessmap_fragment:Wm,roughnessmap_pars_fragment:Xm,shadowmap_pars_fragment:qm,shadowmap_pars_vertex:$m,shadowmap_vertex:Ym,shadowmask_pars_fragment:Km,skinbase_vertex:Zm,skinning_pars_vertex:Jm,skinning_vertex:Qm,skinnormal_vertex:jm,specularmap_fragment:e0,specularmap_pars_fragment:t0,tonemapping_fragment:n0,tonemapping_pars_fragment:i0,transmission_fragment:s0,transmission_pars_fragment:r0,uv_pars_fragment:o0,uv_pars_vertex:a0,uv_vertex:l0,worldpos_vertex:c0,background_vert:h0,background_frag:u0,backgroundCube_vert:d0,backgroundCube_frag:f0,cube_vert:p0,cube_frag:m0,depth_vert:g0,depth_frag:_0,distance_vert:v0,distance_frag:x0,equirect_vert:S0,equirect_frag:M0,linedashed_vert:y0,linedashed_frag:E0,meshbasic_vert:b0,meshbasic_frag:w0,meshlambert_vert:T0,meshlambert_frag:A0,meshmatcap_vert:R0,meshmatcap_frag:C0,meshnormal_vert:P0,meshnormal_frag:L0,meshphong_vert:D0,meshphong_frag:I0,meshphysical_vert:N0,meshphysical_frag:U0,meshtoon_vert:F0,meshtoon_frag:O0,points_vert:k0,points_frag:B0,shadow_vert:z0,shadow_frag:G0,sprite_vert:H0,sprite_frag:V0},Te={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Vn={basic:{uniforms:un([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:un([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new ft(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:un([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:un([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:un([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new ft(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:un([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:un([Te.points,Te.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:un([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:un([Te.common,Te.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:un([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:un([Te.sprite,Te.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:un([Te.common,Te.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:un([Te.lights,Te.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Vn.physical={uniforms:un([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};const Gr={r:0,b:0,g:0},W0=new Tt,_u=new Je;_u.set(-1,0,0,0,1,0,0,0,1);function X0(i,e,t,n,s,r){const o=new ft(0);let a=s===!0?0:1,l,c,d=null,f=0,u=null;function h(x){let M=x.isScene===!0?x.background:null;if(M&&M.isTexture){const S=x.backgroundBlurriness>0;M=e.get(M,S)}return M}function p(x){let M=!1;const S=h(x);S===null?m(o,a):S&&S.isColor&&(m(S,1),M=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(x,M){const S=h(M);S&&S.isCubeTexture?(c===void 0&&(c=new et(new qt(1,1,1),new Vi({name:"BackgroundCubeMaterial",uniforms:xs(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(W0.makeRotationFromEuler(M.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(_u),c.material.toneMapped=dt.getTransfer(S.colorSpace)!==Mt,(d!==S||f!==S.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=S,f=S.version,u=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new et(new go(2,2),new Vi({name:"BackgroundMaterial",uniforms:xs(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=dt.getTransfer(S.colorSpace)!==Mt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(d!==S||f!==S.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=S,f=S.version,u=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,M){x.getRGB(Gr,uu(i)),t.buffers.color.setClear(Gr.r,Gr.g,Gr.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,M=1){o.set(x),a=M,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,m(o,a)},render:p,addToRenderList:v,dispose:g}}function q0(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,o=!1;function a(D,k,N,L,W){let Z=!1;const q=f(D,L,N,k);r!==q&&(r=q,c(r.object)),Z=h(D,L,N,W),Z&&p(D,L,N,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,S(D,k,N,L),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function d(D){return i.deleteVertexArray(D)}function f(D,k,N,L){const W=L.wireframe===!0;let Z=n[k.id];Z===void 0&&(Z={},n[k.id]=Z);const q=D.isInstancedMesh===!0?D.id:0;let le=Z[q];le===void 0&&(le={},Z[q]=le);let Y=le[N.id];Y===void 0&&(Y={},le[N.id]=Y);let ne=Y[W];return ne===void 0&&(ne=u(l()),Y[W]=ne),ne}function u(D){const k=[],N=[],L=[];for(let W=0;W<t;W++)k[W]=0,N[W]=0,L[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:N,attributeDivisors:L,object:D,attributes:{},index:null}}function h(D,k,N,L){const W=r.attributes,Z=k.attributes;let q=0;const le=N.getAttributes();for(const Y in le)if(le[Y].location>=0){const ae=W[Y];let Ae=Z[Y];if(Ae===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(Ae=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(Ae=D.instanceColor)),ae===void 0||ae.attribute!==Ae||Ae&&ae.data!==Ae.data)return!0;q++}return r.attributesNum!==q||r.index!==L}function p(D,k,N,L){const W={},Z=k.attributes;let q=0;const le=N.getAttributes();for(const Y in le)if(le[Y].location>=0){let ae=Z[Y];ae===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(ae=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(ae=D.instanceColor));const Ae={};Ae.attribute=ae,ae&&ae.data&&(Ae.data=ae.data),W[Y]=Ae,q++}r.attributes=W,r.attributesNum=q,r.index=L}function v(){const D=r.newAttributes;for(let k=0,N=D.length;k<N;k++)D[k]=0}function m(D){g(D,0)}function g(D,k){const N=r.newAttributes,L=r.enabledAttributes,W=r.attributeDivisors;N[D]=1,L[D]===0&&(i.enableVertexAttribArray(D),L[D]=1),W[D]!==k&&(i.vertexAttribDivisor(D,k),W[D]=k)}function x(){const D=r.newAttributes,k=r.enabledAttributes;for(let N=0,L=k.length;N<L;N++)k[N]!==D[N]&&(i.disableVertexAttribArray(N),k[N]=0)}function M(D,k,N,L,W,Z,q){q===!0?i.vertexAttribIPointer(D,k,N,W,Z):i.vertexAttribPointer(D,k,N,L,W,Z)}function S(D,k,N,L){v();const W=L.attributes,Z=N.getAttributes(),q=k.defaultAttributeValues;for(const le in Z){const Y=Z[le];if(Y.location>=0){let ne=W[le];if(ne===void 0&&(le==="instanceMatrix"&&D.instanceMatrix&&(ne=D.instanceMatrix),le==="instanceColor"&&D.instanceColor&&(ne=D.instanceColor)),ne!==void 0){const ae=ne.normalized,Ae=ne.itemSize,Be=e.get(ne);if(Be===void 0)continue;const j=Be.buffer,be=Be.type,Ce=Be.bytesPerElement,Fe=be===i.INT||be===i.UNSIGNED_INT||ne.gpuType===fl;if(ne.isInterleavedBufferAttribute){const we=ne.data,ze=we.isInterleavedBuffer===!0?we.stride:we.itemSize,yt=ne.offset;if(we.isInstancedInterleavedBuffer||we.isInstancedBufferAttribute){for(let He=0;He<Y.locationSize;He++)g(Y.location+He,we.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let He=0;He<Y.locationSize;He++)m(Y.location+He);i.bindBuffer(i.ARRAY_BUFFER,j);for(let He=0;He<Y.locationSize;He++)M(Y.location+He,Ae/Y.locationSize,be,ae,ze*Ce,(yt+Ae/Y.locationSize*He)*Ce,Fe)}else{if(ne.isInstancedBufferAttribute){for(let we=0;we<Y.locationSize;we++)g(Y.location+we,ne.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let we=0;we<Y.locationSize;we++)m(Y.location+we);i.bindBuffer(i.ARRAY_BUFFER,j);for(let we=0;we<Y.locationSize;we++)M(Y.location+we,Ae/Y.locationSize,be,ae,Ae*Ce,Ae/Y.locationSize*we*Ce,Fe)}}else if(q!==void 0){const ae=q[le];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(Y.location,ae);break;case 3:i.vertexAttrib3fv(Y.location,ae);break;case 4:i.vertexAttrib4fv(Y.location,ae);break;default:i.vertexAttrib1fv(Y.location,ae)}}}}x()}function T(){P();for(const D in n){const k=n[D];for(const N in k){const L=k[N];for(const W in L){const Z=L[W];for(const q in Z)d(Z[q].object),delete Z[q];delete L[W]}}delete n[D]}}function E(D){if(n[D.id]===void 0)return;const k=n[D.id];for(const N in k){const L=k[N];for(const W in L){const Z=L[W];for(const q in Z)d(Z[q].object),delete Z[q];delete L[W]}}delete n[D.id]}function _(D){for(const k in n){const N=n[k];for(const L in N){const W=N[L];if(W[D.id]===void 0)continue;const Z=W[D.id];for(const q in Z)d(Z[q].object),delete Z[q];delete W[D.id]}}}function y(D){for(const k in n){const N=n[k],L=D.isInstancedMesh===!0?D.id:0,W=N[L];if(W!==void 0){for(const Z in W){const q=W[Z];for(const le in q)d(q[le].object),delete q[le];delete W[Z]}delete N[L],Object.keys(N).length===0&&delete n[k]}}}function P(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:y,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function $0(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),t.update(c,n,d))}function a(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let u=0;for(let h=0;h<d;h++)u+=c[h];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Y0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Xn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const y=_===Yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==En&&_!==Wn&&!y&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(qe("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:S,maxSamples:T,samples:E}}function K0(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new Hn,a=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const h=f.length!==0||u||n!==0||s;return s=u,n=f.length,h},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=d(f,u,0)},this.setState=function(f,u,h){const p=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?d(null):c();else{const x=r?0:n,M=x*4;let S=g.clippingState||null;l.value=S,S=d(p,u,M,h);for(let T=0;T!==M;++T)S[T]=t[T];g.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(f,u,h,p){const v=f!==null?f.length:0;let m=null;if(v!==0){if(m=l.value,p!==!0||m===null){const g=h+v*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,S=h;M!==v;++M,S+=4)o.copy(f[M]).applyMatrix4(x,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}class Ul extends qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Zh(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qt(5,5,5),r=new Vi({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:ds});r.uniforms.tEquirect.value=t;const o=new et(s,r),a=t.minFilter;return t.minFilter===Si&&(t.minFilter=gn),new il(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}const Oc=256,Z0=3,J0=20,vu=256,xu=16,Q0=3,j0=new I,eg=new ft;class po{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new il(1,10,null),this._boxMesh=new et(new qt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=j0}=r,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,u=l.autoClearColor,h=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(eg));const m=new il(n,s,d);return m.position.copy(a),m.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=h,l.autoClearStencil=p,e.background=v,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Oc,Vh(e))}_fromTexture(e,t){e.mapping===ms||e.mapping===Xs?this._setSize(e.image.length===0?Oc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=kc(e,!1,!1),n=Math.log2(e)-Z0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=kc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ms||e.mapping===Xs?(this._cubemapMaterial===null&&(this._cubemapMaterial=zc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=tg(),this._integrationMaterial=ng());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/xu);for(let o=0;o<=n;o++){const a=po.lodToRoughness(o,n);if(o>n-Q0)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(vu*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ig());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function kc(i,e,t){return new Ul(i,{minFilter:Si,generateMipmaps:e,type:Yn,colorSpace:lo,depthBuffer:t})}function rr(i,e,t){return new Vi({name:i,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:vn,blending:ds,depthTest:!1,depthWrite:!1})}function tg(){return rr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vu}u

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
	`)}function ng(){return rr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xu}},`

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
	`)}function ig(){return rr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${J0}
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
	`)}function Bc(){return rr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zc(){return rr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function sg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,h=!1){return u==null?null:h?o(u):r(u)}function r(u){if(u&&u.isTexture){const h=u.mapping;if(h===wo||h===To)if(e.has(u)){const p=e.get(u).texture;return a(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const v=new Ul(p.height);return v.fromEquirectangularTexture(i,u),e.set(u,v),u.addEventListener("dispose",c),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const h=u.mapping,p=h===wo||h===To,v=h===ms||h===Xs;if(p||v){let m=t.get(u);const g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new po(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{const x=u.image;return p&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new po(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",d),m.texture):null}}}return u}function a(u,h){return h===wo?u.mapping=ms:h===To&&(u.mapping=Xs),u}function l(u){let h=0;const p=6;for(let v=0;v<p;v++)u[v]!==void 0&&h++;return h===p}function c(u){const h=u.target;h.removeEventListener("dispose",c);const p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function d(u){const h=u.target;h.removeEventListener("dispose",d);const p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function rg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&eo("WebGLRenderer: "+n+" extension not supported."),s}}}function og(i,e,t,n){const s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);const v=r.get(p);v&&(e.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function d(p){const v=p.attributes;for(const m in v)e.update(v[m],i.ARRAY_BUFFER)}function f(p){const v=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const x=v!==null?v.array.length:m.array.length/3-1,M=m.count>=65535?Kh:Yh,S=new M(Math.ceil(x/3)*6,1),T=S.array;if(v!==null){const _=v.array;g=v.version;for(let y=0,P=0;y<x;y+=3){const R=_[y+0],D=_[y+1],k=_[y+2];T[P++]=R,T[P++]=D,T[P++]=D,T[P++]=k,T[P++]=k,T[P++]=R}}else{g=m.version;for(let _=0,y=0;_<x;_+=3){const P=_+0,R=_+1,D=_+2;T[y++]=P,T[y++]=R,T[y++]=R,T[y++]=D,T[y++]=D,T[y++]=P}}S.version=g;const E=r.get(p);E&&e.remove(E),r.set(p,S)}function u(p){const v=r.get(p);if(v){const m=p.index;m!==null&&v.version<m.version&&f(p)}else f(p);return r.get(p)}function h(){for(const p in s){const v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:d,getWireframeAttribute:u,dispose:h}}function ag(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),t.update(u,n,1)}function c(f,u,h){h!==0&&(i.drawElementsInstanced(n,u,r,f*o,h),t.update(u,n,h))}function d(f,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,h);let v=0;for(let m=0;m<h;m++)v+=u[m];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function lg(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:gt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function cg(i,e,t){const n=new WeakMap,s=new Ct;function r(o,a,l){const c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=d!==void 0?d.length:0;let u=n.get(a);if(u===void 0||u.count!==f){let P=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();const h=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;h===!0&&(M=1),p===!0&&(M=2),v===!0&&(M=3);let S=a.attributes.position.count*M,T=1;S>e.maxTextureSize&&(T=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const E=new Float32Array(S*T*4*f),_=new qh(E,S,T,f);_.type=Wn,_.needsUpdate=!0;const y=M*4;for(let R=0;R<f;R++){const D=m[R],k=g[R],N=x[R],L=S*T*4*R;for(let W=0;W<D.count;W++){const Z=W*y;h===!0&&(s.fromBufferAttribute(D,W),E[L+Z+0]=s.x,E[L+Z+1]=s.y,E[L+Z+2]=s.z,E[L+Z+3]=0),p===!0&&(s.fromBufferAttribute(k,W),E[L+Z+4]=s.x,E[L+Z+5]=s.y,E[L+Z+6]=s.z,E[L+Z+7]=0),v===!0&&(s.fromBufferAttribute(N,W),E[L+Z+8]=s.x,E[L+Z+9]=s.y,E[L+Z+10]=s.z,E[L+Z+11]=N.itemSize===4?s.w:1)}}u={count:f,texture:_,size:new he(S,T)},n.set(a,u),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let h=0;for(let v=0;v<c.length;v++)h+=c[v];const p=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function hg(i,e,t,n,s){let r=new WeakMap;function o(c){const d=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==d&&(e.update(u),r.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){const h=c.skeleton;r.get(h)!==d&&(h.update(),r.set(h,d))}return u}function a(){r=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:o,dispose:a}}const ug={[wh]:"LINEAR_TONE_MAPPING",[Th]:"REINHARD_TONE_MAPPING",[Ah]:"CINEON_TONE_MAPPING",[dl]:"ACES_FILMIC_TONE_MAPPING",[Ch]:"AGX_TONE_MAPPING",[Ph]:"NEUTRAL_TONE_MAPPING",[Rh]:"CUSTOM_TONE_MAPPING"};function dg(i,e,t,n,s,r){const o=new qn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const d=new $t;d.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new at([0,2,0,0,2,0],2));const f=new Jf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new et(d,f),h=new mu(-1,1,1,-1,0,1);let p=null,v=null,m=!1,g,x=null,M=[],S=!1;this.setSize=function(T,E){o.setSize(T,E),a!==null&&a.setSize(T,E),l!==null&&l.setSize(T,E);for(let _=0;_<M.length;_++){const y=M[_];y.setSize&&y.setSize(T,E)}},this.setEffects=function(T){M=T,S=M.length>0&&M[0].isRenderPass===!0;const E=o.width,_=o.height;M.length>0&&a===null&&(a=new qn(E,_,{type:Yn,depthBuffer:!1,stencilBuffer:!1}),l=new qn(E,_,{type:Yn,depthBuffer:!1,stencilBuffer:!1}));const y=s===!0&&M.some(P=>P.needsDepthTexture===!0);y!==(o.depthTexture!==null)&&(y===!0&&c===null&&(c=new _s(E,_),r===!0&&(c.format=Mi,c.type=gs)),o.dispose(),o.depthTexture=y?c:null,o.resolveDepthBuffer=y,o.storeMultisampledDepthBuffer=y);for(let P=0;P<M.length;P++){const R=M[P];R.setSize&&R.setSize(E,_),y&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(T,E){if(m||T.toneMapping===si&&M.length===0)return!1;if(x=E,E!==null){const _=E.width,y=E.height;(o.width!==_||o.height!==y)&&this.setSize(_,y)}return S===!1&&T.setRenderTarget(o),g=T.toneMapping,T.toneMapping=si,!0},this.hasRenderPass=function(){return S},this.end=function(T,E){T.toneMapping=g,m=!0;let _=o,y=a;for(let P=0;P<M.length;P++){const R=M[P];R.enabled!==!1&&(R.render(T,y,_,E),R.needsSwap!==!1&&(_=y,y=y===a?l:a))}if(p!==T.outputColorSpace||v!==T.toneMapping){p=T.outputColorSpace,v=T.toneMapping,f.defines={},dt.getTransfer(p)===Mt&&(f.defines.SRGB_TRANSFER="");const P=ug[v];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,T.setRenderTarget(x),T.render(u,h),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),d.dispose(),f.dispose()}}const Su=new cn,Mu=new _s(1,1),yu=new Qh(1),Eu=new qh,bu=new Jd,wu=new Zh,Gc=[],Hc=[],Vc=new Float32Array(16),Wc=new Float32Array(9),Xc=new Float32Array(4);function ys(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Gc[s];if(r===void 0&&(r=new Float32Array(s),Gc[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Gt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function _o(i,e){let t=Hc[e];t===void 0&&(t=new Int32Array(e),Hc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function fg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function pg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2fv(this.addr,e),Gt(t,e)}}function mg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;i.uniform3fv(this.addr,e),Gt(t,e)}}function gg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4fv(this.addr,e),Gt(t,e)}}function _g(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(zt(t,n))return;Xc.set(n),i.uniformMatrix2fv(this.addr,!1,Xc),Gt(t,n)}}function vg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(zt(t,n))return;Wc.set(n),i.uniformMatrix3fv(this.addr,!1,Wc),Gt(t,n)}}function xg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(zt(t,n))return;Vc.set(n),i.uniformMatrix4fv(this.addr,!1,Vc),Gt(t,n)}}function Sg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Mg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2iv(this.addr,e),Gt(t,e)}}function yg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3iv(this.addr,e),Gt(t,e)}}function Eg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4iv(this.addr,e),Gt(t,e)}}function bg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function wg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2uiv(this.addr,e),Gt(t,e)}}function Tg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3uiv(this.addr,e),Gt(t,e)}}function Ag(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4uiv(this.addr,e),Gt(t,e)}}function vo(i){return i.version===0&&(i.compareFunction=Gh,i.needsUpdate=!0),i}function Rg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=vo(Mu):r=Su,t.setTexture2D(e||r,s)}function Cg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||bu,s)}function Pg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=vo(yu):r=wu,t.setTextureCube(e||r,s)}function Lg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Eu,s)}function Dg(i){switch(i){case 5126:return fg;case 35664:return pg;case 35665:return mg;case 35666:return gg;case 35674:return _g;case 35675:return vg;case 35676:return xg;case 5124:case 35670:return Sg;case 35667:case 35671:return Mg;case 35668:case 35672:return yg;case 35669:case 35673:return Eg;case 5125:return bg;case 36294:return wg;case 36295:return Tg;case 36296:return Ag;case 35678:case 36198:case 36298:case 36306:case 35682:return Rg;case 35679:case 36299:case 36307:return Cg;case 35680:case 36300:case 36308:case 36293:return Pg;case 36289:case 36303:case 36311:case 36292:return Lg}}function Ig(i,e){i.uniform1fv(this.addr,e)}function Ng(i,e){const t=ys(e,this.size,2);i.uniform2fv(this.addr,t)}function Ug(i,e){const t=ys(e,this.size,3);i.uniform3fv(this.addr,t)}function Fg(i,e){const t=ys(e,this.size,4);i.uniform4fv(this.addr,t)}function Og(i,e){const t=ys(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function kg(i,e){const t=ys(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Bg(i,e){const t=ys(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function zg(i,e){i.uniform1iv(this.addr,e)}function Gg(i,e){i.uniform2iv(this.addr,e)}function Hg(i,e){i.uniform3iv(this.addr,e)}function Vg(i,e){i.uniform4iv(this.addr,e)}function Wg(i,e){i.uniform1uiv(this.addr,e)}function Xg(i,e){i.uniform2uiv(this.addr,e)}function qg(i,e){i.uniform3uiv(this.addr,e)}function $g(i,e){i.uniform4uiv(this.addr,e)}function Yg(i,e,t){const n=this.cache,s=e.length,r=_o(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=vo(Mu):o=Su;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Kg(i,e,t){const n=this.cache,s=e.length,r=_o(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||bu,r[o])}function Zg(i,e,t){const n=this.cache,s=e.length,r=_o(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=vo(yu):o=wu;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Jg(i,e,t){const n=this.cache,s=e.length,r=_o(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Eu,r[o])}function Qg(i){switch(i){case 5126:return Ig;case 35664:return Ng;case 35665:return Ug;case 35666:return Fg;case 35674:return Og;case 35675:return kg;case 35676:return Bg;case 5124:case 35670:return zg;case 35667:case 35671:return Gg;case 35668:case 35672:return Hg;case 35669:case 35673:return Vg;case 5125:return Wg;case 36294:return Xg;case 36295:return qg;case 36296:return $g;case 35678:case 36198:case 36298:case 36306:case 35682:return Yg;case 35679:case 36299:case 36307:return Kg;case 35680:case 36300:case 36308:case 36293:return Zg;case 36289:case 36303:case 36311:case 36292:return Jg}}class jg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Dg(t.type)}}class e_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Qg(t.type)}}class t_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const ea=/(\w+)(\])?(\[|\.)?/g;function qc(i,e){i.seq.push(e),i.map[e.id]=e}function n_(i,e,t){const n=i.name,s=n.length;for(ea.lastIndex=0;;){const r=ea.exec(n),o=ea.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){qc(t,c===void 0?new jg(a,i,e):new e_(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new t_(a),qc(t,f)),t=f}}}class to{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);n_(a,l,this)}const s=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function $c(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const i_=37297;let s_=0;function r_(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Yc=new Je;function o_(i){dt._getMatrix(Yc,dt.workingColorSpace,i);const e=`mat3( ${Yc.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case co:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Kc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+r_(i.getShaderSource(e),a)}else return r}function a_(i,e){const t=o_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const l_={[wh]:"Linear",[Th]:"Reinhard",[Ah]:"Cineon",[dl]:"ACESFilmic",[Ch]:"AgX",[Ph]:"Neutral",[Rh]:"Custom"};function c_(i,e){const t=l_[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Hr=new I;function h_(){dt.getLuminanceCoefficients(Hr);const i=Hr.x.toFixed(4),e=Hr.y.toFixed(4),t=Hr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function u_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ns).join(`
`)}function d_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function f_(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ns(i){return i!==""}function Zc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Jc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const p_=/^[ \t]*#include +<([\w\d./]+)>/gm;function rl(i){return i.replace(p_,m_)}function m_(i,e){const t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return rl(t)}const g_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qc(i){return i.replace(g_,__)}function __(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const v_={[Kr]:"SHADOWMAP_TYPE_PCF",[Ds]:"SHADOWMAP_TYPE_VSM"};function x_(i){return v_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const S_={[Xs]:"ENVMAP_MODE_REFRACTION"};function M_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":S_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const y_={[bh]:"ENVMAP_BLENDING_MULTIPLY",[md]:"ENVMAP_BLENDING_MIX",[gd]:"ENVMAP_BLENDING_ADD"};function E_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":y_[i.combine]||"ENVMAP_BLENDING_NONE"}function b_(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=x_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=M_(t),f=E_(t),u=u_(t),h=d_(r),p=s.createProgram();let v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Ns).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Ns).join(`
`),m.length>0&&(m+=`
`)):(v=[jc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ns).join(`
`),m=[jc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==si?"#define TONE_MAPPING":"",t.toneMapping!==si?it.tonemapping_pars_fragment:"",t.toneMapping!==si?c_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,a_("linearToOutputTexel",t.outputColorSpace),h_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ns).join(`
`)),o=rl(o),o=Zc(o,t),o=Jc(o,t),a=rl(a),a=Zc(a,t),a=Jc(a,t),o=Qc(o),a=Qc(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=g+v+o,M=g+m+a,S=$c(s,s.VERTEX_SHADER,x),T=$c(s,s.FRAGMENT_SHADER,M);s.attachShader(p,S),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(R){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(p)||"",k=s.getShaderInfoLog(S)||"",N=s.getShaderInfoLog(T)||"",L=D.trim(),W=k.trim(),Z=N.trim();let q=!0,le=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,T);else{const Y=Kc(s,S,"vertex"),ne=Kc(s,T,"fragment");gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+Y+`
`+ne)}else L!==""?qe("WebGLProgram: Program Info Log:",L):(W===""||Z==="")&&(le=!1);le&&(R.diagnostics={runnable:q,programLog:L,vertexShader:{log:W,prefix:v},fragmentShader:{log:Z,prefix:m}})}s.deleteShader(S),s.deleteShader(T),_=new to(s,p),y=f_(s,p)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,i_)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=s_++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=T,this}let w_=0;class T_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new A_(e),t.set(e,n)),n}}class A_{constructor(e){this.id=w_++,this.code=e,this.usedTimes=0}}function R_(i){return i===zi||i===oo||i===ao}function C_(i,e,t,n,s,r){const o=new yl,a=new T_,l=new Set,c=[],d=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,y,P,R,D,k){const N=R.fog,L=D.geometry,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,Z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,q=e.get(_.envMap||W,Z),le=u[_.type];let Y=n.precision;_.precision!==null&&(Y=n.getMaxPrecision(_.precision),Y!==_.precision&&qe("WebGLProgram.getParameters:",_.precision,"not supported, using",Y,"instead."));const ne=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ae=ne!==void 0?ne.length:0;let Ae=0;L.morphAttributes.position!==void 0&&(Ae=1),L.morphAttributes.normal!==void 0&&(Ae=2),L.morphAttributes.color!==void 0&&(Ae=3);let Be,j,be,Ce;if(le){const $=Vn[le];Be=$.vertexShader,j=$.fragmentShader}else{Be=_.vertexShader,j=_.fragmentShader;const $=a.getVertexShaderStage(_),ut=a.getFragmentShaderStage(_);a.update(_,$,ut),be=$.id,Ce=ut.id}const Fe=i.getRenderTarget(),we=i.state.buffers.depth.getReversed(),ze=D.isInstancedMesh===!0,yt=D.isBatchedMesh===!0,He=!!_.map,Qe=!!_.matcap,st=!!q,oe=st&&q.isPMREMTexture===!0,me=!!_.aoMap,ge=!!_.lightMap,Re=!!_.bumpMap&&_.wireframe===!1,ye=!!_.normalMap,Ze=!!_.displacementMap,Ne=!!_.emissiveMap,rt=!!_.metalnessMap,ot=!!_.roughnessMap,ht=_.anisotropy>0,z=_.clearcoat>0,Lt=_.diffuseRoughness>0,nt=_.dispersion>0,xt=_.retroreflectivity>0,Se=_.iridescence>0,At=_.sheen>0,Ge=_.transmission>0,We=ht&&!!_.anisotropyMap,C=z&&!!_.clearcoatMap,b=z&&!!_.clearcoatNormalMap,X=z&&!!_.clearcoatRoughnessMap,ue=Lt&&!!_.diffuseRoughnessMap,re=Se&&!!_.iridescenceMap,pe=Se&&!!_.iridescenceThicknessMap,Me=At&&!!_.sheenColorMap,ee=At&&!!_.sheenRoughnessMap,te=!!_.specularMap,ve=!!_.specularColorMap,U=!!_.specularIntensityMap,se=Ge&&!!_.transmissionMap,Q=Ge&&!!_.thicknessMap,xe=!!_.gradientMap,de=!!_.alphaMap,_e=_.alphaTest>0,Ue=!!_.alphaHash,V=!!_.extensions;let ce=si;_.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(ce=i.toneMapping);const Pe=oe?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Ye={shaderID:le,shaderType:_.type,shaderName:_.name,vertexShader:Be,fragmentShader:j,defines:_.defines,customVertexShaderID:be,customFragmentShaderID:Ce,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Y,batching:yt,batchingColor:yt&&D._colorsTexture!==null,instancing:ze,instancingColor:ze&&D.instanceColor!==null,instancingMorph:ze&&D.morphTexture!==null,outputColorSpace:Fe===null?i.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:He,matcap:Qe,envMap:st,envMapMode:st&&q.mapping,envMapPMREM:oe,envMapMaxLod:oe?Pe.length-1:null,envMapSize:oe?Pe[0].width:null,aoMap:me,lightMap:ge,bumpMap:Re,normalMap:ye,displacementMap:Ze,emissiveMap:Ne,normalMapObjectSpace:ye&&_.normalMapType===xd,normalMapTangentSpace:ye&&_.normalMapType===el,packedNormalMap:ye&&_.normalMapType===el&&R_(_.normalMap.format),metalnessMap:rt,roughnessMap:ot,anisotropy:ht,anisotropyMap:We,clearcoat:z,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:X,diffuseRoughness:Lt,diffuseRoughnessMap:ue,dispersion:nt,retroreflection:xt,iridescence:Se,iridescenceMap:re,iridescenceThicknessMap:pe,sheen:At,sheenColorMap:Me,sheenRoughnessMap:ee,specularMap:te,specularColorMap:ve,specularIntensityMap:U,transmission:Ge,transmissionMap:se,thicknessMap:Q,gradientMap:xe,opaque:_.transparent===!1&&_.blending===Os&&_.alphaToCoverage===!1,alphaMap:de,alphaTest:_e,alphaHash:Ue,combine:_.combine,mapUv:He&&h(_.map.channel),aoMapUv:me&&h(_.aoMap.channel),lightMapUv:ge&&h(_.lightMap.channel),bumpMapUv:Re&&h(_.bumpMap.channel),normalMapUv:ye&&h(_.normalMap.channel),displacementMapUv:Ze&&h(_.displacementMap.channel),emissiveMapUv:Ne&&h(_.emissiveMap.channel),metalnessMapUv:rt&&h(_.metalnessMap.channel),roughnessMapUv:ot&&h(_.roughnessMap.channel),anisotropyMapUv:We&&h(_.anisotropyMap.channel),clearcoatMapUv:C&&h(_.clearcoatMap.channel),clearcoatNormalMapUv:b&&h(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&h(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&h(_.diffuseRoughnessMap.channel),iridescenceMapUv:re&&h(_.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&h(_.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&h(_.sheenColorMap.channel),sheenRoughnessMapUv:ee&&h(_.sheenRoughnessMap.channel),specularMapUv:te&&h(_.specularMap.channel),specularColorMapUv:ve&&h(_.specularColorMap.channel),specularIntensityMapUv:U&&h(_.specularIntensityMap.channel),transmissionMapUv:se&&h(_.transmissionMap.channel),thicknessMapUv:Q&&h(_.thicknessMap.channel),alphaMapUv:de&&h(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ye||ht),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!L.attributes.uv&&(He||de),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&ye===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:we,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:Ae,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:k.filter($=>$.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,decodeVideoTexture:He&&_.map.isVideoTexture===!0&&dt.getTransfer(_.map.colorSpace)===Mt,decodeVideoTextureEmissive:Ne&&_.emissiveMap.isVideoTexture===!0&&dt.getTransfer(_.emissiveMap.colorSpace)===Mt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===In,flipSided:_.side===vn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:V&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(V&&_.extensions.multiDraw===!0||yt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function v(_){const y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(const P in _.defines)y.push(P),y.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(m(y,_),g(y,_),y.push(i.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function m(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapPMREM),_.push(y.envMapMaxLod),_.push(y.envMapSize),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.diffuseRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.numSunLights),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numSunLightShadows),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.numLightProbeGrids),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function g(_,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function x(_){const y=u[_.type];let P;if(y){const R=Vn[y];P=Yf.clone(R.uniforms)}else P=_.uniforms;return P}function M(_,y){let P=d.get(y);return P!==void 0?++P.usedTimes:(P=new b_(i,y,_,s),c.push(P),d.set(y,P)),P}function S(_){if(--_.usedTimes===0){const y=c.indexOf(_);c[y]=c[c.length-1],c.pop(),d.delete(_.cacheKey),_.destroy()}}function T(_){a.remove(_)}function E(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:x,acquireProgram:M,releaseProgram:S,releaseShaderCache:T,programs:c,dispose:E}}function P_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function L_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function eh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function th(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let h=0;return u.isInstancedMesh&&(h+=2),u.isSkinnedMesh&&(h+=1),h}function a(u,h,p,v,m,g){let x=i[e];return x===void 0?(x={id:u.id,object:u,geometry:h,material:p,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:g},i[e]=x):(x.id=u.id,x.object=u,x.geometry=h,x.material=p,x.materialVariant=o(u),x.groupOrder=v,x.renderOrder=u.renderOrder,x.z=m,x.group=g),e++,x}function l(u,h,p,v,m,g,x){x.reversedDepth===!0&&(m=-m);const M=a(u,h,p,v,m,g);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):t.push(M)}function c(u,h,p,v,m,g){const x=a(u,h,p,v,m,g);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):t.unshift(x)}function d(u,h){t.length>1&&t.sort(u||L_),n.length>1&&n.sort(h||eh),s.length>1&&s.sort(h||eh)}function f(){for(let u=e,h=i.length;u<h;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:d}}function D_(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new th,i.set(n,[o])):s>=r.length?(o=new th,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function I_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new ft};break;case"SpotLight":t={position:new I,direction:new I,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new ft,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":t={color:new ft,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function N_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let U_=0;function F_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function O_(i){const e=new I_,t=N_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const s=new I,r=new Tt,o=new Tt;function a(c){let d=0,f=0,u=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let h=0,p=0,v=0,m=0,g=0,x=0,M=0,S=0,T=0,E=0,_=0,y=0,P=0,R=0;c.sort(F_);for(let k=0,N=c.length;k<N;k++){const L=c[k],W=L.color,Z=L.intensity,q=L.distance;let le=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===zi?le=L.shadow.map.texture:le=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)d+=W.r*Z,f+=W.g*Z,u+=W.b*Z;else if(L.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(L.sh.coefficients[Y],Z);R++}else if(L.isSunLight){const Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const ne=L.shadow,ae=t.get(L);ae.shadowIntensity=ne.intensity,ae.shadowBias=ne.bias,ae.shadowNormalBias=ne.normalBias,ae.shadowRadius=ne.radius,ae.shadowMapSize.copy(ne.mapSize).multiply(ne.getFrameExtents()),n.sunShadow[p]=ae,n.sunShadowMap[p]=le;const Ae=ne.getViewportCount();for(let Be=0;Be<Ae;Be++)n.sunShadowMatrix[v+Be]=ne.getMatrix(Be),n.sunShadowCascade[v+Be]=ne._cascadeData[Be];v+=Ae,p++}n.sun[h]=Y,h++}else if(L.isDirectionalLight){const Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const ne=L.shadow,ae=t.get(L);ae.shadowIntensity=ne.intensity,ae.shadowBias=ne.bias,ae.shadowNormalBias=ne.normalBias,ae.shadowRadius=ne.radius,ae.shadowMapSize=ne.mapSize,n.directionalShadow[m]=ae,n.directionalShadowMap[m]=le,n.directionalShadowMatrix[m]=L.shadow.matrix,T++}n.directional[m]=Y,m++}else if(L.isSpotLight){const Y=e.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(W).multiplyScalar(Z),Y.distance=q,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,n.spot[x]=Y;const ne=L.shadow;if(L.map&&(n.spotLightMap[y]=L.map,y++,ne.updateMatrices(L),L.castShadow&&P++),n.spotLightMatrix[x]=ne.matrix,L.castShadow){const ae=t.get(L);ae.shadowIntensity=ne.intensity,ae.shadowBias=ne.bias,ae.shadowNormalBias=ne.normalBias,ae.shadowRadius=ne.radius,ae.shadowMapSize=ne.mapSize,n.spotShadow[x]=ae,n.spotShadowMap[x]=le,_++}x++}else if(L.isRectAreaLight){const Y=e.get(L);Y.color.copy(W).multiplyScalar(Z),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),n.rectArea[M]=Y,M++}else if(L.isPointLight){const Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){const ne=L.shadow,ae=t.get(L);ae.shadowIntensity=ne.intensity,ae.shadowBias=ne.bias,ae.shadowNormalBias=ne.normalBias,ae.shadowRadius=ne.radius,ae.shadowMapSize=ne.mapSize,ae.shadowCameraNear=ne.camera.near,ae.shadowCameraFar=ne.camera.far,n.pointShadow[g]=ae,n.pointShadowMap[g]=le,n.pointShadowMatrix[g]=L.shadow.matrix,E++}n.point[g]=Y,g++}else if(L.isHemisphereLight){const Y=e.get(L);Y.skyColor.copy(L.color).multiplyScalar(Z),Y.groundColor.copy(L.groundColor).multiplyScalar(Z),n.hemi[S]=Y,S++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=f,n.ambient[2]=u;const D=n.hash;(D.sunLength!==h||D.directionalLength!==m||D.pointLength!==g||D.spotLength!==x||D.rectAreaLength!==M||D.hemiLength!==S||D.numSunShadows!==p||D.numDirectionalShadows!==T||D.numPointShadows!==E||D.numSpotShadows!==_||D.numSpotMaps!==y||D.numLightProbes!==R)&&(n.sun.length=h,n.directional.length=m,n.spot.length=x,n.rectArea.length=M,n.point.length=g,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+y-P,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=R,D.sunLength=h,D.directionalLength=m,D.pointLength=g,D.spotLength=x,D.rectAreaLength=M,D.hemiLength=S,D.numSunShadows=p,D.numDirectionalShadows=T,D.numPointShadows=E,D.numSpotShadows=_,D.numSpotMaps=y,D.numLightProbes=R,n.version=U_++)}function l(c,d){let f=0,u=0,h=0,p=0,v=0,m=0;const g=d.matrixWorldInverse;for(let x=0,M=c.length;x<M;x++){const S=c[x];if(S.isSunLight){const T=n.sun[f];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(g),f++}else if(S.isDirectionalLight){const T=n.directional[u];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),u++}else if(S.isSpotLight){const T=n.spot[p];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(S.isRectAreaLight){const T=n.rectArea[v];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),v++}else if(S.isPointLight){const T=n.point[h];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(g),h++}else if(S.isHemisphereLight){const T=n.hemi[m];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function nh(i){const e=new O_(i),t=[],n=[],s=[];function r(f){d.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}const d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function k_(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new nh(i),e.set(s,[a])):r>=o.length?(a=new nh(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const B_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z_=`uniform sampler2D shadow_pass;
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
}`,G_=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],H_=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],ih=new Tt,Ps=new I,ta=new I;function V_(i,e,t){let n=new Ks;const s=new he,r=new he,o=new Ct,a=new Qf,l=new jf,c={},d=t.maxTextureSize,f={[Bi]:vn,[vn]:Bi,[In]:In},u=new Vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:B_,fragmentShader:z_}),h=u.clone();h.defines.HORIZONTAL_PASS=1;const p=new $t;p.setAttribute("position",new Oi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new et(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kr;let g=this.type;this.render=function(E,_,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Mh&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Kr);const P=i.getRenderTarget(),R=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),k=i.state;k.setBlending(ds),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const N=g!==this.type;N&&_.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(W=>W.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,W=E.length;L<W;L++){const Z=E[L],q=Z.shadow;if(q===void 0){qe("WebGLShadowMap:",Z,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);const le=q.getFrameExtents();s.multiply(le),r.copy(q.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/le.x),s.x=r.x*le.x,q.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/le.y),s.y=r.y*le.y,q.mapSize.y=r.y));const Y=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=Y,q.map===null||N===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Ds){if(Z.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new qn(s.x,s.y,{format:zi,type:Yn,minFilter:gn,magFilter:gn,generateMipmaps:!1}),q.map.texture.name=Z.name+".shadowMap",q.map.depthTexture=new _s(s.x,s.y,Wn),q.map.depthTexture.name=Z.name+".shadowMapDepth",q.map.depthTexture.format=bi,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Zt,q.map.depthTexture.magFilter=Zt}else Z.isPointLight?(q.map=new Ul(s.x),q.map.depthTexture=new Qh(s.x,$n)):(q.map=new qn(s.x,s.y),q.map.depthTexture=new _s(s.x,s.y,$n)),q.map.depthTexture.name=Z.name+".shadowMap",q.map.depthTexture.format=bi,this.type===Kr?(q.map.depthTexture.compareFunction=Y?zh:Bh,q.map.depthTexture.minFilter=gn,q.map.depthTexture.magFilter=gn):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Zt,q.map.depthTexture.magFilter=Zt);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);const ne=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();Z.isPointLight!==!0&&q.updateMatrices(Z,y);const ae=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:y.layers;for(let Ae=0;Ae<ne;Ae++){const Be=q.getCamera(Ae);if(Z.isPointLight){const j=q.camera,be=q.matrix,Ce=Z.distance||j.far;Ce!==j.far&&(j.far=Ce,j.updateProjectionMatrix()),Ps.setFromMatrixPosition(Z.matrixWorld),j.position.copy(Ps),ta.copy(j.position),ta.add(G_[Ae]),j.up.copy(H_[Ae]),j.lookAt(ta),j.updateMatrixWorld(),be.makeTranslation(-Ps.x,-Ps.y,-Ps.z),ih.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),q._frustum.setFromProjectionMatrix(ih,j.coordinateSystem,j.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,Ae),i.clear();else{Ae===0&&(i.setRenderTarget(q.map),i.clear());const j=q.getViewport(Ae);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),k.viewport(o)}n=q.getFrustum(Ae),S(_,y,Be,Z,ae,this.type)}q.isPointLightShadow!==!0&&this.type===Ds&&x(q,y),q.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(P,R,D)};function x(E,_){const y=e.update(v);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,h.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,h.needsUpdate=!0),E.mapPass===null?E.mapPass=new qn(s.x,s.y,{format:zi,type:Yn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(_,null,y,u,v,null),h.uniforms.shadow_pass.value=E.mapPass.texture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(_,null,y,h,v,null)}function M(E,_,y,P){let R=null;const D=y.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)R=D;else if(R=y.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const k=R.uuid,N=_.uuid;let L=c[k];L===void 0&&(L={},c[k]=L);let W=L[N];W===void 0&&(W=R.clone(),L[N]=W,_.addEventListener("dispose",T)),R=W}if(R.visible=_.visible,R.wireframe=_.wireframe,P===Ds?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:f[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const k=i.properties.get(R);k.light=y}return R}function S(E,_,y,P,R,D){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===Ds)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,E.matrixWorld);const L=e.update(E),W=E.material;if(Array.isArray(W)){const Z=L.groups;for(let q=0,le=Z.length;q<le;q++){const Y=Z[q],ne=W[Y.materialIndex];if(ne&&ne.visible){const ae=M(E,ne,P,D);E.onBeforeShadow(i,E,_,y,L,ae,Y),i.renderBufferDirect(y,null,L,ae,E,Y),E.onAfterShadow(i,E,_,y,L,ae,Y)}}}else if(W.visible){const Z=M(E,W,P,D);E.onBeforeShadow(i,E,_,y,L,Z,null),i.renderBufferDirect(y,null,L,Z,E,null),E.onAfterShadow(i,E,_,y,L,Z,null)}}const N=E.children;for(let L=0,W=N.length;L<W;L++)S(N[L],_,y,P,R,D)}function T(E){E.target.removeEventListener("dispose",T);for(const y in c){const P=c[y],R=E.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function W_(i,e){function t(){let U=!1;const se=new Ct;let Q=null;const xe=new Ct(0,0,0,0);return{setMask:function(de){Q!==de&&!U&&(i.colorMask(de,de,de,de),Q=de)},setLocked:function(de){U=de},setClear:function(de,_e,Ue,V,ce){ce===!0&&(de*=V,_e*=V,Ue*=V),se.set(de,_e,Ue,V),xe.equals(se)===!1&&(i.clearColor(de,_e,Ue,V),xe.copy(se))},reset:function(){U=!1,Q=null,xe.set(-1,0,0,0)}}}function n(){let U=!1,se=!1,Q=null,xe=null,de=null;return{setReversed:function(_e){if(se!==_e){const Ue=e.get("EXT_clip_control");_e?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),se=_e;const V=de;de=null,this.setClear(V)}},getReversed:function(){return se},setTest:function(_e){_e?we(i.DEPTH_TEST):ze(i.DEPTH_TEST)},setMask:function(_e){Q!==_e&&!U&&(i.depthMask(_e),Q=_e)},setFunc:function(_e){if(se&&(_e=Pd[_e]),xe!==_e){switch(_e){case ga:i.depthFunc(i.NEVER);break;case _a:i.depthFunc(i.ALWAYS);break;case va:i.depthFunc(i.LESS);break;case Ws:i.depthFunc(i.LEQUAL);break;case xa:i.depthFunc(i.EQUAL);break;case Sa:i.depthFunc(i.GEQUAL);break;case Ma:i.depthFunc(i.GREATER);break;case ya:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=_e}},setLocked:function(_e){U=_e},setClear:function(_e){de!==_e&&(de=_e,se&&(_e=1-_e),i.clearDepth(_e))},reset:function(){U=!1,Q=null,xe=null,de=null,se=!1}}}function s(){let U=!1,se=null,Q=null,xe=null,de=null,_e=null,Ue=null,V=null,ce=null;return{setTest:function(Pe){U||(Pe?we(i.STENCIL_TEST):ze(i.STENCIL_TEST))},setMask:function(Pe){se!==Pe&&!U&&(i.stencilMask(Pe),se=Pe)},setFunc:function(Pe,Ye,$){(Q!==Pe||xe!==Ye||de!==$)&&(i.stencilFunc(Pe,Ye,$),Q=Pe,xe=Ye,de=$)},setOp:function(Pe,Ye,$){(_e!==Pe||Ue!==Ye||V!==$)&&(i.stencilOp(Pe,Ye,$),_e=Pe,Ue=Ye,V=$)},setLocked:function(Pe){U=Pe},setClear:function(Pe){ce!==Pe&&(i.clearStencil(Pe),ce=Pe)},reset:function(){U=!1,se=null,Q=null,xe=null,de=null,_e=null,Ue=null,V=null,ce=null}}}const r=new t,o=new n,a=new s;let l={};const c=new WeakMap;let d={},f={},u={},h=new WeakMap,p=[],v=null,m=!1,g=null,x=null,M=null,S=null,T=null,E=null,_=null,y=new ft(0,0,0),P=0,R=!1,D=null,k=null,N=null,L=null,W=null;const Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,le=0;const Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(Y)[1]),q=le>=1):Y.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),q=le>=2);let ne=null,ae={};const Ae=i.getParameter(i.SCISSOR_BOX),Be=i.getParameter(i.VIEWPORT),j=new Ct().fromArray(Ae),be=new Ct().fromArray(Be);function Ce(U,se,Q,xe){const de=new Uint8Array(4),_e=i.createTexture();i.bindTexture(U,_e),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ue=0;Ue<Q;Ue++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(se+Ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return _e}const Fe={};Fe[i.TEXTURE_2D]=Ce(i.TEXTURE_2D,i.TEXTURE_2D,1),Fe[i.TEXTURE_CUBE_MAP]=Ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[i.TEXTURE_2D_ARRAY]=Ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Fe[i.TEXTURE_3D]=Ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),we(i.DEPTH_TEST),o.setFunc(Ws),Re(!1),ye(Zl),we(i.CULL_FACE),me(ds);function we(U){d[U]!==!0&&(i.enable(U),d[U]=!0)}function ze(U){d[U]!==!1&&(i.disable(U),d[U]=!1)}function yt(U,se){return u[U]!==se?(i.bindFramebuffer(U,se),u[U]=se,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=se),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=se),!0):!1}function He(U,se){let Q=p,xe=!1;if(U){Q=h.get(se),Q===void 0&&(Q=[],h.set(se,Q));const de=U.textures;if(Q.length!==de.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,Ue=de.length;_e<Ue;_e++)Q[_e]=i.COLOR_ATTACHMENT0+_e;Q.length=de.length,xe=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,xe=!0);xe&&i.drawBuffers(Q)}function Qe(U){return v!==U?(i.useProgram(U),v=U,!0):!1}const st={[as]:i.FUNC_ADD,[Qu]:i.FUNC_SUBTRACT,[ju]:i.FUNC_REVERSE_SUBTRACT};st[ed]=i.MIN,st[td]=i.MAX;const oe={[nd]:i.ZERO,[id]:i.ONE,[sd]:i.SRC_COLOR,[yh]:i.SRC_ALPHA,[hd]:i.SRC_ALPHA_SATURATE,[ld]:i.DST_COLOR,[od]:i.DST_ALPHA,[rd]:i.ONE_MINUS_SRC_COLOR,[Eh]:i.ONE_MINUS_SRC_ALPHA,[cd]:i.ONE_MINUS_DST_COLOR,[ad]:i.ONE_MINUS_DST_ALPHA,[ud]:i.CONSTANT_COLOR,[dd]:i.ONE_MINUS_CONSTANT_COLOR,[fd]:i.CONSTANT_ALPHA,[pd]:i.ONE_MINUS_CONSTANT_ALPHA};function me(U,se,Q,xe,de,_e,Ue,V,ce,Pe){if(U===ds){m===!0&&(ze(i.BLEND),m=!1);return}if(m===!1&&(we(i.BLEND),m=!0),U!==Ju){if(U!==g||Pe!==R){if((x!==as||T!==as)&&(i.blendEquation(i.FUNC_ADD),x=as,T=as),Pe)switch(U){case Os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jl:i.blendFunc(i.ONE,i.ONE);break;case Ql:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:gt("WebGLState: Invalid blending: ",U);break}else switch(U){case Os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ql:gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jl:gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:gt("WebGLState: Invalid blending: ",U);break}M=null,S=null,E=null,_=null,y.set(0,0,0),P=0,g=U,R=Pe}return}de=de||se,_e=_e||Q,Ue=Ue||xe,(se!==x||de!==T)&&(i.blendEquationSeparate(st[se],st[de]),x=se,T=de),(Q!==M||xe!==S||_e!==E||Ue!==_)&&(i.blendFuncSeparate(oe[Q],oe[xe],oe[_e],oe[Ue]),M=Q,S=xe,E=_e,_=Ue),(V.equals(y)===!1||ce!==P)&&(i.blendColor(V.r,V.g,V.b,ce),y.copy(V),P=ce),g=U,R=!1}function ge(U,se){U.side===In?ze(i.CULL_FACE):we(i.CULL_FACE);let Q=U.side===vn;se&&(Q=!Q),Re(Q),U.blending===Os&&U.transparent===!1?me(ds):me(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);const xe=U.stencilWrite;a.setTest(xe),xe&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ne(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?we(i.SAMPLE_ALPHA_TO_COVERAGE):ze(i.SAMPLE_ALPHA_TO_COVERAGE)}function Re(U){D!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),D=U)}function ye(U){U!==Ku?(we(i.CULL_FACE),U!==k&&(U===Zl?i.cullFace(i.BACK):U===Zu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ze(i.CULL_FACE),k=U}function Ze(U){U!==N&&(q&&i.lineWidth(U),N=U)}function Ne(U,se,Q){U?(we(i.POLYGON_OFFSET_FILL),(L!==se||W!==Q)&&(L=se,W=Q,o.getReversed()&&(se=-se,Q=-Q),i.polygonOffset(se,Q))):ze(i.POLYGON_OFFSET_FILL)}function rt(U){U?we(i.SCISSOR_TEST):ze(i.SCISSOR_TEST)}function ot(U){U===void 0&&(U=i.TEXTURE0+Z-1),ne!==U&&(i.activeTexture(U),ne=U)}function ht(U,se,Q){Q===void 0&&(ne===null?Q=i.TEXTURE0+Z-1:Q=ne);let xe=ae[Q];xe===void 0&&(xe={type:void 0,texture:void 0},ae[Q]=xe),(xe.type!==U||xe.texture!==se)&&(ne!==Q&&(i.activeTexture(Q),ne=Q),i.bindTexture(U,se||Fe[U]),xe.type=U,xe.texture=se)}function z(){const U=ae[ne];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Lt(){try{i.compressedTexImage2D(...arguments)}catch(U){gt("WebGLState:",U)}}function nt(){try{i.compressedTexImage3D(...arguments)}catch(U){gt("WebGLState:",U)}}function xt(){try{i.texSubImage2D(...arguments)}catch(U){gt("WebGLState:",U)}}function Se(){try{i.texSubImage3D(...arguments)}catch(U){gt("WebGLState:",U)}}function At(){try{i.compressedTexSubImage2D(...arguments)}catch(U){gt("WebGLState:",U)}}function Ge(){try{i.compressedTexSubImage3D(...arguments)}catch(U){gt("WebGLState:",U)}}function We(){try{i.texStorage2D(...arguments)}catch(U){gt("WebGLState:",U)}}function C(){try{i.texStorage3D(...arguments)}catch(U){gt("WebGLState:",U)}}function b(){try{i.texImage2D(...arguments)}catch(U){gt("WebGLState:",U)}}function X(){try{i.texImage3D(...arguments)}catch(U){gt("WebGLState:",U)}}function ue(U){return f[U]!==void 0?f[U]:i.getParameter(U)}function re(U,se){f[U]!==se&&(i.pixelStorei(U,se),f[U]=se)}function pe(U){j.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),j.copy(U))}function Me(U){be.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),be.copy(U))}function ee(U,se){let Q=c.get(se);Q===void 0&&(Q=new WeakMap,c.set(se,Q));let xe=Q.get(U);xe===void 0&&(xe=i.getUniformBlockIndex(se,U.name),i.uniformBlockBinding(se,xe,xe),Q.set(U,xe))}function te(U,se,Q){const de=c.get(se).get(U);l[de]!==Q&&(i.bindBufferBase(i.UNIFORM_BUFFER,de,Q),l[de]=Q)}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},f={},ne=null,ae={},u={},l={},h=new WeakMap,p=[],v=null,m=!1,g=null,x=null,M=null,S=null,T=null,E=null,_=null,y=new ft(0,0,0),P=0,R=!1,D=null,k=null,N=null,L=null,W=null,j.set(0,0,i.canvas.width,i.canvas.height),be.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:we,disable:ze,bindFramebuffer:yt,drawBuffers:He,useProgram:Qe,setBlending:me,setMaterial:ge,setFlipSided:Re,setCullFace:ye,setLineWidth:Ze,setPolygonOffset:Ne,setScissorTest:rt,activeTexture:ot,bindTexture:ht,unbindTexture:z,compressedTexImage2D:Lt,compressedTexImage3D:nt,texImage2D:b,texImage3D:X,pixelStorei:re,getParameter:ue,updateUBOMapping:ee,uniformBlockBinding:te,texStorage2D:We,texStorage3D:C,texSubImage2D:xt,texSubImage3D:Se,compressedTexSubImage2D:At,compressedTexSubImage3D:Ge,scissor:pe,viewport:Me,reset:ve}}function X_(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,d=new WeakMap,f=new Set;let u;const h=new WeakMap,p=new Set,v=new FinalizationRegistry(C=>p.delete(C));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return m?new OffscreenCanvas(C,b):ho("canvas")}function x(C,b,X){let ue=1;const re=We(C);if((re.width>X||re.height>X)&&(ue=X/Math.max(re.width,re.height)),ue<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const pe=Math.floor(ue*re.width),Me=Math.floor(ue*re.height);u===void 0&&(u=g(pe,Me));const ee=b?g(pe,Me):u;return ee.width=pe,ee.height=Me,ee.getContext("2d").drawImage(C,0,0,pe,Me),qe("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+pe+"x"+Me+")."),ee}else return"data"in C&&qe("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),C;return C}function M(C){return C.generateMipmaps}function S(C){i.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(C,b,X,ue,re,pe=!1){if(C!==null){if(i[C]!==void 0)return i[C];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Me;ue&&(Me=e.get("EXT_texture_norm16"),Me||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=b;if(b===i.RED&&(X===i.FLOAT&&(ee=i.R32F),X===i.HALF_FLOAT&&(ee=i.R16F),X===i.UNSIGNED_BYTE&&(ee=i.R8),X===i.UNSIGNED_SHORT&&Me&&(ee=Me.R16_EXT),X===i.SHORT&&Me&&(ee=Me.R16_SNORM_EXT)),b===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(ee=i.R8UI),X===i.UNSIGNED_SHORT&&(ee=i.R16UI),X===i.UNSIGNED_INT&&(ee=i.R32UI),X===i.BYTE&&(ee=i.R8I),X===i.SHORT&&(ee=i.R16I),X===i.INT&&(ee=i.R32I)),b===i.RG&&(X===i.FLOAT&&(ee=i.RG32F),X===i.HALF_FLOAT&&(ee=i.RG16F),X===i.UNSIGNED_BYTE&&(ee=i.RG8),X===i.UNSIGNED_SHORT&&Me&&(ee=Me.RG16_EXT),X===i.SHORT&&Me&&(ee=Me.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(ee=i.RG8UI),X===i.UNSIGNED_SHORT&&(ee=i.RG16UI),X===i.UNSIGNED_INT&&(ee=i.RG32UI),X===i.BYTE&&(ee=i.RG8I),X===i.SHORT&&(ee=i.RG16I),X===i.INT&&(ee=i.RG32I)),b===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),X===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),X===i.UNSIGNED_INT&&(ee=i.RGB32UI),X===i.BYTE&&(ee=i.RGB8I),X===i.SHORT&&(ee=i.RGB16I),X===i.INT&&(ee=i.RGB32I)),b===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),X===i.UNSIGNED_INT&&(ee=i.RGBA32UI),X===i.BYTE&&(ee=i.RGBA8I),X===i.SHORT&&(ee=i.RGBA16I),X===i.INT&&(ee=i.RGBA32I)),b===i.RGB&&(X===i.UNSIGNED_SHORT&&Me&&(ee=Me.RGB16_EXT),X===i.SHORT&&Me&&(ee=Me.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),b===i.RGBA){const te=pe?co:dt.getTransfer(re);X===i.FLOAT&&(ee=i.RGBA32F),X===i.HALF_FLOAT&&(ee=i.RGBA16F),X===i.UNSIGNED_BYTE&&(ee=te===Mt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&Me&&(ee=Me.RGBA16_EXT),X===i.SHORT&&Me&&(ee=Me.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function _(C,b){let X;return C?b===null||b===$n||b===gs?X=i.DEPTH24_STENCIL8:b===Wn?X=i.DEPTH32F_STENCIL8:b===qs&&(X=i.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===$n||b===gs?X=i.DEPTH_COMPONENT24:b===Wn?X=i.DEPTH_COMPONENT32F:b===qs&&(X=i.DEPTH_COMPONENT16),X}function y(C,b){return M(C)===!0||C.isFramebufferTexture&&C.minFilter!==Zt&&C.minFilter!==gn?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function P(C){const b=new WeakRef(C);n.get(C).__ref=b,p.add(b),v.register(C,b,b)}function R(C){const b=n.get(C).__ref;b!==void 0&&(p.delete(b),v.unregister(b))}function D(C){N(C.target)}function k(C){L(C.target)}function N(C){C.removeEventListener("dispose",D),R(C),Z(C),C.isVideoTexture&&d.delete(C),C.isHTMLTexture&&f.delete(C)}function L(C){C.removeEventListener("dispose",k),R(C),le(C)}function W(){for(const C of p){const b=C.deref();b!==void 0&&(b.isRenderTarget===!0?L(b):N(b))}p.clear(),f.clear()}function Z(C){const b=n.get(C);if(b.__webglInit===void 0)return;const X=C.source,ue=h.get(X);if(ue){const re=ue[b.__cacheKey];re.usedTimes--,re.usedTimes===0&&q(C),Object.keys(ue).length===0&&h.delete(X)}n.remove(C)}function q(C){const b=n.get(C);i.deleteTexture(b.__webglTexture);const X=C.source,ue=h.get(X);delete ue[b.__cacheKey],o.memory.textures--}function le(C){const b=n.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();const X=C.depthTexture;if(X&&X.renderTarget===C&&N(X),C.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(b.__webglFramebuffer[re]))for(let pe=0;pe<b.__webglFramebuffer[re].length;pe++)i.deleteFramebuffer(b.__webglFramebuffer[re][pe]);else i.deleteFramebuffer(b.__webglFramebuffer[re]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[re])}else{if(Array.isArray(b.__webglFramebuffer))for(let re=0;re<b.__webglFramebuffer.length;re++)i.deleteFramebuffer(b.__webglFramebuffer[re]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let re=0;re<b.__webglColorRenderbuffer.length;re++)b.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[re]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const ue=C.textures;for(let re=0,pe=ue.length;re<pe;re++){const Me=n.get(ue[re]);Me.__webglTexture&&(i.deleteTexture(Me.__webglTexture),o.memory.textures--),n.remove(ue[re])}n.remove(C)}let Y=0;function ne(){Y=0}function ae(){return Y}function Ae(C){Y=C}function Be(){const C=Y;return C>=s.maxTextures&&qe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,C}function j(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function be(C,b){const X=n.get(C);if(C.isVideoTexture&&At(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&X.__version!==C.version){const ue=C.image;if(ue===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(X,C,b);return}}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+b)}function Ce(C,b){const X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){ge(X,C,b);return}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+b)}function Fe(C,b){const X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){ge(X,C,b);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+b)}function we(C,b){const X=n.get(C);if(C.version>0&&X.__version!==C.version){Re(X,C,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+b)}const ze={[ro]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[Ea]:i.MIRRORED_REPEAT},yt={[Zt]:i.NEAREST,[_d]:i.NEAREST_MIPMAP_NEAREST,[vr]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[Ao]:i.LINEAR_MIPMAP_NEAREST,[Si]:i.LINEAR_MIPMAP_LINEAR},He={[Md]:i.NEVER,[Gh]:i.ALWAYS,[yd]:i.LESS,[Bh]:i.LEQUAL,[Ed]:i.EQUAL,[zh]:i.GEQUAL,[bd]:i.GREATER,[wd]:i.NOTEQUAL};function Qe(C,b){if(b.type===Wn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===gn||b.magFilter===Ao||b.magFilter===vr||b.magFilter===Si||b.minFilter===gn||b.minFilter===Ao||b.minFilter===vr||b.minFilter===Si)&&qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,ze[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ze[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ze[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,yt[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,yt[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,He[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Zt||b.minFilter!==vr&&b.minFilter!==Si||b.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function st(C,b){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",D),P(b));const ue=b.source;let re=h.get(ue);re===void 0&&(re={},h.set(ue,re));const pe=j(b);if(pe!==C.__cacheKey){re[pe]===void 0&&(re[pe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),re[pe].usedTimes++;const Me=re[C.__cacheKey];Me!==void 0&&(re[C.__cacheKey].usedTimes--,Me.usedTimes===0&&q(b)),C.__cacheKey=pe,C.__webglTexture=re[pe].texture}return X}function oe(C,b,X){return Math.floor(Math.floor(C/X)/b)}function me(C,b,X,ue){const pe=C.updateRanges;if(pe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,X,ue,b.data);else{pe.sort((U,se)=>U.start-se.start);let Me=0;for(let U=1;U<pe.length;U++){const se=pe[Me],Q=pe[U],xe=se.start+se.count,de=oe(Q.start,b.width,4),_e=oe(se.start,b.width,4);Q.start<=xe+1&&de===_e&&oe(Q.start+Q.count-1,b.width,4)===de?se.count=Math.max(se.count,Q.start+Q.count-se.start):(++Me,pe[Me]=Q)}pe.length=Me+1;const ee=t.getParameter(i.UNPACK_ROW_LENGTH),te=t.getParameter(i.UNPACK_SKIP_PIXELS),ve=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let U=0,se=pe.length;U<se;U++){const Q=pe[U],xe=Math.floor(Q.start/4),de=Math.ceil(Q.count/4),_e=xe%b.width,Ue=Math.floor(xe/b.width),V=de,ce=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ue),t.texSubImage2D(i.TEXTURE_2D,0,_e,Ue,V,ce,X,ue,b.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ee),t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve)}}function ge(C,b,X){let ue=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ue=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ue=i.TEXTURE_3D);const re=st(C,b),pe=b.source;t.bindTexture(ue,C.__webglTexture,i.TEXTURE0+X);const Me=n.get(pe);if(pe.version!==Me.__version||re===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const ce=dt.getPrimaries(dt.workingColorSpace),Pe=b.colorSpace===xi?null:dt.getPrimaries(b.colorSpace),Ye=b.colorSpace===xi||ce===Pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let te=x(b.image,!1,s.maxTextureSize);te=Ge(b,te);const ve=r.convert(b.format,b.colorSpace),U=r.convert(b.type);let se=E(b.internalFormat,ve,U,b.normalized,b.colorSpace,b.isVideoTexture);Qe(ue,b);let Q;const xe=b.mipmaps,de=b.isVideoTexture!==!0,_e=Me.__version===void 0||re===!0,Ue=pe.dataReady,V=y(b,te);if(b.isDepthTexture)se=_(b.format===Mi,b.type),_e&&(de?t.texStorage2D(i.TEXTURE_2D,1,se,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,se,te.width,te.height,0,ve,U,null));else if(b.isDataTexture)if(xe.length>0){de&&_e&&t.texStorage2D(i.TEXTURE_2D,V,se,xe[0].width,xe[0].height);for(let ce=0,Pe=xe.length;ce<Pe;ce++)Q=xe[ce],de?Ue&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,Q.width,Q.height,ve,U,Q.data):t.texImage2D(i.TEXTURE_2D,ce,se,Q.width,Q.height,0,ve,U,Q.data);b.generateMipmaps=!1}else de?(_e&&t.texStorage2D(i.TEXTURE_2D,V,se,te.width,te.height),Ue&&me(b,te,ve,U)):t.texImage2D(i.TEXTURE_2D,0,se,te.width,te.height,0,ve,U,te.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){de&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,V,se,xe[0].width,xe[0].height,te.depth);for(let ce=0,Pe=xe.length;ce<Pe;ce++)if(Q=xe[ce],b.format!==Xn)if(ve!==null)if(de){if(Ue)if(b.layerUpdates.size>0){const Ye=Fc(Q.width,Q.height,b.format,b.type);for(const $ of b.layerUpdates){const ut=Q.data.subarray($*Ye/Q.data.BYTES_PER_ELEMENT,($+1)*Ye/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,$,Q.width,Q.height,1,ve,ut)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,Q.width,Q.height,te.depth,ve,Q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,se,Q.width,Q.height,te.depth,0,Q.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?Ue&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,Q.width,Q.height,te.depth,ve,U,Q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,se,Q.width,Q.height,te.depth,0,ve,U,Q.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{de&&_e&&t.texStorage2D(i.TEXTURE_2D,V,se,xe[0].width,xe[0].height);for(let ce=0,Pe=xe.length;ce<Pe;ce++)Q=xe[ce],b.format!==Xn?ve!==null?de?Ue&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,Q.width,Q.height,ve,Q.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,se,Q.width,Q.height,0,Q.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?Ue&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,Q.width,Q.height,ve,U,Q.data):t.texImage2D(i.TEXTURE_2D,ce,se,Q.width,Q.height,0,ve,U,Q.data)}else if(b.isDataArrayTexture)if(de){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,V,se,te.width,te.height,te.depth),Ue)if(b.layerUpdates.size>0){const ce=Fc(te.width,te.height,b.format,b.type);for(const Pe of b.layerUpdates){const Ye=te.data.subarray(Pe*ce/te.data.BYTES_PER_ELEMENT,(Pe+1)*ce/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Pe,te.width,te.height,1,ve,U,Ye)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ve,U,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,se,te.width,te.height,te.depth,0,ve,U,te.data);else if(b.isData3DTexture)de?(_e&&t.texStorage3D(i.TEXTURE_3D,V,se,te.width,te.height,te.depth),Ue&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ve,U,te.data)):t.texImage3D(i.TEXTURE_3D,0,se,te.width,te.height,te.depth,0,ve,U,te.data);else if(b.isFramebufferTexture){if(_e)if(de)t.texStorage2D(i.TEXTURE_2D,V,se,te.width,te.height);else{let ce=te.width,Pe=te.height;for(let Ye=0;Ye<V;Ye++)t.texImage2D(i.TEXTURE_2D,Ye,se,ce,Pe,0,ve,U,null),ce>>=1,Pe>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){const ce=i.canvas;if(ce.hasAttribute("layoutsubtree")||ce.setAttribute("layoutsubtree","true"),te.parentNode!==ce){ce.appendChild(te),f.add(b),ce.onpaint=Pe=>{const Ye=Pe.changedElements;for(const $ of f)Ye.includes($.image)&&($.needsUpdate=!0)},ce.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,te);else{const Ye=i.RGBA,$=i.RGBA,ut=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ye,$,ut,te)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xe.length>0){if(de&&_e){const ce=We(xe[0]);t.texStorage2D(i.TEXTURE_2D,V,se,ce.width,ce.height)}for(let ce=0,Pe=xe.length;ce<Pe;ce++)Q=xe[ce],de?Ue&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,ve,U,Q):t.texImage2D(i.TEXTURE_2D,ce,se,ve,U,Q);b.generateMipmaps=!1}else if(de){if(_e){const ce=We(te);t.texStorage2D(i.TEXTURE_2D,V,se,ce.width,ce.height)}Ue&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,U,te)}else t.texImage2D(i.TEXTURE_2D,0,se,ve,U,te);M(b)&&b.mipmapsAutoUpdate===!0&&S(ue),Me.__version=pe.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Re(C,b,X){if(b.image.length!==6)return;const ue=st(C,b),re=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+X);const pe=n.get(re);if(re.version!==pe.__version||ue===!0){t.activeTexture(i.TEXTURE0+X);const Me=dt.getPrimaries(dt.workingColorSpace),ee=b.colorSpace===xi?null:dt.getPrimaries(b.colorSpace),te=b.colorSpace===xi||Me===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);const ve=b.isCompressedTexture||b.image[0].isCompressedTexture,U=b.image[0]&&b.image[0].isDataTexture,se=[];for(let $=0;$<6;$++)!ve&&!U?se[$]=x(b.image[$],!0,s.maxCubemapSize):se[$]=U?b.image[$].image:b.image[$],se[$]=Ge(b,se[$]);const Q=se[0],xe=r.convert(b.format,b.colorSpace),de=r.convert(b.type);let _e=E(b.internalFormat,xe,de,b.normalized,b.colorSpace);const Ue=b.isVideoTexture!==!0,V=pe.__version===void 0||ue===!0,ce=re.dataReady;let Pe=y(b,Q);Qe(i.TEXTURE_CUBE_MAP,b);let Ye;if(b.isDepthTexture){if(_e=_(b.format===Mi,b.type),V)if(Ue)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,_e,Q.width,Q.height);else for(let $=0;$<6;$++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,_e,Q.width,Q.height,0,xe,de,null)}else if(ve){Ue&&V&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,_e,Q.width,Q.height);for(let $=0;$<6;$++){Ye=se[$].mipmaps;for(let ut=0;ut<Ye.length;ut++){const lt=Ye[ut];b.format!==Xn?xe!==null?Ue?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut,0,0,lt.width,lt.height,xe,lt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut,_e,lt.width,lt.height,0,lt.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut,0,0,lt.width,lt.height,xe,de,lt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut,_e,lt.width,lt.height,0,xe,de,lt.data)}}}else{if(Ye=b.mipmaps,Ue&&V){Ye.length>0&&Pe++;const $=We(se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,_e,$.width,$.height)}for(let $=0;$<6;$++)if(U){Ue?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,se[$].width,se[$].height,xe,de,se[$].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,_e,se[$].width,se[$].height,0,xe,de,se[$].data);for(let ut=0;ut<Ye.length;ut++){const Ot=Ye[ut].image[$].image;Ue?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut+1,0,0,Ot.width,Ot.height,xe,de,Ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut+1,_e,Ot.width,Ot.height,0,xe,de,Ot.data)}}else{Ue?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,xe,de,se[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,_e,xe,de,se[$]);for(let ut=0;ut<Ye.length;ut++){const lt=Ye[ut];Ue?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut+1,0,0,xe,de,lt.image[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut+1,_e,xe,de,lt.image[$])}}}M(b)&&b.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),pe.__version=re.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ye(C,b,X,ue,re,pe){const Me=r.convert(X.format,X.colorSpace),ee=r.convert(X.type),te=E(X.internalFormat,Me,ee,X.normalized,X.colorSpace),ve=n.get(b),U=n.get(X);if(U.__renderTarget=b,!ve.__hasExternalTextures){const se=Math.max(1,b.width>>pe),Q=Math.max(1,b.height>>pe);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,pe,te,se,Q,b.depth,0,Me,ee,null):t.texImage2D(re,pe,te,se,Q,0,Me,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),Se(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,re,U.__webglTexture,0,xt(b)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ue,re,U.__webglTexture,pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(C,b,X){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){const ue=b.depthTexture,re=ue&&ue.isDepthTexture?ue.type:null,pe=_(b.stencilBuffer,re),Me=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Se(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt(b),pe,b.width,b.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt(b),pe,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,pe,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,C)}else{const ue=b.textures;for(let re=0;re<ue.length;re++){const pe=ue[re],Me=r.convert(pe.format,pe.colorSpace),ee=r.convert(pe.type),te=E(pe.internalFormat,Me,ee,pe.normalized,pe.colorSpace);Se(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt(b),te,b.width,b.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt(b),te,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,te,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ne(C,b,X){const ue=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const re=n.get(b.depthTexture);re.__renderTarget=b;const pe=ue?b.depthTexture.image[0]:b.depthTexture.image;(!re.__webglTexture||pe.width!==b.width||pe.height!==b.height)&&(pe.width=b.width,pe.height=b.height,b.depthTexture.needsUpdate=!0),ue?we(b.depthTexture,0):be(b.depthTexture,0);const Me=re.__webglTexture,ee=xt(b),te=ue?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,ve=b.depthTexture.format===Mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===bi)Se(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,te,Me,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,ve,te,Me,0);else if(b.depthTexture.format===Mi)Se(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,te,Me,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,ve,te,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rt(C){const b=n.get(C),X=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){const ue=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ue){const re=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ue.removeEventListener("dispose",re)};ue.addEventListener("dispose",re),b.__depthDisposeCallback=re}b.__boundDepthTexture=ue}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(X)for(let ue=0;ue<6;ue++)Ne(b.__webglFramebuffer[ue],C,ue);else C.texture.mipmaps.length>0?Ne(b.__webglFramebuffer[0],C,0):Ne(b.__webglFramebuffer,C,0);else if(X){b.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ue]),b.__webglDepthbuffer[ue]===void 0)b.__webglDepthbuffer[ue]=i.createRenderbuffer(),Ze(b.__webglDepthbuffer[ue],C,!1);else{const re=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=b.__webglDepthbuffer[ue];i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,pe)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Ze(b.__webglDepthbuffer,C,!1);else{const re=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,pe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(C,b,X){const ue=n.get(C);b!==void 0&&ye(ue.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&rt(C)}function ht(C){const b=C.texture,X=n.get(C),ue=n.get(b);C.addEventListener("dispose",k),P(C);const re=C.textures,pe=C.isWebGLCubeRenderTarget===!0,Me=re.length>1;if(Me||(ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture()),ue.__version=b.version,o.memory.textures++),pe){X.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(b.mipmaps.length>0){X.__webglFramebuffer[ee]=[];for(let te=0;te<b.mipmaps.length;te++)X.__webglFramebuffer[ee][te]=i.createFramebuffer()}else X.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(b.mipmaps.length>0){X.__webglFramebuffer=[];for(let ee=0;ee<b.mipmaps.length;ee++)X.__webglFramebuffer[ee]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Me)for(let ee=0,te=re.length;ee<te;ee++){const ve=n.get(re[ee]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&Se(C)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ee=0;ee<re.length;ee++){const te=re[ee];X.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[ee]);const ve=r.convert(te.format,te.colorSpace),U=r.convert(te.type),se=E(te.internalFormat,ve,U,te.normalized,te.colorSpace,C.isXRRenderTarget===!0),Q=xt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,se,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,X.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Ze(X.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pe){t.bindTexture(i.TEXTURE_CUBE_MAP,ue.__webglTexture),Qe(i.TEXTURE_CUBE_MAP,b);for(let ee=0;ee<6;ee++)if(b.mipmaps.length>0)for(let te=0;te<b.mipmaps.length;te++)ye(X.__webglFramebuffer[ee][te],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,te);else ye(X.__webglFramebuffer[ee],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);M(b)?S(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let ee=0,te=re.length;ee<te;ee++){const ve=re[ee],U=n.get(ve);let se=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(se=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,U.__webglTexture),Qe(se,ve),ye(X.__webglFramebuffer,C,ve,i.COLOR_ATTACHMENT0+ee,se,0),M(ve)&&S(se)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ee=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,ue.__webglTexture),Qe(ee,b),b.mipmaps.length>0)for(let te=0;te<b.mipmaps.length;te++)ye(X.__webglFramebuffer[te],C,b,i.COLOR_ATTACHMENT0,ee,te);else ye(X.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,ee,0);M(b)?S(ee):b.mipmaps.length>0&&i.texParameteri(ee,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&rt(C)}function z(C){const b=C.textures;for(let X=0,ue=b.length;X<ue;X++){const re=b[X];if(M(re)&&re.mipmapsAutoUpdate===!0){const pe=T(C),Me=n.get(re).__webglTexture;t.bindTexture(pe,Me),S(pe),t.unbindTexture()}}}const Lt=[];function nt(C){if(C.samples>0){if(Se(C)===!1){const b=C.textures,X=C.width,ue=C.height;let re=i.COLOR_BUFFER_BIT;const pe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(C),ee=b.length>1;if(ee)for(let ve=0;ve<b.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let ve=0;ve<b.length;ve++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[ve]);const U=n.get(b[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,X,ue,0,0,X,ue,re,i.NEAREST),l===!0&&(Lt.length=0,Lt.push(i.COLOR_ATTACHMENT0+ve),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Lt.push(pe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Lt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let ve=0;ve<b.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,Me.__webglColorRenderbuffer[ve]);const U=n.get(b[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,U,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function xt(C){return Math.min(s.maxSamples,C.samples)}function Se(C){const b=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function At(C){const b=o.render.frame;d.get(C)!==b&&(d.set(C,b),C.update())}function Ge(C,b){const X=C.colorSpace,ue=C.format,re=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==lo&&X!==xi&&(dt.getTransfer(X)===Mt?(ue!==Xn||re!==En)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):gt("WebGLTextures: Unsupported texture color space:",X)),b}function We(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Be,this.resetTextureUnits=ne,this.getTextureUnits=ae,this.setTextureUnits=Ae,this.setTexture2D=be,this.setTexture2DArray=Ce,this.setTexture3D=Fe,this.setTextureCube=we,this.rebindTextures=ot,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Se,this.dispose=W}function q_(i,e){function t(n,s=xi){let r;const o=dt.getTransfer(s);if(n===En)return i.UNSIGNED_BYTE;if(n===pl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ml)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Uh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Dh)return i.BYTE;if(n===Ih)return i.SHORT;if(n===qs)return i.UNSIGNED_SHORT;if(n===fl)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===Yn)return i.HALF_FLOAT;if(n===Fh)return i.ALPHA;if(n===Oh)return i.RGB;if(n===Xn)return i.RGBA;if(n===bi)return i.DEPTH_COMPONENT;if(n===Mi)return i.DEPTH_STENCIL;if(n===kh)return i.RED;if(n===gl)return i.RED_INTEGER;if(n===zi)return i.RG;if(n===_l)return i.RG_INTEGER;if(n===vl)return i.RGBA_INTEGER;if(n===Zr||n===Jr||n===Qr||n===jr)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ba||n===wa||n===Ta||n===Aa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ba)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ta)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Aa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ra||n===Ca||n===Pa||n===La||n===Da||n===oo||n===Ia)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ra||n===Ca)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pa)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===La)return r.COMPRESSED_R11_EAC;if(n===Da)return r.COMPRESSED_SIGNED_R11_EAC;if(n===oo)return r.COMPRESSED_RG11_EAC;if(n===Ia)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Na||n===Ua||n===Fa||n===Oa||n===ka||n===Ba||n===za||n===Ga||n===Ha||n===Va||n===Wa||n===Xa||n===qa||n===$a)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Na)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ua)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fa)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Oa)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ka)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ba)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===za)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ga)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ha)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Va)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wa)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xa)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qa)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$a)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ya||n===Ka||n===Za)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ya)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ka)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Za)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ja||n===Qa||n===ao||n===ja)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ja)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ao)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ja)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const $_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Y_=`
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

}`;class K_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new jh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Vi({vertexShader:$_,fragmentShader:Y_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new go(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Z_ extends Ti{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,d=null,f=null,u=null,h=null,p=null;const v=typeof XRWebGLBinding<"u",m=new K_,g={},x=t.getContextAttributes();let M=null,S=null;const T=[],E=[],_=new he;let y=null,P=null;const R=new An;R.viewport=new Ct;const D=new An;D.viewport=new Ct;const k=[R,D],N=new ip;let L=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let be=T[j];return be===void 0&&(be=new No,T[j]=be),be.getTargetRaySpace()},this.getControllerGrip=function(j){let be=T[j];return be===void 0&&(be=new No,T[j]=be),be.getGripSpace()},this.getHand=function(j){let be=T[j];return be===void 0&&(be=new No,T[j]=be),be.getHandSpace()};function Z(j){const be=E.indexOf(j.inputSource);if(be===-1)return;const Ce=T[be];Ce!==void 0&&(Ce.update(j.inputSource,j.frame,c||o),Ce.dispatchEvent({type:j.type,data:j.inputSource}))}function q(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",le);for(let j=0;j<T.length;j++){const be=E[j];be!==null&&(E[j]=null,T[j].disconnect(be))}L=null,W=null,m.reset();for(const j in g)delete g[j];if(e.setRenderTarget(M),h=null,u=null,f=null,s=null,S=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(_.width,_.height,!1),P!==null){const j=P.camera;j.fov=P.fov,j.zoom=P.zoom,j.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:h},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",q),s.addEventListener("inputsourceschange",le),x.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,Fe=null,we=null;x.depth&&(we=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=x.stencil?Mi:bi,Fe=x.stencil?gs:$n);const ze={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(ze),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),S=new qn(u.textureWidth,u.textureHeight,{format:Xn,type:En,depthTexture:new _s(u.textureWidth,u.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const Ce={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,Ce),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),S=new qn(h.framebufferWidth,h.framebufferHeight,{format:Xn,type:En,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Be.setContext(s),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function le(j){for(let be=0;be<j.removed.length;be++){const Ce=j.removed[be],Fe=E.indexOf(Ce);Fe>=0&&(E[Fe]=null,T[Fe].disconnect(Ce))}for(let be=0;be<j.added.length;be++){const Ce=j.added[be];let Fe=E.indexOf(Ce);if(Fe===-1){for(let ze=0;ze<T.length;ze++)if(ze>=E.length){E.push(Ce),Fe=ze;break}else if(E[ze]===null){E[ze]=Ce,Fe=ze;break}if(Fe===-1)break}const we=T[Fe];we&&we.connect(Ce)}}function Y(j,be){be===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(be.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let be=j.near,Ce=j.far;m.texture!==null&&(m.depthNear>0&&(be=m.depthNear),m.depthFar>0&&(Ce=m.depthFar)),N.near=D.near=R.near=be,N.far=D.far=R.far=Ce,(L!==N.near||W!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),L=N.near,W=N.far),N.layers.mask=j.layers.mask|6,R.layers.mask=N.layers.mask&-5,D.layers.mask=N.layers.mask&-3;const Fe=j.parent,we=N.cameras;Y(N,Fe);for(let ze=0;ze<we.length;ze++)Y(we[ze],Fe);N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&j.isPerspectiveCamera&&(P={camera:j,fov:j.fov,zoom:j.zoom}),ne(j,N,Fe)};function ne(j,be,Ce){Ce===null?j.matrix.copy(be.matrixWorld):(j.matrix.copy(Ce.matrixWorld),j.matrix.invert(),j.matrix.multiply(be.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(be.projectionMatrix),j.projectionMatrixInverse.copy(be.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ys*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&h===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(j){return g[j]};let ae=null;function Ae(j,be){if(d=be.getViewerPose(c||o),p=be,d!==null){const Ce=d.views;h!==null&&(e.setRenderTargetFramebuffer(S,h.framebuffer),e.setRenderTarget(S));let Fe=!1;Ce.length!==N.cameras.length&&(N.cameras.length=0,Fe=!0);for(let He=0;He<Ce.length;He++){const Qe=Ce[He];let st=null;if(h!==null)st=h.getViewport(Qe);else{const me=f.getViewSubImage(u,Qe);st=me.viewport,He===0&&(e.setRenderTargetTextures(S,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(S))}let oe=k[He];oe===void 0&&(oe=new An,oe.layers.enable(He),oe.viewport=new Ct,k[He]=oe),oe.matrix.fromArray(Qe.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(Qe.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(st.x,st.y,st.width,st.height),He===0&&(N.matrix.copy(oe.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Fe===!0&&N.cameras.push(oe)}const we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();const He=f.getDepthInformation(Ce[0]);He&&He.isValid&&He.texture&&m.init(He,s.renderState)}if(we&&we.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let He=0;He<Ce.length;He++){const Qe=Ce[He].camera;if(Qe){let st=g[Qe];st||(st=new jh,g[Qe]=st);const oe=f.getCameraImage(Qe);st.sourceTexture=oe}}}}for(let Ce=0;Ce<T.length;Ce++){const Fe=E[Ce],we=T[Ce];Fe!==null&&we!==void 0&&we.update(Fe,be,c||o)}ae&&ae(j,be),be.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:be}),p=null}const Be=new gu;Be.setAnimationLoop(Ae),this.setAnimationLoop=function(j){ae=j},this.dispose=function(){}}}const J_=new Tt,Tu=new Je;Tu.set(-1,0,0,0,1,0,0,0,1);function Q_(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,uu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,x,M,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),d(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&h(m,g,S)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,x,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===vn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===vn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const x=e.get(g),M=x.envMap,S=x.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(J_.makeRotationFromEuler(S)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Tu),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function d(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function h(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===vn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const x=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function j_(i,e,t,n){let s={},r={};function o(x,M){const S=M.program;n.uniformBlockBinding(x,S,s[x.id])}function a(x,M){let S=s[x.id];S===void 0&&(p(x),S=l(x),s[x.id]=S,x.addEventListener("dispose",m));const T=M.program;n.updateUBOMapping(x,T);const E=e.render.frame;r[x.id]!==E&&(c(x),r[x.id]=E)}function l(x){const M=i.createBuffer(),S=x.__size,T=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,S,T),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(x){const M=s[x.id],S=x.uniforms,T=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let E=0,_=S.length;E<_;E++){const y=S[E];if(Array.isArray(y))for(let P=0,R=y.length;P<R;P++)d(y[P],E,P,T);else d(y,E,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,M,S,T){if(u(x,M,S,T)===!0){const E=x.__offset,_=x.value;if(Array.isArray(_)){let y=0;for(let P=0;P<_.length;P++){const R=_[P],D=v(R,!0);f(R,x.__data,y),y+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,x.__data)}}function f(x,M,S){typeof x=="number"||typeof x=="boolean"?M[S]=x:x.isMatrix3?(M[S]=x.elements[0],M[S+1]=x.elements[1],M[S+2]=x.elements[2],M[S+3]=0,M[S+4]=x.elements[3],M[S+5]=x.elements[4],M[S+6]=x.elements[5],M[S+7]=0,M[S+8]=x.elements[6],M[S+9]=x.elements[7],M[S+10]=x.elements[8],M[S+11]=0):ArrayBuffer.isView(x)?M.set(x.subarray(0,M.length-S),S):x.toArray(M,S)}function u(x,M,S,T){const E=x.value,_=M+"_"+S;if(Array.isArray(E)){T[_]===void 0&&(T[_]=[]);const y=T[_];let P=!1;for(let R=0;R<E.length;R++)h(E[R],y,R)===!0&&(P=!0);return P}return h(E,T,_)}function h(x,M,S){if(M[S]===void 0)return typeof x=="number"||typeof x=="boolean"?M[S]=x:ArrayBuffer.isView(x)?M[S]=x.slice():M[S]=x.clone(),!0;{const T=M[S];if(typeof x=="number"||typeof x=="boolean"){if(T!==x)return M[S]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(T.equals(x)===!1)return T.copy(x),!0}}return!1}function p(x){const M=x.uniforms;let S=0;const T=16;for(let _=0,y=M.length;_<y;_++){const P=Array.isArray(M[_])?M[_]:[M[_]];for(let R=0,D=P.length;R<D;R++){const k=P[R],N=Array.isArray(k.value)?k.value:[k.value],L=Array.isArray(M[_])||Array.isArray(k.value);let W=S;for(let q=0,le=N.length;q<le;q++){const Y=N[q],ne=v(Y,L),ae=S%T,Ae=ae%ne.boundary,Be=ae+Ae;S+=Ae,Be!==0&&T-Be<ne.storage&&(S+=T-Be),q===0&&(W=S),S+=ne.storage}const Z=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new Z((S-W)/Float32Array.BYTES_PER_ELEMENT),k.__offset=W}}const E=S%T;return E>0&&(S+=T-E),x.__size=S,x.__cache={},this}function v(x,M){const S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=16,S.storage=48):x.isMatrix4?(S.boundary=16,S.storage=64):x.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(S.boundary=16,S.storage=x.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",x),M===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(x){const M=x.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(const x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:g}}const ev=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Gn=null;function tv(){return Gn===null&&(Gn=new pf(ev,16,16,zi,Yn),Gn.name="DFG_LUT",Gn.minFilter=gn,Gn.magFilter=gn,Gn.wrapS=ii,Gn.wrapT=ii,Gn.generateMipmaps=!1,Gn.needsUpdate=!0),Gn}class nv{constructor(e={}){const{canvas:t=Rd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:h=En}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const v=h,m=new Set([vl,_l,gl]),g=new Set([En,$n,qs,gs,pl,ml]),x=new Uint32Array(4),M=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let T=null,E=null;const _=[],y=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let D=!1,k=null,N=null,L=null,W=null;this._outputColorSpace=dn;let Z=0,q=0,le=null,Y=-1,ne=null;const ae=new Ct,Ae=new Ct;let Be=null;const j=new ft(0);let be=0,Ce=t.width,Fe=t.height,we=1,ze=null,yt=null;const He=new Ct(0,0,Ce,Fe),Qe=new Ct(0,0,Ce,Fe);let st=!1;const oe=new Ks,me=new wl;let ge=!1,Re=!1;const ye=new Tt,Ze=new I,Ne=new Ct,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ot=!1;function ht(){return le===null?we:1}let z=n;function Lt(w,B){return t.getContext(w,B)}let nt,xt,Se,At,Ge,We,C,b,X,ue,re,pe,Me,ee,te,ve,U,se,Q,xe,de,_e,Ue;try{const w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ul}`),t.addEventListener("webglcontextlost",Pe,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",$,!1),z===null){const B="webgl2";if(z=Lt(B,w),z===null)throw Lt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}V()}catch(w){throw t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",$,!1),gt("WebGLRenderer: "+w.message),w}function V(){nt=new rg(z),nt.init(),de=new q_(z,nt),xt=new Y0(z,nt,e,de),Se=new W_(z,nt),xt.reversedDepthBuffer&&u&&Se.buffers.depth.setReversed(!0),N=z.createFramebuffer(),L=z.createFramebuffer(),W=z.createFramebuffer(),At=new lg(z),Ge=new P_,We=new X_(z,nt,Se,Ge,xt,de,At),C=new sg(R),b=new hp(z),_e=new q0(z,b),X=new og(z,b,At,_e),ue=new hg(z,X,b,_e,At),se=new cg(z,xt,We),te=new K0(Ge),re=new C_(R,C,nt,xt,_e,te),pe=new Q_(R,Ge),Me=new D_,ee=new k_(nt),U=new X0(R,C,Se,ue,p,l),ve=new V_(R,ue,xt),Ue=new j_(z,At,xt,Se),Q=new $0(z,nt,At),xe=new ag(z,nt,At),At.programs=re.programs,R.capabilities=xt,R.extensions=nt,R.properties=Ge,R.renderLists=Me,R.shadowMap=ve,R.state=Se,R.info=At}v!==En&&(P=new dg(v,t.width,t.height,a,s,r));const ce=new Z_(R,z);this.xr=ce,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const w=nt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=nt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(w){w!==void 0&&(we=w,this.setSize(Ce,Fe,!1))},this.getSize=function(w){return w.set(Ce,Fe)},this.setSize=function(w,B,K=!0){if(ce.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}Ce=w,Fe=B,t.width=Math.floor(w*we),t.height=Math.floor(B*we),K===!0&&(t.style.width=w+"px",t.style.height=B+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(Ce*we,Fe*we).floor()},this.setDrawingBufferSize=function(w,B,K){Ce=w,Fe=B,we=K,t.width=Math.floor(w*K),t.height=Math.floor(B*K),this.setViewport(0,0,w,B)},this.setEffects=function(w){if(v===En){gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let B=0;B<w.length;B++)if(w[B].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ae)},this.getViewport=function(w){return w.copy(He)},this.setViewport=function(w,B,K,H){w.isVector4?He.set(w.x,w.y,w.z,w.w):He.set(w,B,K,H),Se.viewport(ae.copy(He).multiplyScalar(ht()).round())},this.getScissor=function(w){return w.copy(Qe)},this.setScissor=function(w,B,K,H){w.isVector4?Qe.set(w.x,w.y,w.z,w.w):Qe.set(w,B,K,H),Se.scissor(Ae.copy(Qe).multiplyScalar(ht()).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(w){Se.setScissorTest(st=w)},this.setOpaqueSort=function(w){ze=w},this.setTransparentSort=function(w){yt=w},this.getClearColor=function(w){return w.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,K=!0){let H=0;if(w){let A=!1;if(le!==null){const O=le.texture.format;A=m.has(O)}if(A){const O=le.texture.type,G=g.has(O),J=U.getClearColor(),ie=U.getClearAlpha(),fe=J.r,Ve=J.g,je=J.b;G?(x[0]=fe,x[1]=Ve,x[2]=je,x[3]=ie,z.clearBufferuiv(z.COLOR,0,x)):(M[0]=fe,M[1]=Ve,M[2]=je,M[3]=ie,z.clearBufferiv(z.COLOR,0,M))}else H|=z.COLOR_BUFFER_BIT}B&&(H|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(H|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&z.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),k=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",$,!1),U.dispose(),Me.dispose(),ee.dispose(),We.dispose(),Ge.dispose(),C.dispose(),ue.dispose(),X.dispose(),_e.dispose(),Ue.dispose(),re.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Es),ce.removeEventListener("sessionend",Oe),Zn.stop()};function Pe(w){w.preventDefault(),nc("WebGLRenderer: Context Lost."),D=!0}function Ye(){nc("WebGLRenderer: Context Restored."),D=!1;const w=At.autoReset,B=ve.enabled,K=ve.autoUpdate,H=ve.needsUpdate,A=ve.type;V(),At.autoReset=w,ve.enabled=B,ve.autoUpdate=K,ve.needsUpdate=H,ve.type=A}function $(w){gt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ut(w){const B=w.target;B.removeEventListener("dispose",ut),lt(B)}function lt(w){Ot(w),Ge.remove(w)}function Ot(w){const B=Ge.get(w).programs;B!==void 0&&(B.forEach(function(K){re.releaseProgram(K)}),w.isShaderMaterial&&re.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,K,H,A,O){B===null&&(B=rt);const G=A.isMesh&&A.matrixWorld.determinantAffine()<0,J=Eo(w,B,K,H,A);Se.setMaterial(H,G);let ie=K.index,fe=1;if(H.wireframe===!0){if(ie=X.getWireframeAttribute(K),ie===void 0)return;fe=2}const Ve=K.drawRange,je=K.attributes.position;let De=Ve.start*fe,ct=(Ve.start+Ve.count)*fe;O!==null&&(De=Math.max(De,O.start*fe),ct=Math.min(ct,(O.start+O.count)*fe)),ie!==null?(De=Math.max(De,0),ct=Math.min(ct,ie.count)):je!=null&&(De=Math.max(De,0),ct=Math.min(ct,je.count));const Nt=ct-De;if(Nt<0||Nt===1/0)return;_e.setup(A,H,J,K,ie);let wt,Et=Q;if(ie!==null&&(wt=b.get(ie),Et=xe,Et.setIndex(wt)),A.isMesh)H.wireframe===!0?(Se.setLineWidth(H.wireframeLinewidth*ht()),Et.setMode(z.LINES)):Et.setMode(z.TRIANGLES);else if(A.isLine){let en=H.linewidth;en===void 0&&(en=1),Se.setLineWidth(en*ht()),A.isLineSegments?Et.setMode(z.LINES):A.isLineLoop?Et.setMode(z.LINE_LOOP):Et.setMode(z.LINE_STRIP)}else A.isPoints?Et.setMode(z.POINTS):A.isSprite&&Et.setMode(z.TRIANGLES);if(A.isBatchedMesh)if(nt.get("WEBGL_multi_draw"))Et.renderMultiDraw(A._multiDrawStarts,A._multiDrawCounts,A._multiDrawCount);else{const en=A._multiDrawStarts,Ie=A._multiDrawCounts,hn=A._multiDrawCount,_t=ie?b.get(ie).bytesPerElement:1,Ri=Ge.get(H).currentProgram.getUniforms();for(let tn=0;tn<hn;tn++)Ri.setValue(z,"_gl_DrawID",tn),Et.render(en[tn]/_t,Ie[tn])}else if(A.isInstancedMesh)Et.renderInstances(De,Nt,A.count);else if(K.isInstancedBufferGeometry){const en=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ie=Math.min(K.instanceCount,en);Et.renderInstances(De,Nt,Ie)}else Et.render(De,Nt)};function ar(w,B,K,H){k!==null&&w.isNodeMaterial&&k.setObject(H,w),ge===!0&&te.setState(w,K,!1),w.transparent===!0&&w.side===In&&w.forceSinglePass===!1?(w.side=vn,w.needsUpdate=!0,li(w,B,H),w.side=Bi,w.needsUpdate=!0,li(w,B,H),w.side=In):li(w,B,H)}this.compile=function(w,B,K=null){K===null&&(K=w),k!==null&&k.renderStart(w,B,K),E=ee.get(K),E.init(B),y.push(E),K.traverseVisible(function(A){A.isLight&&A.layers.test(B.layers)&&(E.pushLight(A),A.castShadow&&E.pushShadow(A))}),w!==K&&w.traverseVisible(function(A){A.isLight&&A.layers.test(B.layers)&&(E.pushLight(A),A.castShadow&&E.pushShadow(A))}),E.setupLights(),k!==null&&k.updateLights(E.state.lightsArray),Re=this.localClippingEnabled,ge=te.init(this.clippingPlanes,Re),ge===!0&&te.setGlobalState(this.clippingPlanes,B),k!==null&&ve.render(E.state.shadowsArray,K,B);const H=new Set;return w.traverse(function(A){if(!(A.isMesh||A.isPoints||A.isLine||A.isSprite))return;const O=A.material;if(O)if(Array.isArray(O))for(let G=0;G<O.length;G++){const J=O[G];ar(J,K,B,A),H.add(J)}else ar(O,K,B,A),H.add(O)}),E=y.pop(),k!==null&&k.renderEnd(),H},this.compileAsync=function(w,B,K=null){const H=this.compile(w,B,K);return new Promise(A=>{function O(){if(H.forEach(function(G){const ie=Ge.get(G).currentProgram;(ie===void 0||ie.isReady())&&H.delete(G)}),H.size===0){A(w);return}setTimeout(O,10)}nt.get("KHR_parallel_shader_compile")!==null?O():setTimeout(O,10)})};let jt=null;function lr(w){jt&&jt(w)}function Es(){Zn.stop()}function Oe(){Zn.start()}const Zn=new gu;Zn.setAnimationLoop(lr),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(w){jt=w,ce.setAnimationLoop(w),w===null?Zn.stop():Zn.start()},ce.addEventListener("sessionstart",Es),ce.addEventListener("sessionend",Oe),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;k!==null&&k.renderStart(w,B);const K=ce.enabled===!0&&ce.isPresenting===!0,H=P!==null&&(le===null||K)&&P.begin(R,le);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(B),B=ce.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,B,le),E=ee.get(w,y.length),E.init(B),E.state.textureUnits=We.getTextureUnits(),y.push(E),ye.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?me.setFromArrayCamera(B):oe.setFromProjectionMatrix(ye,Un,B.reversedDepth),Re=this.localClippingEnabled,ge=te.init(this.clippingPlanes,Re),T=Me.get(w,_.length),T.init(),_.push(T),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){const G=R.xr.getDepthSensingMesh();G!==null&&Xi(G,B,-1/0,R.sortObjects)}Xi(w,B,0,R.sortObjects),T.finish(),k!==null&&k.updateLights(E.state.lightsArray),R.sortObjects===!0&&T.sort(ze,yt),ot=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,ot&&U.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),ge===!0&&te.beginShadows();const A=E.state.shadowsArray;if(ve.render(A,w,B),ge===!0&&te.endShadows(),(H&&P.hasRenderPass())===!1){const G=T.opaque,J=T.transmissive;if(E.setupLights(),B.isArrayCamera){const ie=B.cameras;if(J.length>0)for(let fe=0,Ve=ie.length;fe<Ve;fe++){const je=ie[fe];bs(G,J,w,je)}ot&&U.render(w);for(let fe=0,Ve=ie.length;fe<Ve;fe++){const je=ie[fe];cr(T,w,je,je.viewport)}}else J.length>0&&bs(G,J,w,B),ot&&U.render(w),cr(T,w,B)}le!==null&&q===0&&(We.updateMultisampleRenderTarget(le),We.updateRenderTargetMipmap(le)),H&&P.end(R),w.isScene===!0&&w.onAfterRender(R,w,B),_e.resetDefaultState(),Y=-1,ne=null,y.pop(),y.length>0?(E=y[y.length-1],We.setTextureUnits(E.state.textureUnits),ge===!0&&te.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,k!==null&&k.renderEnd()};function Xi(w,B,K,H){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)K=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){const G=B.isArrayCamera?me:oe;if(!w.frustumCulled||w.intersectsFrustum(G)){H&&Ne.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ye);const J=ue.update(w),ie=w.material;ie.visible&&T.push(w,J,ie,K,Ne.z,null,B)}}else if(w.isMesh||w.isLine||w.isPoints){const G=B.isArrayCamera?me:oe;if(!w.frustumCulled||w.intersectsFrustum(G)){const J=ue.update(w),ie=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ne.copy(w.boundingSphere.center)):(J.boundingSphere===null&&J.computeBoundingSphere(),Ne.copy(J.boundingSphere.center)),Ne.applyMatrix4(w.matrixWorld).applyMatrix4(ye)),Array.isArray(ie)){const fe=J.groups;for(let Ve=0,je=fe.length;Ve<je;Ve++){const De=fe[Ve],ct=ie[De.materialIndex];ct&&ct.visible&&T.push(w,J,ct,K,Ne.z,De,B)}}else ie.visible&&T.push(w,J,ie,K,Ne.z,null,B)}}}const O=w.children;for(let G=0,J=O.length;G<J;G++)Xi(O[G],B,K,H)}function cr(w,B,K,H){const{opaque:A,transmissive:O,transparent:G}=w;E.setupLightsView(K),ge===!0&&te.setGlobalState(R.clippingPlanes,K),H&&Se.viewport(ae.copy(H)),A.length>0&&qi(A,B,K),O.length>0&&qi(O,B,K),G.length>0&&qi(G,B,K),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function bs(w,B,K,H){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[H.id]===void 0){const De=nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[H.id]=new qn(1,1,{generateMipmaps:!0,type:De?Yn:En,minFilter:Si,samples:Math.max(4,xt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}const O=E.state.transmissionRenderTarget[H.id],G=H.viewport||ae;O.setSize(G.z*R.transmissionResolutionScale,G.w*R.transmissionResolutionScale);const J=R.getRenderTarget(),ie=R.getActiveCubeFace(),fe=R.getActiveMipmapLevel();R.setRenderTarget(O),R.getClearColor(j),be=R.getClearAlpha(),be<1&&R.setClearColor(16777215,.5),R.clear(),ot&&U.render(K);const Ve=R.toneMapping;R.toneMapping=si;const je=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),E.setupLightsView(H),ge===!0&&te.setGlobalState(R.clippingPlanes,H),qi(w,K,H),We.updateMultisampleRenderTarget(O),We.updateRenderTargetMipmap(O),nt.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let ct=0,Nt=B.length;ct<Nt;ct++){const wt=B[ct],{object:Et,geometry:en,material:Ie,group:hn}=wt;if(Ie.side===In&&Et.layers.test(H.layers)){const _t=Ie.side;Ie.side=vn,Ie.needsUpdate=!0,hr(Et,K,H,en,Ie,hn),Ie.side=_t,Ie.needsUpdate=!0,De=!0}}De===!0&&(We.updateMultisampleRenderTarget(O),We.updateRenderTargetMipmap(O))}R.setRenderTarget(J,ie,fe),R.setClearColor(j,be),je!==void 0&&(H.viewport=je),R.toneMapping=Ve}function qi(w,B,K){const H=B.isScene===!0?B.overrideMaterial:null;for(let A=0,O=w.length;A<O;A++){const G=w[A],{object:J,geometry:ie,group:fe}=G;let Ve=G.material;Ve.allowOverride===!0&&H!==null&&(Ve=H),J.layers.test(K.layers)&&hr(J,B,K,ie,Ve,fe)}}function hr(w,B,K,H,A,O){k!==null&&A.isNodeMaterial&&k.setObject(w,A),w.onBeforeRender(R,B,K,H,A,O),w.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),A.onBeforeRender(R,B,K,H,w,O),A.transparent===!0&&A.side===In&&A.forceSinglePass===!1?(A.side=vn,A.needsUpdate=!0,R.renderBufferDirect(K,B,H,A,w,O),A.side=Bi,A.needsUpdate=!0,R.renderBufferDirect(K,B,H,A,w,O),A.side=In):R.renderBufferDirect(K,B,H,A,w,O),w.onAfterRender(R,B,K,H,A,O)}function ur(w){let B=0;for(const K of w)K.texture!==null&&B++;return B}function li(w,B,K){B.isScene!==!0&&(B=rt);const H=Ge.get(w),A=E.state.lights,O=E.state.shadowsArray,G=A.state.version,J=re.getParameters(w,A.state,O,B,K,E.state.lightProbeGridArray),ie=re.getProgramCacheKey(J);let fe=H.programs;H.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?B.environment:null,H.fog=B.fog;const Ve=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;H.envMap=C.get(w.envMap||H.environment,Ve),H.envMapRotation=H.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,fe===void 0&&(w.addEventListener("dispose",ut),fe=new Map,H.programs=fe,H.programVariants=new Map);let je=fe.get(ie);if(je!==void 0){if(H.currentProgram===je&&H.lightsStateVersion===G)return pr(w,J),je}else J.uniforms=re.getUniforms(w),k!==null&&w.isNodeMaterial&&k.build(w,K,J),w.onBeforeCompile(J,R),je=re.acquireProgram(J,ie),fe.set(ie,je),H.uniforms=J.uniforms;const De=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(De.clippingPlanes=te.uniform),pr(w,J),H.needsLights=ws(w),H.lightsStateVersion=G,H.needsLights&&(De.ambientLightColor.value=A.state.ambient,De.lightProbe.value=A.state.probe,De.sunLights.value=A.state.sun,De.sunLightShadows.value=A.state.sunShadow,De.directionalLights.value=A.state.directional,De.directionalLightShadows.value=A.state.directionalShadow,De.spotLights.value=A.state.spot,De.spotLightShadows.value=A.state.spotShadow,De.rectAreaLights.value=A.state.rectArea,De.ltc_1.value=A.state.rectAreaLTC1,De.ltc_2.value=A.state.rectAreaLTC2,De.pointLights.value=A.state.point,De.pointLightShadows.value=A.state.pointShadow,De.hemisphereLights.value=A.state.hemi,De.sunShadowMatrix.value=A.state.sunShadowMatrix,De.sunShadowCascade.value=A.state.sunShadowCascade,De.directionalShadowMatrix.value=A.state.directionalShadowMatrix,De.spotLightMatrix.value=A.state.spotLightMatrix,De.spotLightMap.value=A.state.spotLightMap,De.pointShadowMatrix.value=A.state.pointShadowMatrix),H.numLightProbeGrids=ur(E.state.lightProbeGridArray),H.currentProgram=je,H.uniformsList=null,je}function dr(w,B,K,H,A){const O=Ge.get(w),G=O.currentProgram.id+","+H+","+A;let J=O.programVariants.get(G);return J===void 0?(J=li(w,B,K),O.programVariants.set(G,J)):(O.currentProgram=J,O.uniformsList=null,O.outputColorSpace=H,O.toneMapping=A),J}function fr(w){if(w.uniformsList===null){const B=w.currentProgram.getUniforms();w.uniformsList=to.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function pr(w,B){const K=Ge.get(w);K.outputColorSpace=B.outputColorSpace,K.batching=B.batching,K.batchingColor=B.batchingColor,K.instancing=B.instancing,K.instancingColor=B.instancingColor,K.instancingMorph=B.instancingMorph,K.skinning=B.skinning,K.morphTargets=B.morphTargets,K.morphNormals=B.morphNormals,K.morphColors=B.morphColors,K.morphTargetsCount=B.morphTargetsCount,K.numClippingPlanes=B.numClippingPlanes,K.numIntersection=B.numClipIntersection,K.vertexAlphas=B.vertexAlphas,K.vertexTangents=B.vertexTangents,K.toneMapping=B.toneMapping}function Eo(w,B,K,H,A){B.isScene!==!0&&(B=rt),We.resetTextureUnits();const O=B.fog,G=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?B.environment:null,J=le===null?R.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:dt.workingColorSpace,ie=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,fe=C.get(H.envMap||G,ie),Ve=H.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,je=!!K.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),De=!!K.morphAttributes.position,ct=!!K.morphAttributes.normal,Nt=!!K.morphAttributes.color;let wt=si;H.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(wt=R.toneMapping);const Et=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,en=Et!==void 0?Et.length:0,Ie=Ge.get(H),hn=E.state.lights;if(ge===!0&&(Re===!0||w!==ne)){const Rt=w===ne&&H.id===Y;te.setState(H,w,Rt)}let _t=!1,Ri=!1;H.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==hn.state.version||A.isBatchedMesh&&Ie.batching===!1||!A.isBatchedMesh&&Ie.batching===!0||A.isBatchedMesh&&Ie.batchingColor===!0&&A._colorsTexture===null||A.isBatchedMesh&&Ie.batchingColor===!1&&A._colorsTexture!==null||A.isInstancedMesh&&Ie.instancing===!1||!A.isInstancedMesh&&Ie.instancing===!0||A.isSkinnedMesh&&Ie.skinning===!1||!A.isSkinnedMesh&&Ie.skinning===!0||A.isInstancedMesh&&Ie.instancingColor===!0&&A.instanceColor===null||A.isInstancedMesh&&Ie.instancingColor===!1&&A.instanceColor!==null||A.isInstancedMesh&&Ie.instancingMorph===!0&&A.morphTexture===null||A.isInstancedMesh&&Ie.instancingMorph===!1&&A.morphTexture!==null||Ie.envMap!==fe||H.fog===!0&&Ie.fog!==O||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==te.numPlanes||Ie.numIntersection!==te.numIntersection)||Ie.vertexAlphas!==Ve||Ie.vertexTangents!==je||Ie.morphTargets!==De||Ie.morphNormals!==ct||Ie.morphColors!==Nt||Ie.morphTargetsCount!==en||Ie.numLightProbeGrids!==ur(E.state.lightProbeGridArray)?_t=!0:(Ie.outputColorSpace!==J||Ie.toneMapping!==wt)&&(Ri=!0):(_t=!0,Ie.__version=H.version);let tn=Ie.currentProgram;(_t===!0||Ri===!0)&&(tn=Ri===!0?dr(H,B,A,J,wt):li(H,B,A),k&&H.isNodeMaterial&&k.onUpdateProgram(H,tn,Ie));let _r=!1,ci=!1,Ci=!1;const mt=tn.getUniforms(),Yt=Ie.uniforms;if(Se.useProgram(tn.program)&&(_r=!0,ci=!0,Ci=!0),H.id!==Y&&(Y=H.id,ci=!0),_r||ne!==w){Se.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),mt.setValue(z,"projectionMatrix",w.projectionMatrix),mt.setValue(z,"viewMatrix",w.matrixWorldInverse);const Ht=mt.map.cameraPosition;Ht!==void 0&&Ht.setValue(z,Ze.setFromMatrixPosition(w.matrixWorld)),xt.logarithmicDepthBuffer&&mt.setValue(z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&mt.setValue(z,"isOrthographic",w.isOrthographicCamera===!0),ne!==w&&(ne=w,ci=!0,Ci=!0)}if(Ie.needsLights&&(hn.state.sunShadowMap.length>0&&mt.setValue(z,"sunShadowMap",hn.state.sunShadowMap,We),hn.state.directionalShadowMap.length>0&&mt.setValue(z,"directionalShadowMap",hn.state.directionalShadowMap,We),hn.state.spotShadowMap.length>0&&mt.setValue(z,"spotShadowMap",hn.state.spotShadowMap,We),hn.state.pointShadowMap.length>0&&mt.setValue(z,"pointShadowMap",hn.state.pointShadowMap,We)),A.isSkinnedMesh){mt.setOptional(z,A,"bindMatrix"),mt.setOptional(z,A,"bindMatrixInverse");const Rt=A.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),mt.setValue(z,"boneTexture",Rt.boneTexture,We))}A.isBatchedMesh&&(mt.setOptional(z,A,"batchingTexture"),mt.setValue(z,"batchingTexture",A._matricesTexture,We),mt.setOptional(z,A,"batchingIdTexture"),mt.setValue(z,"batchingIdTexture",A._indirectTexture,We),mt.setOptional(z,A,"batchingColorTexture"),A._colorsTexture!==null&&mt.setValue(z,"batchingColorTexture",A._colorsTexture,We));const Cn=K.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&se.update(A,K,tn),(ci||Ie.receiveShadow!==A.receiveShadow)&&(Ie.receiveShadow=A.receiveShadow,mt.setValue(z,"receiveShadow",A.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&B.environment!==null&&(Yt.envMapIntensity.value=B.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=tv()),ci){if(mt.setValue(z,"toneMappingExposure",R.toneMappingExposure),Ie.needsLights&&mr(Yt,Ci),O&&H.fog===!0&&pe.refreshFogUniforms(Yt,O),pe.refreshMaterialUniforms(Yt,H,we,Fe,E.state.transmissionRenderTarget[w.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){const Rt=S;let Ht=0;for(const Jn of E.state.lightProbeGridArray)Jn.texture!==null&&(Rt.textures[Ht]=Jn.texture,Rt.min[Ht]=Jn.boundingBox.min,Rt.max[Ht]=Jn.boundingBox.max,Rt.resolution[Ht]=Jn.resolution,Ht++);for(const Jn in Rt)Rt[Jn].length=Ht;Yt.probesSH.value=Rt.textures,Yt.probesMin.value=Rt.min,Yt.probesMax.value=Rt.max,Yt.probesResolution.value=Rt.resolution}to.upload(z,fr(Ie),Yt,We)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(to.upload(z,fr(Ie),Yt,We),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&mt.setValue(z,"center",A.center),mt.setValue(z,"modelViewMatrix",A.modelViewMatrix),mt.setValue(z,"normalMatrix",A.normalMatrix),mt.setValue(z,"modelMatrix",A.matrixWorld),H.uniformsGroups!==void 0){const Rt=H.uniformsGroups;for(let Ht=0,Jn=Rt.length;Ht<Jn;Ht++){const ql=Rt[Ht];Ue.update(ql,tn),Ue.bind(ql,tn)}}return tn}function mr(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.sunLights.needsUpdate=B,w.sunLightShadows.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function ws(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(w,B,K){const H=Ge.get(w);H.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ge.get(w.texture).__webglTexture=B,Ge.get(w.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:K,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){const K=Ge.get(w);K.__webglFramebuffer=B,K.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,K=0){le=w,Z=B,q=K;let H=null,A=!1,O=!1;if(w){const J=Ge.get(w);if(J.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(z.FRAMEBUFFER,J.__webglFramebuffer),ae.copy(w.viewport),Ae.copy(w.scissor),Be=w.scissorTest,Se.viewport(ae),Se.scissor(Ae),Se.setScissorTest(Be),Y=-1;return}else if(J.__webglFramebuffer===void 0)We.setupRenderTarget(w);else if(J.__hasExternalTextures)We.rebindTextures(w,Ge.get(w.texture).__webglTexture,Ge.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ve=w.depthTexture;if(J.__boundDepthTexture!==Ve){if(Ve!==null&&Ge.has(Ve)&&(w.width!==Ve.image.width||w.height!==Ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(w)}}const ie=w.texture;(ie.isData3DTexture||ie.isDataArrayTexture||ie.isCompressedArrayTexture)&&(O=!0);const fe=Ge.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(fe[B])?H=fe[B][K]:H=fe[B],A=!0):w.samples>0&&We.useMultisampledRTT(w)===!1?H=Ge.get(w).__webglMultisampledFramebuffer:Array.isArray(fe)?H=fe[K]:H=fe,ae.copy(w.viewport),Ae.copy(w.scissor),Be=w.scissorTest}else ae.copy(He).multiplyScalar(we).floor(),Ae.copy(Qe).multiplyScalar(we).floor(),Be=st;if(K!==0&&(H=N),Se.bindFramebuffer(z.FRAMEBUFFER,H)&&Se.drawBuffers(w,H),Se.viewport(ae),Se.scissor(Ae),Se.setScissorTest(Be),A){const J=Ge.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,J.__webglTexture,K)}else if(O){const J=B;for(let ie=0;ie<w.textures.length;ie++){const fe=Ge.get(w.textures[ie]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+ie,fe.__webglTexture,K,J)}}else if(w!==null&&K!==0){const J=Ge.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,J.__webglTexture,K)}Y=-1};function gr(w){const B=Ge.get(w);return(B.__readFormat!==w.format||B.__readType!==w.type)&&(B.__readFormat=w.format,B.__readType=w.type,B.__formatReadable=xt.textureFormatReadable(w.format),B.__typeReadable=xt.textureTypeReadable(w.type)),B}this.readRenderTargetPixels=function(w,B,K,H,A,O,G,J=0){if(!(w&&w.isWebGLRenderTarget)){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ie=Ge.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&G!==void 0&&(ie=ie[G],Array.isArray(ie)&&(ie=ie[0])),ie){Se.bindFramebuffer(z.FRAMEBUFFER,ie);try{const fe=w.textures[J],Ve=fe.format,je=fe.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+J);const De=gr(fe);if(De.__formatReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(De.__typeReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-H&&K>=0&&K<=w.height-A&&z.readPixels(B,K,H,A,de.convert(Ve),de.convert(je),O)}finally{const fe=le!==null?Ge.get(le).__webglFramebuffer:null;Se.bindFramebuffer(z.FRAMEBUFFER,fe)}}},this.readRenderTargetPixelsAsync=async function(w,B,K,H,A,O,G,J=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ie=Ge.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&G!==void 0&&(ie=ie[G],Array.isArray(ie)&&(ie=ie[0])),ie)if(B>=0&&B<=w.width-H&&K>=0&&K<=w.height-A){Se.bindFramebuffer(z.FRAMEBUFFER,ie);const fe=w.textures[J],Ve=fe.format,je=fe.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+J);const De=gr(fe);if(De.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ct=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ct),z.bufferData(z.PIXEL_PACK_BUFFER,O.byteLength,z.STREAM_READ),z.readPixels(B,K,H,A,de.convert(Ve),de.convert(je),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);const Nt=le!==null?Ge.get(le).__webglFramebuffer:null;Se.bindFramebuffer(z.FRAMEBUFFER,Nt);const wt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Cd(z,wt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ct),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,O),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(ct),z.deleteSync(wt),O}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,K=0){const H=Math.pow(2,-K),A=Math.floor(w.image.width*H),O=Math.floor(w.image.height*H),G=B!==null?B.x:0,J=B!==null?B.y:0;We.setTexture2D(w,0),z.copyTexSubImage2D(z.TEXTURE_2D,K,0,0,G,J,A,O),Se.unbindTexture()},this.copyTextureToTexture=function(w,B,K=null,H=null,A=0,O=0){let G,J,ie,fe,Ve,je,De,ct,Nt;const wt=w.isCompressedTexture?w.mipmaps[O]:w.image;if(K!==null)G=K.max.x-K.min.x,J=K.max.y-K.min.y,ie=K.isBox3?K.max.z-K.min.z:1,fe=K.min.x,Ve=K.min.y,je=K.isBox3?K.min.z:0;else{const mt=Math.pow(2,-A);G=Math.floor(wt.width*mt),J=Math.floor(wt.height*mt),w.isDataArrayTexture?ie=wt.depth:w.isData3DTexture?ie=Math.floor(wt.depth*mt):ie=1,fe=0,Ve=0,je=0}H!==null?(De=H.x,ct=H.y,Nt=H.z):(De=0,ct=0,Nt=0);const Et=de.convert(B.format),en=de.convert(B.type);let Ie;B.isData3DTexture?(We.setTexture3D(B,0),Ie=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(We.setTexture2DArray(B,0),Ie=z.TEXTURE_2D_ARRAY):(We.setTexture2D(B,0),Ie=z.TEXTURE_2D),Se.activeTexture(z.TEXTURE0),Se.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),Se.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Se.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);const hn=Se.getParameter(z.UNPACK_ROW_LENGTH),_t=Se.getParameter(z.UNPACK_IMAGE_HEIGHT),Ri=Se.getParameter(z.UNPACK_SKIP_PIXELS),tn=Se.getParameter(z.UNPACK_SKIP_ROWS),_r=Se.getParameter(z.UNPACK_SKIP_IMAGES);Se.pixelStorei(z.UNPACK_ROW_LENGTH,wt.width),Se.pixelStorei(z.UNPACK_IMAGE_HEIGHT,wt.height),Se.pixelStorei(z.UNPACK_SKIP_PIXELS,fe),Se.pixelStorei(z.UNPACK_SKIP_ROWS,Ve),Se.pixelStorei(z.UNPACK_SKIP_IMAGES,je);const ci=w.isDataArrayTexture||w.isData3DTexture,Ci=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){const mt=Ge.get(w),Yt=Ge.get(B),Cn=Ge.get(mt.__renderTarget),Rt=Ge.get(Yt.__renderTarget);Se.bindFramebuffer(z.READ_FRAMEBUFFER,Cn.__webglFramebuffer),Se.bindFramebuffer(z.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Ht=0;Ht<ie;Ht++)ci&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ge.get(w).__webglTexture,A,je+Ht),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ge.get(B).__webglTexture,O,Nt+Ht)),z.blitFramebuffer(fe,Ve,fe+G,Ve+J,De,ct,De+G,ct+J,z.DEPTH_BUFFER_BIT,z.NEAREST);Se.bindFramebuffer(z.READ_FRAMEBUFFER,null),Se.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(A!==0||w.isRenderTargetTexture||Ge.has(w)){const mt=Ge.get(w),Yt=Ge.get(B);Se.bindFramebuffer(z.READ_FRAMEBUFFER,L),Se.bindFramebuffer(z.DRAW_FRAMEBUFFER,W);for(let Cn=0;Cn<ie;Cn++)ci?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,mt.__webglTexture,A,je+Cn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,mt.__webglTexture,A),Ci?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Yt.__webglTexture,O,Nt+Cn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Yt.__webglTexture,O),A!==0?z.blitFramebuffer(fe,Ve,fe+G,Ve+J,De,ct,De+G,ct+J,z.COLOR_BUFFER_BIT,z.NEAREST):Ci?z.copyTexSubImage3D(Ie,O,De,ct,Nt+Cn,fe,Ve,G,J):z.copyTexSubImage2D(Ie,O,De,ct,fe,Ve,G,J);Se.bindFramebuffer(z.READ_FRAMEBUFFER,null),Se.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ci?w.isDataTexture||w.isData3DTexture?z.texSubImage3D(Ie,O,De,ct,Nt,G,J,ie,Et,en,wt.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(Ie,O,De,ct,Nt,G,J,ie,Et,wt.data):z.texSubImage3D(Ie,O,De,ct,Nt,G,J,ie,Et,en,wt):w.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,O,De,ct,G,J,Et,en,wt.data):w.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,O,De,ct,wt.width,wt.height,Et,wt.data):z.texSubImage2D(z.TEXTURE_2D,O,De,ct,G,J,Et,en,wt);Se.pixelStorei(z.UNPACK_ROW_LENGTH,hn),Se.pixelStorei(z.UNPACK_IMAGE_HEIGHT,_t),Se.pixelStorei(z.UNPACK_SKIP_PIXELS,Ri),Se.pixelStorei(z.UNPACK_SKIP_ROWS,tn),Se.pixelStorei(z.UNPACK_SKIP_IMAGES,_r),O===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&z.generateMipmap(Ie),Se.unbindTexture()},this.initRenderTarget=function(w){Ge.get(w).__webglFramebuffer===void 0&&We.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?We.setTextureCube(w,0):w.isData3DTexture?We.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?We.setTexture2DArray(w,0):We.setTexture2D(w,0),Se.unbindTexture()},this.resetState=function(){Z=0,q=0,le=null,Se.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}}function Xt(i,e=0){return new on({color:i,flatShading:!0,metalness:e,roughness:.48})}function Le(i,e,t,n=0,s=0,r=0){const o=new et(e,t);return o.position.set(n,s,r),o.castShadow=o.receiveShadow=!0,i.add(o),o}function ln(i,e,t=.014){const n=new ou(i.map(([s,r])=>new he(s,r)));return new Cl(n,{depth:e,bevelSize:t,bevelThickness:t,bevelSegments:1}).translate(0,0,-e/2)}function yn(i,e=16){return new Ll(i.map(([t,n])=>new he(t,n)),e)}function pn(i,e=16,t=0){const n=[],s=[];i.forEach(([o,a,l,c],d)=>{for(let f=0;f<e;f++){const u=f*2*Math.PI/e,h=f%2?1-t:1;n.push(a*Math.sin(u)*h,o,c+l*Math.cos(u)*h);const p=d*e+f,v=d*e+(f+1)%e;d&&s.push(p-e,v-e,p,v-e,v,p)}});const r=new $t;return r.setAttribute("position",new at(n,3)),r.setIndex(s),r.computeVertexNormals(),r}function js(i,e,t,...n){return Le(i,new Il(new eu(n.map(s=>new I(...s))),12,t,6,!1),e)}function Vr(i){const e=new Set,t=new Set;i.traverse(n=>{if(n instanceof et){t.add(n.geometry);for(const s of Array.isArray(n.material)?n.material:[n.material])e.add(s)}}),e.forEach(n=>n.dispose()),t.forEach(n=>n.dispose()),i.removeFromParent()}const Au=["ufo","piano","balloon","whale","magic"],Fl={ufo:F("UFO • First contact"),piano:F("Piano • The final chord"),balloon:F("Balloon • No ticket"),whale:F("Whale • Making waves"),magic:F("Magician • A rabbit for a queen"),pterodactyl:F("Pterodactyl • Lunch from above"),police:F("Police • Under arrest"),trapdoor:F("Trapdoor • Going down"),pistol:F("Pistol • Black to move")};function iv(i,e=Math.random()){return e<.5?"pterodactyl":e<.75?i||e<.625?"police":"trapdoor":Au[Math.min(4,Math.floor((e-.75)*20+1e-8))]}function sh(i,e,t){const n=new St;e.add(n);const s=Xt(15838536,.32),r=Xt(16772546),o=Xt(1843256),a=Xt(13055298),l=new Fn({color:7733234}),c=Dt.smoothstep,d=(M,S,T)=>Math.sin(Math.PI*c(M,S,T)),f=t.scale.x,u=t.position.clone(),h=t.rotation.y,p=M=>t.scale.setScalar(f*Math.max(1e-4,1-M));if(i==="ufo"){const M=Xt(3569543,.36);Le(n,yn([[0,-.17],[.36,-.17],[.57,-.126],[.91,-.037],[.94,.04],[.65,.16],[.435,.21],[0,.21]],24),M),Le(n,yn([[.928,-.01],[.956,.008],[.945,.035]],24),s);const S=Xt(6545885);S.transparent=!0,S.opacity=.45,S.depthWrite=!1,Le(n,pn([[.19,.46,.46,0],[.34,.436,.436,0],[.54,.326,.326,0],[.66,.19,.19,0],[.7,0,0,0]]),S);const T=Le(n,pn([[.22,.08,.08,0],[.39,.214,.16,0],[.52,.166,.14,0],[.6,0,0,0]]),Xt(12445797));for(const P of[-1,1])Le(T,new an(.067),o,P*.09,.427,.126).scale.y=1.42;const E=new St;n.add(E);for(let P=0;P<16;P++){const R=P*Math.PI/8;Le(E,new an(.045),P%2?l:r,.78*Math.sin(R),.118,.78*Math.cos(R))}const _=Le(e,new On(.27,.63,1,16,1,!0),new Fn({color:5504988,transparent:!0,opacity:.32,depthWrite:!1,side:In})),y=[0,1,2].map(()=>Le(e,new Ms(.44,.015,5,28),l));return{cues:[[0,"orbit"],[.31,"beam"],[.74,"pop"],[.83,"orbit"]],pose:P=>{const R=c(P,0,.26),D=c(P,.78,1),k=c(P,.34,.75);n.position.set(-4*(1-R)+5*D,1.96+.06*Math.sin(P*16)+D,0),n.rotation.z=.26*(1-R)-.32*D,E.rotation.y=P*6,_.visible=P>.26&&P<.79,_.scale.y=n.position.y-.15,_.position.y=_.scale.y/2,y.forEach((N,L)=>{N.visible=_.visible,N.rotation.x=Math.PI/2,N.position.y=(P*3+L/3)%1*1.78}),t.position.y=u.y+k*1.82,t.rotation.y=h+k*11,p(c(P,.51,.735))}}}if(i==="piano"){const M=[[-.95,-.46],[.95,-.46],[.95,.24],[.79,.4],[.39,.47],[.16,.71],[-.11,.94],[-.59,.98],[-.86,.87],[-.95,.65]];for(const[E,_,y]of[[.62,.39,o],[.83,.03,s],[.885,.055,o]]){const P=Le(n,ln(M,_,.019),y,0,E,0);P.rotation.x=-Math.PI/2}for(const E of[-1,1])for(const _ of[-.36,.51])Le(n,yn([[.055,.046],[.057,.154],[.077,.29],[.105,.413]],8),o,E*.78,0,_),Le(n,new an(.07),s,E*.78,.068,_);Le(n,ln([[-.95,0],[.95,0],[.95,.107],[-.95,.107]],.39),o,0,.41,.62);const S=[];for(let E=0;E<21;E++)S.push(Le(n,new qt(.081,.068,.36),r,(E-10)*.087,.56,.655)),[2,6].includes(E%7)||Le(n,new qt(.048,.06,.22),o,(E-9.5)*.087,.62,.57);const T=[-1,0,1].map(E=>{const _=Le(e,ln([[0,0],[.1,.04],[.116,.36],[.24,.29],[.25,.36],[.081,.455],[.073,.125],[-.041,.124],[-.1,.055],[-.074,-.005]],.024,.008),s);return _.rotation.z=-E*.27,_});return{cues:[[.03,"fall"],[.385,"chord"],[.55,"bonk"],[.77,"sigh"]],pose:E=>{const _=Math.min(1,E/.39),y=c(E,.31,.39);n.position.y=4.8*(1-_*_)+.29*d(E,.39,.55)+.064*d(E,.55,.63),n.rotation.z=.125*(1-_),n.rotation.y=-.23,t.scale.y=f*(1-.98*y),t.visible=E<.39,S.forEach((P,R)=>P.position.y=.56+.085*d(E,.39+R*.008,.58+R*.008)),T.forEach((P,R)=>{const D=c(E,.39+R*.044,.86+R*.044);P.position.set((R-1)*.52,.92+D*1.27,0),P.scale.setScalar(Math.sin(Math.PI*D))}),n.scale.setScalar(1-c(E,.81,1))}}}if(i==="balloon"){const S=pn([[1.24,.17,.17,0],[1.45,.32,.32,0],[1.92,.68,.68,0],[2.28,.78,.78,0],[2.6,.69,.69,0],[2.84,.49,.49,0],[2.97,.25,.25,0],[3,0,0,0]],32,.065);for(let E=0;E<S.index.count;E+=6)S.addGroup(E,6,Math.floor(E/12)%2);n.add(new et(S,[a,r])),Le(n,yn([[0,0],[.314,0],[.38,.29],[.39,.33],[.342,.34],[.32,.19]],12),Xt(11952943));for(const E of[.08,.17,.26,.34])Le(n,yn([[.32+E*.2,E],[.327+E*.2,E+.024]],12),s);for(const E of[-1,1])for(const _ of[-1,1])js(n,s,.013,[.255*E,.319,.255*_],[.259*E,.99,.259*_],[.445*E,1.92,.445*_]);Le(n,yn([[.19,1.22],[.2,1.28],[.188,1.32]]),s);const T=Le(n,pn([[1.03,0,0,0],[1.15,.082,.082,0],[1.27,0,0,0]],8),new Fn({color:16751138}));return{cues:[[.03,"throne"],[.33,"step"],[.45,"flap"],[.69,"whistle"]],pose:E=>{const _=c(E,0,.24),y=c(E,.41,1);n.scale.setScalar(_),n.position.set(.66*Math.sin(y*3),y*4,0),T.visible=Math.sin(58*E)>.01,n.localToWorld(t.position.set(0,.16,0)),t.parent?.worldToLocal(t.position),t.scale.setScalar(f*(1-.38*_)),t.rotation.z=.1*Math.sin(E*21)}}}if(i==="whale"){const M=Xt(2389914),S=Xt(1655906),T=Le(n,pn([[-1.42,.09,.105,0],[-1.18,.13,.177,-.06],[-.65,.32,.35,-.1],[0,.49,.5,0],[.47,.492,.53,0],[.79,.402,.435,.047],[.95,.275,.264,.063],[1,.01,.01,.081]],18),M),E=Le(T,ln([[-.65,-1.63],[-.55,-1.36],[-.34,-1.19],[0,-1.26],[.34,-1.19],[.55,-1.36],[.65,-1.63],[.34,-1.47],[0,-1.484],[-.34,-1.47]],.075),S);for(const y of[-1,1]){const P=Le(T,ln([[0,0],[.4,-.07],[.68,-.46],[.28,-.34]],.048),S,y*.29,0,.18);P.scale.x=y,Le(T,new an(.081),r,y*.39,.51,.28),Le(T,new an(.048),o,y*.422,.54,.32)}js(T,r,.031,[-.39,.62,.258],[0,.72,.462],[.39,.62,.258]);const _=Array.from({length:20},(y,P)=>Le(e,new Rn(.064+P%4*.019),P%2?l:r));return{cues:[[.12,"splash"],[.38,"cry"],[.54,"pop"],[.78,"splash"]],pose:y=>{const P=c(y,.09,.91);n.position.set((P-.5)*4,3.8*Math.sin(P*Math.PI)-2.46,0),n.rotation.z=-Math.PI*P,E.rotation.y=.54*Math.sin(y*24),t.position.y=u.y+.832*d(y,.18,.57),p(c(y,.37,.48)),_.forEach((R,D)=>{const k=c(y,.07+D%6*.035,.74+D%4*.07),N=D*2.39;R.position.set(Math.sin(N)*k*1.82,Math.sin(k*Math.PI)*(.67+D%5*.25),Math.cos(N)*k*1.13),R.scale.setScalar(Math.sin(Math.PI*k))})}}}const v=Xt(5579882);Le(n,yn([[0,0],[.36,0],[.386,.05],[.323,.54],[.58,.565],[.59,.608],[.27,.618],[.279,.16],[0,.156]]),v),Le(n,yn([[.352,.381],[.337,.505]]),a),Le(n,new Rn(.093),s,0,.446,.338);const m=new St;n.add(m),Le(m,pn([[0,.13,.15,0],[.17,.23,.213,0],[.33,.205,.18,0],[.402,.11,.08,0],[.43,0,0,0]],14),r);const g=[-1,1].map(M=>{const S=Le(m,pn([[0,.047,.05,0],[.26,.084,.055,0],[.425,.058,.043,0],[.49,0,0,0]],10),r,.087*M,.34);return Le(S,pn([[.06,0,0,0],[.24,.047,.022,0],[.414,0,0,0]],8),a,0,0,.041),Le(m,new an(.04),o,.093*M,.245,.178),S});Le(m,new Rn(.038),a,0,.155,.209);const x=Array.from({length:12},()=>Le(e,ln([[0,.15],[.027,.023],[.1,0],[.027,-.02],[0,-.15],[-.026,-.02],[-.1,0],[-.026,.023]],.01,.003),s));return{cues:[[.12,"orbit"],[.39,"pop"],[.56,"chime"],[.84,"step"]],pose:M=>{const S=c(M,.49,.68);n.scale.setScalar(c(M,0,.19)*(1-c(M,.88,1))),p(c(M,.22,.426)),m.position.y=.66*S+.08*d(M,.64,.78),m.scale.setScalar(S),g.forEach((T,E)=>T.rotation.z=(E?1:-1)*(.26+.19*Math.sin(M*43))),x.forEach((T,E)=>{const _=c(M,.37,.81),y=E*2.4;T.position.set(Math.cos(y)*_*1.5,.57+Math.sin(y)*_+_,.35),T.rotation.z=y+_*2,T.scale.setScalar(Math.sin(Math.PI*_))})}}}const rh={...Fl,court:F("Court • King behind bars"),throne:F("Throne • Air taxi"),emotions:F("Expressions • Six moods"),move:F("Pawn • First step"),jump:F("Knight • The leap")};function sv(i,e){const t=i.captureStream(30),n=e.recording();n?.stream.getAudioTracks().forEach(r=>t.addTrack(r));const s=()=>{n?.close(),t.getTracks().forEach(r=>r.stop())};try{const r=["video/mp4;codecs=avc1.42001f,mp4a.40.2","video/webm;codecs=vp8,opus","video/webm","video/mp4"].find(c=>MediaRecorder.isTypeSupported(c));if(!r)throw Error("format");const o=new MediaRecorder(t,{mimeType:r,videoBitsPerSecond:6e6}),a=[],l=new Promise(c=>{o.ondataavailable=d=>{d.data.size&&a.push(d.data)},o.onerror=()=>c(void 0),o.onstop=()=>c(a.length?new Blob(a,{type:r}):void 0)});return o.start(),async()=>{try{return o.state!=="inactive"&&o.stop(),await l}finally{s()}}}catch(r){throw s(),r}}function rv(i,e,t){const n=document.getElementById("menu"),s=document.querySelector(".shell"),r=document.createElement("aside");r.className="panel cinema hidden",r.innerHTML=`
    <header class="panel-heading">
      <h2>${bt("film")}${F("Cinema")}</h2>
      <button class="tool" data-snapshot title="${F("Save frame as PNG")}" aria-label="${F("Save frame as PNG")}">${bt("camera")}</button>
      <button class="tool" aria-label="${F("Sound")}" title="${F("Sound")}" id="film-audio"></button>
    </header>
    <div class="reel">
      <label>${F("Scene")}<select id="show">${Object.entries(rh).map(([T,E])=>`<option value="${T}">${E}</option>`).join("")}</select></label>
      <label>${F("Color")}<select id="cast"><option value="w">${F("White")}</option><option value="b">${F("Black")}</option></select></label>
      <label>${F("Captured piece")}<select id="role"><option value="q">${F("Queen")}</option><option value="n">${F("Knight")}</option><option value="p">${F("Pawn")}</option><option value="r">${F("Rook")}</option><option value="b">${F("Bishop")}</option></select></label>
    </div>
    <div class="film-actions">
      <button class="primary" id="watch">${bt("play")}${F("Watch")}</button>
      <button id="record">${bt("record")}${F("Record")}</button>

    </div>
    <div class="film-note" role="status"></div>
    <a hidden id="download">${F("Save video")}</a>
    <button id="leave">${bt("back")}${F("Back to menu")}</button>`,s.append(r);const o=T=>r.querySelector("#"+T),a=o("show"),l=o("cast"),c=o("role"),d=o("watch"),f=o("record"),u=r.querySelector(".film-note"),h=o("download"),p=typeof MediaRecorder<"u"&&typeof i.canvas.captureStream=="function",v=o("film-audio");let m=!1;const g=()=>[a.value,l.value,c.value];function x(){const T=["pistol","court","throne"].includes(a.value),E=!(a.value in Fl)&&a.value!=="emotions";c.parentElement.firstChild.textContent=a.value==="emotions"?F("Character"):F("Captured piece"),T&&(l.value=["throne","pistol"].includes(a.value)?"b":"w"),l.disabled=T||m,c.disabled=E||m,c.parentElement.hidden=E,l.parentElement.hidden=T,v.innerHTML=ma(e.enabled),v.setAttribute("aria-pressed",String(e.enabled)),f.disabled=!p||m,p||(u.textContent=F("This browser only supports playback."))}function M(){x(),d.innerHTML=bt("play")+F("Watch"),i.setPlayerColor(l.value),i.preview(...g(),!1)}async function S(T){if(m)return;m=!0;const E=r.querySelectorAll("button,select");E.forEach(y=>y.disabled=T||!y.hasAttribute("data-snapshot"));let _;try{e.unlock(),u.textContent=F(T?"Recording…":"Playing…"),r.classList.toggle("recording",T);let y;if(T){const{exportFilm:P}=await Yu(async()=>{const{exportFilm:R}=await import("./Export-CrMZeJSw.js");return{exportFilm:R}},[],import.meta.url);y=await P(i,e,()=>i.preview(...g()),R=>{u.textContent=F("Encoding MP4 ·")+" "+R+" "+F("frames")}).catch(R=>{console.warn(F("Frame export unavailable"),R)}),y?_=async()=>y:(u.textContent=F("Recording in real time…"),_=sv(i.canvas,e))}y||await i.preview(...g()),d.innerHTML=bt("repeat")+F("Replay"),u.textContent=F("Playback finished."),T&&await new Promise(P=>setTimeout(P,370))}catch{u.textContent=F(T?"Recording failed. Try Chromium.":"Could not play this scene.")}finally{if(_){const y=await _().catch(()=>{});if(y){h.href&&URL.revokeObjectURL(h.href);const P=y.type.includes("mp4")?"mp4":"webm";h.href=URL.createObjectURL(y),h.download="funny-chess-"+a.value+"-"+Date.now()+"."+P,h.textContent=F("Download")+" "+P.toUpperCase()+" · "+(y.size/1048576).toFixed(1)+" "+F("MB"),h.hidden=!1,u.textContent=F("Recording ready.")+" "+rh[a.value]}else u.textContent=F("The browser returned no video.")}m=!1,r.classList.remove("recording"),E.forEach(y=>y.disabled=!1),x()}}for(const T of[a,l,c])T.onchange=M;d.onclick=()=>{S(!1)},f.onclick=()=>{S(!0)},v.onclick=()=>{document.getElementById("sound").click(),x()},o("leave").onclick=()=>{m||(i.cinema=!1,r.classList.add("hidden"),s.classList.remove("screening"),t(),n.classList.remove("hidden"),document.getElementById("cinema").focus())},document.getElementById("cinema").onclick=()=>{i.cinema=!0,n.classList.add("hidden"),s.classList.add("screening"),r.classList.remove("hidden"),M(),a.focus()}}function ov(i,e,t){const n=i.moves.length%2?"b":"w",s=i.start!==null&&e===n?Math.max(0,t-i.start):0;return Math.max(0,i.clock[e]-s)}const Us="quiet-peak-seat:",Wr=Us+"recent",ol=i=>location.origin+location.pathname+"?room="+i+(Ei?"&tg=1":""),na=i=>Ei?Sh(i):ol(i),av={4001:F("This game is open in another tab."),4003:F("Both seats are taken."),4004:F("This room is missing or has expired.")};class lv{constructor(e,t,n){this.update=e,this.render=t,this.notify=n;const s=document.getElementById("resume-room");try{const m=localStorage.getItem(Wr);m&&localStorage.getItem(Us+m)&&(s.hidden=!1,s.onclick=()=>location.assign(ol(m)))}catch{}const r=document.getElementById("lobby"),o=document.getElementById("lobby-title"),a=document.getElementById("lobby-note"),l=document.querySelector("#invite"),c=document.getElementById("join-room"),d=document.getElementById("copy-invite"),f=document.getElementById("share-telegram");f.onclick=()=>zu(this.id);const u=(m,g)=>{r.classList.remove("hidden"),o.textContent=m,a.textContent=g,c.hidden=d.hidden=l.hidden=f.hidden=!0};this.error=m=>u(F("Room unavailable"),m),this.wait=()=>{u(F("Invite a friend"),F("Send the link. The game starts when your friend joins. The room expires 24 hours after the last move.")),l.hidden=d.hidden=!1,l.value=na(this.id),f.hidden=!Ei&&location.hostname!=="funny-chess.pp.ua"};const h=()=>{this.active=!0,localStorage.setItem(Us+this.id,this.key),history.replaceState(null,"",ol(this.id)),document.getElementById("menu").classList.add("hidden"),u(F("Connecting…"),F("Waiting for the server.")),this.connect()};document.getElementById("create-room").onclick=async()=>{u(F("Creating room…"),F("Preparing your invite link."));try{const m=document.querySelector("#color").value,g=m==="random"?Math.random()<.5?"w":"b":m;this.key=crypto.randomUUID();const x=document.querySelector("#minutes").value,M=await fetch("/api/rooms",{method:"POST",headers:{"X-Color":g,"X-Minutes":x,"X-Seat":this.key},signal:AbortSignal.timeout(12e3)});if(M.status===429){this.error(F("Too many rooms. Try again in a minute."));return}if(!M.ok)throw Error();this.id=(await M.json()).id,h()}catch{this.error(F("Could not create a room. Check your connection and allow browser storage."))}},document.getElementById("leave-room").onclick=()=>this.leave();const p=async()=>{try{await navigator.clipboard.writeText(na(this.id)),r.classList.contains("hidden")?this.notify(F("Link copied")):a.textContent=F("Copied! Send the link to your friend and keep this tab open.")}catch{l.hidden||r.classList.contains("hidden")?window.prompt(F("Room link"),na(this.id)):(l.select(),a.textContent=F("Copy the selected link."))}};d.onclick=p,document.getElementById("room-link").onclick=p;const v=hl;if(v){if(!/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(v)){this.error(F("Check the room link."));return}this.id=v;try{const m=localStorage.getItem(Us+v);m?(this.key=m,h()):(u(F("You’re invited"),F("Your seat will be saved in this browser. No sign-up required.")),c.hidden=!1,c.onclick=()=>{try{this.key=crypto.randomUUID(),h()}catch{this.error(F("Allow browser storage."))}})}catch{this.error(F("Allow browser storage."))}}}update;render;notify;socket;ping;lastSeen=0;retries=0;id="";key="";syncedAt=0;active=!1;online=!1;state;error;wait;queue=Promise.resolve();connect(){const e=new URL("/api/rooms/"+this.id,location.origin);e.protocol=location.protocol==="https:"?"wss:":"ws:";const t=this.socket=new WebSocket(e,this.key);this.lastSeen=Date.now();const n=()=>{this.online=!1,this.render(),t.close()};window.addEventListener("offline",n),this.ping=window.setInterval(()=>{Date.now()-this.lastSeen>45e3?t.close():t.readyState===WebSocket.OPEN&&t.send("ping")},2e4),t.onmessage=s=>{if(this.lastSeen=Date.now(),s.data==="pong")return;if(s.data==="invalid"){this.notify(F("Move rejected. Updating position…")),t.close();return}this.retries=0;const r=JSON.parse(s.data),o=performance.now();this.queue=this.queue.then(async()=>{if(!(this.socket!==t||t.readyState!==WebSocket.OPEN)){this.online=!0,this.state=r,this.syncedAt=o;try{localStorage.setItem(Wr,this.id)}catch{}r.ready?document.getElementById("lobby").classList.add("hidden"):this.wait(),await this.update(r)}}).catch(()=>this.error(F("Could not restore the position. Reload the page.")))},t.onclose=s=>{if(window.removeEventListener("offline",n),clearInterval(this.ping),s.code===4004||s.code===4003)try{localStorage.getItem(Wr)===this.id&&localStorage.removeItem(Wr),localStorage.removeItem(Us+this.id)}catch{}this.online=!1,this.render(),!document.getElementById("lobby").classList.contains("hidden")&&!this.state?.ready&&this.error(F("Restoring connection…"));const r=av[s.code];if(r){this.error(r);return}if(!this.state&&this.retries>=3){this.error(F("Server unavailable. Try reloading the page."));return}window.setTimeout(()=>this.connect(),Math.min(8e3,700*2**this.retries++))}}left(e){const t=this.state;return t?ov(t,e,t.now+performance.now()-this.syncedAt):0}send(e,t){return!this.online||!this.state?.ready||this.socket?.readyState!==WebSocket.OPEN?!1:(this.socket.send(JSON.stringify({round:this.state.round,ply:this.state.moves.length,uci:e,action:t})),!0)}leave(){location.replace(location.pathname+(Ei?"?tg=1":""))}}function cv(i){return i!==null?{comment:i,variations:[]}:{variations:[]}}function hv(i,e,t,n,s){const r={move:i,variations:s};return e&&(r.suffix=e),t&&(r.nag=t),n!==null&&(r.comment=n),r}function uv(...i){const[e,...t]=i;let n=e;for(const s of t)s!==null&&(n.variations=[s,...s.variations],s.variations=[],n=s);return e}function dv(i,e){if(e.marker&&e.marker.comment){let t=e.root;for(;;){const n=t.variations[0];if(!n){t.comment=e.marker.comment;break}t=n}}return{headers:i,root:e.root,result:(e.marker&&e.marker.result)??void 0}}function fv(i,e){function t(){this.constructor=i}t.prototype=e.prototype,i.prototype=new t}function Ss(i,e,t,n){var s=Error.call(this,i);return Object.setPrototypeOf&&Object.setPrototypeOf(s,Ss.prototype),s.expected=e,s.found=t,s.location=n,s.name="SyntaxError",s}fv(Ss,Error);function ia(i,e,t){return t=t||" ",i.length>e?i:(e-=i.length,t+=t.repeat(e),i+t.slice(0,e))}Ss.prototype.format=function(i){var e="Error: "+this.message;if(this.location){var t=null,n;for(n=0;n<i.length;n++)if(i[n].source===this.location.source){t=i[n].text.split(/\r\n|\n|\r/g);break}var s=this.location.start,r=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(s):s,o=this.location.source+":"+r.line+":"+r.column;if(t){var a=this.location.end,l=ia("",r.line.toString().length," "),c=t[s.line-1],d=s.line===a.line?a.column:c.length+1,f=d-s.column||1;e+=`
 --> `+o+`
`+l+` |
`+r.line+" | "+c+`
`+l+" | "+ia("",s.column-1," ")+ia("",f,"^")}else e+=`
 at `+o}return e};Ss.buildMessage=function(i,e){var t={literal:function(c){return'"'+s(c.text)+'"'},class:function(c){var d=c.parts.map(function(f){return Array.isArray(f)?r(f[0])+"-"+r(f[1]):r(f)});return"["+(c.inverted?"^":"")+d.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(c){return c.description}};function n(c){return c.charCodeAt(0).toString(16).toUpperCase()}function s(c){return c.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(d){return"\\x0"+n(d)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(d){return"\\x"+n(d)})}function r(c){return c.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(d){return"\\x0"+n(d)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(d){return"\\x"+n(d)})}function o(c){return t[c.type](c)}function a(c){var d=c.map(o),f,u;if(d.sort(),d.length>0){for(f=1,u=1;f<d.length;f++)d[f-1]!==d[f]&&(d[u]=d[f],u++);d.length=u}switch(d.length){case 1:return d[0];case 2:return d[0]+" or "+d[1];default:return d.slice(0,-1).join(", ")+", or "+d[d.length-1]}}function l(c){return c?'"'+s(c)+'"':"end of input"}return"Expected "+a(i)+" but "+l(e)+" found."};function pv(i,e){e=e!==void 0?e:{};var t={},n=e.grammarSource,s={pgn:Xi},r=Xi,o="[",a='"',l="]",c=".",d="O-O-O",f="O-O",u="0-0-0",h="0-0",p="$",v="{",m="}",g=";",x="(",M=")",S="1-0",T="0-1",E="1/2-1/2",_="*",y=/^[a-zA-Z]/,P=/^[^"]/,R=/^[0-9]/,D=/^[.]/,k=/^[a-zA-Z1-8\-=]/,N=/^[+#]/,L=/^[!?]/,W=/^[^}]/,Z=/^[^\r\n]/,q=/^[ \t\r\n]/,le=jt("tag pair"),Y=lt("[",!1),ne=lt('"',!1),ae=lt("]",!1),Ae=jt("tag name"),Be=Ot([["a","z"],["A","Z"]],!1,!1),j=jt("tag value"),be=Ot(['"'],!0,!1),Ce=jt("move number"),Fe=Ot([["0","9"]],!1,!1),we=lt(".",!1),ze=Ot(["."],!1,!1),yt=jt("standard algebraic notation"),He=lt("O-O-O",!1),Qe=lt("O-O",!1),st=lt("0-0-0",!1),oe=lt("0-0",!1),me=Ot([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),ge=Ot(["+","#"],!1,!1),Re=jt("suffix annotation"),ye=Ot(["!","?"],!1,!1),Ze=jt("NAG"),Ne=lt("$",!1),rt=jt("brace comment"),ot=lt("{",!1),ht=Ot(["}"],!0,!1),z=lt("}",!1),Lt=jt("rest of line comment"),nt=lt(";",!1),xt=Ot(["\r",`
`],!0,!1),Se=jt("variation"),At=lt("(",!1),Ge=lt(")",!1),We=jt("game termination marker"),C=lt("1-0",!1),b=lt("0-1",!1),X=lt("1/2-1/2",!1),ue=lt("*",!1),re=jt("whitespace"),pe=Ot([" ","	","\r",`
`],!1,!1),Me=function(A,O){return dv(A,O)},ee=function(A){return Object.fromEntries(A)},te=function(A,O){return[A,O]},ve=function(A,O){return{root:A,marker:O}},U=function(A,O){return uv(cv(A),...O.flat())},se=function(A,O,G,J,ie){return hv(A,O,G,J,ie)},Q=function(A){return A},xe=function(A){return A.replace(/[\r\n]+/g," ")},de=function(A){return A.trim()},_e=function(A){return A},Ue=function(A,O){return{result:A,comment:O}},V=e.peg$currPos|0,ce=[{line:1,column:1}],Pe=V,Ye=e.peg$maxFailExpected||[],$=e.peg$silentFails|0,ut;if(e.startRule){if(!(e.startRule in s))throw new Error(`Can't start parsing from rule "`+e.startRule+'".');r=s[e.startRule]}function lt(A,O){return{type:"literal",text:A,ignoreCase:O}}function Ot(A,O,G){return{type:"class",parts:A,inverted:O,ignoreCase:G}}function ar(){return{type:"end"}}function jt(A){return{type:"other",description:A}}function lr(A){var O=ce[A],G;if(O)return O;if(A>=ce.length)G=ce.length-1;else for(G=A;!ce[--G];);for(O=ce[G],O={line:O.line,column:O.column};G<A;)i.charCodeAt(G)===10?(O.line++,O.column=1):O.column++,G++;return ce[A]=O,O}function Es(A,O,G){var J=lr(A),ie=lr(O),fe={source:n,start:{offset:A,line:J.line,column:J.column},end:{offset:O,line:ie.line,column:ie.column}};return fe}function Oe(A){V<Pe||(V>Pe&&(Pe=V,Ye=[]),Ye.push(A))}function Zn(A,O,G){return new Ss(Ss.buildMessage(A,O),A,O,G)}function Xi(){var A,O,G;return A=V,O=cr(),G=ur(),A=Me(O,G),A}function cr(){var A,O,G;for(A=V,O=[],G=bs();G!==t;)O.push(G),G=bs();return G=H(),A=ee(O),A}function bs(){var A,O,G,J,ie,fe,Ve;return $++,A=V,H(),i.charCodeAt(V)===91?(O=o,V++):(O=t,$===0&&Oe(Y)),O!==t?(H(),G=qi(),G!==t?(H(),i.charCodeAt(V)===34?(J=a,V++):(J=t,$===0&&Oe(ne)),J!==t?(ie=hr(),i.charCodeAt(V)===34?(fe=a,V++):(fe=t,$===0&&Oe(ne)),fe!==t?(H(),i.charCodeAt(V)===93?(Ve=l,V++):(Ve=t,$===0&&Oe(ae)),Ve!==t?A=te(G,ie):(V=A,A=t)):(V=A,A=t)):(V=A,A=t)):(V=A,A=t)):(V=A,A=t),$--,A===t&&$===0&&Oe(le),A}function qi(){var A,O,G;if($++,A=V,O=[],G=i.charAt(V),y.test(G)?V++:(G=t,$===0&&Oe(Be)),G!==t)for(;G!==t;)O.push(G),G=i.charAt(V),y.test(G)?V++:(G=t,$===0&&Oe(Be));else O=t;return O!==t?A=i.substring(A,V):A=O,$--,A===t&&(O=t,$===0&&Oe(Ae)),A}function hr(){var A,O,G;for($++,A=V,O=[],G=i.charAt(V),P.test(G)?V++:(G=t,$===0&&Oe(be));G!==t;)O.push(G),G=i.charAt(V),P.test(G)?V++:(G=t,$===0&&Oe(be));return A=i.substring(A,V),$--,O=t,$===0&&Oe(j),A}function ur(){var A,O,G;return A=V,O=li(),H(),G=K(),G===t&&(G=null),H(),A=ve(O,G),A}function li(){var A,O,G,J;for(A=V,O=ws(),O===t&&(O=null),G=[],J=dr();J!==t;)G.push(J),J=dr();return A=U(O,G),A}function dr(){var A,O,G,J,ie,fe,Ve,je;if(A=V,H(),fr(),H(),O=pr(),O!==t){for(G=Eo(),G===t&&(G=null),J=[],ie=mr();ie!==t;)J.push(ie),ie=mr();for(ie=H(),fe=ws(),fe===t&&(fe=null),Ve=[],je=B();je!==t;)Ve.push(je),je=B();A=se(O,G,J,fe,Ve)}else V=A,A=t;return A}function fr(){var A,O,G,J,ie,fe;for($++,A=V,O=[],G=i.charAt(V),R.test(G)?V++:(G=t,$===0&&Oe(Fe));G!==t;)O.push(G),G=i.charAt(V),R.test(G)?V++:(G=t,$===0&&Oe(Fe));if(i.charCodeAt(V)===46?(G=c,V++):(G=t,$===0&&Oe(we)),G!==t){for(J=H(),ie=[],fe=i.charAt(V),D.test(fe)?V++:(fe=t,$===0&&Oe(ze));fe!==t;)ie.push(fe),fe=i.charAt(V),D.test(fe)?V++:(fe=t,$===0&&Oe(ze));O=[O,G,J,ie],A=O}else V=A,A=t;return $--,A===t&&(O=t,$===0&&Oe(Ce)),A}function pr(){var A,O,G,J,ie,fe;if($++,A=V,O=V,i.substr(V,5)===d?(G=d,V+=5):(G=t,$===0&&Oe(He)),G===t&&(i.substr(V,3)===f?(G=f,V+=3):(G=t,$===0&&Oe(Qe)),G===t&&(i.substr(V,5)===u?(G=u,V+=5):(G=t,$===0&&Oe(st)),G===t&&(i.substr(V,3)===h?(G=h,V+=3):(G=t,$===0&&Oe(oe)),G===t))))if(G=V,J=i.charAt(V),y.test(J)?V++:(J=t,$===0&&Oe(Be)),J!==t){if(ie=[],fe=i.charAt(V),k.test(fe)?V++:(fe=t,$===0&&Oe(me)),fe!==t)for(;fe!==t;)ie.push(fe),fe=i.charAt(V),k.test(fe)?V++:(fe=t,$===0&&Oe(me));else ie=t;ie!==t?(J=[J,ie],G=J):(V=G,G=t)}else V=G,G=t;return G!==t?(J=i.charAt(V),N.test(J)?V++:(J=t,$===0&&Oe(ge)),J===t&&(J=null),G=[G,J],O=G):(V=O,O=t),O!==t?A=i.substring(A,V):A=O,$--,A===t&&(O=t,$===0&&Oe(yt)),A}function Eo(){var A,O,G;for($++,A=V,O=[],G=i.charAt(V),L.test(G)?V++:(G=t,$===0&&Oe(ye));G!==t;)O.push(G),O.length>=2?G=t:(G=i.charAt(V),L.test(G)?V++:(G=t,$===0&&Oe(ye)));return O.length<1?(V=A,A=t):A=O,$--,A===t&&(O=t,$===0&&Oe(Re)),A}function mr(){var A,O,G,J,ie;if($++,A=V,H(),i.charCodeAt(V)===36?(O=p,V++):(O=t,$===0&&Oe(Ne)),O!==t){if(G=V,J=[],ie=i.charAt(V),R.test(ie)?V++:(ie=t,$===0&&Oe(Fe)),ie!==t)for(;ie!==t;)J.push(ie),ie=i.charAt(V),R.test(ie)?V++:(ie=t,$===0&&Oe(Fe));else J=t;J!==t?G=i.substring(G,V):G=J,G!==t?A=Q(G):(V=A,A=t)}else V=A,A=t;return $--,A===t&&$===0&&Oe(Ze),A}function ws(){var A;return A=gr(),A===t&&(A=w()),A}function gr(){var A,O,G,J,ie;if($++,A=V,i.charCodeAt(V)===123?(O=v,V++):(O=t,$===0&&Oe(ot)),O!==t){for(G=V,J=[],ie=i.charAt(V),W.test(ie)?V++:(ie=t,$===0&&Oe(ht));ie!==t;)J.push(ie),ie=i.charAt(V),W.test(ie)?V++:(ie=t,$===0&&Oe(ht));G=i.substring(G,V),i.charCodeAt(V)===125?(J=m,V++):(J=t,$===0&&Oe(z)),J!==t?A=xe(G):(V=A,A=t)}else V=A,A=t;return $--,A===t&&(O=t,$===0&&Oe(rt)),A}function w(){var A,O,G,J,ie;if($++,A=V,i.charCodeAt(V)===59?(O=g,V++):(O=t,$===0&&Oe(nt)),O!==t){for(G=V,J=[],ie=i.charAt(V),Z.test(ie)?V++:(ie=t,$===0&&Oe(xt));ie!==t;)J.push(ie),ie=i.charAt(V),Z.test(ie)?V++:(ie=t,$===0&&Oe(xt));G=i.substring(G,V),A=de(G)}else V=A,A=t;return $--,A===t&&(O=t,$===0&&Oe(Lt)),A}function B(){var A,O,G,J;return $++,A=V,H(),i.charCodeAt(V)===40?(O=x,V++):(O=t,$===0&&Oe(At)),O!==t?(G=li(),G!==t?(H(),i.charCodeAt(V)===41?(J=M,V++):(J=t,$===0&&Oe(Ge)),J!==t?A=_e(G):(V=A,A=t)):(V=A,A=t)):(V=A,A=t),$--,A===t&&$===0&&Oe(Se),A}function K(){var A,O,G;return $++,A=V,i.substr(V,3)===S?(O=S,V+=3):(O=t,$===0&&Oe(C)),O===t&&(i.substr(V,3)===T?(O=T,V+=3):(O=t,$===0&&Oe(b)),O===t&&(i.substr(V,7)===E?(O=E,V+=7):(O=t,$===0&&Oe(X)),O===t&&(i.charCodeAt(V)===42?(O=_,V++):(O=t,$===0&&Oe(ue))))),O!==t?(H(),G=ws(),G===t&&(G=null),A=Ue(O,G)):(V=A,A=t),$--,A===t&&(O=t,$===0&&Oe(We)),A}function H(){var A,O;for($++,A=[],O=i.charAt(V),q.test(O)?V++:(O=t,$===0&&Oe(pe));O!==t;)A.push(O),O=i.charAt(V),q.test(O)?V++:(O=t,$===0&&Oe(pe));return $--,O=t,$===0&&Oe(re),A}if(ut=r(),e.peg$library)return{peg$result:ut,peg$currPos:V,peg$FAILED:t,peg$maxFailExpected:Ye,peg$maxFailPos:Pe};if(ut!==t&&V===i.length)return ut;throw ut!==t&&V<i.length&&Oe(ar()),Zn(Ye,Pe<i.length?i.charAt(Pe):null,Pe<i.length?Es(Pe,Pe+1):Es(Pe,Pe))}const no=0xffffffffffffffffn;function sa(i,e){return(i<<e|i>>64n-e)&0xffffffffffffffffn}function oh(i,e){return i*e&no}function mv(i){return function(){let e=BigInt(i&no),t=BigInt(i>>64n&no);const n=oh(sa(oh(e,5n),7n),9n);return t^=e,e=(sa(e,24n)^t^t<<16n)&no,t=sa(t,37n),i=t<<64n|e,n}}const xo=mv(0xa187eb39cdcaed8f31c4b365b102e01en),gv=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>xo()))),_v=Array.from({length:8},()=>xo()),vv=Array.from({length:16},()=>xo()),ra=xo(),rn="w",Mn="b",Ft="p",al="n",io="b",Fs="r",vi="q",Bt="k",oa="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";class Xr{color;from;to;piece;captured;promotion;flags;san;lan;before;after;constructor(e,t){const{color:n,piece:s,from:r,to:o,flags:a,captured:l,promotion:c}=t,d=Wt(r),f=Wt(o);this.color=n,this.piece=s,this.from=d,this.to=f,this.san=e._moveToSan(t,e._moves({legal:!0})),this.lan=d+f,this.before=e.fen(),e._makeMove(t),this.after=e.fen(),e._undoMove(),this.flags="";for(const u in Ke)Ke[u]&a&&(this.flags+=Ni[u]);l&&(this.captured=l),c&&(this.promotion=c,this.lan+=c)}isCapture(){return this.flags.indexOf(Ni.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(Ni.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(Ni.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(Ni.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(Ni.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(Ni.BIG_PAWN)>-1}}const Kt=-1,Ni={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"},Ke={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},ll={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},xv={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},Sv={...ll,...xv},Xe={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},aa={b:[16,32,17,15],w:[-16,-32,-17,-15]},ah={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},Mv=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],yv=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],Ev={p:1,n:2,b:4,r:8,q:16,k:32},bv="pnbrqkPNBRQK",lh=[al,io,Fs,vi],wv=7,Tv=6,Av=1,Rv=0,qr={[Bt]:Ke.KSIDE_CASTLE,[vi]:Ke.QSIDE_CASTLE},mi={w:[{square:Xe.a1,flag:Ke.QSIDE_CASTLE},{square:Xe.h1,flag:Ke.KSIDE_CASTLE}],b:[{square:Xe.a8,flag:Ke.QSIDE_CASTLE},{square:Xe.h8,flag:Ke.KSIDE_CASTLE}]},Cv={b:Av,w:Tv},la="--";function ki(i){return i>>4}function er(i){return i&15}function Ru(i){return"0123456789".indexOf(i)!==-1}function Wt(i){const e=er(i),t=ki(i);return"abcdefgh".substring(e,e+1)+"87654321".substring(t,t+1)}function Ls(i){return i===rn?Mn:rn}function Pv(i){const e=i.split(/\s+/);if(e.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};const t=parseInt(e[5],10);if(isNaN(t)||t<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};const n=parseInt(e[4],10);if(isNaN(n)||n<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(e[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(e[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(e[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};const s=e[0].split("/");if(s.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let o=0;o<s.length;o++){let a=0,l=!1;for(let c=0;c<s[o].length;c++)if(Ru(s[o][c])){if(l)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};a+=parseInt(s[o][c],10),l=!0}else{if(!/^[prnbqkPRNBQK]$/.test(s[o][c]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};a+=1,l=!1}if(a!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(e[3][1]=="3"&&e[1]=="w"||e[3][1]=="6"&&e[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};const r=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(const{color:o,regex:a}of r){if(!a.test(e[0]))return{ok:!1,error:`Invalid FEN: missing ${o} king`};if((e[0].match(a)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${o} kings`}}return Array.from(s[0]+s[7]).some(o=>o.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function Lv(i,e){const t=i.from,n=i.to,s=i.piece;let r=0,o=0,a=0;for(let l=0,c=e.length;l<c;l++){const d=e[l].from,f=e[l].to,u=e[l].piece;s===u&&t!==d&&n===f&&(r++,ki(t)===ki(d)&&o++,er(t)===er(d)&&a++)}return r>0?o>0&&a>0?Wt(t):a>0?Wt(t).charAt(1):Wt(t).charAt(0):""}function gi(i,e,t,n,s,r=void 0,o=Ke.NORMAL){const a=ki(n);if(s===Ft&&(a===wv||a===Rv))for(let l=0;l<lh.length;l++){const c=lh[l];i.push({color:e,from:t,to:n,piece:s,captured:r,promotion:c,flags:o|Ke.PROMOTION})}else i.push({color:e,from:t,to:n,piece:s,captured:r,flags:o})}function ch(i){let e=i.charAt(0);return e>="a"&&e<="h"?i.match(/[a-h]\d.*[a-h]\d/)?void 0:Ft:(e=e.toLowerCase(),e==="o"?Bt:e)}function ca(i){return i.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}class Ol{_board=new Array(128);_turn=rn;_header={};_kings={w:Kt,b:Kt};_epSquare=-1;_halfMoves=0;_moveNumber=0;_history=[];_comments={};_castling={w:0,b:0};_hash=0n;_positionCount=new Map;constructor(e=oa,{skipValidation:t=!1}={}){this.load(e,{skipValidation:t})}clear({preserveHeaders:e=!1}={}){this._board=new Array(128),this._kings={w:Kt,b:Kt},this._turn=rn,this._castling={w:0,b:0},this._epSquare=Kt,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=e?this._header:{...Sv},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(e,{skipValidation:t=!1,preserveHeaders:n=!1}={}){let s=e.split(/\s+/);if(s.length>=2&&s.length<6){const a=["-","-","0","1"];e=s.concat(a.slice(-(6-s.length))).join(" ")}if(s=e.split(/\s+/),!t){const{ok:a,error:l}=Pv(e);if(!a)throw new Error(l)}const r=s[0];let o=0;this.clear({preserveHeaders:n});for(let a=0;a<r.length;a++){const l=r.charAt(a);if(l==="/")o+=8;else if(Ru(l))o+=parseInt(l,10);else{const c=l<"a"?rn:Mn;this._put({type:l.toLowerCase(),color:c},Wt(o)),o++}}this._turn=s[1],s[2].indexOf("K")>-1&&(this._castling.w|=Ke.KSIDE_CASTLE),s[2].indexOf("Q")>-1&&(this._castling.w|=Ke.QSIDE_CASTLE),s[2].indexOf("k")>-1&&(this._castling.b|=Ke.KSIDE_CASTLE),s[2].indexOf("q")>-1&&(this._castling.b|=Ke.QSIDE_CASTLE),this._epSquare=s[3]==="-"?Kt:Xe[s[3]],this._halfMoves=parseInt(s[4],10),this._moveNumber=parseInt(s[5],10),this._hash=this._computeHash(),this._updateSetup(e),this._incPositionCount()}fen({forceEnpassantSquare:e=!1}={}){let t=0,n="";for(let o=Xe.a8;o<=Xe.h1;o++){if(this._board[o]){t>0&&(n+=t,t=0);const{color:a,type:l}=this._board[o];n+=a===rn?l.toUpperCase():l.toLowerCase()}else t++;o+1&136&&(t>0&&(n+=t),o!==Xe.h1&&(n+="/"),t=0,o+=8)}let s="";this._castling[rn]&Ke.KSIDE_CASTLE&&(s+="K"),this._castling[rn]&Ke.QSIDE_CASTLE&&(s+="Q"),this._castling[Mn]&Ke.KSIDE_CASTLE&&(s+="k"),this._castling[Mn]&Ke.QSIDE_CASTLE&&(s+="q"),s=s||"-";let r="-";if(this._epSquare!==Kt)if(e)r=Wt(this._epSquare);else{const o=this._epSquare+(this._turn===rn?16:-16),a=[o+1,o-1];for(const l of a){if(l&136)continue;const c=this._turn;if(this._board[l]?.color===c&&this._board[l]?.type===Ft){this._makeMove({color:c,from:l,to:this._epSquare,piece:Ft,captured:Ft,flags:Ke.EP_CAPTURE});const d=!this._isKingAttacked(c);if(this._undoMove(),d){r=Wt(this._epSquare);break}}}}return[n,this._turn,s,r,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(e){if(!this._board[e])return 0n;const{color:t,type:n}=this._board[e],s={w:0,b:1}[t],r={p:0,n:1,b:2,r:3,q:4,k:5}[n];return gv[s][r][e]}_epKey(){return this._epSquare===Kt?0n:_v[this._epSquare&7]}_castlingKey(){const e=this._castling.w>>5|this._castling.b>>3;return vv[e]}_computeHash(){let e=0n;for(let t=Xe.a8;t<=Xe.h1;t++){if(t&136){t+=7;continue}this._board[t]&&(e^=this._pieceKey(t))}return e^=this._epKey(),e^=this._castlingKey(),this._turn==="b"&&(e^=ra),e}_updateSetup(e){this._history.length>0||(e!==oa?(this._header.SetUp="1",this._header.FEN=e):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(oa)}get(e){return this._board[Xe[e]]}findPiece(e){const t=[];for(let n=Xe.a8;n<=Xe.h1;n++){if(n&136){n+=7;continue}!this._board[n]||this._board[n]?.color!==e.color||this._board[n].color===e.color&&this._board[n].type===e.type&&t.push(Wt(n))}return t}put({type:e,color:t},n){return this._put({type:e,color:t},n)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(e,t){this._hash^=this._pieceKey(e),this._board[e]=t,this._hash^=this._pieceKey(e)}_put({type:e,color:t},n){if(bv.indexOf(e.toLowerCase())===-1||!(n in Xe))return!1;const s=Xe[n];if(e==Bt&&!(this._kings[t]==Kt||this._kings[t]==s))return!1;const r=this._board[s];return r&&r.type===Bt&&(this._kings[r.color]=Kt),this._set(s,{type:e,color:t}),e===Bt&&(this._kings[t]=s),!0}_clear(e){this._hash^=this._pieceKey(e),delete this._board[e]}remove(e){const t=this.get(e);return this._clear(Xe[e]),t&&t.type===Bt&&(this._kings[t.color]=Kt),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),t}_updateCastlingRights(){this._hash^=this._castlingKey();const e=this._board[Xe.e1]?.type===Bt&&this._board[Xe.e1]?.color===rn,t=this._board[Xe.e8]?.type===Bt&&this._board[Xe.e8]?.color===Mn;(!e||this._board[Xe.a1]?.type!==Fs||this._board[Xe.a1]?.color!==rn)&&(this._castling.w&=-65),(!e||this._board[Xe.h1]?.type!==Fs||this._board[Xe.h1]?.color!==rn)&&(this._castling.w&=-33),(!t||this._board[Xe.a8]?.type!==Fs||this._board[Xe.a8]?.color!==Mn)&&(this._castling.b&=-65),(!t||this._board[Xe.h8]?.type!==Fs||this._board[Xe.h8]?.color!==Mn)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===Kt)return;const e=this._epSquare+(this._turn===rn?-16:16),t=this._epSquare+(this._turn===rn?16:-16),n=[t+1,t-1];if(this._board[e]!==null||this._board[this._epSquare]!==null||this._board[t]?.color!==Ls(this._turn)||this._board[t]?.type!==Ft){this._hash^=this._epKey(),this._epSquare=Kt;return}const s=r=>!(r&136)&&this._board[r]?.color===this._turn&&this._board[r]?.type===Ft;n.some(s)||(this._hash^=this._epKey(),this._epSquare=Kt)}_attacked(e,t,n){const s=[];for(let r=Xe.a8;r<=Xe.h1;r++){if(r&136){r+=7;continue}if(this._board[r]===void 0||this._board[r].color!==e)continue;const o=this._board[r],a=r-t;if(a===0)continue;const l=a+119;if(Mv[l]&Ev[o.type]){if(o.type===Ft){if(a>0&&o.color===rn||a<=0&&o.color===Mn)if(n)s.push(Wt(r));else return!0;continue}if(o.type==="n"||o.type==="k")if(n){s.push(Wt(r));continue}else return!0;const c=yv[l];let d=r+c,f=!1;for(;d!==t;){if(this._board[d]!=null){f=!0;break}d+=c}if(!f)if(n){s.push(Wt(r));continue}else return!0}}return n?s:!1}attackers(e,t){return t?this._attacked(t,Xe[e],!0):this._attacked(this._turn,Xe[e],!0)}_isKingAttacked(e){const t=this._kings[e];return t===-1?!1:this._attacked(Ls(e),t)}hash(){return this._hash.toString(16)}isAttacked(e,t){return this._attacked(t,Xe[e])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){const e={b:0,n:0,r:0,q:0,k:0,p:0},t=[];let n=0,s=0;for(let r=Xe.a8;r<=Xe.h1;r++){if(s=(s+1)%2,r&136){r+=7;continue}const o=this._board[r];o&&(e[o.type]=o.type in e?e[o.type]+1:1,o.type===io&&t.push(s),n++)}if(n===2)return!0;if(n===3&&(e[io]===1||e[al]===1))return!0;if(n===e[io]+2){let r=0;const o=t.length;for(let a=0;a<o;a++)r+=t[a];if(r===0||r===o)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:e=!1,square:t=void 0,piece:n=void 0}={}){const s=this._moves({square:t,piece:n});return e?s.map(r=>new Xr(this,r)):s.map(r=>this._moveToSan(r,s))}_moves({legal:e=!0,piece:t=void 0,square:n=void 0}={}){const s=n?n.toLowerCase():void 0,r=t?.toLowerCase(),o=[],a=this._turn,l=Ls(a);let c=Xe.a8,d=Xe.h1,f=!1;if(s)if(s in Xe)c=d=Xe[s],f=!0;else return[];for(let h=c;h<=d;h++){if(h&136){h+=7;continue}if(!this._board[h]||this._board[h].color===l)continue;const{type:p}=this._board[h];let v;if(p===Ft){if(r&&r!==p)continue;v=h+aa[a][0],this._board[v]||(gi(o,a,h,v,Ft),v=h+aa[a][1],Cv[a]===ki(h)&&!this._board[v]&&gi(o,a,h,v,Ft,void 0,Ke.BIG_PAWN));for(let m=2;m<4;m++)v=h+aa[a][m],!(v&136)&&(this._board[v]?.color===l?gi(o,a,h,v,Ft,this._board[v].type,Ke.CAPTURE):v===this._epSquare&&gi(o,a,h,v,Ft,Ft,Ke.EP_CAPTURE))}else{if(r&&r!==p)continue;for(let m=0,g=ah[p].length;m<g;m++){const x=ah[p][m];for(v=h;v+=x,!(v&136);){if(!this._board[v])gi(o,a,h,v,p);else{if(this._board[v].color===a)break;gi(o,a,h,v,p,this._board[v].type,Ke.CAPTURE);break}if(p===al||p===Bt)break}}}}if((r===void 0||r===Bt)&&(!f||d===this._kings[a])){if(this._castling[a]&Ke.KSIDE_CASTLE){const h=this._kings[a],p=h+2;!this._board[h+1]&&!this._board[p]&&!this._attacked(l,this._kings[a])&&!this._attacked(l,h+1)&&!this._attacked(l,p)&&gi(o,a,this._kings[a],p,Bt,void 0,Ke.KSIDE_CASTLE)}if(this._castling[a]&Ke.QSIDE_CASTLE){const h=this._kings[a],p=h-2;!this._board[h-1]&&!this._board[h-2]&&!this._board[h-3]&&!this._attacked(l,this._kings[a])&&!this._attacked(l,h-1)&&!this._attacked(l,p)&&gi(o,a,this._kings[a],p,Bt,void 0,Ke.QSIDE_CASTLE)}}if(!e||this._kings[a]===-1)return o;const u=[];for(let h=0,p=o.length;h<p;h++)this._makeMove(o[h]),this._isKingAttacked(a)||u.push(o[h]),this._undoMove();return u}move(e,{strict:t=!1}={}){let n=null;if(typeof e=="string")n=this._moveFromSan(e,t);else if(e===null)n=this._moveFromSan(la,t);else if(typeof e=="object"){const r=this._moves();for(let o=0,a=r.length;o<a;o++)if(e.from===Wt(r[o].from)&&e.to===Wt(r[o].to)&&(!("promotion"in r[o])||e.promotion===r[o].promotion)){n=r[o];break}}if(!n)throw typeof e=="string"?new Error(`Invalid move: ${e}`):new Error(`Invalid move: ${JSON.stringify(e)}`);if(this.isCheck()&&n.flags&Ke.NULL_MOVE)throw new Error("Null move not allowed when in check");const s=new Xr(this,n);return this._makeMove(n),this._incPositionCount(),s}_push(e){this._history.push({move:e,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(e,t){this._hash^=this._pieceKey(e),this._board[t]=this._board[e],delete this._board[e],this._hash^=this._pieceKey(t)}_makeMove(e){const t=this._turn,n=Ls(t);if(this._push(e),e.flags&Ke.NULL_MOVE){t===Mn&&this._moveNumber++,this._halfMoves++,this._turn=n,this._epSquare=Kt;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),e.captured&&(this._hash^=this._pieceKey(e.to)),this._movePiece(e.from,e.to),e.flags&Ke.EP_CAPTURE&&(this._turn===Mn?this._clear(e.to-16):this._clear(e.to+16)),e.promotion&&(this._clear(e.to),this._set(e.to,{type:e.promotion,color:t})),this._board[e.to].type===Bt){if(this._kings[t]=e.to,e.flags&Ke.KSIDE_CASTLE){const s=e.to-1,r=e.to+1;this._movePiece(r,s)}else if(e.flags&Ke.QSIDE_CASTLE){const s=e.to+1,r=e.to-2;this._movePiece(r,s)}this._castling[t]=0}if(this._castling[t]){for(let s=0,r=mi[t].length;s<r;s++)if(e.from===mi[t][s].square&&this._castling[t]&mi[t][s].flag){this._castling[t]^=mi[t][s].flag;break}}if(this._castling[n]){for(let s=0,r=mi[n].length;s<r;s++)if(e.to===mi[n][s].square&&this._castling[n]&mi[n][s].flag){this._castling[n]^=mi[n][s].flag;break}}if(this._hash^=this._castlingKey(),e.flags&Ke.BIG_PAWN){let s;t===Mn?s=e.to-16:s=e.to+16,!(e.to-1&136)&&this._board[e.to-1]?.type===Ft&&this._board[e.to-1]?.color===n||!(e.to+1&136)&&this._board[e.to+1]?.type===Ft&&this._board[e.to+1]?.color===n?(this._epSquare=s,this._hash^=this._epKey()):this._epSquare=Kt}else this._epSquare=Kt;e.piece===Ft?this._halfMoves=0:e.flags&(Ke.CAPTURE|Ke.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,t===Mn&&this._moveNumber++,this._turn=n,this._hash^=ra}undo(){const e=this._hash,t=this._undoMove();if(t){const n=new Xr(this,t);return this._decPositionCount(e),n}return null}_undoMove(){const e=this._history.pop();if(e===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();const t=e.move;this._kings=e.kings,this._turn=e.turn,this._castling=e.castling,this._epSquare=e.epSquare,this._halfMoves=e.halfMoves,this._moveNumber=e.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=ra;const n=this._turn,s=Ls(n);if(t.flags&Ke.NULL_MOVE)return t;if(this._movePiece(t.to,t.from),t.piece&&(this._clear(t.from),this._set(t.from,{type:t.piece,color:n})),t.captured)if(t.flags&Ke.EP_CAPTURE){let r;n===Mn?r=t.to-16:r=t.to+16,this._set(r,{type:Ft,color:s})}else this._set(t.to,{type:t.captured,color:s});if(t.flags&(Ke.KSIDE_CASTLE|Ke.QSIDE_CASTLE)){let r,o;t.flags&Ke.KSIDE_CASTLE?(r=t.to+1,o=t.to-1):(r=t.to-2,o=t.to+1),this._movePiece(o,r)}return t}pgn({newline:e=`
`,maxWidth:t=0}={}){const n=[];let s=!1;for(const u in this._header)this._header[u]&&n.push(`[${u} "${this._header[u]}"]`+e),s=!0;s&&this._history.length&&n.push(e);const r=u=>{const h=this._comments[this.fen()];if(typeof h<"u"){const p=u.length>0?" ":"";u=`${u}${p}{${h}}`}return u},o=[];for(;this._history.length>0;)o.push(this._undoMove());const a=[];let l="";for(o.length===0&&a.push(r(""));o.length>0;){l=r(l);const u=o.pop();if(!u)break;if(!this._history.length&&u.color==="b"){const h=`${this._moveNumber}. ...`;l=l?`${l} ${h}`:h}else u.color==="w"&&(l.length&&a.push(l),l=this._moveNumber+".");l=l+" "+this._moveToSan(u,this._moves({legal:!0})),this._makeMove(u)}if(l.length&&a.push(r(l)),a.push(this._header.Result||"*"),t===0)return n.join("")+a.join(" ");const c=function(){return n.length>0&&n[n.length-1]===" "?(n.pop(),!0):!1},d=function(u,h){for(const p of h.split(" "))if(p){if(u+p.length>t){for(;c();)u--;n.push(e),u=0}n.push(p),u+=p.length,n.push(" "),u++}return c()&&u--,u};let f=0;for(let u=0;u<a.length;u++){if(f+a[u].length>t&&a[u].includes("{")){f=d(f,a[u]);continue}f+a[u].length>t&&u!==0?(n[n.length-1]===" "&&n.pop(),n.push(e),f=0):u!==0&&(n.push(" "),f++),n.push(a[u]),f+=a[u].length}return n.join("")}header(...e){for(let t=0;t<e.length;t+=2)typeof e[t]=="string"&&typeof e[t+1]=="string"&&(this._header[e[t]]=e[t+1]);return this._header}setHeader(e,t){return this._header[e]=t??ll[e]??null,this.getHeaders()}removeHeader(e){return e in this._header?(this._header[e]=ll[e]||null,!0):!1}getHeaders(){const e={};for(const[t,n]of Object.entries(this._header))n!==null&&(e[t]=n);return e}loadPgn(e,{strict:t=!1,newlineChar:n=`\r?
`}={}){n!==`\r?
`&&(e=e.replace(new RegExp(n,"g"),`
`));const s=pv(e);this.reset();const r=s.headers;let o="";for(const c in r)c.toLowerCase()==="fen"&&(o=r[c]),this.header(c,r[c]);if(!t)o&&this.load(o,{preserveHeaders:!0});else if(r.SetUp==="1"){if(!("FEN"in r))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(r.FEN,{preserveHeaders:!0})}let a=s.root;for(;a;){if(a.move){const c=this._moveFromSan(a.move,t);if(c==null)throw new Error(`Invalid move in PGN: ${a.move}`);this._makeMove(c),this._incPositionCount()}a.comment!==void 0&&(this._comments[this.fen()]=a.comment),a=a.variations[0]}const l=s.result;l&&Object.keys(this._header).length&&this._header.Result!==l&&this.setHeader("Result",l)}_moveToSan(e,t){let n="";if(e.flags&Ke.KSIDE_CASTLE)n="O-O";else if(e.flags&Ke.QSIDE_CASTLE)n="O-O-O";else{if(e.flags&Ke.NULL_MOVE)return la;if(e.piece!==Ft){const s=Lv(e,t);n+=e.piece.toUpperCase()+s}e.flags&(Ke.CAPTURE|Ke.EP_CAPTURE)&&(e.piece===Ft&&(n+=Wt(e.from)[0]),n+="x"),n+=Wt(e.to),e.promotion&&(n+="="+e.promotion.toUpperCase())}return this._makeMove(e),this.isCheck()&&(this.isCheckmate()?n+="#":n+="+"),this._undoMove(),n}_moveFromSan(e,t=!1){let n=ca(e);if(t||(n==="0-0"?n="O-O":n==="0-0-0"&&(n="O-O-O")),n==la)return{color:this._turn,from:0,to:0,piece:"k",flags:Ke.NULL_MOVE};let s=ch(n),r=this._moves({legal:!0,piece:s});for(let u=0,h=r.length;u<h;u++)if(n===ca(this._moveToSan(r[u],r)))return r[u];if(t)return null;let o,a,l,c,d,f=!1;if(a=n.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),a?(o=a[1],l=a[2],c=a[3],d=a[4],l.length==1&&(f=!0)):(a=n.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),a&&(o=a[1],l=a[2],c=a[3],d=a[4],l.length==1&&(f=!0))),s=ch(n),r=this._moves({legal:!0,piece:o||s}),!c)return null;for(let u=0,h=r.length;u<h;u++)if(l){if((!o||o.toLowerCase()==r[u].piece)&&Xe[l]==r[u].from&&Xe[c]==r[u].to&&(!d||d.toLowerCase()==r[u].promotion))return r[u];if(f){const p=Wt(r[u].from);if((!o||o.toLowerCase()==r[u].piece)&&Xe[c]==r[u].to&&(l==p[0]||l==p[1])&&(!d||d.toLowerCase()==r[u].promotion))return r[u]}}else if(n===ca(this._moveToSan(r[u],r)).replace("x",""))return r[u];return null}ascii(){let e=`   +------------------------+
`;for(let t=Xe.a8;t<=Xe.h1;t++){if(er(t)===0&&(e+=" "+"87654321"[ki(t)]+" |"),this._board[t]){const n=this._board[t].type,r=this._board[t].color===rn?n.toUpperCase():n.toLowerCase();e+=" "+r+" "}else e+=" . ";t+1&136&&(e+=`|
`,t+=8)}return e+=`   +------------------------+
`,e+="     a  b  c  d  e  f  g  h",e}perft(e){const t=this._moves({legal:!1});let n=0;const s=this._turn;for(let r=0,o=t.length;r<o;r++)this._makeMove(t[r]),this._isKingAttacked(s)||(e-1>0?n+=this.perft(e-1):n++),this._undoMove();return n}setTurn(e){return this._turn==e?!1:(this.move("--"),!0)}turn(){return this._turn}board(){const e=[];let t=[];for(let n=Xe.a8;n<=Xe.h1;n++)this._board[n]==null?t.push(null):t.push({square:Wt(n),type:this._board[n].type,color:this._board[n].color}),n+1&136&&(e.push(t),t=[],n+=8);return e}squareColor(e){if(e in Xe){const t=Xe[e];return(ki(t)+er(t))%2===0?"light":"dark"}return null}history({verbose:e=!1}={}){const t=[],n=[];for(;this._history.length>0;)t.push(this._undoMove());for(;;){const s=t.pop();if(!s)break;e?n.push(new Xr(this,s)):n.push(this._moveToSan(s,this._moves())),this._makeMove(s)}return n}_getPositionCount(e){return this._positionCount.get(e)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(e){const t=this._positionCount.get(e)??0;t===1?this._positionCount.delete(e):this._positionCount.set(e,t-1)}_pruneComments(){const e=[],t={},n=s=>{s in this._comments&&(t[s]=this._comments[s])};for(;this._history.length>0;)e.push(this._undoMove());for(n(this.fen());;){const s=e.pop();if(!s)break;this._makeMove(s),n(this.fen())}this._comments=t}getComment(){return this._comments[this.fen()]}setComment(e){this._comments[this.fen()]=e.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){const e=this._comments[this.fen()];return delete this._comments[this.fen()],e}getComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>({fen:e,comment:this._comments[e]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>{const t=this._comments[e];return delete this._comments[e],{fen:e,comment:t}})}setCastlingRights(e,t){for(const s of[Bt,vi])t[s]!==void 0&&(t[s]?this._castling[e]|=qr[s]:this._castling[e]&=~qr[s]);this._updateCastlingRights();const n=this.getCastlingRights(e);return(t[Bt]===void 0||t[Bt]===n[Bt])&&(t[vi]===void 0||t[vi]===n[vi])}getCastlingRights(e){return{[Bt]:(this._castling[e]&qr[Bt])!==0,[vi]:(this._castling[e]&qr[vi])!==0}}moveNumber(){return this._moveNumber}}const ha="quiet-peak-game-v1";class kl{chess=new Ol;playerColor="w";difficulty="student";phase="human";theme="sunset";newGame(e,t){this.chess.reset(),this.playerColor=e,this.difficulty=t,this.phase=this.isHumanTurn()?"human":"engine",this.save()}isHumanTurn(){return this.chess.turn()===this.playerColor}legalMoves(e){return this.chess.moves(e?{square:e,verbose:!0}:{verbose:!0})}move(e,t,n){try{return this.chess.move({from:e,to:t,promotion:n})}catch{return null}}moveUci(e){return this.move(e.slice(0,2),e.slice(2,4),e[4])}needsPromotion(e,t){return this.legalMoves(e).some(n=>n.to===t&&!!n.promotion)}undoDecision(){const e=this.chess.history({verbose:!0});if(!e.length)return 0;let t=0;return e.at(-1)?.color!==this.playerColor&&(this.chess.undo(),t+=1),this.chess.history({verbose:!0}).at(-1)?.color===this.playerColor&&(this.chess.undo(),t+=1),this.phase=this.isHumanTurn()?"human":"engine",this.save(),t}result(){return this.chess.isCheckmate()?{title:this.chess.turn()!==this.playerColor?"Перемога":"Поразка",reason:"Мат"}:this.chess.isStalemate()?{title:"Нічия",reason:"Пат"}:this.chess.isInsufficientMaterial()?{title:"Нічия",reason:"Недостатньо матеріалу"}:this.chess.isThreefoldRepetition()?{title:"Нічия",reason:"Триразове повторення позиції"}:this.chess.isDrawByFiftyMoves()?{title:"Нічия",reason:"Правило 50 ходів"}:null}save(){const e={version:1,playerColor:this.playerColor,difficulty:this.difficulty,moves:this.chess.history({verbose:!0}).map(t=>`${t.from}${t.to}${t.promotion??""}`),theme:this.theme};try{localStorage.setItem(ha,JSON.stringify(e))}catch{}}static hasSave(){try{return!!localStorage.getItem(ha)}catch{return!1}}load(){try{const e=JSON.parse(localStorage.getItem(ha)??"");if(e.version!==1||!Array.isArray(e.moves))return!1;this.chess.reset();for(const t of e.moves)if(!this.moveUci(t))throw new Error("invalid saved move");return this.playerColor=e.playerColor,this.difficulty=e.difficulty,this.theme=e.theme??"sunset",this.phase=this.result()?"finished":this.isHumanTurn()?"human":"engine",!0}catch{return!1}}}function Dv(i){const e='700 62px "Inter Variable", sans-serif',t=document.fonts.load(e,"ABCDEFGH12345678");for(let n=0;n<4;n++){const s=document.createElement("canvas");s.width=2048,s.height=128;const r=s.getContext("2d"),o=r.createLinearGradient(0,0,0,128);for(const[u,h]of[[0,"#3b1b16"],[.11,"#aa6541"],[.42,"#79422a"],[.8,"#5d301e"],[1,"#371d17"]])o.addColorStop(u,h);r.fillStyle=o,r.fillRect(0,0,2048,128);for(let u=0;u<100;u++){r.strokeStyle=u%3?"#3a160d48":"#f4af6c33",r.lineWidth=.6+1.3*(u%5)/5,r.beginPath();for(let h=0;h<=2048;h+=4){const p=u*1.35+6*Math.sin(h*.006+n+u*.024)+2*Math.cos(h*.018+u*.07);r.lineTo(h,p)}r.stroke()}const a=new Jh(s);a.colorSpace=dn,a.anisotropy=4;const l=()=>{r.font=e,r.textAlign="center",r.textBaseline="middle",r.fillStyle="#ffe2a2";const u=["ABCDEFGH","12345678","HGFEDCBA","87654321"][n];for(let h=0;h<8;h++)r.fillText(u[h],1024+(h-3.5)*2048/9.25,65);a.needsUpdate=!0};t.then(l,l);const c=new $t;c.setAttribute("position",new at([-4.18,0,4.18,4.18,0,4.18,4.625,0,4.625,-4.625,0,4.625],3)),c.setAttribute("uv",new at([.048,1,.952,1,1,0,0,0],2)),c.setIndex([0,2,1,0,3,2]),c.computeVertexNormals();const d=Le(i,c,new on({map:a,roughness:.55}),0,-.008);d.rotation.y=n*Math.PI/2;const f=Le(i,ln([[-4.62,-.09],[4.62,-.09],[4.62,-.028],[4.57,0],[-4.57,0],[-4.62,-.028]],.04,.008),Xt(10049588));f.rotation.y=n*Math.PI/2,f.translateZ(4.62),f.position.y=-.018}}function Iv(i,e,t){const n=(N,L=0)=>new on({color:N,metalness:L,roughness:.48}),s=n(8406576),r=n(4728617),o=n(16760661,.28),a=n(5466494,.26),l=n(1186089),c=n(10039107),d=(N,L,W,Z)=>{const q=new St;return q.position.set(L,W,Z),N.add(q),q};function f(N,L,W,Z,q,le){const Y=new et(L,W);return Y.position.set(Z,q,le),Y.castShadow=Y.receiveShadow=!0,N.add(Y),Y}const u=(N,L,W,Z,q,le,Y,ne)=>f(N,new qt(le,Y,ne),L,W,Z,q),h=d(i,0,.37,0);u(h,r,0,-.14,0,4.9,.21,3.8),u(h,o,0,-.06,0,4.94,.035,3.84),u(h,s,0,-.02,0,4.98,.04,3.88),u(h,c,1,.008,.23,1.96,.016,3.28);for(const N of[.09,1.91])u(h,o,N,.019,.23,.028,.008,3.28);const p=d(h,-1.13,0,-.57);u(p,r,0,.36,0,1.94,.72,1.2),u(p,s,0,.37,.605,1.68,.46,.045),u(p,o,0,.7,0,2.06,.044,1.27),u(p,s,0,.77,0,2.1,.1,1.3);for(const N of[-.9,.9])u(p,o,N,.36,.61,.038,.64,.04);f(p,new Rn(.2),o,0,.37,.66).scale.z=.45,e.position.set(-.34,.82,-.08),e.rotation.y=.48,p.add(e);const v=f(p,new On(.24,.26,.09,12),r,.58,.865,.32);v.receiveShadow=!0;const m=d(p,-.1,1.115,.32);f(m,new an(.106),n(16772297),0,0,0),u(m,s,.33,0,0,.68,.078,.082),f(m,new On(.14,.14,.41,10),r,.68,0,0);for(const N of[-.13,.13])f(m,new On(.146,.146,.043,10),o,.68,N,0);const g=d(h,1,.016,.27);g.add(t);const x=d(t,0,.735,.155),M=new Fn({color:16774362}),S=[-1,1].map(N=>(f(x,new kn(.081,12,8),M,.082*N,0,0),f(x,new kn(.038,8,6),l,.082*N,0,.064))),T=new pu(16766618,3.2,3.5);T.position.set(-.38,1.56,1.45),g.add(T);const E=d(g,0,6.6,0);E.name="cage";for(const N of[-.75,.75]){for(const L of[-.75,.75]){u(E,a,N,.93,L,.087,1.86,.087);for(const W of[.12,1.76])u(E,o,N,W,L,.112,.12,.112)}for(const L of[.055,1.84])u(E,a,N,L,0,.11,.11,1.5),u(E,a,0,L,N,1.6,.11,.11);for(const L of[-.45,-.15,.15,.45])u(E,a,N,.93,L,.048,1.8,.048)}for(const N of[-.45,-.15,.15,.45])u(E,a,N,.93,-.75,.046,1.8,.046),u(E,a,N,1.84,0,.046,.054,1.5);const _=d(E,-.717,0,.81);_.name="gate";for(const N of[0,.28,.52,.92,1.17,1.43])u(_,a,N,.94,0,.046,1.65,.05);for(const N of[.15,1.74])u(_,a,.715,N,0,1.48,.078,.085);for(const N of[.32,1.53])f(_,new On(.064,.064,.19,8),o,0,N,0);const y=d(E,.66,.82,.92);y.name="lock";const P=f(y,new Ms(.098,.028,6,14),a,0,.115,0);u(y,o,0,0,0,.33,.28,.14),u(y,l,0,-.015,.075,.04,.092,.012),f(y,new kn(.044,8,6),l,0,.026,.076);const R=Array.from({length:16},(N,L)=>f(g,new Rn(.062),L%2?o:M,0,0,0)),D=Dt.smoothstep,k=(N,L,W)=>Math.sin(Math.PI*D(N,L,W));return N=>{m.rotation.z=.18+.88*D(N,.01,.15)-1.06*D(N,.15,.22)+.19*k(N,.22,.29),e.rotation.z=-.12*k(N,.14,.27);const L=Dt.clamp((N-.285)/.165,0,1),W=.148*k(N,.45,.515)+.042*k(N,.515,.55);E.visible=N>.285,E.position.y=6.6*(1-L*L)+W;const Z=D(N,.54,.675),q=D(N,.675,.73);t.position.z=.345*Z-.435*q+.09*D(N,.76,.84),t.position.y=.095*k(N,.22,.32)+.064*k(N,.56,.67)+.085*k(N,.685,.8),t.rotation.y=-.88+.9*D(N,.19,.33)+.22*k(N,.49,.59),t.rotation.x=-.19*k(N,.24,.45)+.18*k(N,.54,.68)-.28*k(N,.68,.8)+.24*D(N,.84,.96),t.rotation.z=.12*k(N,.45,.5)-.095*k(N,.5,.56),x.scale.y=1+.38*k(N,.28,.45)-.94*k(N,.435,.5)-.9*k(N,.705,.766)-.37*D(N,.86,.96),x.rotation.x=-t.rotation.x-.17;for(const le of S)le.position.y=.04*k(N,.24,.46)-.012*D(N,.8,.93),le.position.x=Math.sign(le.position.x)*.082+.032*k(N,.74,.92);_.rotation.y=-1.78*(1-D(N,.635,.72))-.085*k(N,.72,.765),y.visible=N>=.755,y.position.y=.82+.48*(1-D(N,.755,.825)),y.scale.setScalar(D(N,.755,.81)+.13*k(N,.81,.86)),P.position.y=.115+.1*(1-D(N,.82,.85)),y.rotation.z=.18*k(N,.85,.89)-.07*k(N,.89,.93),R.forEach((le,Y)=>{const ne=D(N,.45,.59),ae=Y*Math.PI/8,Ae=.78/Math.max(Math.abs(Math.cos(ae)),Math.abs(Math.sin(ae)))+.49*ne;le.position.set(Math.cos(ae)*Ae,.06+(.23+.09*(Y%3))*Math.sin(ne*Math.PI),Math.sin(ae)*Ae),le.scale.setScalar(Math.sin(Math.PI*ne)),le.visible=ne>0&&ne<1})}}function hh(i){const e=new St,t=new St;e.add(t);const n=1518416,s=3440081,r=16760907,o=15970432,a=1120293;function l(h,p,v,m,g,x){const M=new et(p,new on({color:v,flatShading:!0}));return M.position.set(m,g,x),M.castShadow=!0,h.add(M),M}function c(h,p,v,m,g,x,M,S){return l(h,new qt(v,m,g),p,x,M,S)}l(t,new On(.195,.17,.36,8),s,0,.49,0),l(t,new On(.182,.18,.07,8),a,0,.36,0),c(t,r,.085,.05,.03,0,.36,.176),c(t,n,.052,.21,.03,0,.53,.18),l(t,new Rn(.055),r,.103,.58,.161),l(t,new an(.218),o,0,.83,0),c(t,a,.355,.072,.062,0,.86,.161),c(t,a,.125,.027,.04,0,.764,.188),l(t,new On(.247,.197,.133,10),n,0,1.027,0),c(t,n,.36,.038,.21,0,.957,.15),l(t,new Rn(.053),r,0,1.03,.22);const d=l(t,new kn(.062,8,5),16777215,0,1.11,0),f=[-1,1].map(h=>{const p=new St,v=new St;return e.add(p),t.add(v),p.position.set(h*.09,.33,0),v.position.set(h*.2,.61,0),c(p,n,.124,.24,.14,0,-.119,0),c(p,a,.14,.095,.217,0,-.28,.032),c(v,s,.11,.235,.12,0,-.102,0),l(v,new an(.075),o,0,-.246,0),{leg:p,arm:v,side:h}});function u(h,p,v,m){t.position.y=.045*Math.abs(Math.sin(h))*p-.07*Math.sin(v*Math.PI),t.rotation.z=.065*Math.sin(h)*p,t.rotation.x=.16*p,d.material.emissive.setHex(i<0?2128639:16721221),d.material.emissiveIntensity=m*2,d.material.color.setHex(i<0?3308287:14891088);for(const{leg:g,arm:x,side:M}of f){const S=Math.sin(h)*M*p;g.rotation.x=S*.79;const T=M===-i?v:0;x.rotation.x=-S*.83*(1-T),x.rotation.z=M*(.14+T*1.52)}}return{root:e,pose:u,sign:i}}function uh(i){const e=document.createElement("canvas"),t=e.width=4096,n=e.height=1024,s=e.getContext("2d"),r=s.createLinearGradient(0,0,0,380);r.addColorStop(0,i?"#192847":"#779bb4"),r.addColorStop(.33,i?"#805f87":"#ffb688"),r.addColorStop(.56,i?"#bd8b95":"#ffdfb4"),r.addColorStop(1,i?"#566487":"#adbdcb"),s.fillStyle=r,s.fillRect(0,0,t,n);function o(c,...d){s.beginPath(),s.moveTo(d[0],d[1]);for(let f=2;f<d.length;f+=2)s.lineTo(d[f],d[f+1]);s.closePath(),s.fillStyle=c,s.fill()}(i?[["#976e89","#635879"],["#645779","#38466b"],["#425777","#203755"],["#29425a","#132941"]]:[["#e3ac98","#a48692"],["#c28f83","#766f86"],["#848597","#465e76"],["#536f78","#2b495c"]]).forEach(([c,d],f)=>{const u=26-4*f,h=t/u,p=365+f*92;for(let m=-2;m<=u+1;m++){const g=(m+u)%u,x=(m+.18*Math.sin(g*4.8))*h,M=179+f*90+58*Math.sin(g*2.7+f)+29*Math.cos(g*5.7),S=x+h*(.46+.22*Math.cos(g*3.71));o(d,x-h*.72,p,S,M,x+h*1.65,p),o(c,x-h*.72,p,S,M,x+h*.25,M+65,x+h*.43,M+88,x-h*.12,p),o(c,S,M,x+h*.9,M+(p-M)*.4,x+h*.61,M+43),f<2&&M<210&&o(i?"#c5a4b8":"#ffe5cf",S,M,S+h*.22,M+(p-M)*.2,S+4,M+19,S-10,M+35,S-8,M+21,S-h*.32,M+(p-M)*.27)}const v=s.createLinearGradient(0,p-112,0,p);v.addColorStop(0,"transparent"),v.addColorStop(1,i?"#526188":"#b0c1c9"),s.fillStyle=v,s.fillRect(0,p-112,t,n)});for(let c=-1;c<=257;c++){const d=(c+256)%256,f=c*16,u=560+57*Math.sin(d*Math.PI/16)+28*Math.cos(d*Math.PI/8),h=35+65*Math.pow(Math.sin(d*2.12),4);for(let p=0;p<3;p++){const v=u-h+p*h*.23,m=h*(.1+.043*p);o(i?"#112638":"#223e4b",f,v,f-m,v+h*.58,f+m,v+h*.58)}s.fillRect(f-8,u-3,16,n)}const l=new Jh(e);return l.wrapS=ro,l.colorSpace=dn,l}const dh={type:"change"},Bl={type:"start"},Cu={type:"end"},$r=new bl,fh=new Hn,Nv=Math.cos(70*Dt.DEG2RAD),kt=new I,fn=2*Math.PI,vt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ua=1e-6;class Uv extends lp{constructor(e,t=null){super(e,t),this.state=vt.NONE,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:yi.ROTATE,MIDDLE:yi.DOLLY,RIGHT:yi.PAN},this.touches={ONE:ls.ROTATE,TWO:ls.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new oi,this._lastTargetPosition=new I,this._quat=new oi().setFromUnitVectors(e.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Nc,this._sphericalDelta=new Nc,this._scale=1,this._panOffset=new I,this._rotateStart=new he,this._rotateEnd=new he,this._rotateDelta=new he,this._panStart=new he,this._panEnd=new he,this._panDelta=new he,this._dollyStart=new he,this._dollyEnd=new he,this._dollyDelta=new he,this._dollyDirection=new I,this._mouse=new he,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ov.bind(this),this._onPointerDown=Fv.bind(this),this._onPointerUp=kv.bind(this),this._onContextMenu=Xv.bind(this),this._onMouseWheel=Gv.bind(this),this._onKeyDown=Hv.bind(this),this._onTouchStart=Vv.bind(this),this._onTouchMove=Wv.bind(this),this._onMouseDown=Bv.bind(this),this._onMouseMove=zv.bind(this),this._interceptControlDown=qv.bind(this),this._interceptControlUp=$v.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=vt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(dh),this.update(),this.state=vt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;kt.copy(t).sub(this.target),kt.applyQuaternion(this._quat),this._spherical.setFromVector3(kt),this.autoRotate&&this.state===vt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=fn:n>Math.PI&&(n-=fn),s<-Math.PI?s+=fn:s>Math.PI&&(s-=fn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(kt.setFromSpherical(this._spherical),kt.applyQuaternion(this._quatInverse),t.copy(this.target).add(kt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=kt.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new I(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new I(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=kt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):($r.origin.copy(this.object.position),$r.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot($r.direction))<Nv?this.object.lookAt(this.target):(fh.setFromNormalAndCoplanarPoint(this.object.up,this.target),$r.intersectPlane(fh,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ua||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ua||this._lastTargetPosition.distanceToSquared(this.target)>ua?(this.dispatchEvent(dh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?fn/60*this.autoRotateSpeed*e:fn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){kt.setFromMatrixColumn(t,0),kt.multiplyScalar(-e),this._panOffset.add(kt)}_panUp(e,t){this.screenSpacePanning===!0?kt.setFromMatrixColumn(t,1):(kt.setFromMatrixColumn(t,0),kt.crossVectors(this.object.up,kt)),kt.multiplyScalar(e),this._panOffset.add(kt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;kt.copy(s).sub(this.target);let r=kt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(fn*this._rotateDelta.x/t.clientHeight),this._rotateUp(fn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(fn*this._rotateDelta.x/t.clientHeight),this._rotateUp(fn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new he,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Fv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Ov(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function kv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Cu),this.state=vt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Bv(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case yi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=vt.DOLLY;break;case yi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=vt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=vt.ROTATE}break;case yi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=vt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=vt.PAN}break;default:this.state=vt.NONE}this.state!==vt.NONE&&this.dispatchEvent(Bl)}function zv(i){switch(this.state){case vt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case vt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case vt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Gv(i){this.enabled===!1||this.enableZoom===!1||this.state!==vt.NONE||(i.preventDefault(),this.dispatchEvent(Bl),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Cu))}function Hv(i){this.enabled!==!1&&this._handleKeyDown(i)}function Vv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ls.ROTATE:if(this.enableRotate===!1){this.state=vt.NONE;break}this._handleTouchStartRotate(i),this.state=vt.TOUCH_ROTATE;break;case ls.PAN:if(this.enablePan===!1){this.state=vt.NONE;break}this._handleTouchStartPan(i),this.state=vt.TOUCH_PAN;break;default:this.state=vt.NONE}break;case 2:switch(this.touches.TWO){case ls.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=vt.TOUCH_DOLLY_PAN;break;case ls.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=vt.TOUCH_DOLLY_ROTATE;break;default:this.state=vt.NONE}break;default:this.state=vt.NONE}this.state!==vt.NONE&&this.dispatchEvent(Bl)}function Wv(i){switch(this._trackPointer(i),this.state){case vt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case vt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case vt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case vt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=vt.NONE}}function Xv(i){this.enabled!==!1&&i.preventDefault()}function qv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function $v(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Yv={p:[.267,.45],r:[.346,.72],n:[.325,.33],b:[.311,.78],q:[.36,.91],k:[.38,.99]};function ph(i,e){const t=new St,n=e==="w",s=Xt(n?16772035:3425892),r=Xt(n?13272887:9289181,.38),o=Xt(n?7419928:1318972),a=Xt(n?1540727:12015955,.2),[l,c]=Yv[i],d=[[0,0],[l*.91,0],[l,.04],[l,.093],[l*.86,.13],[l*.8,.151],[l*.76,.193],[l*.66,.206]],f=i==="r"?[[.21,.26],[.22,.55],[.29,.62],[.313,.69],[.313,.74],[.205,.74],[.205,.665],[0,.665]]:i==="n"?[[.214,.26],[.236,.29],[.21,c],[0,c]]:[[l*.54,.259],[l*.43,c*.71],[l*.48,c-.102],[l*.72,c-.044],[l*.74,c],[0,c]];Le(t,yn([...d,...f]),s),Le(t,yn([[l*1.004,.05],[l*1.008,.076],[l,.082]]),r);const u=i==="r"?.306:l*.75;if(Le(t,yn([[u*.93,c-.047],[u*1.03,c-.03],[u*1.03,c-.011],[u*.94,c+.002]]),r),i==="p")Le(t,pn([[.421,.106,.106,0],[.52,.194,.194,0],[.64,.211,.211,0],[.74,.167,.167,0],[.81,.086,.086,0],[.83,0,0,0]],14),s);else if(i==="r"){for(let h=0;h<6;h++){const p=new St;t.add(p),p.rotation.y=h*Math.PI/3,Le(p,ln([[-.103,0],[.103,0],[.092,.147],[.07,.171],[-.07,.171],[-.092,.147]],.106,.01),s,0,.735,.251),Le(p,ln([[-.025,0],[0,.035],[.025,0],[0,-.035]],.01,.003),r,0,.82,.318)}Le(t,yn([[.209,.233],[.219,.284],[.218,.324]]),o)}else if(i==="n"){const h=new St;t.add(h),Le(h,pn([[.28,.21,.205,0],[.4,.205,.226,-.025],[.57,.157,.18,-.086],[.72,.126,.159,-.075],[.85,.137,.164,-.045],[.98,.12,.143,0],[1.047,.062,.105,0],[1.06,0,0,0]],12),s);const p=Le(h,pn([[-.3,.105,.094,0],[-.263,.117,.11,0],[-.168,.097,.088,0],[.035,.152,.147,0],[.145,.144,.139,0],[.233,.086,.091,0],[.248,0,0,0]],12),s,0,.872,.13);p.rotation.x=-1.05;const v=Le(h,ln([[.03,1.017],[-.103,1.075],[-.21,1],[-.187,.977],[-.292,.882],[-.247,.87],[-.343,.748],[-.297,.73],[-.378,.567],[-.331,.56],[-.35,.405],[-.236,.452],[-.18,.74]],.091),o);v.rotation.y=-Math.PI/2;for(const m of[-1,1])Le(h,pn([[.989,.061,.079,0],[1.076,.054,.072,-.009],[1.199,0,0,.037]],7),s,m*.088),js(h,r,.013,[m*.116,1.026,-.058],[m*.159,.86,.089],[m*.101,.725,.342]),Le(h,new Rn(.034),a,m*.157,.847,.098),Le(h,new kn(.024,7,5),o,m*.065,.766,.422);Le(p,yn([[.116,-.246],[.116,-.207]],12),r)}else if(i==="b"){const h=Le(t,ln([[-.109,0],[-.182,.13],[-.139,.257],[-.012,.442],[.096,.311],[-.038,.141],[-.008,.113],[.128,.261],[.181,.14],[.109,0]],.174,.011),s,0,.766);h.rotation.y=.27,Le(t,new Rn(.054),r,0,1.235)}else if(i==="q"){Le(t,pn([[c-.04,.222,.222,0],[1.04,.264,.264,0],[1.12,.154,.154,0],[1.18,0,0,0]],16,.09),s);for(let h=0;h<8;h++){const p=new St;t.add(p),p.rotation.y=h*Math.PI/4;const v=Le(p,ln([[-.075,0],[.075,0],[.084,.15],[0,.305],[-.084,.15]],.038,.008),r,0,.908,.209);v.rotation.x=.37,Le(p,new an(.041),a,0,1.2,.322)}Le(t,new an(.094),r,0,1.23)}else Le(t,pn([[.946,.22,.22,0],[1.057,.267,.267,0],[1.135,.19,.19,0],[1.183,.08,.08,0],[1.2,0,0,0]],16,.08),s),Le(t,ln([[-.055,0],[.055,0],[.04,.13],[.15,.12],[.15,.214],[.04,.204],[.05,.306],[-.05,.306],[-.04,.204],[-.15,.214],[-.15,.12],[-.04,.13]],.083),r,0,1.163),Le(t,new Rn(.055),a,0,1.332,.058);return t.traverse(h=>{h instanceof et&&(h.castShadow=!0)}),t.scale.setScalar(.92),t}function mh(i,e){return Math.atan2(-i,-e)}function Kv(i,e,t){const n=e==="n",s=new St;s.name="face",i.add(s);const[r,o]={p:[.637,.186],n:[.927,.157],b:[.596,.148],q:[.714,.158],k:[.765,.164],r:[.51,.207]}[e];s.position.set(0,r,o);const a=new Fn({color:1445665}),l=new Fn({color:16775647}),c=[-1,1].map(h=>{const p=new St;s.add(p),p.position.x=h*(n?.122:.073),p.rotation.y=h*(n?1.06:.18),p.rotation.x=-.16,n&&p.scale.setScalar(.81);const v=Le(p,new kn(.072,10,7),l);v.scale.z=.72;const m=Le(p,new kn(.037,9,6),a,0,0,.043),g=Le(p,ln([[-.055,0],[.046,-.007],[.055,.009],[-.044,.023]],.009,.002),a,0,.092,.032);return{eye:v,iris:m,brow:g,s:h}}),d=new St;s.add(d),d.position.set(0,n?-.226:-.094,n?.237:.031);const f=Le(d,new Ms(.051,.012,5,12,Math.PI),a),u=Le(d,new Dl(.012,.036,10),a);return s.traverse(h=>{h instanceof et&&(h.castShadow=!1)}),(h,p)=>{const v=h+t*3.71,m=Math.pow(Math.max(0,Math.cos(v*1.72)),220),g=p==="check"||p==="shock",x=p==="happy"||p==="wink",M=g||p==="wonder"||p==="down";for(const{eye:S,iris:T,brow:E,s:_}of c){const y=p==="sleep"||p==="brace"||p==="wink"&&_===1,P=y?.09:Math.max(.09,(M?1.22:x?.65:1)-m);S.scale.y=P,T.scale.y=P,T.position.x=n?-_*.018:.014*Math.sin(v*2.35),T.position.y=y?0:p==="down"?-.023:M?.022:0,E.rotation.z=_*(g?-.47:p==="alert"||p==="brace"?.38:.05*Math.sin(v)),E.position.y=M?.115:y?.044:.09}f.visible=!M,f.rotation.z=p==="brace"||p==="sleep"?0:Math.PI,f.scale.y=x?.85:.29,u.visible=M,u.scale.setScalar(g?1:.64)}}const tr="abcdefgh";function da(i){const e=tr.indexOf(i[0]??""),t=Number(i[1]);if(e<0||t<1||t>8)throw new Error(`Некоректне поле: ${i}`);return{x:e-3.5,z:4.5-t}}function Zv(i,e){const t=Math.floor(i+4),n=8-Math.floor(e+4);return t<0||t>7||n<1||n>8?null:`${tr[t]}${n}`}function fa(i){const e=tr.indexOf(i[0]??""),t=Number(i[1]);return(e+t)%2===0}const Ui={light:13084539,dark:5402216,frame:4796457,brass:13473361,sky:8887980};class Jv{constructor(e,t){this.mount=e,this.audio=t,this.renderer=new nv({antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,innerWidth<700?1.5:2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Mh,this.renderer.outputColorSpace=dn,this.renderer.toneMapping=dl,this.renderer.toneMappingExposure=1.05,this.renderer.domElement.id="chess-canvas",this.renderer.domElement.tabIndex=0,this.renderer.domElement.setAttribute("aria-label",F("3D chessboard. Select a piece, then a destination square.")),e.append(this.renderer.domElement),this.controls=new Uv(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.enablePan=!1,this.controls.minDistance=9,this.controls.maxDistance=60,this.controls.minPolarAngle=.35,this.controls.maxPolarAngle=1.28,this.controls.mouseButtons.LEFT=yi.PAN,this.controls.mouseButtons.RIGHT=yi.ROTATE,this.camera.position.set(7.7,9.5,10.4),this.controls.target.set(0,.25,0),this.scene.add(this.root,this.decor,this.effects),this.createEnvironment(),this.createBoard(),this.bindInput(),this.resize(),this.resetCamera(),new ResizeObserver(()=>this.resize()).observe(e),this.animate()}mount;audio;scene=new of;camera=new An(36,1,.3,80);renderer;controls;raycaster=new sp;pointer=new he;boardMeshes=new Map;pieces=new Map;actors=new Map;pool=new Map;idle=0;celebration=0;checked=null;cinema=!1;frameWriter;still;get canvas(){return this.renderer.domElement}snapshot(){const e=document.createElement("canvas");return e.width=this.canvas.width,e.height=this.canvas.height,this.renderer.render(this.scene,this.camera),e.getContext("2d").drawImage(this.canvas,0,0),e}root=new St;decor=new St;effects=new St;skies={sunset:uh(!1),blue:uh(!0)};look=new I;animationFrame=0;playerColor="w";handler=null;selected=null;legal=new Set;lastMove=null;onSelect(e){this.handler=e}setPlayerColor(e){this.playerColor=e,this.resetCamera()}createEnvironment(){this.scene.background=this.skies.sunset,this.scene.fog=new uo(8887980,18,45);const e=new Lc(12114943,1.66);e.position.set(4,6,-5),this.scene.add(e);const t=new ep(12178396,2502971,1.65);this.scene.add(t);const n=new Lc(16763277,3.2);n.position.set(-7,12,8),n.castShadow=!0,n.shadow.mapSize.set(innerWidth<700?1024:2048,innerWidth<700?1024:2048),n.shadow.camera.left=-7,n.shadow.camera.right=7,n.shadow.camera.top=7,n.shadow.camera.bottom=-7,n.shadow.camera.near=2,n.shadow.camera.far=28,n.shadow.bias=-45e-5,n.shadow.normalBias=.025,this.scene.add(n);const s=new et(new qt(10.08,.55,10.08),new on({color:5858923,roughness:.92}));s.position.y=-.55,s.receiveShadow=!0,this.decor.add(s)}createBoard(){Dv(this.root);const e=new on({color:Ui.frame,roughness:.62}),t=new on({color:Ui.brass,roughness:.3,metalness:.85}),n=new et(new qt(9.25,.38,9.25),e);n.position.y=-.23,n.castShadow=!0,n.receiveShadow=!0,this.root.add(n);for(let r=0;r<4;r++){const o=new St;o.rotation.y=r*Math.PI/2,this.root.add(o);const a=Xt(14461026,.32);for(const c of[4.23,4.52])js(o,a,.012,[-c,.001,c],[0,.001,c],[c,.001,c]);const l=new et(ln([[-.16,0],[0,.16],[.16,0],[0,-.16]],.018,.006),a);l.rotation.x=-Math.PI/2,l.position.set(4.375,.008,4.375),o.add(l)}const s=new et(new qt(8.36,.07,8.36),t);s.position.y=.002,s.receiveShadow=!0,this.root.add(s);for(let r=0;r<8;r+=1)for(let o=1;o<=8;o+=1){const a=`${tr[r]}${o}`,l=new on({color:fa(a)?Ui.light:Ui.dark,roughness:fa(a)?.58:.72,emissive:0}),c=new et(new qt(.995,.11,.995),l),{x:d,z:f}=da(a);c.position.set(d,.055,f),c.receiveShadow=!0,c.userData.square=a,this.boardMeshes.set(a,c),this.root.add(c)}}sync(e){this.still&&(Vr(this.still),this.still=void 0),this.effects.clear();for(const n of this.pieces.values()){n.removeFromParent();const s=this.pool.get(n.userData.key)??[];s.push(n),this.pool.set(n.userData.key,s)}this.pieces.clear(),this.checked=null,this.idle=performance.now();const t=e.inCheck();for(let n=0;n<8;n+=1)for(let s=1;s<=8;s+=1){const r=`${tr[n]}${s}`,o=e.get(r);if(!o)continue;const a=o.color+o.type,l=this.pool.get(a)?.pop()??ph(o.type,o.color);this.actors.has(l)||this.actors.set(l,Kv(l,o.type,n+s*8)),l.scale.setScalar(.92),l.visible=!0,l.userData.key=a,l.userData.mood=null,t&&o.type==="k"&&o.color===e.turn()&&(this.checked=r);const{x:c,z:d}=da(r);l.position.set(c,.11,d),l.rotation.set(0,mh(c,d),0),l.userData.square=r,l.userData.type=o.type,l.traverse(f=>{f.userData.pieceRoot=l}),this.pieces.set(r,l),this.root.add(l)}}createPiece(e,t){return ph(e,t)}emote(e){const t=this.reduced.matches&&!this.cinema?0:e/1e3;for(const[n,s]of this.pieces){if(!s.parent||!s.visible)continue;const r=s.userData.mood??(this.checked===n?"check":this.selected===n?"alert":this.legal.has(n)?"shock":this.lastMove?.[1]===n&&e<this.celebration?"happy":e-this.idle>15e3&&s.userData.type==="p"?"sleep":"idle");this.actors.get(s)?.(t,r),!this.filming&&!this.advance&&!this.still&&(s.rotation.z=r==="check"?.055*Math.sin(t*34):r==="sleep"?.105*Math.sin(t*2):0,s.position.y=.11+(r==="happy"&&t?.106*Math.abs(Math.sin((this.celebration-e)*.009)):0))}}preview(e,t,n,s=!0){const r=new Ol;e!=="court"&&e!=="throne"&&(r.clear(),r.put({type:e==="jump"?"n":e==="move"?"p":e==="emotions"?n:"r",color:t},"e4"),e!=="jump"&&e!=="move"&&e!=="emotions"&&r.put({type:n,color:t==="w"?"b":"w"},"e5")),this.sync(r),this.setHighlights(null,[],null);const o=Math.min(1,this.camera.aspect),a=this.direction();for(const l of this.pieces.values())(e==="emotions"||e!=="court"&&e!=="throne"&&e!=="move"&&e!=="jump")&&(l.rotation.y=Math.atan2(a.x,a.z)+(l.userData.type==="n"?.59:0));if(!s){if(e==="court"||e==="throne")return Promise.resolve();const l=this.pieces.get("e5"),c=this.direction();if(l&&Au.includes(e)){const d=this.still=new St;d.position.copy(l.position),d.rotation.y=Math.atan2(c.x,c.z),this.effects.add(d);const f={ufo:.41,piano:.331,balloon:.38,magic:.7,whale:.49};sh(e,d,l).pose(f[e]),l.userData.mood="shock",this.controls.target.set(.5,e==="balloon"?1.64:1.28,-.5),c.y=.38}else this.controls.target.set(.5,.71,e==="emotions"?.5:0);return this.controls.minDistance=2.5,this.camera.position.copy(this.controls.target).add(c.setLength((e==="emotions"?3.2:6)/o)),this.controls.update(),Promise.resolve()}if(e==="emotions"){const l=this.pieces.get("e4"),c=["idle","alert","shock","check","happy","sleep"];return this.tween(5400,d=>{const f=d*6,u=c[Math.min(5,Math.floor(f))];l.userData.mood=u,l.rotation.z=u==="check"?.09*Math.sin(d*152):u==="sleep"?.16*Math.sin(d*13):0,l.position.y=.11+(u==="happy"?.21*Math.abs(Math.sin(f*Math.PI*2)):0)},[[.19,"step"],[.34,"pop"],[.5,"check"],[.68,"chime"],[.87,"sigh"]])}return e==="court"||e==="throne"?this.playVictory(e==="court"?"w":"b"):e==="jump"||e==="move"?this.animateMove("e4",e==="jump"?"f6":t==="w"?"e5":"e3").then(()=>this.audio.play("move")):this.animateCapture("e4","e5",t,!1,e)}createAbsurdWeapon(e){const t=new St;if(e==="w"){const n=new on({color:10048306,roughness:.82}),s=new et(new Tl(.09,.72,4,7),n);s.position.y=.36;const r=new et(new an(.15,0),n);r.position.y=.78,t.add(s,r),t.userData.kind="club"}else{const n=new on({color:1514272,metalness:.75,roughness:.3}),s=new et(new qt(.13,.13,.48),n);s.position.z=.17;const r=new et(new qt(.12,.28,.16),n);r.position.set(0,-.16,0),r.rotation.x=-.3;const o=new et(new qt(.14,.14,.045),new on({color:15306294,emissive:5906688}));o.position.z=.43;const a=new et(new qt(.04,.05,.08),n);a.position.set(0,.09,.16);const l=new et(new cs(.18,.42,7),new Fn({color:16766044,transparent:!0,opacity:.9}));l.position.z=.67,l.rotation.x=Math.PI/2,l.scale.setScalar(.001),l.userData.flash=!0,t.add(s,r,o,a,l),t.userData.kind="pistol"}return t.traverse(n=>{n instanceof et&&(n.castShadow=!0)}),t}setHighlights(e,t,n){n&&n!==this.lastMove&&(this.celebration=performance.now()+1050),this.idle=performance.now(),this.selected=e,this.legal=new Set(t),n!==void 0&&(this.lastMove=n);for(const[s,r]of this.boardMeshes){const o=r.material;if(o.color.setHex(fa(s)?Ui.light:Ui.dark),o.emissive.setHex(0),this.lastMove?.includes(s)&&o.emissive.setHex(3942934),this.legal.has(s)){const a=this.pieces.has(s)||e&&this.pieces.get(e)?.userData.type==="p"&&e[0]!==s[0];o.color.setHex(a?11818058:4364131),o.emissive.setHex(a?4199696:733212)}s===this.selected&&(o.color.setHex(12749625),o.emissive.setHex(4270344))}}advance;restoreView;reduced=matchMedia("(prefers-reduced-motion: reduce)");get filming(){return!!this.restoreView}direction(){const e=this.camera.position.clone().sub(this.controls.target);return e.y=0,e.normalize().setY(.94).normalize()}async film(e){const t=this.camera.position.clone(),n=this.controls.target.clone(),s=this.camera.quaternion.clone();this.controls.enabled=!1,this.restoreView=()=>{this.camera.position.copy(t),this.camera.quaternion.copy(s),this.controls.enabled=!0,this.restoreView=void 0};try{const r=await e(),o=this.camera.position.clone(),a=this.camera.quaternion.clone();return await this.tween(740,l=>{const c=l*l*(3-2*l);this.camera.position.lerpVectors(o,t,c),this.camera.quaternion.slerpQuaternions(a,s,c)}),r}finally{this.controls.target.copy(n),this.restoreView()}}view(e,t){this.camera.position.copy(e).add(t),this.camera.lookAt(e)}async approach(e,t,n,s){const r=this.camera.position.clone(),o=this.camera.quaternion.clone(),a=e.clone().add(t),l=new oi().setFromRotationMatrix(new Tt().lookAt(a,e,this.camera.up));await this.tween(n,c=>{const d=c*c*(3-2*c);s?.(d),this.camera.position.lerpVectors(r,a,d),this.camera.quaternion.slerpQuaternions(o,l,d)})}async animateMove(e,t){const n=this.pieces.get(e);if(!n||this.reduced.matches&&!this.cinema)return;const s=n.position.clone(),r=da(t),o=n.userData.type==="n"?520:330,a=n.rotation.y,l=mh(r.x,r.z)-a,c=Math.atan2(Math.sin(l),Math.cos(l));await this.tween(o,d=>{const f=d*d*(3-2*d);n.rotation.y=a+c*f,n.position.x=Dt.lerp(s.x,r.x,f),n.position.z=Dt.lerp(s.z,r.z,f),n.position.y=.11+Math.sin(Math.PI*d)*(n.userData.type==="n"?.85:.3)})}async animateCapture(e,t,n,s=!1,r){const o=s?`${t[0]}${e[1]}`:t,a=this.pieces.get(o),l=this.pieces.get(e);if(!a||!l||this.reduced.matches&&!this.cinema)return null;const c=r??iv(n==="w");return a.userData.mood="idle",l.userData.mood="alert",this.film(async()=>{const d=l.position.clone(),f=a.position.clone().setY(.85);if(n==="w"&&d.distanceTo(a.position)>1.05){const y=a.position.clone().add(d.clone().sub(a.position).setLength(1)),P=l.userData.type==="n";await this.tween(P?550:440,R=>{l.position.lerpVectors(d,y,Dt.smoothstep(R,.12,.88)),l.position.y+=(P?1.8:.23)*Math.sin(Math.PI*R)})}const u=l.position.clone().lerp(f,.5).setY(.95),h=this.direction(),p=Math.min(1,this.camera.aspect),v=l.position.clone().sub(a.position),m=Math.abs(v.dot(new I(h.z,0,-h.x).normalize())),g=Math.abs(v.dot(h)),x=g*.5+Math.max((m*.5+.8)/p,g*.47+1)/.31,M=h.clone().multiplyScalar(5.4/p),S=l.rotation.y,T=(y,P)=>{const R=y.rotation.y,D=Math.atan2(h.x,h.z)+P*(y.userData.type==="n"?.72:.32)-R,k=Math.atan2(Math.sin(D),Math.cos(D));return N=>{y.rotation.y=R+k*N}},E=T(l,-1),_=T(a,1);if(await this.approach(u,h.clone().multiplyScalar(Math.max(5.4/p,x)),680,y=>{E(y),_(y)}),await this.animateAttack(e,o,n),await this.approach(f,M,390),c==="pistol"){const y=a.scale.x;await this.tween(390,P=>{a.userData.mood="brace",a.scale.setScalar(y*(1-P*P)),a.rotation.z=.62*P*P}),a.removeFromParent()}else c==="pterodactyl"?await this.pterodactylAbduction(a,h,l):c==="police"?await this.policeArrest(a,h,l):c==="trapdoor"?await this.trapdoorExit(a):await this.special(c,a,h,l);return l.userData.mood="happy",await this.approach(u,h.clone().multiplyScalar(Math.max(5.4/p,x)),530,y=>E(1-y)),l.rotation.y=S,await this.animateMove(e,t),c})}async special(e,t,n,s){const r=new St;r.position.copy(t.position),r.rotation.y=Math.atan2(n.x,n.z),this.effects.add(r);try{const o=sh(e,r,t),a=r.position.clone(),l=n.clone(),c=Math.min(1,this.camera.aspect),d={ufo:[.31,"wonder",.74,"shock","wink"],piano:[.32,"wonder",.49,"brace","shock"],balloon:[.33,"down",.69,"happy","wonder"],whale:[.38,"down",.78,"shock","brace"],magic:[.39,"alert",.56,"wink","happy"]},[f,u,h,p,v]=d[e];await this.tween(2850,m=>{s.userData.mood=m<f?u:m<h?p:v,t.userData.mood=m<f?u:m<h?"shock":"brace";const g=Dt.smoothstep(m,0,.24),x={balloon:1.67,ufo:1.38,whale:1.1,piano:.79,magic:.72}[e],M={balloon:5.75,ufo:5.23,whale:5.32,piano:4.7,magic:3.85}[e];a.y=Dt.lerp(.85,x,g),l.copy(n).setY(n.y-.38*g).normalize().multiplyScalar(Dt.lerp(5.4,M,g)/c),l.applyAxisAngle(new I(0,1,0),e==="piano"?.55*g:0),this.view(a,l),o.pose(m)},o.cues)}finally{Vr(r),t.removeFromParent()}}async animateAttack(e,t,n){const s=this.pieces.get(e),r=this.pieces.get(t);if(!s||!r)return;const o=this.createAbsurdWeapon(n),a=o.children.find(M=>M.userData.flash),l=r.position.clone().sub(s.position).normalize(),c=new I(l.z,0,-l.x),d=c.clone();d.dot(this.direction())<0&&d.negate();const f=r.position.clone();f.y+=new Gi().setFromObject(r).getSize(new I).y*.82;const u=new et(new Pl(.14,0),new Fn({color:16764498,transparent:!0,opacity:0}));u.position.copy(f),this.effects.add(o,u);const h=n==="w",p=r.quaternion.clone(),v=r.rotation.clone(),m=new I,g=new I(0,1,0),x=Dt.smoothstep;try{await this.tween(h?1150:1080,M=>{r.userData.mood=M<.28?"idle":M<.55?"shock":M<.73?"brace":"shock",s.userData.mood=h&&M>.54?M<.73?"brace":"wink":"alert";const S=x(M,0,.32),T=x(M,.79,1),E=S*(1-T),_=Math.sin(Math.PI*x(M,.59,.78));if(o.scale.setScalar(x(M,0,.18)*(1-x(M,.87,1))),o.position.copy(s.position).addScaledVector(d,.36+.09*Math.sin(S*Math.PI)),h){o.position.addScaledVector(l,(-.08+.36*x(M,.38,.59))*E),o.position.y=Dt.lerp(.4,f.y+.14,E),m.subVectors(f,o.position).normalize();const y=x(M,.395,.6),P=.4-.92*x(M,.08,.39)+2.26*y-.94*x(M,.63,.95);m.y=0,m.normalize().multiplyScalar(Math.sin(P)).addScaledVector(g,Math.cos(P)),o.quaternion.setFromUnitVectors(g,m)}else o.position.y+=.27+.54*E+.13*Math.sin(E*Math.PI),o.position.addScaledVector(l,-.24+.32*E-.1*_),o.rotation.set(.95*(1-E)-.18*_,Math.atan2(l.x,l.z),-.42*(1-E),"YXZ"),a&&a.scale.setScalar(_);u.material.opacity=_,u.scale.setScalar(1+1.6*_),r.quaternion.setFromAxisAngle(c,.21*_).multiply(p)},h?[[.39,"swing"],[.59,"bonk"]]:[[.09,"draw"],[.59,"pop"]])}finally{r.rotation.copy(v),this.effects.remove(o,u);for(const M of[o,u])M.traverse(S=>{S instanceof et&&(S.geometry.dispose(),S.material.dispose())})}}createPterodactyl(){const e=new St,t=new on({color:9326194,roughness:.72,side:In}),n=new et(new an(.27),t);n.scale.set(1,.86,2.7),n.castShadow=!0;const s=new et(new an(.24),t);s.position.set(0,.085,.77);const r=new et(new cs(.145,.61,6),t);r.rotation.x=-1,r.position.set(0,.255,.53),e.add(n,s);const o=ln([[0,.29],[.67,.67],[1.35,.49],[2.28,-.38],[1.43,-.14],[1.04,-.31],[.82,-.18],[.46,-.39],[0,-.32]],.036,.009);o.rotateX(Math.PI/2);const a=new St;a.add(new et(o,t));for(const[u,h]of[[2.28,-.38],[1.04,-.31],[.46,-.39]])js(a,Xt(14983270),.025,[0,.04,.16],[.64,.046,.53],[u,.04,h]);const l=a.clone();l.scale.x=-1,e.add(a,l);const c=new et(new cs(.12,.55,5),new on({color:14988895}));c.position.z=1.25,c.rotation.x=Math.PI/2,e.add(c),c.position.set(0,.065,1.14),e.add(r);const d=new Fn({color:16770723}),f=new Fn({color:2495785});for(const u of[-1,1]){const h=new et(new kn(.073,8,6),d);h.position.set(.19*u,.14,.82);const p=new et(new kn(.038,7,5),f);p.position.set(.244*u,.14,.85);const v=new et(new cs(.07,.24,5),d);v.rotation.x=Math.PI,v.position.set(.105*u,-.195,0),e.add(h,p,v)}return e.scale.setScalar(.85),e}async pterodactylAbduction(e,t,n){const s=this.createPterodactyl(),r=e.position.clone(),o=new I(t.z,0,-t.x).normalize(),a=new Gi().setFromObject(e).getSize(new I).y+.22,l=e.rotation.y,c=r.clone(),d=new I,f=s.children.slice(2,4);this.effects.add(s),await this.tween(2050,u=>{n&&(n.userData.mood=u<.49?"wonder":u<.65?"brace":"shock"),e.userData.mood=u<.49?"wonder":"shock";const h=Dt.smoothstep(u,0,.49),p=Dt.smoothstep(u,.52,1),v=6*(h-1)+4*p;s.position.copy(r).addScaledVector(o,v),s.position.y+=a+2.7*(1-h)**2+3.4*p*p,s.rotation.set(-Math.atan(.9*(h-1)+1.7*p),Math.atan2(o.x,o.z),0,"YXZ"),f.forEach((m,g)=>m.rotation.z=(g?-1:1)*Math.sin(u*32)*.46),e.position.copy(r).addScaledVector(o,4*p),e.position.y+=3.4*p*p,e.rotation.y=l+.22*Math.sin(p*Math.PI*2),c.copy(e.position),c.y+=Dt.lerp(.74,a*.6,h),this.view(c,d.copy(t).multiplyScalar((5.4+1.7*h)/Math.min(1,this.camera.aspect)))},[[.02,"flap"],[.12,"cry"],[.23,"flap"],[.43,"flap"],[.63,"flap"],[.82,"flap"]]),e.removeFromParent(),Vr(s)}async policeArrest(e,t,n){const s=[hh(-1),hh(1)],r=e.position.clone(),o=t.clone().setY(0).normalize(),a=new I(o.z,0,-o.x),l=Math.atan2(o.x,o.z),c=new pu(3767551,0,2.4);this.effects.add(c,...s.map(h=>h.root));const d=Dt.smoothstep,f=r.clone(),u=t.clone().multiplyScalar(5.4/Math.min(1,this.camera.aspect));try{await this.tween(2850,h=>{n.userData.mood=h<.44?"alert":h<.59?"wink":"happy",e.userData.mood=h<.44?"shock":"down";const p=d(h,0,.37),v=d(h,.31,.48),m=d(h,.44,.55),g=d(h,.59,1),x=Math.min(1,Math.sin(p*Math.PI)*2.8+Math.sin(g*Math.PI)*3),M=Math.PI*(5*p+7*g),S=.5+.5*Math.cos(h*10*Math.PI);f.copy(r).addScaledVector(o,g*3.4),e.position.copy(f),e.position.y+=.21*m+.05*x*Math.abs(Math.sin(M)),e.rotation.z=.095*m*Math.sin(M);for(const{root:T,pose:E,sign:_}of s)T.position.copy(f).addScaledVector(a,_*(.625+2.55*(1-p))),T.position.addScaledVector(o,-.32*(1-p)),T.rotation.y=l-_*(1-v)*1.44,E(M+_*.2,x,m,_<0?S:1-S);c.position.copy(f).addScaledVector(a,.6*(1-2*S)),c.position.y+=1.3,c.color.setHex(S>.5?3242751:16726096),c.intensity=p*(1-g)*2,f.addScaledVector(o,-g*g*g*2.35).setY(.85),this.view(f,u)},[[0,"siren"],[.09,"step"],[.16,"step"],[.23,"step"],[.3,"step"],[.36,"whistle"],[.51,"cuffs"],[.6,"siren"],[.68,"step"],[.74,"step"],[.79,"step"],[.84,"step"],[.9,"step"]])}finally{e.removeFromParent();for(const{root:h}of s)h.traverse(p=>{p instanceof et&&(p.geometry.dispose(),p.material.dispose())});this.effects.clear()}}async trapdoorExit(e){const t=new et(new Ms(.45,.08,6,16),new on({color:16757566,emissive:7548928}));t.rotation.x=Math.PI/2,t.position.copy(e.position),t.position.y=.12,this.effects.add(t);const n=e.position.y;await this.tween(720,s=>{e.rotation.y=s*Math.PI*5,e.scale.setScalar(Dt.lerp(.92,.03,s)),e.position.y=n-Math.pow(s,2)*.7,t.scale.setScalar(1+Math.sin(s*Math.PI)*.45)},[[0,"portal"],[.84,"pop"]]),this.root.remove(e),Vr(t)}async playVictory(e){if(this.reduced.matches&&!this.cinema)return;const t=new St,n=this.direction(),s=Math.min(1,this.camera.aspect);this.pieces.forEach(r=>r.visible=!1),this.effects.add(t);try{await this.film(async()=>{if(e==="b"){const u=new St,h=new on({color:9839698}),p=new on({color:16760138}),v=(g,x,M,S,T,E,_)=>{const y=new et(new qt(g,x,M),_);y.position.set(S,T,E),u.add(y)};v(1,.17,.92,0,.24,0,h),v(1,1.12,.13,0,.72,-.44,h);for(const g of[-.48,.48])v(.09,1.45,.1,g,.73,-.44,p),v(.09,.6,.1,g,.3,.38,p),v(.13,.1,.95,g,.61,0,p);const m=this.createPiece("k","w");m.position.y=.325,u.add(m),u.rotation.y=Math.atan2(n.x,n.z),u.position.y=.11,t.add(u),await this.approach(new I(0,1,0),n.clone().multiplyScalar(5.4/s),750),this.audio.play("throne"),await this.pterodactylAbduction(u,n);return}t.rotation.y=Math.atan2(n.x,n.z);const r=Iv(t,this.createPiece("k","w"),this.createPiece("k","b")),o=new I(0,1.43,0),a=n.clone().setY(.22).normalize(),l=Math.max(6.6,8.55/this.camera.aspect);r(0),await this.approach(o,a.clone().multiplyScalar(l),720);const c=new I(n.z,0,-n.x).normalize(),d=new I,f=new I;await this.tween(4700,u=>{r(u);const h=Dt.smoothstep(u,.465,.81),p=.064*Math.sin(Dt.smoothstep(u,.45,.53)*Math.PI*2);d.copy(o).addScaledVector(c,h).addScaledVector(n,.33*h),d.y+=p-.21*h,f.copy(a).multiplyScalar(Dt.lerp(l,Math.max(4.65,3.55/s),h)),this.view(d,f)},[[.22,"gavel"],[.32,"swing"],[.45,"clang"],[.58,"step"],[.65,"step"],[.72,"slam"],[.85,"cuffs"],[.88,"sigh"]])})}finally{this.pieces.forEach(o=>o.visible=!0);const r=new Set;t.traverse(o=>{o instanceof et&&(o.geometry.dispose(),r.add(o.material))}),r.forEach(o=>o.dispose()),this.effects.clear()}}async tween(e,t,n=[]){let s=0;const r=this.frameWriter;if(r){const o=r.time;do{const a=Math.min(1,(r.time-o)/e);for(;s<n.length&&n[s][0]<=a;)this.audio.play(n[s++][1]);if(t(a),this.draw(r.time),await r.frame(this.canvas),a===1)return}while(!0)}return new Promise(o=>{const a=performance.now();this.advance=l=>{const c=Dt.clamp((l-a)/e,0,1);for(;s<n.length&&n[s][0]<=c;){const[d,f]=n[s++];(f!=="step"||c-d<.08)&&this.audio.play(f)}t(c),c===1&&(this.advance=void 0,o())}})}setTheme(e){this.scene.background=this.skies[e],this.scene.fog=new uo(e==="blue"?3229530:Ui.sky,18,45),this.renderer.toneMappingExposure=e==="blue"?.78:1.05}resetCamera(){this.controls.minDistance=9;const e=this.playerColor==="w"?1:-1;this.controls.target.set(0,.25,0),this.camera.position.set(7.7*e,9.25,10.4*e).setLength(this.boardDistance()).add(this.controls.target),this.controls.update()}topCamera(){this.camera.position.set(0,14.5,.01),this.controls.target.set(0,0,0),this.controls.update()}flipCamera(){this.camera.position.x*=-1,this.camera.position.z*=-1,this.controls.update()}boardDistance(){return Math.max(16.9,20.1/this.camera.aspect)}bindInput(){this.renderer.domElement.addEventListener("contextmenu",e=>e.preventDefault()),this.renderer.domElement.addEventListener("pointerup",e=>{if(e.button!==0||!this.handler)return;const t=this.renderer.domElement.getBoundingClientRect();this.pointer.x=(e.clientX-t.left)/t.width*2-1,this.pointer.y=-((e.clientY-t.top)/t.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera);const n=this.raycaster.intersectObjects([...this.pieces.values(),...this.boardMeshes.values()],!0);for(const r of n){const a=r.object.userData.pieceRoot?.userData.square??r.object.userData.square;if(a){this.handler(a);return}}const s=new Hn(new I(0,1,0),0).intersectLine(new ap(this.camera.position,this.raycaster.ray.at(50,new I)),new I);if(s){const r=Zv(s.x,s.z);r&&this.handler(r)}}),this.renderer.domElement.addEventListener("keydown",e=>{e.key==="Escape"&&this.setHighlights(null,[])})}resize(){if(this.frameWriter)return;const e=Math.max(1,this.mount.clientWidth),t=Math.max(1,this.mount.clientHeight),n=this.boardDistance();if(this.camera.aspect=e/t,!this.filming){const s=this.camera.position.clone().sub(this.controls.target);this.camera.position.copy(this.controls.target).add(s.multiplyScalar(this.boardDistance()/n))}this.camera.fov=39,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t,!1)}animate=()=>{this.animationFrame=requestAnimationFrame(this.animate),!this.frameWriter&&(this.advance?.(performance.now()),this.filming||this.controls.update(),this.draw(performance.now()))};draw(e){this.emote(e);const t=this.scene.background;this.camera.getWorldDirection(this.look),t.repeat.x=Math.min(1,this.camera.aspect*.24),t.offset.x=Math.atan2(this.look.x,-this.look.z)/(2*Math.PI)-t.repeat.x*.5,this.renderer.render(this.scene,this.camera)}dispose(){cancelAnimationFrame(this.animationFrame),this.controls.dispose(),this.skies.sunset.dispose(),this.skies.blue.dispose(),this.renderer.dispose()}}const Qv={student:{skill:0,time:180},tactician:{skill:7,time:500},master:{skill:16,time:1200}};class jv{worker=null;ready=null;generation=0;mode="stockfish";init(){if(this.ready)return this.ready;const e=new Promise((t,n)=>{try{const s=new Worker("./engine/stockfish-19-lite-single.js");this.worker=s;const r=window.setTimeout(()=>n(new Error("engine timeout")),8e3);s.addEventListener("message",o=>{String(o.data).includes("uciok")&&(clearTimeout(r),s.postMessage("isready")),String(o.data).includes("readyok")&&t()}),s.addEventListener("error",()=>n(new Error("engine load failed")),{once:!0}),s.postMessage("uci")}catch(s){n(s)}}).catch(()=>{this.mode="reserve",this.worker?.terminate(),this.worker=null});return this.ready=e,e}async choose(e,t){const n=++this.generation;if(await this.init(),n!==this.generation)return null;if(!this.worker)return this.reserveMove(e,t);const s=Qv[t];return new Promise(r=>{const o=this.worker,a=window.setTimeout(()=>{c(),this.mode="reserve",r(this.reserveMove(e,t))},s.time+6e3),l=d=>{const f=String(d.data).match(/^bestmove\s+(\S+)/);f&&(c(),r(n===this.generation&&f[1]!=="(none)"?f[1]??null:null))},c=()=>{clearTimeout(a),o.removeEventListener("message",l)};o.addEventListener("message",l),o.postMessage(`setoption name Skill Level value ${s.skill}`),o.postMessage(`position fen ${e}`),o.postMessage(`go movetime ${s.time}`)})}abort(){this.generation+=1,this.worker?.postMessage("stop")}dispose(){this.abort(),this.worker?.terminate(),this.worker=null}reserveMove(e,t){const n=new Ol(e),s=n.moves({verbose:!0});if(!s.length)return null;const r={p:100,n:320,b:330,r:500,q:900,k:0},o=s.map(l=>{let c=l.captured?r[l.captured]??0:0;return l.promotion&&(c+=r[l.promotion]??0),n.move(l),n.inCheck()&&(c+=45),n.undo(),{uci:`${l.from}${l.to}${l.promotion??""}`,score:c+Math.random()*25}}).sort((l,c)=>c.score-l.score),a=t==="student"?Math.min(5,o.length):t==="tactician"?Math.min(2,o.length):1;return o[Math.floor(Math.random()*a)]?.uci??null}}const ex={orbit:[[210,980,.48,.04,0,"sine"],[220,1030,.48,.034,.02,"sine"]],beam:[[320,1220,.88,.04],[644,2440,.88,.024],[400,1330,.68,.03,.19]],fall:[[1440,106,.95,.055,0,"sine"]],chord:[[131,129,1,.12],[165,163,1.1,.09],[196,192,1,.08],[262,253,1,.065],[494,310,.54,.04,.05]],splash:[[68,200,.29,.1],[208,53,.42,.07,.07],[630,245,.29,.05,.22],[325,811,.18,.04,.34]],chime:[[523,525,.34,.06],[659,655,.35,.06,.09],[784,785,.42,.055,.18],[1046,1044,.58,.055,.27]],move:[[240,105,.11,.08]],capture:[[156,60,.16,.1]],check:[[520,620,.23,.05]],swing:[[270,920,.19,.035]],bonk:[[145,54,.24,.14],[640,225,.19,.05,.02]],draw:[[720,1150,.1,.036],[1060,620,.09,.03,.09]],pop:[[950,120,.2,.08,0,"sine"],[190,70,.15,.08]],flap:[[126,44,.22,.07],[205,85,.17,.025,.04]],cry:[[540,1370,.26,.045],[1370,390,.44,.05,.22]],siren:[[480,825,.32,.045,0,"sine"],[825,480,.32,.04,.3,"sine"]],step:[[165,65,.09,.065],[280,90,.075,.025,.025]],cuffs:[[1280,950,.08,.048],[1880,1530,.12,.038,.068]],slam:[[125,54,.21,.115],[620,510,.16,.05],[835,795,.23,.036,.03]],sigh:[[330,145,.48,.045,0,"sine"],[169,78,.45,.03,.05]],whistle:[[880,1380,.15,.05,0,"sine"],[1380,1120,.16,.046,.16,"sine"]],portal:[[820,68,.65,.065,0,"sine"],[440,49,.55,.045,.1]],gavel:[[215,78,.18,.15],[460,190,.11,.06],[160,75,.18,.04,.12]],clang:[[94,42,.35,.15],[430,410,.55,.055],[691,675,.42,.045],[1190,1150,.31,.025]],throne:[[295,295,.2,.05],[370,370,.22,.055,.16],[440,440,.39,.05,.32]]};class tx{soundtrack;enabled=!0;context;master;unlock(){!this.enabled||!window.AudioContext||(this.context||(this.context=new AudioContext,this.master=this.context.createGain(),this.master.connect(this.context.destination)),this.context.state==="suspended"&&this.context.resume().catch(()=>{}))}recording(){if(this.unlock(),!this.enabled||!this.context||!this.master)return;const e=this.context.createMediaStreamDestination(),t=this.master;return t.connect(e),{stream:e.stream,close:()=>t.disconnect(e)}}toggle(){return this.enabled=!this.enabled,this.unlock(),this.master&&this.context&&this.master.gain.setTargetAtTime(this.enabled?1:0,this.context.currentTime,.008),this.enabled}play(e){if(this.soundtrack){this.soundtrack(e);return}const t=this.context;!this.enabled||!t||!this.master||t.state!=="running"||this.schedule(e,t,this.master,t.currentTime)}schedule(e,t,n,s){const r=ex[e];for(const[o,a,l,c,d=0,f="triangle"]of r){const u=s+d,h=t.createOscillator(),p=t.createGain();h.type=f,h.frequency.setValueAtTime(o,u),h.frequency.exponentialRampToValueAtTime(a,u+l),p.gain.setValueAtTime(0,u),p.gain.linearRampToValueAtTime(c,u+.009),p.gain.exponentialRampToValueAtTime(1e-4,u+l),h.connect(p).connect(n),h.start(u),h.stop(u+l+.01)}}}const Pu=document.querySelector("#app");if(!Pu)throw new Error(F("Missing application root"));Pu.innerHTML=`
  <main class="shell">
    <div class="scene" id="scene"></div>
    <aside class="panel game-panel" aria-label="${F("Game panel")}">
      <header class="panel-heading">
        <h1>${Yl}Funny Chess</h1>
        <button id="snapshot" class="tool" data-snapshot title="${F("Save screenshot as PNG")}" aria-label="${F("Save screenshot as PNG")}">${bt("camera")}</button>
        <button id="theme" class="tool" aria-label="${F("Change lighting")}" title="${F("Change lighting")}">${bt("moon")}</button>
        <button id="sound" class="tool" title="${F("Sound")}" aria-label="${F("Sound")}"></button>
      </header>
      <div class="game-summary">
        <div class="opponent">
          <div class="avatar" aria-hidden="true">${bt("bot")}</div>
          <div><strong>${F("Oleksa")}</strong><span id="engine-level"></span></div>
        </div>
        <div class="status">
          <strong id="turn-status" role="status"></strong>
          <span id="last-status"></span>
        </div>
      </div>
      <div id="clock-pair" hidden>
        <div>${F("White")} <span id="clock-w"></span></div>
        <div>${F("Black")} <span id="clock-b"></span></div>
      </div>
      <section class="history" aria-label="${F("Move list")}">
        <div class="move-columns"><span>№</span><span>${F("White")}</span><span>${F("Black")}</span></div>
        <div class="moves" id="moves"></div>
      </section>
      <div class="captured" id="captured" aria-label="${F("Captured pieces")}"></div>
      <div id="match-controls" hidden>
        <button id="draw">${F("Draw")}</button><button id="resign">${bt("flag")}${F("Resign")}</button>
        <button id="decline" hidden>${F("Decline")}</button>
      </div>
      <div class="actions">
        <button id="room-link" hidden>${bt("link")}${F("Invite")}</button>
        <button id="undo" title="${F("Undo move")}">${bt("undo")}${F("Undo")}</button>
        <button id="hint" title="${F("Show a possible move")}">${bt("hint")}${F("Hint")}</button>
        <button id="camera" title="${F("Change view")}">${bt("orbit")}${F("Camera")}</button>
      </div>
      <button id="menu-button">${bt("back")}${F("Back to menu")}</button>
    </aside>
    <div class="menu" id="menu">
      <section class="menu-card">
        <header class="menu-heading">
          <img width="34" height="34" src="./favicon.svg" alt="">
          <h2>Funny Chess</h2>
          <button id="menu-sound" aria-label="${F("Sound")}" title="${F("Sound")}"></button>
        </header>
        <div id="account" hidden>
          <div class="player"><span id="portrait" hidden></span><strong id="nick">${F("Guest")}</strong>
            <button id="login">${F("Sign in with Telegram")}</button>
          </div>
          <small id="account-note" role="status"></small>
        </div>
        <div class="settings">
          <label>${Fi('<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>')}${F("Language")}<select id="language"></select></label>
          <label>${Fi('<circle cx="12" cy="12" r="9"/><path fill="currentColor" d="M12 3a9 9 0 0 0 0 18Z"/>')}${F("Your color")}<select id="color"><option value="w">${F("White")}</option><option value="b">${F("Black")}</option><option value="random">${F("Random")}</option></select></label>
          <label>${Fi('<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>')}${F("Friend timer")}<select id="minutes"><option value="0">${F("Untimed")}</option><option value="3">3 ${F("min")}</option><option value="5">5 ${F("min")}</option><option value="10">10 ${F("min")}</option></select></label>
          <label>${Fi('<path d="M4 19v-3h3v3zm6 0v-8h3v8zm6 0V5h3v14z"/>')}${F("AI level")}<select id="difficulty"><option value="student">${F("Beginner")}</option><option value="tactician">${F("Tactician")}</option><option value="master">${F("Master")}</option></select></label>
        </div>
        <div class="menu-buttons">
          <button class="primary" id="new-game">${Fi('<path d="M6 4v16l13-8z" fill="currentColor"/>')}${F("New game")}</button>
          <button id="create-room">${Fi('<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-1a7 5 0 0 1 14 0v1M16 5a3.5 3.5 0 0 1 0 6.5M18 15q4 1 4 5"/>')}${F("Play with a friend")}</button>
          <button id="cinema">${bt("film")}${F("Cinema")}</button>
          <button id="continue" hidden>${F("Resume vs AI")}</button>
          <button id="resume-room" hidden>${F("Return to room")}</button>
          <button id="friend-back" hidden>${bt("back")}${F("Back to menu")}</button>
        </div>
      </section>
    </div>
    <div class="menu hidden" id="lobby" role="dialog" aria-modal="true" aria-labelledby="lobby-title">
      <section class="menu-card">
        <header class="menu-heading">${Yl}<h2 id="lobby-title"></h2></header>
        <p id="lobby-note" role="status"></p>
        <div class="menu-buttons">
          <input readonly hidden id="invite" aria-label="${F("Room link")}">
          <button hidden class="primary" id="copy-invite">${bt("copy")}${F("Copy link")}</button>
          <button hidden id="share-telegram">${bt("send")}${F("Invite via Telegram")}</button>
          <button hidden class="primary" id="join-room">${F("Join game")}</button>
          <button id="leave-room">${bt("back")}${F("Back to menu")}</button>
        </div>
      </section>
    </div>
    <div class="modal hidden" id="promotion" role="dialog" aria-modal="true" aria-labelledby="promotion-title">
      <section class="modal-card"><h2 id="promotion-title">${F("Promote pawn")}</h2>
        <div class="promotion-options">
          <button data-piece="q"><span aria-hidden="true">♛</span>${F("Queen")}</button>
          <button data-piece="r"><span aria-hidden="true">♜</span>${F("Rook")}</button>
          <button data-piece="b"><span aria-hidden="true">♝</span>${F("Bishop")}</button>
          <button data-piece="n"><span aria-hidden="true">♞</span>${F("Knight")}</button>
        </div>
      </section>
    </div>
    <dialog class="modal-card" id="resign-dialog" aria-labelledby="resign-title">
      <h2 id="resign-title">${F("Resign?")}</h2>
      <p>${F("Your opponent will win this game.")}</p>
      <form method="dialog"><button value="cancel" autofocus>${F("Cancel")}</button><button class="primary" value="resign">${F("Resign")}</button></form>
    </dialog>
    <div class="modal hidden" id="result" role="dialog" aria-modal="true" aria-labelledby="result-title">
      <section class="modal-card">
        <h2 id="result-title"></h2><p id="result-reason"></p>
        <div class="menu-buttons">
          <button class="primary" id="rematch">${F("Rematch")}</button>
          <button id="save-png" data-snapshot>${bt("camera")}${F("Save screenshot as PNG")}</button>
          <button id="save-pgn">${bt("download")}${F("Save moves as PGN")}</button>
          <button id="result-menu">${bt("back")}${F("Back to menu")}</button>
        </div>
      </section>
    </div>
    <div class="toast hidden" id="toast" role="status"></div>
    <div class="sr-only" id="announcer" aria-live="polite"></div>
  </main>`;const ke=i=>{const e=document.getElementById(i);if(!e)throw new Error(`${F("Missing element")} #${i}`);return e},Ee=new kl,Ai=new jv,_n=new tx,tt=new Jv(ke("scene"),_n);window.addEventListener("pointerdown",()=>_n.unlock(),!0);window.addEventListener("keydown",()=>_n.unlock(),!0);let mn=null,It=!1,Bn=!1,gh=0,Yr=0,bn=null;const ai=ke("menu"),us=ke("promotion"),or=ke("result"),_i=ke("turn-status"),nx=ke("last-status"),Lu=ke("announcer");let _h;function wn(i){clearTimeout(_h);const e=ke("toast");e.textContent=i,e.classList.remove("hidden"),_h=window.setTimeout(()=>e.classList.add("hidden"),2200)}function ix(i){return{student:F("Beginner"),tactician:F("Tactician"),master:F("Master")}[i]}function Du(){const i=pt.state;if(i?.minutes)for(const e of["w","b"]){const t=Math.ceil(pt.left(e)/1e3),n=ke("clock-"+e);n.textContent=Math.floor(t/60)+":"+String(t%60).padStart(2,"0"),n.classList.toggle("running",i.start!==null&&(i.moves.length%2?"b":"w")===e),n.classList.toggle("low",t<=20)}}function sx(){const i=pt.state;if(!i)return;ke("clock-pair").hidden=!i.minutes,Du(),ke("match-controls").hidden=!i.ready||!!i.end;const e=!!i.offered&&i.offered!==i.color,t=ke("draw");t.textContent=e?F("Accept draw"):i.offered?F("Draw offered"):F("Draw"),t.disabled=i.offered===i.color||!pt.online||Bn||It,ke("decline").hidden=!e,ke("resign").hidden=e;for(const s of["resign","decline"])ke(s).disabled=!pt.online||Bn||It;const n=ke("rematch");if(n.textContent=i.rematch===i.color?F("Waiting for friend…"):i.rematch?F("Accept rematch"):F("Offer rematch"),n.disabled=!pt.online||i.rematch===i.color||Bn||It,document.querySelector(".opponent strong").textContent=pt.online?i.connected?F("Friend online"):F("Friend offline"):F("Connection lost"),i.end&&!Ee.result()){const s=i.end.winner===null?F("Draw"):i.end.winner===i.color?F("Victory"):F("Defeat");ke("result-title").textContent=s,ke("result-reason").textContent=Hs(i.end.reason),or.classList.remove("hidden"),_i.textContent=s}}function Jt(){const i=Ee.chess.history({verbose:!0}),e=ke("moves");e.innerHTML="";for(let s=0;s<i.length;s+=2){const r=document.createElement("span");r.textContent=`${s/2+1}.`;const o=document.createElement("span");o.textContent=i[s]?.san??"";const a=document.createElement("span");a.textContent=i[s+1]?.san??"",s+2>=i.length&&((i[s+1]?a:o).className="latest"),e.append(r,o,a)}const t={p:"♟",n:"♞",b:"♝",r:"♜",q:"♛"};ke("captured").textContent=i.filter(s=>s.captured).map(s=>t[s.captured??""]??"").join(" "),pt.active?ke("engine-level").textContent=Ee.playerColor==="w"?F("You play White"):F("You play Black"):ke("engine-level").textContent=`${ix(Ee.difficulty)} • ${Ai.mode==="stockfish"?"Stockfish":F("backup AI")}`,ke("theme").innerHTML=bt(Ee.theme==="blue"?"sun":"moon"),ke("theme").title=Ee.theme==="blue"?F("Evening sky"):F("Blue hour"),_i.dataset.color=Ee.chess.turn();const n=Ee.result();n?_i.textContent=`${Hs(n.title)} — ${Hs(n.reason)}`:pt.active&&!pt.online?_i.textContent=F("Reconnecting…"):pt.active&&Bn?_i.textContent=F("Confirming move…"):pt.active&&(It||!Ee.isHumanTurn())?_i.textContent=F(It?"Moving…":"Friend’s turn"):It||!Ee.isHumanTurn()?_i.textContent=F("Oleksa is thinking…"):_i.textContent=Ee.chess.inCheck()?F("Your turn — check!"):F("Your turn"),nx.textContent=i.length?`${F("Last move:")} ${i.at(-1)?.san??""}`:F("Starting position"),pt.active&&sx(),requestAnimationFrame(()=>e.scrollTo({top:e.scrollHeight,left:e.scrollWidth}))}async function Iu(i){const e=["camera","undo","hint","menu-button"].map(t=>ke(t));e.forEach(t=>t.disabled=!0);try{await i()}finally{e.forEach(t=>t.disabled=!1)}}async function zl(i,e){pt.active||Ee.save(),await Iu(async()=>{if(i.captured){const t=await tt.animateCapture(i.from,i.to,i.color,i.isEnPassant(),e);t&&wn(Fl[t])}else await tt.animateMove(i.from,i.to);tt.sync(Ee.chess),bn=[i.from,i.to],tt.setHighlights(null,[],bn)})}async function So(){const i=Ee.result();if(!i)return!1;if(Ee.phase="finished",pt.active||Ee.save(),Ee.chess.isCheckmate()){const e=Ee.chess.turn()==="b"?"w":"b";wn(F(e==="w"?"The chess court is in session!":"Did someone call an air taxi for the throne?")),await Iu(()=>tt.playVictory(e))}return ke("result-title").textContent=Hs(i.title),ke("result-reason").textContent=`${Hs(i.reason)}. ${F("Moves:")} ${Math.ceil(Ee.chess.history().length/2)}.`,or.classList.remove("hidden"),_n.play(Ee.chess.isCheckmate()?"check":"move"),Jt(),!0}async function vh(i,e,t){if(It||Bn)return;if(pt.active){if(mn=null,tt.setHighlights(null,[],bn),!Ee.legalMoves(i).some(s=>s.to===e&&s.promotion===t)){wn(F("Illegal move"));return}Bn=pt.send(i+e+(t??"")),Bn||wn(F("Waiting for connection")),Jt();return}const n=Ee.move(i,e,t);if(!n){wn(F("Illegal move"));return}It=!0,Ee.phase="animating",mn=null,tt.setHighlights(null,[]),await zl(n),_n.play(n.captured?"capture":Ee.chess.inCheck()?"check":"move"),Ee.save(),It=!1,Jt(),Lu.textContent=`${n.san}. ${Ee.chess.inCheck()?F("Check."):""}`,await So()||await Gl()}async function Gl(){if(Ee.isHumanTurn()||Ee.result()){Ee.phase="human",Jt();return}It=!0,Ee.phase="engine",Jt();const i=await Ai.choose(Ee.chess.fen(),Ee.difficulty);if(!i||Ee.isHumanTurn()){It=!1,Jt();return}const e=Ee.moveUci(i);if(!e){It=!1,wn(F("The engine returned an illegal move"));return}Ee.phase="animating",await zl(e),_n.play(e.captured?"capture":Ee.chess.inCheck()?"check":"move"),Ee.save(),It=!1,Ee.phase="human",Jt(),await So()}rv(tt,_n,()=>{tt.setPlayerColor(Ee.playerColor),tt.sync(Ee.chess),tt.setHighlights(null,[],bn)});tt.onSelect(i=>{if(tt.cinema||pt.state?.end||Bn||pt.active&&(!pt.online||!pt.state?.ready)||It||Ee.phase==="finished"||!Ee.isHumanTurn()||!ai.classList.contains("hidden"))return;const e=Ee.chess.get(i);if(!mn){if(e?.color!==Ee.playerColor)return;mn=i;const n=Ee.legalMoves(i).map(s=>s.to);tt.setHighlights(mn,n,bn),Lu.textContent=`${F("Selected square")} ${i}`;return}if(e?.color===Ee.playerColor){mn=i,tt.setHighlights(mn,Ee.legalMoves(i).map(n=>n.to),bn);return}const t=mn;if(!Ee.legalMoves(t).some(n=>n.to===i)){wn(F("Choose a highlighted square"));return}mn=null,Ee.needsPromotion(t,i)?(Ee.phase="promotion",us.classList.remove("hidden"),us.querySelector("button")?.focus(),us.querySelectorAll("[data-piece]").forEach(n=>{n.onclick=()=>{us.classList.add("hidden"),vh(t,i,n.dataset.piece)}})):vh(t,i)});function Nu(i,e){Ai.abort(),Ee.newGame(i,e),bn=null,mn=null,It=!1,tt.setPlayerColor(i),tt.setTheme(Ee.theme),tt.sync(Ee.chess),tt.setHighlights(null,[],null),ai.classList.add("hidden"),or.classList.add("hidden"),Jt(),Gl()}ke("new-game").addEventListener("click",()=>{const i=ke("color").value,e=i==="random"?Math.random()<.5?"w":"b":i;Nu(e,ke("difficulty").value)});const Mo=ke("continue");Mo.hidden=!kl.hasSave();Mo.addEventListener("click",()=>{if(!Ee.load()){wn(F("Saved game is corrupted"));return}tt.setPlayerColor(Ee.playerColor),tt.setTheme(Ee.theme),tt.sync(Ee.chess),ai.classList.add("hidden"),Jt(),(async()=>await So()||await Gl())()});ke("undo").addEventListener("click",()=>{if(Ai.abort(),It=!1,!Ee.undoDecision()){wn(F("No moves to undo"));return}mn=null,bn=null,tt.sync(Ee.chess),tt.setHighlights(null,[],null),Jt()});ke("hint").addEventListener("click",()=>{if(It||!Ee.isHumanTurn())return;const i=Ee.legalMoves(),e=i[Math.floor(Math.random()*i.length)];e&&(mn=e.from,tt.setHighlights(e.from,[e.to],bn),wn(`${F("Try")} ${e.from}–${e.to}`))});ke("camera").addEventListener("click",()=>{Yr=(Yr+1)%3,Yr===1?tt.topCamera():Yr===2?tt.flipCamera():tt.resetCamera()});const cl=ke("menu-sound");function Uu(){cl.innerHTML=ma(_n.enabled),cl.setAttribute("aria-pressed",String(_n.enabled)),ke("sound").innerHTML=ma(_n.enabled),ke("sound").setAttribute("aria-pressed",String(_n.enabled))}Uu();cl.onclick=()=>ke("sound").click();ke("sound").addEventListener("click",()=>{_n.toggle(),Uu(),ai.classList.contains("hidden")&&wn(_n.enabled?F("Sound on"):F("Sound off"))});ke("theme").addEventListener("click",()=>{Ee.theme=Ee.theme==="sunset"?"blue":"sunset",tt.setTheme(Ee.theme),pt.active||Ee.save(),Jt()});ke("menu-button").addEventListener("click",()=>{if(pt.active)return pt.leave();Ai.abort(),It=!1,ai.classList.remove("hidden"),Mo.hidden=!kl.hasSave()});function yo(i){It||Bn||!pt.online||(Bn=pt.send(void 0,i),Jt())}ke("draw").onclick=()=>yo(pt.state?.offered?"accept":"draw");ke("decline").onclick=()=>yo("decline");const nr=ke("resign-dialog");ke("resign").onclick=()=>{nr.returnValue="cancel",nr.showModal()};nr.onclose=()=>{nr.returnValue==="resign"&&!pt.state?.end&&yo("resign")};ke("rematch").onclick=()=>pt.active?yo("rematch"):Nu(Ee.playerColor,Ee.difficulty);ke("save-pgn").addEventListener("click",()=>{const i=pt.state?.end;i&&Ee.chess.setHeader("Result",i.winner===null?"1/2-1/2":i.winner==="w"?"1-0":"0-1");const e=new Blob([Ee.chess.pgn()],{type:"application/x-chess-pgn"}),t=document.createElement("a");t.href=URL.createObjectURL(e),t.download="funny-chess.pgn",t.click(),URL.revokeObjectURL(t.href)});ke("result-menu").addEventListener("click",()=>{if(pt.active)return pt.leave();or.classList.add("hidden"),ai.classList.remove("hidden")});window.addEventListener("beforeunload",()=>Ai.dispose());new URLSearchParams(location.search).has("testMode")&&(window.__quietPeakTest={capture:async i=>{ai.classList.add("hidden"),Ee.chess.load("7k/8/8/4q3/4R3/8/8/7K w - - 0 1"),tt.sync(Ee.chess);try{await tt.animateCapture("e4","e5","w",!1,i)}finally{tt.sync(Ee.chess)}},victory:async(i="w")=>{ai.classList.add("hidden"),await tt.playVictory(i)}});async function rx(i){const e=gh!==i.round;if(e){gh=i.round,bn=null,or.classList.add("hidden"),document.querySelector(".shell").classList.add("multiplayer"),Ai.abort(),Ee.chess.reset(),Ee.playerColor=i.color,tt.setPlayerColor(i.color),tt.sync(Ee.chess);for(const n of["undo","hint"])ke(n).hidden=!0;ke("room-link").hidden=!1,document.querySelector(".avatar").innerHTML=bt("user"),document.querySelector(".actions").classList.add("online-actions")}Bn=!1;const t=Ee.chess.history().length;if(i.end&&(nr.close("cancel"),us.classList.add("hidden"),Ee.phase="finished",mn=null,tt.setHighlights(null,[],bn)),!e&&i.moves.length===t){Jt();return}mn=null,us.classList.add("hidden"),It=!0;try{for(const n of i.moves.slice(t)){const s=Ee.moveUci(n.uci);if(!s)throw Error("Invalid room history");bn=[s.from,s.to],!e&&i.moves.length===t+1&&(tt.setHighlights(null,[]),await zl(s,n.exit),_n.play(s.captured?"capture":Ee.chess.inCheck()?"check":"move"))}tt.sync(Ee.chess),tt.setHighlights(null,[],bn),Ee.phase=i.end?"finished":"human",await So()}finally{It=!1,Jt()}}Wu(tt,wn);const pt=new lv(rx,Jt,wn);window.setInterval(Du,250);tt.sync(Ee.chess);Jt();Bu();ku();Gu();if(!pt.active&&(bo==="cinema"||bo==="friend")){const i=new URL(location.href);if(i.searchParams.delete("mode"),history.replaceState(history.state,"",i),bo==="cinema")ke("cinema").click();else{const e=ke("friend-back"),t=ke("create-room"),n=ai.querySelector("h2"),s=[ke("difficulty").closest("label"),ke("new-game"),ke("cinema"),Mo,ke("resume-room")].filter(r=>!r.hidden);s.forEach(r=>r.hidden=!0),n.textContent=F("Play with a friend"),t.classList.add("primary"),t.lastChild.textContent=F("Create room"),e.hidden=!1,e.onclick=()=>{s.forEach(r=>r.hidden=!1),n.textContent="Funny Chess",t.classList.remove("primary"),t.lastChild.textContent=F("Play with a friend"),e.hidden=!0,t.focus()}}}!pt.active&&!hl&&Ai.init().then(Jt);
