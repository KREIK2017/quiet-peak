(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Ba={en:"English",uk:"Українська",ru:"Русский"},wo="funny-chess-language";function fd(){const i=new URLSearchParams(location.search).get("lang");let e=null;try{e=localStorage.getItem(wo),i&&Object.hasOwn(Ba,i)&&localStorage.setItem(wo,i)}catch{}const t=i&&Object.hasOwn(Ba,i)?i:e;return t==="uk"||t==="ru"?t:"en"}const Ls=typeof location>"u"?"en":fd(),qh={King:{uk:"Король",ru:"Король"},"Pawn • Shield and club":{uk:"Пішак • Щит і дубинка",ru:"Пешка • Щит и дубинка"},"Bishop • On the whistle":{uk:"Слон • За свистком",ru:"Слон • По свистку"},"Rook • Bull rush":{uk:"Тура • На таран",ru:"Ладья • На таран"},"Knight • Full gallop":{uk:"Кінь • Повним галопом",ru:"Конь • Во весь опор"},"King • Royal slap":{uk:"Король • Королівський ляпас",ru:"Король • Королевская пощёчина"},"Queen • Divine judgement":{uk:"Ферзь • Небесна кара",ru:"Ферзь • Небесная кара"},"Expressions • Seven moods":{uk:"Емоції • Сім настроїв",ru:"Эмоции • Семь настроений"},"Missing application root":{uk:"Відсутній кореневий елемент застосунку",ru:"Нет корневого элемента приложения"},"Game panel":{uk:"Панель партії",ru:"Панель партии"},"Save screenshot as PNG":{uk:"Зберегти знімок PNG",ru:"Сохранить снимок PNG"},"Change lighting":{uk:"Змінити освітлення",ru:"Сменить освещение"},Sound:{uk:"Звук",ru:"Звук"},Oleksa:{uk:"Олекса",ru:"Олекса"},White:{uk:"Білі",ru:"Белые"},Black:{uk:"Чорні",ru:"Чёрные"},"Move list":{uk:"Запис партії",ru:"Запись партии"},"Captured pieces":{uk:"Взяті фігури",ru:"Взятые фигуры"},Draw:{uk:"Нічия",ru:"Ничья"},Resign:{uk:"Здатися",ru:"Сдаться"},Decline:{uk:"Відхилити",ru:"Отклонить"},Invite:{uk:"Запросити",ru:"Пригласить"},"Undo move":{uk:"Скасувати хід",ru:"Отменить ход"},Undo:{uk:"Назад",ru:"Назад"},"Show a possible move":{uk:"Показати можливий хід",ru:"Показать возможный ход"},Hint:{uk:"Підказка",ru:"Подсказка"},"Change view":{uk:"Змінити ракурс",ru:"Сменить ракурс"},Camera:{uk:"Камера",ru:"Камера"},"Back to menu":{uk:"До меню",ru:"В меню"},Guest:{uk:"Гість",ru:"Гость"},"Sign in with Telegram":{uk:"Увійти через Telegram",ru:"Войти через Telegram"},"Your color":{uk:"Ваш колір",ru:"Ваш цвет"},Random:{uk:"Випадково",ru:"Случайно"},"Friend timer":{uk:"Час із другом",ru:"Время с другом"},Untimed:{uk:"Без годинника",ru:"Без часов"},min:{uk:"хв",ru:"мин"},"AI level":{uk:"Рівень ШІ",ru:"Уровень ИИ"},Beginner:{uk:"Учень",ru:"Новичок"},Tactician:{uk:"Тактик",ru:"Тактик"},Master:{uk:"Майстер",ru:"Мастер"},"New game":{uk:"Нова партія",ru:"Новая партия"},"Play with a friend":{uk:"Грати з другом",ru:"Играть с другом"},Cinema:{uk:"Кінотеатр",ru:"Кинотеатр"},"Resume vs AI":{uk:"Продовжити партію з ШІ",ru:"Продолжить партию с ИИ"},"Return to room":{uk:"Повернутися в кімнату",ru:"Вернуться в комнату"},"Room link":{uk:"Посилання на кімнату",ru:"Ссылка на комнату"},"Copy link":{uk:"Скопіювати посилання",ru:"Копировать ссылку"},"Invite via Telegram":{uk:"Запросити в Telegram",ru:"Пригласить в Telegram"},"Join game":{uk:"Приєднатися до гри",ru:"Присоединиться к игре"},"Promote pawn":{uk:"Перетворення пішака",ru:"Превращение пешки"},Queen:{uk:"Ферзь",ru:"Ферзь"},Rook:{uk:"Тура",ru:"Ладья"},Bishop:{uk:"Слон",ru:"Слон"},Knight:{uk:"Кінь",ru:"Конь"},"Resign?":{uk:"Здатися?",ru:"Сдаться?"},"Your opponent will win this game.":{uk:"Партія завершиться перемогою суперника.",ru:"Соперник выиграет эту партию."},Cancel:{uk:"Скасувати",ru:"Отмена"},Rematch:{uk:"Реванш",ru:"Реванш"},"Save moves as PGN":{uk:"Зберегти ходи PGN",ru:"Сохранить ходы PGN"},"Missing element":{uk:"Відсутній елемент",ru:"Нет элемента"},"Accept draw":{uk:"Прийняти нічию",ru:"Принять ничью"},"Draw offered":{uk:"Нічию запропоновано",ru:"Ничья предложена"},"Waiting for friend…":{uk:"Чекаємо на друга…",ru:"Ждём друга…"},"Accept rematch":{uk:"Прийняти реванш",ru:"Принять реванш"},"Offer rematch":{uk:"Запропонувати реванш",ru:"Предложить реванш"},"Connection lost":{uk:"Зв’язок втрачено",ru:"Связь потеряна"},"Friend online":{uk:"Друг у грі",ru:"Друг в игре"},"Friend offline":{uk:"Друг не в мережі",ru:"Друг не в сети"},Victory:{uk:"Перемога",ru:"Победа"},Defeat:{uk:"Поразка",ru:"Поражение"},"You play White":{uk:"Ви граєте білими",ru:"Вы играете белыми"},"You play Black":{uk:"Ви граєте чорними",ru:"Вы играете чёрными"},"backup AI":{uk:"резервний ШІ",ru:"резервный ИИ"},"Evening sky":{uk:"Вечірнє небо",ru:"Вечернее небо"},"Blue hour":{uk:"Синя година",ru:"Синий час"},"Reconnecting…":{uk:"Відновлюємо зв’язок…",ru:"Восстанавливаем связь…"},"Confirming move…":{uk:"Підтверджуємо хід…",ru:"Подтверждаем ход…"},"Moving…":{uk:"Хід…",ru:"Ход…"},"Friend’s turn":{uk:"Хід друга",ru:"Ход друга"},"Oleksa is thinking…":{uk:"Олекса думає…",ru:"Олекса думает…"},"Your turn":{uk:"Ваш хід",ru:"Ваш ход"},"check!":{uk:"шах!",ru:"шах!"},"Last move:":{uk:"Останній хід:",ru:"Последний ход:"},"Starting position":{uk:"Початкова позиція",ru:"Начальная позиция"},"The chess court is in session!":{uk:"Великий шаховий суд розпочато!",ru:"Шахматный суд объявляю открытым!"},"Did someone call an air taxi for the throne?":{uk:"Трон замовляв авіатаксі?",ru:"Трон заказывал аэротакси?"},"Moves:":{uk:"Ходів:",ru:"Ходов:"},Checkmate:{uk:"Мат",ru:"Мат"},"Illegal move":{uk:"Цей хід неможливий",ru:"Недопустимый ход"},"Waiting for connection":{uk:"Очікуємо на з’єднання",ru:"Ожидаем подключения"},"Check.":{uk:"Шах.",ru:"Шах."},"The engine returned an illegal move":{uk:"Рушій повернув некоректний хід",ru:"Движок вернул недопустимый ход"},"Selected square":{uk:"Обрано поле",ru:"Выбрано поле"},"Choose a highlighted square":{uk:"Оберіть позначене поле",ru:"Выберите отмеченное поле"},"Saved game is corrupted":{uk:"Збереження пошкоджене",ru:"Сохранение повреждено"},"No moves to undo":{uk:"Немає ходу для скасування",ru:"Нечего отменять"},Try:{uk:"Спробуйте",ru:"Попробуйте"},"Sound on":{uk:"Звук увімкнено",ru:"Звук включён"},"Sound off":{uk:"Звук вимкнено",ru:"Звук выключен"},"Create room":{uk:"Створити кімнату",ru:"Создать комнату"},"Court • King behind bars":{uk:"Суд • Король за ґратами",ru:"Суд • Король за решёткой"},"Throne • Air taxi":{uk:"Трон • Авіатаксі",ru:"Трон • Аэротакси"},"Expressions • Six moods":{uk:"Емоції • Шість настроїв",ru:"Эмоции • Шесть настроений"},"Pawn • First step":{uk:"Пішак • Перший крок",ru:"Пешка • Первый шаг"},"Knight • The leap":{uk:"Кінь • Стрибок",ru:"Конь • Прыжок"},"Save frame as PNG":{uk:"Зберегти кадр PNG",ru:"Сохранить кадр PNG"},Scene:{uk:"Епізод",ru:"Эпизод"},Color:{uk:"Колір",ru:"Цвет"},"Captured piece":{uk:"Кого забирають",ru:"Кого забирают"},Pawn:{uk:"Пішак",ru:"Пешка"},Watch:{uk:"Переглянути",ru:"Смотреть"},Record:{uk:"Записати",ru:"Записать"},"Save video":{uk:"Зберегти відео",ru:"Сохранить видео"},Character:{uk:"Персонаж",ru:"Персонаж"},"This browser only supports playback.":{uk:"У цьому браузері доступний лише перегляд.",ru:"В этом браузере доступен только просмотр."},"Recording…":{uk:"Триває запис…",ru:"Идёт запись…"},"Playing…":{uk:"Триває показ…",ru:"Идёт показ…"},"Encoding MP4 ·":{uk:"Створюємо MP4 ·",ru:"Создаём MP4 ·"},frames:{uk:"кадрів",ru:"кадров"},"Frame export unavailable":{uk:"Покадровий експорт недоступний",ru:"Покадровый экспорт недоступен"},"Recording in real time…":{uk:"Запис у реальному часі…",ru:"Запись в реальном времени…"},Replay:{uk:"Повторити",ru:"Повторить"},"Playback finished.":{uk:"Показ завершено.",ru:"Показ завершён."},"Recording failed. Try Chromium.":{uk:"Не вдалося записати відео. Спробуйте Chromium.",ru:"Не удалось записать видео. Попробуйте Chromium."},"Could not play this scene.":{uk:"Не вдалося показати сцену.",ru:"Не удалось показать сцену."},Download:{uk:"Завантажити",ru:"Скачать"},MB:{uk:"МБ",ru:"МБ"},"Recording ready.":{uk:"Запис готовий.",ru:"Запись готова."},"The browser returned no video.":{uk:"Браузер не повернув відео.",ru:"Браузер не вернул видео."},"This game is open in another tab.":{uk:"Партію відкрито в іншій вкладці.",ru:"Партия открыта в другой вкладке."},"Both seats are taken.":{uk:"Обидва місця вже зайняті.",ru:"Оба места уже заняты."},"This room is missing or has expired.":{uk:"Кімната не існує або термін її дії минув.",ru:"Комната не существует или срок её действия истёк."},"Room unavailable":{uk:"Кімната недоступна",ru:"Комната недоступна"},"Invite a friend":{uk:"Запросіть друга",ru:"Пригласите друга"},"Send the link. The game starts when your friend joins. The room expires 24 hours after the last move.":{uk:"Надішліть посилання. Партія почнеться, коли друг приєднається. Кімната діє 24 години після останнього ходу.",ru:"Отправьте ссылку. Партия начнётся, когда друг присоединится. Комната действует 24 часа после последнего хода."},"Connecting…":{uk:"Підключення…",ru:"Подключение…"},"Waiting for the server.":{uk:"Очікуємо на відповідь сервера.",ru:"Ожидаем ответа сервера."},"Creating room…":{uk:"Створюємо кімнату…",ru:"Создаём комнату…"},"Preparing your invite link.":{uk:"Готуємо посилання для друга.",ru:"Готовим ссылку для друга."},"Too many rooms. Try again in a minute.":{uk:"Забагато кімнат. Спробуйте за хвилину.",ru:"Слишком много комнат. Попробуйте через минуту."},"Could not create a room. Check your connection and allow browser storage.":{uk:"Не вдалося створити кімнату. Перевірте з’єднання та дозвіл на зберігання даних у браузері.",ru:"Не удалось создать комнату. Проверьте соединение и разрешите хранение данных в браузере."},"Link copied":{uk:"Посилання скопійовано",ru:"Ссылка скопирована"},"Copied! Send the link to your friend and keep this tab open.":{uk:"Скопійовано! Надішліть посилання другу й залиште цю вкладку відкритою.",ru:"Готово! Отправьте ссылку другу и оставьте вкладку открытой."},"Copy the selected link.":{uk:"Скопіюйте виділене посилання.",ru:"Скопируйте выделенную ссылку."},"Check the room link.":{uk:"Перевірте посилання на кімнату.",ru:"Проверьте ссылку на комнату."},"You’re invited":{uk:"Вас запрошено",ru:"Вас пригласили"},"Your seat will be saved in this browser. No sign-up required.":{uk:"Місце закріпиться за цим браузером. Реєстрація не потрібна.",ru:"Место закрепится за этим браузером. Регистрация не нужна."},"Allow browser storage.":{uk:"Дозвольте зберігання даних у браузері.",ru:"Разрешите хранение данных в браузере."},"Move rejected. Updating position…":{uk:"Хід відхилено. Оновлюємо позицію…",ru:"Ход отклонён. Обновляем позицию…"},"Could not restore the position. Reload the page.":{uk:"Не вдалося відновити позицію. Оновіть сторінку.",ru:"Не удалось восстановить позицию. Обновите страницу."},"Restoring connection…":{uk:"Відновлюємо з’єднання…",ru:"Восстанавливаем соединение…"},"Server unavailable. Try reloading the page.":{uk:"Сервер не відповідає. Спробуйте оновити сторінку.",ru:"Сервер не отвечает. Попробуйте обновить страницу."},"First sign-in creates a profile with your name and photo.":{uk:"Перший вхід створить профіль із ніком і фото.",ru:"При первом входе создаётся профиль с ником и фото."},"Sign out":{uk:"Вийти",ru:"Выйти"},"Reopen the game via @FunnyChessGameBot.":{uk:"Відкрий гру заново через @FunnyChessGameBot.",ru:"Откройте игру заново через @FunnyChessGameBot."},"Sign-in canceled.":{uk:"Вхід скасовано.",ru:"Вход отменён."},"Sign-in failed. Reopen the game and try again.":{uk:"Не вдалося підтвердити вхід. Відкрий гру заново й повтори спробу.",ru:"Не удалось войти. Откройте игру заново и повторите попытку."},"Could not sign out. Try again.":{uk:"Не вдалося вийти. Спробуй ще раз.",ru:"Не удалось выйти. Попробуйте ещё раз."},"PNG screenshot":{uk:"Знімок PNG",ru:"Снимок PNG"},"Funny Chess screenshot":{uk:"Знімок Funny Chess",ru:"Снимок Funny Chess"},Close:{uk:"Закрити",ru:"Закрыть"},"Download PNG":{uk:"Завантажити PNG",ru:"Скачать PNG"},Share:{uk:"Поділитися",ru:"Поделиться"},"Could not save the PNG. Try again.":{uk:"Не вдалося створити знімок PNG. Спробуйте ще раз.",ru:"Не удалось создать снимок PNG. Попробуйте ещё раз."},"♟ Play Funny Chess with me! I’m waiting at the board.":{uk:"♟ Зіграємо у Funny Chess? Твій суперник уже за дошкою!",ru:"♟ Сыграем в Funny Chess? Я уже за доской!"},"UFO • First contact":{uk:"НЛО • Контакт на дошці",ru:"НЛО • Контакт на доске"},"Piano • The final chord":{uk:"Рояль • Останній акорд",ru:"Рояль • Последний аккорд"},"Balloon • No ticket":{uk:"Повітряна куля • Без квитка",ru:"Воздушный шар • Без билета"},"Whale • Making waves":{uk:"Кит • Море по коліна",ru:"Кит • Море по колено"},"Magician • A rabbit for a queen":{uk:"Фокусник • Кролик замість ферзя",ru:"Фокусник • Кролик вместо ферзя"},"Pterodactyl • Lunch from above":{uk:"Птеродактиль • Обід з неба",ru:"Птеродактиль • Обед с неба"},"Police • Under arrest":{uk:"Поліція • Шаховий арешт",ru:"Полиция • Шахматный арест"},"Trapdoor • Going down":{uk:"Пастка • Мінус поверх",ru:"Ловушка • Этажом ниже"},"Pistol • Black to move":{uk:"Пістолет • Хід чорних",ru:"Пистолет • Ход чёрных"},"3D chessboard. Select a piece, then a destination square.":{uk:"Тривимірна шахова дошка. Клацніть фігуру, потім поле призначення.",ru:"Трёхмерная шахматная доска. Выберите фигуру, затем поле назначения."},Stalemate:{uk:"Пат",ru:"Пат"},"Insufficient material":{uk:"Недостатньо матеріалу",ru:"Недостаточно материала"},"Threefold repetition":{uk:"Триразове повторення позиції",ru:"Троекратное повторение позиции"},"Fifty-move rule":{uk:"Правило 50 ходів",ru:"Правило 50 ходов"},"Time expired":{uk:"Час вичерпано",ru:"Время истекло"},Resignation:{uk:"Здача",ru:"Сдача"},"Draw by agreement":{uk:"За згодою гравців",ru:"По соглашению игроков"},"Draw by chess rules":{uk:"Нічия за правилами шахів",ru:"Ничья по правилам шахмат"},"Game over":{uk:"Партію завершено",ru:"Партия завершена"},"Your turn — check!":{uk:"Ваш хід — шах!",ru:"Ваш ход — шах!"},"No moves yet":{uk:"Ще немає ходів",ru:"Ходов пока нет"},Language:{uk:"Мова",ru:"Язык"},"Telegram is unavailable. You can play as a guest.":{uk:"Telegram недоступний. Можна грати як гість.",ru:"Telegram недоступен. Можно играть как гость."},Player:{uk:"Гравець",ru:"Игрок"},"Confirm sign-in in Telegram and return here.":{uk:"Підтвердь вхід у Telegram і повернися сюди.",ru:"Подтверди вход в Telegram и вернись сюда."},"Verifying your profile…":{uk:"Перевіряємо профіль…",ru:"Проверяем профиль…"},"Welcome to the Funny Chess team!":{uk:"Вітаємо в команді Funny Chess!",ru:"Добро пожаловать в команду Funny Chess!"},"Allow cookies to stay signed in.":{uk:"Дозволь файли cookie, щоб залишатися в профілі.",ru:"Разреши файлы cookie, чтобы оставаться в профиле."},"Sign-in timed out. Allow pop-ups and try again.":{uk:"Час входу вичерпано. Дозволь спливні вікна й спробуй ще раз.",ru:"Время входа истекло. Разреши всплывающие окна и попробуй снова."}};function O(i){return Ls==="en"?i:qh[i][Ls]}const pd=["Draw","Victory","Defeat","Checkmate","Stalemate","Insufficient material","Threefold repetition","Fifty-move rule","Time expired","Resignation","Draw by agreement","Draw by chess rules","Game over"];function rr(i){const e=pd.find(t=>qh[t].uk===i);return e?O(e):i}function md(){document.documentElement.lang=Ls,document.documentElement.style.setProperty("--empty-moves",JSON.stringify(O("No moves yet"))),document.documentElement.style.setProperty("--history-label",JSON.stringify(O("Move list")));const i=document.querySelector("#language");for(const[n,s]of Object.entries(Ba))i.add(new Option(s,n));i.value=Ls;const e=document.querySelectorAll("#color,#minutes,#difficulty"),t=wo+"-settings";try{const n=JSON.parse(sessionStorage.getItem(t)??"null");sessionStorage.removeItem(t);for(const s of e)Array.from(s.options).some(r=>r.value===n?.[s.id])&&(s.value=n[s.id])}catch{}i.onchange=()=>{const n=new URL(location.href);document.getElementById("friend-back").hidden||n.searchParams.set("mode","friend");try{sessionStorage.setItem(t,JSON.stringify(Object.fromEntries(Array.from(e,s=>[s.id,s.value])))),localStorage.setItem(wo,i.value),n.searchParams.delete("lang")}catch{n.searchParams.set("lang",i.value)}location.replace(n.href)}}const or=new URLSearchParams(location.search),_c=or.get("tgWebAppStartParam"),Oi=or.get("tg")==="1"||or.has("tgWebAppStartParam")||new URLSearchParams(location.hash.slice(1)).has("tgWebAppVersion"),Fl=or.get("room")||(_c?.startsWith("room_")?_c.slice(5):null),Yo=Oi&&!Fl?or.get("mode"):null;function gd(){if(!Oi)return;document.documentElement.classList.add("telegram");const i=()=>{const e=window.Telegram?.WebApp;e&&(e.ready(),e.expand(),e.isVersionAtLeast?.("7.7")&&e.disableVerticalSwipes?.())};window.Telegram?.WebApp?i():document.getElementById("telegram-sdk")?.addEventListener("load",i,{once:!0})}function $h(i){return"https://t.me/FunnyChessGameBot?startapp=room_"+encodeURIComponent(i)}function _d(i){const t="https://t.me/share/url?"+new URLSearchParams({url:$h(i),text:O("♟ Play Funny Chess with me! I’m waiting at the board.")}),n=window.Telegram?.WebApp;n?.openTelegramLink&&n.isVersionAtLeast?.("6.1")?n.openTelegramLink(t):window.open(t,"_blank","noopener,noreferrer")}function vd(){const i=document.getElementById("account"),e=document.querySelector("#login"),t=document.getElementById("nick"),n=document.getElementById("portrait"),s=document.getElementById("account-note"),r=Oi,o=crypto.randomUUID(),a=()=>window.Telegram?.WebApp?.initData;async function c(_,m){const g=await fetch("/api/account",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:_,mini:r,proof:m,language:Ls,challenge:o}),signal:AbortSignal.timeout(15e3)});if(!g.ok)throw Error("Account unavailable");return g.json()}function l(_){if(i.hidden=!1,e.disabled=!1,t.textContent=_?.name??O("Guest"),s.textContent=_?"":O("First sign-in creates a profile with your name and photo."),e.textContent=O(_?"Sign out":"Sign in with Telegram"),n.hidden=!_,n.replaceChildren(),_){const m=Array.from(_.name.replace(/^@/,""))[0]?.toUpperCase()??"♟";if(n.textContent=m,_.avatar){const g=new Image;g.alt="",g.referrerPolicy="no-referrer",g.onerror=()=>{g.parentNode===n&&(n.textContent=m)},g.src=_.avatar,n.replaceChildren(g)}}}async function f(_){if(!_){e.disabled=!1,s.textContent=O(r?"Reopen the game via @FunnyChessGameBot.":"Sign-in canceled.");return}e.disabled=!0,s.textContent=O("Verifying your profile…");try{const{profile:m,created:g}=await c("login",_);if(!m)throw Error();d(m),g&&(s.textContent=O("Welcome to the Funny Chess team!"));const x=await c("status",r?_:void 0).catch(()=>null);x&&!x.profile&&t.textContent===m.name&&(s.textContent=O("Allow cookies to stay signed in."))}catch{r||await u().catch(()=>{}),e.disabled=!1,s.textContent=O("Sign-in failed. Reopen the game and try again.")}}function d(_){l(_),e.onclick=async()=>{e.disabled=!0;try{await c("logout"),i.hidden=!0,await u()}catch{s.textContent=O("Could not sign out. Try again."),e.disabled=!1}}}async function u(){let _=await c("status");if(r&&_.resume&&a()&&(_=await c("status",a())),_.profile)return d(_.profile);if(r){l(),e.onclick=()=>{f(a())};return}const{client_id:m,nonce:g}=_;if(!m||!g)return;const x=()=>{l(),e.onclick=()=>{e.disabled=!0,s.textContent=O("Confirm sign-in in Telegram and return here.");let M=!0;const w=setTimeout(()=>{M=!1,e.disabled=!1,s.textContent=O("Sign-in timed out. Allow pop-ups and try again.")},12e4);window.Telegram?.Login?.auth({client_id:m,nonce:g,scope:_.welcome?["profile","write"]:["profile"],lang:Ls},b=>{M&&(M=!1,clearTimeout(w),f(b?.id_token))})}};if(window.Telegram?.Login)return x();const y=document.createElement("script");y.src="https://oauth.telegram.org/js/telegram-login.js?6",y.onload=x,y.onerror=()=>{l(),s.textContent=O("Telegram is unavailable. You can play as a guest."),e.disabled=!0},document.head.append(y)}const h=()=>{u().catch(()=>{i.hidden=!0})},p=document.getElementById("telegram-sdk");r&&p&&!window.Telegram?.WebApp?p.addEventListener("load",h,{once:!0}):h()}async function xd(i){const{width:e,height:t}=i,n=i.getContext("2d"),s=Math.round(Math.min(e*.039,t*.034)),r="650 "+s+'px "Inter Variable", sans-serif',o=new Image;o.src="./favicon.svg";const a="Funny Chess";await Promise.all([o.decode(),document.fonts.load(r,a).catch(()=>[])]);const c=n.createLinearGradient(0,t-s*3.6,0,t);c.addColorStop(0,"rgba(0,0,0,0)"),c.addColorStop(1,"rgba(0,0,0,.58)"),n.fillStyle=c,n.fillRect(0,t-s*3.6,e,s*3.6),n.font=r;const l=Math.round(s*1.35),f=Math.round((e-l-s*.3-n.measureText(a).width)/2),d=Math.round(t-s*1.3);return n.globalAlpha=.91,n.shadowColor="rgba(0,0,0,.65)",n.shadowBlur=s*.22,n.drawImage(o,f,d-l/2,l,l),n.fillStyle="#fff",n.textBaseline="middle",n.fillText(a,f+l+s*.3,d+s*.06),new Promise((u,h)=>i.toBlob(p=>p?u(p):h(new Error("PNG export failed")),"image/png"))}function Md(i){const e=new File([i],"funny-chess-"+Date.now()+".png",{type:"image/png"}),t=URL.createObjectURL(e),n=document.createElement("a");if(n.href=t,n.download=e.name,!Oi){document.body.append(n),n.click(),n.remove(),window.setTimeout(()=>URL.revokeObjectURL(t),6e4);return}const s=document.createElement("dialog");s.className="modal-card snapshot-preview",s.setAttribute("aria-label",O("PNG screenshot"));const r=new Image;r.src=t,r.alt=O("Funny Chess screenshot");const o=document.createElement("button");if(o.textContent=O("Close"),o.onclick=()=>s.close(),n.textContent=O("Download PNG"),s.append(r,n),navigator.canShare?.({files:[e]})){const a=document.createElement("button");a.textContent=O("Share"),a.onclick=async()=>{try{await navigator.share({files:[e]})}catch(c){c instanceof DOMException&&c.name==="AbortError"||(a.hidden=!0)}},s.append(a)}s.append(o),s.onclose=()=>{s.remove(),URL.revokeObjectURL(t)},document.body.append(s),s.showModal()}function Sd(i,e){for(const t of document.querySelectorAll("[data-snapshot]"))t.onclick=async()=>{if(!i.frameWriter)try{Md(await xd(i.snapshot()))}catch{e(O("Could not save the PNG. Try again."))}}}const Qi=i=>`<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${i}</svg>`,yd={back:"M20 12H4m7-7-7 7 7 7",undo:"M9 5 3 11l6 6M3 11h11a6 6 0 0 1 6 6v2",camera:"M3 7h4l2-3h6l2 3h4v13H3z M16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0",orbit:"M2 12a10 5 0 1 0 20 0 10 5 0 1 0-20 0M12 3v18m-3-3 3 3 3-3",hint:"M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9z M10 21h4",moon:"M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z",sun:"M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1",sound:"M3 9h4l5-4v14l-5-4H3z M16 9a5 5 0 0 1 0 6m3-9a9 9 0 0 1 0 12",mute:"M3 9h4l5-4v14l-5-4H3z M16 10l5 5m0-5-5 5",bot:"M12 3v4M5 7h14v12H5z M2 11v4m20-4v4M9 12v2m6-2v2",user:"M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0",link:"M10 14l4-4M7 11l-2 2a4.25 4.25 0 0 0 6 6l2-2m4-4 2-2a4.25 4.25 0 0 0-6-6l-2 2",copy:"M9 9h11v12H9zM5 15H3V3h11v2",send:"M3 11 21 3l-5 18-5-6-3 3v-5l8-6-6 7",play:"M6 4v16l13-8z",repeat:"M3 11a9 9 0 1 1 2 7M3 4v7h7",record:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",film:"M3 4h18v16H3zM7 4v16M17 4v16M3 9h4m10 0h4M3 15h4m10 0h4",download:"M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5",flag:"M5 21V4m0 1c6-6 8 4 15-1v10c-7 5-9-5-15 1"},Lt=i=>Qi(`<path d="${yd[i]}"/>`),za=i=>Lt(i?"sound":"mute"),vc='<img width="26" height="26" src="./favicon.svg" alt="">',bd="modulepreload",Ed=function(i,e){return new URL(i,e).href},xc={},wd=function(e,t,n){let s=Promise.resolve();if(t&&t.length>0){let l=function(f){return Promise.all(f.map(d=>Promise.resolve(d).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const o=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),c=a?.nonce||a?.getAttribute("nonce");s=l(t.map(f=>{if(f=Ed(f,n),f in xc)return;xc[f]=!0;const d=f.endsWith(".css"),u=d?'[rel="stylesheet"]':"";if(n)for(let p=o.length-1;p>=0;p--){const _=o[p];if(_.href===f&&(!d||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${u}`))return;const h=document.createElement("link");if(h.rel=d?"stylesheet":bd,d||(h.as="script"),h.crossOrigin="",h.href=f,c&&h.setAttribute("nonce",c),document.head.appendChild(h),d)return new Promise((p,_)=>{h.addEventListener("load",p),h.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${f}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})};const Ol="187",Ui={ROTATE:0,DOLLY:1,PAN:2},bs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Td=0,Mc=1,Ad=2,mo=1,Yh=2,Ks=3,es=0,Cn=1,Tn=2,Rs=0,er=1,Ga=2,Sc=3,yc=4,Rd=5,ys=100,Cd=101,Pd=102,Ld=103,Dd=104,Id=200,Nd=201,Ud=202,Fd=203,Kh=204,Zh=205,Od=206,kd=207,Bd=208,zd=209,Gd=210,Hd=211,Vd=212,Wd=213,Xd=214,Ha=0,Va=1,Wa=2,ar=3,Xa=4,qa=5,$a=6,Ya=7,Jh=0,qd=1,$d=2,pi=0,Qh=1,jh=2,eu=3,kl=4,tu=5,nu=6,iu=7,su=300,Ds=301,lr=302,Ko=303,Zo=304,To=1e3,fi=1001,Ka=1002,an=1003,Yd=1004,Or=1005,An=1006,Jo=1007,Ii=1008,Nn=1009,ru=1010,ou=1011,cr=1012,Bl=1013,ni=1014,jn=1015,ii=1016,zl=1017,Gl=1018,Is=1020,au=35902,lu=35899,cu=1021,hu=1022,ei=1023,ki=1026,Ni=1027,uu=1028,Hl=1029,ts=1030,Vl=1031,Wl=1033,go=33776,_o=33777,vo=33778,xo=33779,Za=35840,Ja=35841,Qa=35842,ja=35843,el=36196,tl=37492,nl=37496,il=37488,sl=37489,Ao=37490,rl=37491,ol=37808,al=37809,ll=37810,cl=37811,hl=37812,ul=37813,dl=37814,fl=37815,pl=37816,ml=37817,gl=37818,_l=37819,vl=37820,xl=37821,Ml=36492,Sl=36494,yl=36495,bl=36283,El=36284,Ro=36285,wl=36286,Kd=3200,Tl=0,Zd=1,Li="",Sn="srgb",Co="srgb-linear",Po="linear",At="srgb",Qo=7680,Jd=519,Qd=512,jd=513,ef=514,du=515,tf=516,nf=517,fu=518,pu=519,sf=35044,rf=35048,bc="300 es",Xn=2e3,hr=2001;function of(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Lo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function af(){const i=Lo("canvas");return i.style.display="block",i}const Ec={};function wc(...i){const e="THREE."+i.shift();console.log(e,...i)}function mu(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ye(...i){i=mu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function bt(...i){i=mu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Mo(...i){const e=i.join(" ");e in Ec||(Ec[e]=!0,Ye(...i))}function lf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const cf={[Ha]:Ha,[Wa]:$a,[Xa]:Xa,[ar]:qa,[Va]:Va,[$a]:Wa,[Ya]:Ya,[qa]:ar};class Hi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Tc=1234567;const tr=Math.PI/180,ur=180/Math.PI;function rs(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[t&63|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function Ke(i,e,t){return Math.max(e,Math.min(t,i))}function Xl(i,e){return(i%e+e)%e}function hf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function uf(i,e,t){return i!==e?(t-i)/(e-i):0}function nr(i,e,t){return(1-t)*i+t*e}function df(i,e,t,n){return nr(i,e,1-Math.exp(-t*n))}function ff(i,e=1){return e-Math.abs(Xl(i,e*2)-e)}function pf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function mf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function gf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function _f(i,e){return i+Math.random()*(e-i)}function vf(i){return i*(.5-Math.random())}function xf(i){i!==void 0&&(Tc=i);let e=Tc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Mf(i){return i*tr}function Sf(i){return i*ur}function yf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function bf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function gu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ef(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),f=o((e+n)/2),d=r((e-n)/2),u=o((e-n)/2),h=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*f,c*d,c*u,a*l);break;case"YZY":i.set(c*u,a*f,c*d,a*l);break;case"ZXZ":i.set(c*d,c*u,a*f,a*l);break;case"XZX":i.set(a*f,c*p,c*h,a*l);break;case"YXY":i.set(c*h,a*f,c*p,a*l);break;case"ZYZ":i.set(c*p,c*h,a*f,a*l);break;default:Ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ql(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _u(i,e){if(e.constructor===Float32Array)return i;const t=ql(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function vu(i,e){if(e.constructor===Float32Array)return i;const t=ql(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const et={DEG2RAD:tr,RAD2DEG:ur,generateUUID:rs,clamp:Ke,euclideanModulo:Xl,mapLinear:hf,inverseLerp:uf,lerp:nr,damp:df,pingpong:ff,smoothstep:pf,smootherstep:mf,randInt:gf,randFloat:_f,randFloatSpread:vf,seededRandom:xf,degToRad:Mf,radToDeg:Sf,isPowerOfTwo:yf,ceilPowerOfTwo:bf,floorPowerOfTwo:gu,setQuaternionFromProperEuler:Ef,normalize:vu,denormalize:_u},dc=class dc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};dc.prototype.isVector2=!0;let he=dc;class _i{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],f=n[s+2],d=n[s+3],u=r[o+0],h=r[o+1],p=r[o+2],_=r[o+3];if(d!==_||c!==u||l!==h||f!==p){let m=c*u+l*h+f*p+d*_;m<0&&(u=-u,h=-h,p=-p,_=-_,m=-m);let g=1-a;if(m<.9995){const x=Math.acos(m),y=Math.sin(x);g=Math.sin(g*x)/y,a=Math.sin(a*x)/y,c=c*g+u*a,l=l*g+h*a,f=f*g+p*a,d=d*g+_*a}else{c=c*g+u*a,l=l*g+h*a,f=f*g+p*a,d=d*g+_*a;const x=1/Math.sqrt(c*c+l*l+f*f+d*d);c*=x,l*=x,f*=x,d*=x}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],f=n[s+3],d=r[o],u=r[o+1],h=r[o+2],p=r[o+3];return e[t]=a*p+f*d+c*h-l*u,e[t+1]=c*p+f*u+l*d-a*h,e[t+2]=l*p+f*h+a*u-c*d,e[t+3]=f*p-a*d-c*u-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),f=a(s/2),d=a(r/2),u=c(n/2),h=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=u*f*d+l*h*p,this._y=l*h*d-u*f*p,this._z=l*f*p+u*h*d,this._w=l*f*d-u*h*p;break;case"YXZ":this._x=u*f*d+l*h*p,this._y=l*h*d-u*f*p,this._z=l*f*p-u*h*d,this._w=l*f*d+u*h*p;break;case"ZXY":this._x=u*f*d-l*h*p,this._y=l*h*d+u*f*p,this._z=l*f*p+u*h*d,this._w=l*f*d-u*h*p;break;case"ZYX":this._x=u*f*d-l*h*p,this._y=l*h*d+u*f*p,this._z=l*f*p-u*h*d,this._w=l*f*d+u*h*p;break;case"YZX":this._x=u*f*d+l*h*p,this._y=l*h*d+u*f*p,this._z=l*f*p-u*h*d,this._w=l*f*d-u*h*p;break;case"XZY":this._x=u*f*d-l*h*p,this._y=l*h*d-u*f*p,this._z=l*f*p+u*h*d,this._w=l*f*d+u*h*p;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],f=t[6],d=t[10],u=n+a+d;if(u>0){const h=.5/Math.sqrt(u+1);this._w=.25/h,this._x=(f-c)*h,this._y=(r-l)*h,this._z=(o-s)*h}else if(n>a&&n>d){const h=2*Math.sqrt(1+n-a-d);this._w=(f-c)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+l)/h}else if(a>d){const h=2*Math.sqrt(1+a-n-d);this._w=(r-l)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(c+f)/h}else{const h=2*Math.sqrt(1+d-n-a);this._w=(o-s)/h,this._x=(r+l)/h,this._y=(c+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,f=t._w;return this._x=n*f+o*a+s*l-r*c,this._y=s*f+o*c+r*a-n*l,this._z=r*f+o*l+n*c-s*a,this._w=o*f-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){const l=Math.acos(a),f=Math.sin(l);c=Math.sin(c*l)/f,t=Math.sin(t*l)/f,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const fc=class fc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ac.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ac.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),f=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+c*l+o*d-a*f,this.y=n+c*f+a*l-r*d,this.z=s+c*d+r*f-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jo.copy(this).projectOnVector(e),this.sub(jo)}reflect(e){return this.sub(jo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};fc.prototype.isVector3=!0;let I=fc;const jo=new I,Ac=new _i,pc=class pc{constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){const f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=t,f[4]=r,f[5]=c,f[6]=n,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],f=n[4],d=n[7],u=n[2],h=n[5],p=n[8],_=s[0],m=s[3],g=s[6],x=s[1],y=s[4],M=s[7],w=s[2],b=s[5],v=s[8];return r[0]=o*_+a*x+c*w,r[3]=o*m+a*y+c*b,r[6]=o*g+a*M+c*v,r[1]=l*_+f*x+d*w,r[4]=l*m+f*y+d*b,r[7]=l*g+f*M+d*v,r[2]=u*_+h*x+p*w,r[5]=u*m+h*y+p*b,r[8]=u*g+h*M+p*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8];return t*o*f-t*a*l-n*r*f+n*a*c+s*r*l-s*o*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],d=f*o-a*l,u=a*c-f*r,h=l*r-o*c,p=t*d+n*u+s*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return e[0]=d*_,e[1]=(s*l-f*n)*_,e[2]=(a*n-s*o)*_,e[3]=u*_,e[4]=(f*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=h*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return Mo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ea.makeScale(e,t)),this}rotate(e){return Mo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ea.makeRotation(-e)),this}translate(e,t){return Mo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ea.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};pc.prototype.isMatrix3=!0;let je=pc;const ea=new je,Rc=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cc=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wf(){const i={enabled:!0,workingColorSpace:Co,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===At&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===At&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Li?Po:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Co]:{primaries:e,whitePoint:n,transfer:Po,toXYZ:Rc,fromXYZ:Cc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:e,whitePoint:n,transfer:At,toXYZ:Rc,fromXYZ:Cc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),i}const vt=wf();function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ls;class Tf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ls===void 0&&(ls=Lo("canvas")),ls.width=e.width,ls.height=e.height;const s=ls.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ls}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Lo("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=mi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(mi(t[n]/255)*255):t[n]=mi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Af=0;class $l{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=rs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ta(s[o].image)):r.push(ta(s[o]))}else r=ta(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function ta(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Tf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}let Rf=0;const na=new I;class _n extends Hi{constructor(e=_n.DEFAULT_IMAGE,t=_n.DEFAULT_MAPPING,n=fi,s=fi,r=An,o=Ii,a=ei,c=Nn,l=_n.DEFAULT_ANISOTROPY,f=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=rs(),this.name="",this.source=new $l(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(na).x}get height(){return this.source.getSize(na).y}get depth(){return this.source.getSize(na).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==su)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case To:e.x=e.x-Math.floor(e.x);break;case fi:e.x=e.x<0?0:1;break;case Ka:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case To:e.y=e.y-Math.floor(e.y);break;case fi:e.y=e.y<0?0:1;break;case Ka:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=su;_n.DEFAULT_ANISOTROPY=1;const mc=class mc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],f=c[4],d=c[8],u=c[1],h=c[5],p=c[9],_=c[2],m=c[6],g=c[10];if(Math.abs(f-u)<.01&&Math.abs(d-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(f+u)<.1&&Math.abs(d+_)<.1&&Math.abs(p+m)<.1&&Math.abs(l+h+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(l+1)/2,M=(h+1)/2,w=(g+1)/2,b=(f+u)/4,v=(d+_)/4,S=(p+m)/4;return y>M&&y>w?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=b/n,r=v/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=v/r,s=S/r),this.set(n,s,r,t),this}let x=Math.sqrt((m-p)*(m-p)+(d-_)*(d-_)+(u-f)*(u-f));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(d-_)/x,this.z=(u-f)/x,this.w=Math.acos((l+h+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};mc.prototype.isVector4=!0;let Ft=mc;class Cf extends Hi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new _n({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new $l(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ti extends Cf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class xu extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Pf extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const ko=class ko{constructor(e,t,n,s,r,o,a,c,l,f,d,u,h,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,f,d,u,h,p,_,m)}set(e,t,n,s,r,o,a,c,l,f,d,u,h,p,_,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=f,g[10]=d,g[14]=u,g[3]=h,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ko().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/cs.setFromMatrixColumn(e,0).length(),r=1/cs.setFromMatrixColumn(e,1).length(),o=1/cs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const u=o*f,h=o*d,p=a*f,_=a*d;t[0]=c*f,t[4]=-c*d,t[8]=l,t[1]=h+p*l,t[5]=u-_*l,t[9]=-a*c,t[2]=_-u*l,t[6]=p+h*l,t[10]=o*c}else if(e.order==="YXZ"){const u=c*f,h=c*d,p=l*f,_=l*d;t[0]=u+_*a,t[4]=p*a-h,t[8]=o*l,t[1]=o*d,t[5]=o*f,t[9]=-a,t[2]=h*a-p,t[6]=_+u*a,t[10]=o*c}else if(e.order==="ZXY"){const u=c*f,h=c*d,p=l*f,_=l*d;t[0]=u-_*a,t[4]=-o*d,t[8]=p+h*a,t[1]=h+p*a,t[5]=o*f,t[9]=_-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const u=o*f,h=o*d,p=a*f,_=a*d;t[0]=c*f,t[4]=p*l-h,t[8]=u*l+_,t[1]=c*d,t[5]=_*l+u,t[9]=h*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const u=o*c,h=o*l,p=a*c,_=a*l;t[0]=c*f,t[4]=_-u*d,t[8]=p*d+h,t[1]=d,t[5]=o*f,t[9]=-a*f,t[2]=-l*f,t[6]=h*d+p,t[10]=u-_*d}else if(e.order==="XZY"){const u=o*c,h=o*l,p=a*c,_=a*l;t[0]=c*f,t[4]=-d,t[8]=l*f,t[1]=u*d+_,t[5]=o*f,t[9]=h*d-p,t[2]=p*d-h,t[6]=a*f,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lf,e,Df)}lookAt(e,t,n){const s=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Si.crossVectors(n,Ln),Si.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Si.crossVectors(n,Ln)),Si.normalize(),kr.crossVectors(Ln,Si),s[0]=Si.x,s[4]=kr.x,s[8]=Ln.x,s[1]=Si.y,s[5]=kr.y,s[9]=Ln.y,s[2]=Si.z,s[6]=kr.z,s[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],f=n[1],d=n[5],u=n[9],h=n[13],p=n[2],_=n[6],m=n[10],g=n[14],x=n[3],y=n[7],M=n[11],w=n[15],b=s[0],v=s[4],S=s[8],A=s[12],R=s[1],L=s[5],U=s[9],N=s[13],D=s[2],H=s[6],K=s[10],X=s[14],te=s[3],q=s[7],$=s[11],ee=s[15];return r[0]=o*b+a*R+c*D+l*te,r[4]=o*v+a*L+c*H+l*q,r[8]=o*S+a*U+c*K+l*$,r[12]=o*A+a*N+c*X+l*ee,r[1]=f*b+d*R+u*D+h*te,r[5]=f*v+d*L+u*H+h*q,r[9]=f*S+d*U+u*K+h*$,r[13]=f*A+d*N+u*X+h*ee,r[2]=p*b+_*R+m*D+g*te,r[6]=p*v+_*L+m*H+g*q,r[10]=p*S+_*U+m*K+g*$,r[14]=p*A+_*N+m*X+g*ee,r[3]=x*b+y*R+M*D+w*te,r[7]=x*v+y*L+M*H+w*q,r[11]=x*S+y*U+M*K+w*$,r[15]=x*A+y*N+M*X+w*ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],f=e[2],d=e[6],u=e[10],h=e[14],p=e[3],_=e[7],m=e[11],g=e[15],x=c*h-l*u,y=a*h-l*d,M=a*u-c*d,w=o*h-l*f,b=o*u-c*f,v=o*d-a*f;return t*(_*x-m*y+g*M)-n*(p*x-m*w+g*b)+s*(p*y-_*w+g*v)-r*(p*M-_*b+m*v)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],f=e[10];return t*(o*f-a*l)-n*(r*f-a*c)+s*(r*l-o*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],d=e[9],u=e[10],h=e[11],p=e[12],_=e[13],m=e[14],g=e[15],x=t*a-n*o,y=t*c-s*o,M=t*l-r*o,w=n*c-s*a,b=n*l-r*a,v=s*l-r*c,S=f*_-d*p,A=f*m-u*p,R=f*g-h*p,L=d*m-u*_,U=d*g-h*_,N=u*g-h*m,D=x*N-y*U+M*L+w*R-b*A+v*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/D;return e[0]=(a*N-c*U+l*L)*H,e[1]=(s*U-n*N-r*L)*H,e[2]=(_*v-m*b+g*w)*H,e[3]=(u*b-d*v-h*w)*H,e[4]=(c*R-o*N-l*A)*H,e[5]=(t*N-s*R+r*A)*H,e[6]=(m*M-p*v-g*y)*H,e[7]=(f*v-u*M+h*y)*H,e[8]=(o*U-a*R+l*S)*H,e[9]=(n*R-t*U-r*S)*H,e[10]=(p*b-_*M+g*x)*H,e[11]=(d*M-f*b-h*x)*H,e[12]=(a*A-o*L-c*S)*H,e[13]=(t*L-n*A+s*S)*H,e[14]=(_*y-p*w-m*x)*H,e[15]=(f*w-d*y+u*x)*H,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,f=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,f*a+n,f*c-s*o,0,l*c-s*a,f*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,f=o+o,d=a+a,u=r*l,h=r*f,p=r*d,_=o*f,m=o*d,g=a*d,x=c*l,y=c*f,M=c*d,w=n.x,b=n.y,v=n.z;return s[0]=(1-(_+g))*w,s[1]=(h+M)*w,s[2]=(p-y)*w,s[3]=0,s[4]=(h-M)*b,s[5]=(1-(u+g))*b,s[6]=(m+x)*b,s[7]=0,s[8]=(p+y)*v,s[9]=(m-x)*v,s[10]=(1-(u+_))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=cs.set(s[0],s[1],s[2]).length();const a=cs.set(s[4],s[5],s[6]).length(),c=cs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Gn.copy(this);const l=1/o,f=1/a,d=1/c;return Gn.elements[0]*=l,Gn.elements[1]*=l,Gn.elements[2]*=l,Gn.elements[4]*=f,Gn.elements[5]*=f,Gn.elements[6]*=f,Gn.elements[8]*=d,Gn.elements[9]*=d,Gn.elements[10]*=d,t.setFromRotationMatrix(Gn),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=Xn,c=!1){const l=this.elements,f=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),h=(n+s)/(n-s);let p,_;if(c)p=r/(o-r),_=o*r/(o-r);else if(a===Xn)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===hr)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Xn,c=!1){const l=this.elements,f=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),h=-(n+s)/(n-s);let p,_;if(c)p=1/(o-r),_=o/(o-r);else if(a===Xn)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===hr)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ko.prototype.isMatrix4=!0;let It=ko;const cs=new I,Gn=new It,Lf=new I(0,0,0),Df=new I(1,1,1),Si=new I,kr=new I,Ln=new I,Pc=new It,Lc=new _i;class Bi{constructor(e=0,t=0,n=0,s=Bi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],f=s[9],d=s[2],u=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ke(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,h),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Pc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Lc.setFromEuler(this),this.setFromQuaternion(Lc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Bi.DEFAULT_ORDER="XYZ";class Yl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let If=0;const Dc=new I,hs=new _i,ai=new It,Br=new I,Hs=new I,Nf=new I,Uf=new _i,Ic=new I(1,0,0),Nc=new I(0,1,0),Uc=new I(0,0,1),Fc={type:"added"},Ff={type:"removed"},us={type:"childadded",child:null},ia={type:"childremoved",child:null};class cn extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=cn.DEFAULT_UP.clone();const e=new I,t=new Bi,n=new _i,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new It},normalMatrix:{value:new je}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=cn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hs.setFromAxisAngle(e,t),this.quaternion.multiply(hs),this}rotateOnWorldAxis(e,t){return hs.setFromAxisAngle(e,t),this.quaternion.premultiply(hs),this}rotateX(e){return this.rotateOnAxis(Ic,e)}rotateY(e){return this.rotateOnAxis(Nc,e)}rotateZ(e){return this.rotateOnAxis(Uc,e)}translateOnAxis(e,t){return Dc.copy(e).applyQuaternion(this.quaternion),this.position.add(Dc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ic,e)}translateY(e){return this.translateOnAxis(Nc,e)}translateZ(e){return this.translateOnAxis(Uc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Br.copy(e):Br.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(Hs,Br,this.up):ai.lookAt(Br,Hs,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),hs.setFromRotationMatrix(ai),this.quaternion.premultiply(hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(bt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fc),us.child=e,this.dispatchEvent(us),us.child=null):bt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ff),ia.child=e,this.dispatchEvent(ia),ia.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fc),us.child=e,this.dispatchEvent(us),us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,e,Nf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,Uf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){const d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),f=o(e.images),d=o(e.shapes),u=o(e.skeletons),h=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),h.length>0&&(n.animations=h),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const c=[];for(const l in a){const f=a[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}cn.DEFAULT_UP=new I(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Rt extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Of={type:"move"};class sa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),g=this._getHandJoint(l,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const f=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=f.position.distanceTo(d.position),h=.02,p=.005;l.inputState.pinching&&u>h+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=h-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Of)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Rt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},zr={h:0,s:0,l:0};function ra(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class mt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=vt.workingColorSpace){return this.r=e,this.g=t,this.b=n,vt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=vt.workingColorSpace){if(e=Xl(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ra(o,r,e+1/3),this.g=ra(o,r,e),this.b=ra(o,r,e-1/3)}return vt.colorSpaceToWorking(this,s),this}setStyle(e,t=Sn){function n(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Sn){const n=Mu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mi(e.r),this.g=mi(e.g),this.b=mi(e.b),this}copyLinearToSRGB(e){return this.r=Cs(e.r),this.g=Cs(e.g),this.b=Cs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Sn){return vt.workingToColorSpace(pn.copy(this),e),Math.round(Ke(pn.r*255,0,255))*65536+Math.round(Ke(pn.g*255,0,255))*256+Math.round(Ke(pn.b*255,0,255))}getHexString(e=Sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(pn.copy(this),t);const n=pn.r,s=pn.g,r=pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const f=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=f<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=Sn){vt.workingToColorSpace(pn.copy(this),e);const t=pn.r,n=pn.g,s=pn.b;return e!==Sn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(yi),this.setHSL(yi.h+e,yi.s+t,yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(yi),e.getHSL(zr);const n=nr(yi.h,zr.h,t),s=nr(yi.s,zr.s,t),r=nr(yi.l,zr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const pn=new mt;mt.NAMES=Mu;class Do{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new mt(e),this.near=t,this.far=n}clone(){return new Do(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class kf extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bi,this.environmentIntensity=1,this.environmentRotation=new Bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Hn=new I,li=new I,oa=new I,ci=new I,ds=new I,fs=new I,Oc=new I,aa=new I,la=new I,ca=new I,ha=new Ft,ua=new Ft,da=new Ft;class Wn{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Hn.subVectors(e,t),s.cross(Hn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Hn.subVectors(s,t),li.subVectors(n,t),oa.subVectors(e,t);const o=Hn.dot(Hn),a=Hn.dot(li),c=Hn.dot(oa),l=li.dot(li),f=li.dot(oa),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;const u=1/d,h=(l*c-a*f)*u,p=(o*f-a*c)*u;return r.set(1-h-p,p,h)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ci.x),c.addScaledVector(o,ci.y),c.addScaledVector(a,ci.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return ha.setScalar(0),ua.setScalar(0),da.setScalar(0),ha.fromBufferAttribute(e,t),ua.fromBufferAttribute(e,n),da.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ha,r.x),o.addScaledVector(ua,r.y),o.addScaledVector(da,r.z),o}static isFrontFacing(e,t,n,s){return Hn.subVectors(n,t),li.subVectors(e,t),Hn.cross(li).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Hn.cross(li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Wn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Wn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Wn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Wn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Wn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;ds.subVectors(s,n),fs.subVectors(r,n),aa.subVectors(e,n);const c=ds.dot(aa),l=fs.dot(aa);if(c<=0&&l<=0)return t.copy(n);la.subVectors(e,s);const f=ds.dot(la),d=fs.dot(la);if(f>=0&&d<=f)return t.copy(s);const u=c*d-f*l;if(u<=0&&c>=0&&f<=0&&c-f>0)return o=c/(c-f),t.copy(n).addScaledVector(ds,o);ca.subVectors(e,r);const h=ds.dot(ca),p=fs.dot(ca);if(p>=0&&h<=p)return t.copy(r);const _=h*l-c*p;if(_<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(fs,a);const m=f*p-h*d;if(m<=0&&d-f>=0&&h-p>=0)return Oc.subVectors(r,s),a=(d-f)/(d-f+(h-p)),t.copy(s).addScaledVector(Oc,a);const g=1/(m+_+u);return o=_*g,a=u*g,t.copy(n).addScaledVector(ds,o).addScaledVector(fs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ns{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Vn):Vn.fromBufferAttribute(r,o),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Gr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gr.copy(n.boundingBox)),Gr.applyMatrix4(e.matrixWorld),this.union(Gr)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vs),Hr.subVectors(this.max,Vs),ps.subVectors(e.a,Vs),ms.subVectors(e.b,Vs),gs.subVectors(e.c,Vs),bi.subVectors(ms,ps),Ei.subVectors(gs,ms),qi.subVectors(ps,gs);let t=[0,-bi.z,bi.y,0,-Ei.z,Ei.y,0,-qi.z,qi.y,bi.z,0,-bi.x,Ei.z,0,-Ei.x,qi.z,0,-qi.x,-bi.y,bi.x,0,-Ei.y,Ei.x,0,-qi.y,qi.x,0];return!fa(t,ps,ms,gs,Hr)||(t=[1,0,0,0,1,0,0,0,1],!fa(t,ps,ms,gs,Hr))?!1:(Vr.crossVectors(bi,Ei),t=[Vr.x,Vr.y,Vr.z],fa(t,ps,ms,gs,Hr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const hi=[new I,new I,new I,new I,new I,new I,new I,new I],Vn=new I,Gr=new ns,ps=new I,ms=new I,gs=new I,bi=new I,Ei=new I,qi=new I,Vs=new I,Hr=new I,Vr=new I,$i=new I;function fa(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){$i.fromArray(i,r);const a=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),c=e.dot($i),l=t.dot($i),f=n.dot($i);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}const Wt=new I,Wr=new he;let Bf=0;class Fi extends Hi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=sf,this.updateRanges=[],this.gpuType=jn,this.version=0,this._normalizationScale=e!==void 0?ql(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wr.fromBufferAttribute(this,t),Wr.applyMatrix3(e),this.setXY(t,Wr.x,Wr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):_u(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):vu(e,this.array)}}class Su extends Fi{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class yu extends Fi{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class rt extends Fi{constructor(e,t,n){super(new Float32Array(e),t,n)}}const zf=new ns,Ws=new I,pa=new I;class Kl{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):zf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ws.subVectors(e,this.center);const t=Ws.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ws,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ws.copy(e.center).add(pa)),this.expandByPoint(Ws.copy(e.center).sub(pa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Gf=0;const On=new It,ma=new cn,_s=new I,Dn=new ns,Xs=new ns,en=new I;class qt extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(of(e)?yu:Su)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,n){return On.makeTranslation(e,t,n),this.applyMatrix4(On),this}scale(e,t,n){return On.makeScale(e,t,n),this.applyMatrix4(On),this}lookAt(e){return ma.lookAt(e),ma.updateMatrix(),this.applyMatrix4(ma.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ns);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Xs.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Dn.min,Xs.min),Dn.expandByPoint(en),en.addVectors(Dn.max,Xs.max),Dn.expandByPoint(en)):(Dn.expandByPoint(Xs.min),Dn.expandByPoint(Xs.max))}Dn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)en.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(en));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)en.fromBufferAttribute(a,l),c&&(_s.fromBufferAttribute(e,l),en.add(_s)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Fi(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],c=[],l=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new I,c[A]=new I;const f=new I,d=new I,u=new I,h=new he,p=new he,_=new he,m=new I,g=new I;function x(A,R,L){l[A]=l[R]=l[L]=1,f.fromBufferAttribute(n,A),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,L),h.fromBufferAttribute(r,A),p.fromBufferAttribute(r,R),_.fromBufferAttribute(r,L),d.sub(f),u.sub(f),p.sub(h),_.sub(h);const U=1/(p.x*_.y-_.x*p.y);isFinite(U)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(U),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(U),a[A].add(m),a[R].add(m),a[L].add(m),c[A].add(g),c[R].add(g),c[L].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let A=0,R=y.length;A<R;++A){const L=y[A],U=L.start,N=L.count;for(let D=U,H=U+N;D<H;D+=3)x(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const M=new I,w=new I,b=new I,v=new I;function S(A){b.fromBufferAttribute(s,A),v.copy(b);const R=a[A];M.copy(R),M.sub(b.multiplyScalar(b.dot(R))).normalize(),w.crossVectors(v,R);const U=w.dot(c[A])<0?-1:1;o.setXYZW(A,M.x,M.y,M.z,U)}for(let A=0,R=n.count;A<R;++A)l[A]&&S(A);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Fi(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,h=n.count;u<h;u++)n.setXYZ(u,0,0,0);const s=new I,r=new I,o=new I,a=new I,c=new I,l=new I,f=new I,d=new I;if(e)for(let u=0,h=e.count;u<h;u+=3){const p=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),f.subVectors(o,r),d.subVectors(s,r),f.cross(d),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(f),c.add(f),l.add(f),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,h=t.count;u<h;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),f.subVectors(o,r),d.subVectors(s,r),f.cross(d),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(a,c){const l=a.array,f=a.itemSize,d=a.normalized,u=new l.constructor(c.length*f);let h=0,p=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?h=c[_]*a.data.stride+a.offset:h=c[_]*f;for(let g=0;g<f;g++)u[p++]=l[h++]}return new Fi(u,f,d)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new qt,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let f=0,d=l.length;f<d;f++){const u=l[f],h=e(u,n);c.push(h)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],f=[];for(let d=0,u=l.length;d<u;d++){const h=l[d];f.push(h.toJSON(e.data))}f.length>0&&(s[c]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const f=s[l];this.setAttribute(l,f.clone(t))}const r=e.morphAttributes;for(const l in r){const f=[],d=r[l];for(let u=0,h=d.length;u<h;u++)f.push(d[u].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,f=o.length;l<f;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ga=new I,Hf=new I,Vf=new je;class Jn{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=ga.subVectors(n,t).cross(Hf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(ga),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Vf.getNormalMatrix(e),s=this.coplanarPoint(ga).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Wf=0;class xr extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=rs(),this.name="",this.type="Material",this.blending=er,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kh,this.blendDst=Zh,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qo,this.stencilZFail=Qo,this.stencilZPass=Qo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new mt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Jn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new he().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new he().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const ui=new I,_a=new I,Xr=new I,qr=new I;class Zl{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ui.copy(this.origin).addScaledVector(this.direction,t),ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){_a.copy(e).add(t).multiplyScalar(.5),Xr.copy(t).sub(e).normalize(),qr.copy(this.origin).sub(_a);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Xr),a=qr.dot(this.direction),c=-qr.dot(Xr),l=qr.lengthSq(),f=Math.abs(1-o*o);let d,u,h,p;if(f>0)if(d=o*c-a,u=o*a-c,p=r*f,d>=0)if(u>=-p)if(u<=p){const _=1/f;d*=_,u*=_,h=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),h=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),h=-d*d+u*(u+2*c)+l;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),h=-d*d+u*(u+2*c)+l):u<=p?(d=0,u=Math.min(Math.max(-r,-c),r),h=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),h=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),h=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(_a).addScaledVector(Xr,u),h}intersectSphere(e,t){if(e.radius<0)return null;ui.subVectors(e.center,this.origin);const n=ui.dot(this.direction),s=ui.dot(ui)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c;const l=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),f>=0?(r=(e.min.y-u.y)*f,o=(e.max.y-u.y)*f):(r=(e.max.y-u.y)*f,o=(e.min.y-u.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ui)!==null}intersectTriangle(e,t,n,s,r){const o=this.origin,a=this.direction,c=a.x,l=a.y,f=a.z,d=e.x-o.x,u=e.y-o.y,h=e.z-o.z,p=t.x-o.x,_=t.y-o.y,m=t.z-o.z,g=n.x-o.x,x=n.y-o.y,y=n.z-o.z,M=Math.abs(c),w=Math.abs(l),b=Math.abs(f);let v,S,A,R,L,U,N,D,H,K,X,te;if(M>=w&&M>=b?(A=c,U=d,H=p,te=g,c>=0?(v=l,S=f,R=u,L=h,N=_,D=m,K=x,X=y):(v=f,S=l,R=h,L=u,N=m,D=_,K=y,X=x)):w>=b?(A=l,U=u,H=_,te=x,l>=0?(v=f,S=c,R=h,L=d,N=m,D=p,K=y,X=g):(v=c,S=f,R=d,L=h,N=p,D=m,K=g,X=y)):(A=f,U=h,H=m,te=y,f>=0?(v=c,S=l,R=d,L=u,N=p,D=_,K=g,X=x):(v=l,S=c,R=u,L=d,N=_,D=p,K=x,X=g)),A===0)return null;const q=v/A,$=S/A,ee=1/A,Se=R-q*U,Le=L-$*U,j=N-q*H,me=D-$*H,Pe=K-q*te,Ne=X-$*te,ge=Pe*me-Ne*j,Be=Se*Ne-Le*Pe,Ct=j*Le-me*Se;if(s){if(ge<0||Be<0||Ct<0)return null}else if((ge<0||Be<0||Ct<0)&&(ge>0||Be>0||Ct>0))return null;const We=ge+Be+Ct;if(We===0)return null;const nt=ee*(ge*U+Be*H+Ct*te);return(We>0?nt<0:nt>0)?null:this.at(nt/We,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class rn extends xr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=Jh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const kc=new It,Yi=new Zl,$r=new Kl,Bc=new I,Yr=new I,Kr=new I,Zr=new I,va=new I,Jr=new I,zc=new I,Qr=new I;class tt extends cn{constructor(e=new qt,t=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){Jr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const f=a[c],d=r[c];f!==0&&(va.fromBufferAttribute(d,e),o?Jr.addScaledVector(va,f):Jr.addScaledVector(va.sub(t),f))}t.add(Jr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$r.copy(n.boundingSphere),$r.applyMatrix4(r),Yi.copy(e.ray).recast(e.near),!($r.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere($r,Bc)===null||Yi.origin.distanceToSquared(Bc)>(e.far-e.near)**2))&&(kc.copy(r).invert(),Yi.copy(e.ray).applyMatrix4(kc),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Yi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,u=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=u.length;p<_;p++){const m=u[p],g=o[m.materialIndex],x=Math.max(m.start,h.start),y=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let M=x,w=y;M<w;M+=3){const b=a.getX(M),v=a.getX(M+1),S=a.getX(M+2);s=jr(this,g,e,n,l,f,d,b,v,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,h.start),_=Math.min(a.count,h.start+h.count);for(let m=p,g=_;m<g;m+=3){const x=a.getX(m),y=a.getX(m+1),M=a.getX(m+2);s=jr(this,o,e,n,l,f,d,x,y,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,_=u.length;p<_;p++){const m=u[p],g=o[m.materialIndex],x=Math.max(m.start,h.start),y=Math.min(c.count,Math.min(m.start+m.count,h.start+h.count));for(let M=x,w=y;M<w;M+=3){const b=M,v=M+1,S=M+2;s=jr(this,g,e,n,l,f,d,b,v,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,h.start),_=Math.min(c.count,h.start+h.count);for(let m=p,g=_;m<g;m+=3){const x=m,y=m+1,M=m+2;s=jr(this,o,e,n,l,f,d,x,y,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Xf(i,e,t,n,s,r,o,a){let c;if(e.side===Cn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===es,a),c===null)return null;Qr.copy(a),Qr.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Qr);return l<t.near||l>t.far?null:{distance:l,point:Qr.clone(),object:i}}function jr(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Yr),i.getVertexPosition(c,Kr),i.getVertexPosition(l,Zr);const f=Xf(i,e,t,n,Yr,Kr,Zr,zc);if(f){const d=new I;Wn.getBarycoord(zc,Yr,Kr,Zr,d),s&&(f.uv=Wn.getInterpolatedAttribute(s,a,c,l,d,new he)),r&&(f.uv1=Wn.getInterpolatedAttribute(r,a,c,l,d,new he)),o&&(f.normal=Wn.getInterpolatedAttribute(o,a,c,l,d,new I),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new I,materialIndex:0};Wn.getNormal(Yr,Kr,Zr,u.normal),f.face=u,f.barycoord=d}return f}class qf extends _n{constructor(e=null,t=1,n=1,s,r,o,a,c,l=an,f=an,d,u){super(null,o,a,c,l,f,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ki=new Kl,$f=new he(.5,.5),eo=new I;class dr{constructor(e=new Jn,t=new Jn,n=new Jn,s=new Jn,r=new Jn,o=new Jn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Xn,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],f=r[4],d=r[5],u=r[6],h=r[7],p=r[8],_=r[9],m=r[10],g=r[11],x=r[12],y=r[13],M=r[14],w=r[15];if(s[0].setComponents(l-o,h-f,g-p,w-x).normalize(),s[1].setComponents(l+o,h+f,g+p,w+x).normalize(),s[2].setComponents(l+a,h+d,g+_,w+y).normalize(),s[3].setComponents(l-a,h-d,g-_,w-y).normalize(),n)s[4].setComponents(c,u,m,M).normalize(),s[5].setComponents(l-c,h-u,g-m,w-M).normalize();else if(s[4].setComponents(l-c,h-u,g-m,w-M).normalize(),t===Xn)s[5].setComponents(l+c,h+u,g+m,w+M).normalize();else if(t===hr)s[5].setComponents(c,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(e){Ki.center.set(0,0,0);const t=$f.distanceTo(e.center);return Ki.radius=.7071067811865476+t,Ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(eo.x=s.normal.x>0?e.max.x:e.min.x,eo.y=s.normal.y>0?e.max.y:e.min.y,eo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(eo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Gc=new It;class Jl{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Gc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new dr),n[s].setFromProjectionMatrix(Gc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new dr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new Jl().copy(this)}}class bu extends _n{constructor(e=[],t=Ds,n,s,r,o,a,c,l,f){super(e,t,n,s,r,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Eu extends _n{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ns extends _n{constructor(e,t,n=ni,s,r,o,a=an,c=an,l,f=ki,d=1){if(f!==ki&&f!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:d};super(u,s,r,o,a,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $l(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class wu extends Ns{constructor(e,t=ni,n=Ds,s,r,o=an,a=an,c,l=ki){const f={width:e,height:e,depth:1},d=[f,f,f,f,f,f];super(e,e,t,n,s,r,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Tu extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Zt extends qt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],f=[],d=[];let u=0,h=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(f,3)),this.setAttribute("uv",new rt(d,2));function p(_,m,g,x,y,M,w,b,v,S,A){const R=M/v,L=w/S,U=M/2,N=w/2,D=b/2,H=v+1,K=S+1;let X=0,te=0;const q=new I;for(let $=0;$<K;$++){const ee=$*L-N;for(let Se=0;Se<H;Se++){const Le=Se*R-U;q[_]=Le*x,q[m]=ee*y,q[g]=D,l.push(q.x,q.y,q.z),q[_]=0,q[m]=0,q[g]=b>0?1:-1,f.push(q.x,q.y,q.z),d.push(Se/v),d.push(1-$/S),X+=1}}for(let $=0;$<S;$++)for(let ee=0;ee<v;ee++){const Se=u+ee+H*$,Le=u+ee+H*($+1),j=u+(ee+1)+H*($+1),me=u+(ee+1)+H*$;c.push(Se,Le,me),c.push(Le,j,me),te+=6}a.addGroup(h,te,A),h+=te,u+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ql extends qt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],c=[],l=[],f=t/2,d=Math.PI/2*e,u=t,h=2*d+u,p=n*2+r,_=s+1,m=new I,g=new I;for(let x=0;x<=p;x++){let y=0,M=0,w=0,b=0;if(x<=n){const A=x/n,R=A*Math.PI/2;M=-f-e*Math.cos(R),w=e*Math.sin(R),b=-e*Math.cos(R),y=A*d}else if(x<=n+r){const A=(x-n)/r;M=-f+A*t,w=e,b=0,y=d+A*u}else{const A=(x-n-r)/n,R=A*Math.PI/2;M=f+e*Math.sin(R),w=e*Math.cos(R),b=e*Math.sin(R),y=d+u+A*d}const v=Math.max(0,Math.min(1,y/h));let S=0;x===0?S=.5/s:x===p&&(S=-.5/s);for(let A=0;A<=s;A++){const R=A/s,L=R*Math.PI*2,U=Math.sin(L),N=Math.cos(L);g.x=-w*N,g.y=M,g.z=w*U,a.push(g.x,g.y,g.z),m.set(-w*N,b,w*U),m.normalize(),c.push(m.x,m.y,m.z),l.push(R+S,v)}if(x>0){const A=(x-1)*_;for(let R=0;R<s;R++){const L=A+R,U=A+R+1,N=x*_+R,D=x*_+R+1;o.push(L,U,N),o.push(U,D,N)}}}this.setIndex(o),this.setAttribute("position",new rt(a,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ql(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Io extends qt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new I,f=new he;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){const h=n+d/t*s;l.x=e*Math.cos(h),l.y=e*Math.sin(h),o.push(l.x,l.y,l.z),a.push(0,0,1),f.x=(o[u]/e+1)/2,f.y=(o[u+1]/e+1)/2,c.push(f.x,f.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(a,3)),this.setAttribute("uv",new rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Io(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class qn extends qt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const f=[],d=[],u=[],h=[];let p=0;const _=[],m=n/2;let g=0;x(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(f),this.setAttribute("position",new rt(d,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(h,2));function x(){const M=new I,w=new I;let b=0;const v=(t-e)/n;for(let S=0;S<=r;S++){const A=[],R=S/r,L=R*(t-e)+e;for(let U=0;U<=s;U++){const N=U/s,D=N*c+a,H=Math.sin(D),K=Math.cos(D);w.x=L*H,w.y=-R*n+m,w.z=L*K,d.push(w.x,w.y,w.z),M.set(H,v,K).normalize(),u.push(M.x,M.y,M.z),h.push(N,1-R),A.push(p++)}_.push(A)}for(let S=0;S<s;S++)for(let A=0;A<r;A++){const R=_[A][S],L=_[A+1][S],U=_[A+1][S+1],N=_[A][S+1];(e>0||A!==0)&&(f.push(R,L,N),b+=3),(t>0||A!==r-1)&&(f.push(L,U,N),b+=3)}l.addGroup(g,b,0),g+=b}function y(M){const w=p,b=new he,v=new I;let S=0;const A=M===!0?e:t,R=M===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,m*R,0),u.push(0,R,0),h.push(.5,.5),p++;const L=p;for(let U=0;U<=s;U++){const D=U/s*c+a,H=Math.cos(D),K=Math.sin(D);v.x=A*K,v.y=m*R,v.z=A*H,d.push(v.x,v.y,v.z),u.push(0,R,0),b.x=H*.5+.5,b.y=K*.5*R+.5,h.push(b.x,b.y),p++}for(let U=0;U<s;U++){const N=w+U,D=L+U;M===!0?f.push(D,D+1,N):f.push(D+1,D,N),S+=3}l.addGroup(g,S,M===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Es extends qn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Es(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Mr extends qt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),l(n),f(),this.setAttribute("position",new rt(r,3)),this.setAttribute("normal",new rt(r.slice(),3)),this.setAttribute("uv",new rt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const y=new I,M=new I,w=new I;for(let b=0;b<t.length;b+=3)h(t[b+0],y),h(t[b+1],M),h(t[b+2],w),c(y,M,w,x)}function c(x,y,M,w){const b=w+1,v=[];for(let S=0;S<=b;S++){v[S]=[];const A=x.clone().lerp(M,S/b),R=y.clone().lerp(M,S/b),L=b-S;for(let U=0;U<=L;U++)U===0&&S===b?v[S][U]=A:v[S][U]=A.clone().lerp(R,U/L)}for(let S=0;S<b;S++)for(let A=0;A<2*(b-S)-1;A++){const R=Math.floor(A/2);A%2===0?(u(v[S][R+1]),u(v[S+1][R]),u(v[S][R])):(u(v[S][R+1]),u(v[S+1][R+1]),u(v[S+1][R]))}}function l(x){const y=new I;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(x),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function f(){const x=new I;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];const M=m(x)/2/Math.PI+.5,w=g(x)/Math.PI+.5;o.push(M,1-w)}p(),d()}function d(){for(let x=0;x<o.length;x+=6){const y=o[x+0],M=o[x+2],w=o[x+4],b=Math.max(y,M,w),v=Math.min(y,M,w);b>.9&&v<.1&&(y<.2&&(o[x+0]+=1),M<.2&&(o[x+2]+=1),w<.2&&(o[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function h(x,y){const M=x*3;y.x=e[M+0],y.y=e[M+1],y.z=e[M+2]}function p(){const x=new I,y=new I,M=new I,w=new I,b=new he,v=new he,S=new he;for(let A=0,R=0;A<r.length;A+=9,R+=6){x.set(r[A+0],r[A+1],r[A+2]),y.set(r[A+3],r[A+4],r[A+5]),M.set(r[A+6],r[A+7],r[A+8]),b.set(o[R+0],o[R+1]),v.set(o[R+2],o[R+3]),S.set(o[R+4],o[R+5]),w.copy(x).add(y).add(M).divideScalar(3);const L=m(w);_(b,R+0,x,L),_(v,R+2,y,L),_(S,R+4,M,L)}}function _(x,y,M,w){w<0&&x.x===1&&(o[y]=x.x-1),M.x===0&&M.z===0&&(o[y]=w/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mr(e.vertices,e.indices,e.radius,e.detail)}}class on extends Mr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new on(e.radius,e.detail)}}class si{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const f=n[s],u=n[s+1]-f,h=(o-f)/u;return(s+h)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new he:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new I,s=[],r=[],o=[],a=new I,c=new It;for(let h=0;h<=e;h++){const p=h/e;s[h]=this.getTangentAt(p,new I)}r[0]=new I,o[0]=new I;let l=Number.MAX_VALUE;const f=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=l&&(l=f,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Ke(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(c.makeRotationAxis(a,p))}o[h].crossVectors(s[h],r[h])}if(t===!0){let h=Math.acos(Ke(r[0].dot(r[e]),-1,1));h/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(h=-h);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],h*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class jl extends si{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new he){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const f=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,h=l-this.aY;c=u*f-h*d+this.aX,l=u*d+h*f+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Yf extends jl{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ec(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,f,d){let u=(o-r)/l-(a-r)/(l+f)+(a-o)/f,h=(a-o)/f-(c-o)/(f+d)+(c-a)/d;u*=f,h*=f,s(o,a,u,h)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const Hc=new I,Vc=new I,xa=new ec,Ma=new ec,Sa=new ec;class Au extends si{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,f;this.closed||a>0?l=s[(a-1)%r]:(Vc.subVectors(s[0],s[1]).add(s[0]),l=Vc);const d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(Hc.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Hc),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(d),h),_=Math.pow(d.distanceToSquared(u),h),m=Math.pow(u.distanceToSquared(f),h);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),xa.initNonuniformCatmullRom(l.x,d.x,u.x,f.x,p,_,m),Ma.initNonuniformCatmullRom(l.y,d.y,u.y,f.y,p,_,m),Sa.initNonuniformCatmullRom(l.z,d.z,u.z,f.z,p,_,m)}else this.curveType==="catmullrom"&&(xa.initCatmullRom(l.x,d.x,u.x,f.x,this.tension),Ma.initCatmullRom(l.y,d.y,u.y,f.y,this.tension),Sa.initCatmullRom(l.z,d.z,u.z,f.z,this.tension));return n.set(xa.calc(c),Ma.calc(c),Sa.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Wc(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Kf(i,e){const t=1-i;return t*t*e}function Zf(i,e){return 2*(1-i)*i*e}function Jf(i,e){return i*i*e}function ir(i,e,t,n){return Kf(i,e)+Zf(i,t)+Jf(i,n)}function Qf(i,e){const t=1-i;return t*t*t*e}function jf(i,e){const t=1-i;return 3*t*t*i*e}function e0(i,e){return 3*(1-i)*i*i*e}function t0(i,e){return i*i*i*e}function sr(i,e,t,n,s){return Qf(i,e)+jf(i,t)+e0(i,n)+t0(i,s)}class Ru extends si{constructor(e=new he,t=new he,n=new he,s=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new he){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(sr(e,s.x,r.x,o.x,a.x),sr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class n0 extends si{constructor(e=new I,t=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new I){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(sr(e,s.x,r.x,o.x,a.x),sr(e,s.y,r.y,o.y,a.y),sr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Cu extends si{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class i0 extends si{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Pu extends si{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ir(e,s.x,r.x,o.x),ir(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Lu extends si{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ir(e,s.x,r.x,o.x),ir(e,s.y,r.y,o.y),ir(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Du extends si{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],f=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Wc(a,c.x,l.x,f.x,d.x),Wc(a,c.y,l.y,f.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new he().fromArray(s))}return this}}var No=Object.freeze({__proto__:null,ArcCurve:Yf,CatmullRomCurve3:Au,CubicBezierCurve:Ru,CubicBezierCurve3:n0,EllipseCurve:jl,LineCurve:Cu,LineCurve3:i0,QuadraticBezierCurve:Pu,QuadraticBezierCurve3:Lu,SplineCurve:Du});class s0 extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new No[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const f=c[l];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new No[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Xc extends s0{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Cu(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Pu(this.currentPoint.clone(),new he(e,t),new he(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new Ru(this.currentPoint.clone(),new he(e,t),new he(n,s),new he(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Du(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){const l=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+l,t+f,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){const l=new jl(e,t,n,s,r,o,a,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const f=l.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Iu extends Xc{constructor(e){super(e),this.uuid=rs(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Xc().fromJSON(s))}return this}}function r0(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Nu(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=h0(i,e,r,t)),i.length>80*t){a=i[0],c=i[1];let f=a,d=c;for(let u=t;u<s;u+=t){const h=i[u],p=i[u+1];h<a&&(a=h),p<c&&(c=p),h>f&&(f=h),p>d&&(d=p)}l=Math.max(f-a,d-c),l=l!==0?32767/l:0}return fr(r,o,t,a,c,l,0),o}function Nu(i,e,t,n,s){let r;if(s===S0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=qc(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=qc(o/n|0,i[o],i[o+1],r);return r&&Us(r,r.next)&&(mr(r),r=r.next),r}function is(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Us(t,t.next)||Ot(t.prev,t,t.next)===0)){if(mr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function fr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&m0(i,n,s,r);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?a0(i,n,s,r):o0(i)){e.push(c.i,i.i,l.i),mr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=l0(is(i),e),fr(i,e,t,n,s,r,2)):o===2&&c0(i,e,t,n,s,r):fr(is(i),e,t,n,s,r,1);break}}}function o0(i){const e=i.prev,t=i,n=i.next;if(Ot(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,f=Math.min(s,r,o),d=Math.min(a,c,l),u=Math.max(s,r,o),h=Math.max(a,c,l);let p=n.next;for(;p!==e;){if(p.x>=f&&p.x<=u&&p.y>=d&&p.y<=h&&Zs(s,a,r,c,o,l,p.x,p.y)&&Ot(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function a0(i,e,t,n){const s=i.prev,r=i,o=i.next;if(Ot(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,f=s.y,d=r.y,u=o.y,h=Math.min(a,c,l),p=Math.min(f,d,u),_=Math.max(a,c,l),m=Math.max(f,d,u),g=Al(h,p,e,t,n),x=Al(_,m,e,t,n);let y=i.prevZ,M=i.nextZ;for(;y&&y.z>=g&&M&&M.z<=x;){if(y.x>=h&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&Zs(a,f,c,d,l,u,y.x,y.y)&&Ot(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=h&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Zs(a,f,c,d,l,u,M.x,M.y)&&Ot(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=g;){if(y.x>=h&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&Zs(a,f,c,d,l,u,y.x,y.y)&&Ot(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=x;){if(M.x>=h&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Zs(a,f,c,d,l,u,M.x,M.y)&&Ot(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function l0(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Us(n,s)&&Fu(n,t,t.next,s)&&pr(n,s)&&pr(s,n)&&(e.push(n.i,t.i,s.i),mr(t),mr(t.next),t=i=s),t=t.next}while(t!==i);return is(t)}function c0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&v0(o,a)){let c=Ou(o,a);o=is(o,o.next),c=is(c,c.next),fr(o,e,t,n,s,r,0),fr(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function h0(i,e,t,n){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Nu(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(_0(l))}s.sort(u0);for(let r=0;r<s.length;r++)t=d0(s[r],t);return t}function u0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function d0(i,e){const t=f0(i,e);if(!t)return e;const n=Ou(t,i);return is(n,n.next),is(t,t.next)}function f0(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,o;if(Us(i,t))return t;do{if(Us(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,c=o.x,l=o.y;let f=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Uu(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){const d=Math.abs(s-t.y)/(n-t.x);pr(t,i)&&(d<f||d===f&&(t.x>o.x||t.x===o.x&&p0(o,t)))&&(o=t,f=d)}t=t.next}while(t!==a);return o}function p0(i,e){return Ot(i.prev,i,e.prev)<0&&Ot(e.next,i,i.next)<0}function m0(i,e,t,n){let s=i;do s.z===0&&(s.z=Al(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,g0(s)}function g0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Al(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function _0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Uu(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Zs(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Uu(i,e,t,n,s,r,o,a)}function v0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!x0(i,e)&&(pr(i,e)&&pr(e,i)&&M0(i,e)&&(Ot(i.prev,i,e.prev)||Ot(i,e.prev,e))||Us(i,e)&&Ot(i.prev,i,i.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Us(i,e){return i.x===e.x&&i.y===e.y}function Fu(i,e,t,n){const s=no(Ot(i,e,t)),r=no(Ot(i,e,n)),o=no(Ot(t,n,i)),a=no(Ot(t,n,e));return!!(s!==r&&o!==a||s===0&&to(i,t,e)||r===0&&to(i,n,e)||o===0&&to(t,i,n)||a===0&&to(t,e,n))}function to(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function no(i){return i>0?1:i<0?-1:0}function x0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Fu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function pr(i,e){return Ot(i.prev,i,i.next)<0?Ot(i,e,i.next)>=0&&Ot(i,i.prev,e)>=0:Ot(i,e,i.prev)<0||Ot(i,i.next,e)<0}function M0(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ou(i,e){const t=Rl(i.i,i.x,i.y),n=Rl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function qc(i,e,t,n){const s=Rl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function mr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Rl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function S0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class y0{static triangulate(e,t,n=2){return r0(e,t,n)}}class ws{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return ws.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];$c(e),Yc(n,e);let o=e.length;t.forEach($c);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Yc(n,t[c]);const a=y0.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function $c(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Yc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class tc extends qt{constructor(e=new Iu([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new rt(s,3)),this.setAttribute("uv",new rt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:h-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:b0;let y,M=!1,w,b,v,S;if(g){y=g.getSpacedPoints(f),M=!0,u=!1;const ce=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(f,ce),b=new I,v=new I,S=new I}u||(m=0,h=0,p=0,_=0);const A=a.extractPoints(l);let R=A.shape;const L=A.holes;if(!ws.isClockWise(R)){R=R.reverse();for(let ce=0,ve=L.length;ce<ve;ce++){const xe=L[ce];ws.isClockWise(xe)&&(L[ce]=xe.reverse())}}function N(ce){const xe=10000000000000001e-36;let De=ce[0];for(let Te=1;Te<=ce.length;Te++){const Qe=Te%ce.length,Oe=ce[Qe],ht=Oe.x-De.x,dt=Oe.y-De.y,gt=ht*ht+dt*dt,z=Math.max(Math.abs(Oe.x),Math.abs(Oe.y),Math.abs(De.x),Math.abs(De.y)),Bt=xe*z*z;if(gt<=Bt){ce.splice(Qe,1),Te--;continue}De=Oe}}N(R),L.forEach(N);const D=L.length,H=R;for(let ce=0;ce<D;ce++){const ve=L[ce];R=R.concat(ve)}function K(ce,ve,xe){return ve||bt("ExtrudeGeometry: vec does not exist"),ce.clone().addScaledVector(ve,xe)}const X=R.length;function te(ce,ve,xe){let De,Te,Qe;const Oe=ce.x-ve.x,ht=ce.y-ve.y,dt=xe.x-ce.x,gt=xe.y-ce.y,z=Oe*Oe+ht*ht,Bt=Oe*gt-ht*dt;if(Math.abs(Bt)>Number.EPSILON){const ot=Math.sqrt(z),Tt=Math.sqrt(dt*dt+gt*gt),Ee=ve.x-ht/ot,Nt=ve.y+Oe/ot,He=xe.x-gt/Tt,qe=xe.y+dt/Tt,P=((He-Ee)*gt-(qe-Nt)*dt)/(Oe*gt-ht*dt);De=Ee+Oe*P-ce.x,Te=Nt+ht*P-ce.y;const E=De*De+Te*Te;if(E<=2)return new he(De,Te);Qe=Math.sqrt(E/2)}else{let ot=!1;Oe>Number.EPSILON?dt>Number.EPSILON&&(ot=!0):Oe<-Number.EPSILON?dt<-Number.EPSILON&&(ot=!0):Math.sign(ht)===Math.sign(gt)&&(ot=!0),ot?(De=-ht,Te=Oe,Qe=Math.sqrt(z)):(De=Oe,Te=ht,Qe=Math.sqrt(z/2))}return new he(De/Qe,Te/Qe)}const q=[];for(let ce=0,ve=H.length,xe=ve-1,De=ce+1;ce<ve;ce++,xe++,De++)xe===ve&&(xe=0),De===ve&&(De=0),q[ce]=te(H[ce],H[xe],H[De]);const $=[];let ee,Se=q.concat();for(let ce=0,ve=D;ce<ve;ce++){const xe=L[ce];ee=[];for(let De=0,Te=xe.length,Qe=Te-1,Oe=De+1;De<Te;De++,Qe++,Oe++)Qe===Te&&(Qe=0),Oe===Te&&(Oe=0),ee[De]=te(xe[De],xe[Qe],xe[Oe]);$.push(ee),Se=Se.concat(ee)}let Le;if(m===0)Le=ws.triangulateShape(H,L);else{const ce=[],ve=[];for(let xe=0;xe<m;xe++){const De=xe/m,Te=h*Math.cos(De*Math.PI/2),Qe=p*Math.sin(De*Math.PI/2)+_;for(let Oe=0,ht=H.length;Oe<ht;Oe++){const dt=K(H[Oe],q[Oe],Qe);Be(dt.x,dt.y,-Te),De===0&&ce.push(dt)}for(let Oe=0,ht=D;Oe<ht;Oe++){const dt=L[Oe];ee=$[Oe];const gt=[];for(let z=0,Bt=dt.length;z<Bt;z++){const ot=K(dt[z],ee[z],Qe);Be(ot.x,ot.y,-Te),De===0&&gt.push(ot)}De===0&&ve.push(gt)}}Le=ws.triangulateShape(ce,ve)}const j=Le.length,me=p+_;for(let ce=0;ce<X;ce++){const ve=u?K(R[ce],Se[ce],me):R[ce];M?(v.copy(w.normals[0]).multiplyScalar(ve.x),b.copy(w.binormals[0]).multiplyScalar(ve.y),S.copy(y[0]).add(v).add(b),Be(S.x,S.y,S.z)):Be(ve.x,ve.y,0)}for(let ce=1;ce<=f;ce++)for(let ve=0;ve<X;ve++){const xe=u?K(R[ve],Se[ve],me):R[ve];M?(v.copy(w.normals[ce]).multiplyScalar(xe.x),b.copy(w.binormals[ce]).multiplyScalar(xe.y),S.copy(y[ce]).add(v).add(b),Be(S.x,S.y,S.z)):Be(xe.x,xe.y,d/f*ce)}for(let ce=m-1;ce>=0;ce--){const ve=ce/m,xe=h*Math.cos(ve*Math.PI/2),De=p*Math.sin(ve*Math.PI/2)+_;for(let Te=0,Qe=H.length;Te<Qe;Te++){const Oe=K(H[Te],q[Te],De);Be(Oe.x,Oe.y,d+xe)}for(let Te=0,Qe=L.length;Te<Qe;Te++){const Oe=L[Te];ee=$[Te];for(let ht=0,dt=Oe.length;ht<dt;ht++){const gt=K(Oe[ht],ee[ht],De);M?Be(gt.x,gt.y+y[f-1].y,y[f-1].x+xe):Be(gt.x,gt.y,d+xe)}}}Pe(),Ne();function Pe(){const ce=s.length/3;if(u){let ve=0,xe=X*ve;for(let De=0;De<j;De++){const Te=Le[De];Ct(Te[2]+xe,Te[1]+xe,Te[0]+xe)}ve=f+m*2,xe=X*ve;for(let De=0;De<j;De++){const Te=Le[De];Ct(Te[0]+xe,Te[1]+xe,Te[2]+xe)}}else{for(let ve=0;ve<j;ve++){const xe=Le[ve];Ct(xe[2],xe[1],xe[0])}for(let ve=0;ve<j;ve++){const xe=Le[ve];Ct(xe[0]+X*f,xe[1]+X*f,xe[2]+X*f)}}n.addGroup(ce,s.length/3-ce,0)}function Ne(){const ce=s.length/3;let ve=0;ge(H,ve),ve+=H.length;for(let xe=0,De=L.length;xe<De;xe++){const Te=L[xe];ge(Te,ve),ve+=Te.length}n.addGroup(ce,s.length/3-ce,1)}function ge(ce,ve){let xe=ce.length;for(;--xe>=0;){const De=xe;let Te=xe-1;Te<0&&(Te=ce.length-1);for(let Qe=0,Oe=f+m*2;Qe<Oe;Qe++){const ht=X*Qe,dt=X*(Qe+1),gt=ve+De+ht,z=ve+Te+ht,Bt=ve+Te+dt,ot=ve+De+dt;We(gt,z,Bt,ot)}}}function Be(ce,ve,xe){c.push(ce),c.push(ve),c.push(xe)}function Ct(ce,ve,xe){nt(ce),nt(ve),nt(xe);const De=s.length/3,Te=x.generateTopUV(n,s,De-3,De-2,De-1);ct(Te[0]),ct(Te[1]),ct(Te[2])}function We(ce,ve,xe,De){nt(ce),nt(ve),nt(De),nt(ve),nt(xe),nt(De);const Te=s.length/3,Qe=x.generateSideWallUV(n,s,Te-6,Te-3,Te-2,Te-1);ct(Qe[0]),ct(Qe[1]),ct(Qe[3]),ct(Qe[1]),ct(Qe[2]),ct(Qe[3])}function nt(ce){s.push(c[ce*3+0]),s.push(c[ce*3+1]),s.push(c[ce*3+2])}function ct(ce){r.push(ce.x),r.push(ce.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return E0(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new No[s.type]().fromJSON(s)),new tc(n,e.options)}}const b0={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],f=e[s*3+1];return[new he(r,o),new he(a,c),new he(l,f)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],f=e[n*3+1],d=e[n*3+2],u=e[s*3],h=e[s*3+1],p=e[s*3+2],_=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-f)<Math.abs(o-l)?[new he(o,1-c),new he(l,1-d),new he(u,1-p),new he(_,1-g)]:[new he(a,1-c),new he(f,1-d),new he(h,1-p),new he(m,1-g)]}};function E0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Sr extends Mr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Sr(e.radius,e.detail)}}class nc extends qt{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ke(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],f=1/t,d=new I,u=new he,h=new I,p=new I,_=new I;let m=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,h.x=g*1,h.y=-m,h.z=g*0,_.copy(h),h.normalize(),c.push(h.x,h.y,h.z);break;case e.length-1:_.normalize(),c.push(_.x,_.y,_.z);break;default:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,h.x=g*1,h.y=-m,h.z=g*0,p.copy(h),h.x+=_.x,h.y+=_.y,h.z+=_.z,h.normalize(),c.push(h.x,h.y,h.z),_.copy(p)}for(let x=0;x<=t;x++){const y=n+x*f*s,M=Math.sin(y),w=Math.cos(y);for(let b=0;b<=e.length-1;b++){d.x=e[b].x*M,d.y=e[b].y,d.z=e[b].x*w,o.push(d.x,d.y,d.z),u.x=x/t,u.y=b/(e.length-1),a.push(u.x,u.y);const v=c[3*b+0]*M,S=c[3*b+1],A=c[3*b+0]*w;l.push(v,S,A)}}for(let x=0;x<t;x++)for(let y=0;y<e.length-1;y++){const M=y+x*e.length,w=M,b=M+e.length,v=M+e.length+1,S=M+1;r.push(w,b,S),r.push(v,S,b)}this.setIndex(r),this.setAttribute("position",new rt(o,3)),this.setAttribute("uv",new rt(a,2)),this.setAttribute("normal",new rt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nc(e.points,e.segments,e.phiStart,e.phiLength)}}class kt extends Mr{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new kt(e.radius,e.detail)}}class yr extends qt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,f=c+1,d=e/a,u=t/c,h=[],p=[],_=[],m=[];for(let g=0;g<f;g++){const x=g*u-o;for(let y=0;y<l;y++){const M=y*d-r;p.push(M,-x,0),_.push(0,0,1),m.push(y/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let x=0;x<a;x++){const y=x+l*g,M=x+l*(g+1),w=x+1+l*(g+1),b=x+1+l*g;h.push(y,M,b),h.push(M,w,b)}this.setIndex(h),this.setAttribute("position",new rt(p,3)),this.setAttribute("normal",new rt(_,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yr(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ps extends qt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],f=[];let d=e;const u=(t-e)/s,h=new I,p=new he;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){const g=r+m/n*o;h.x=d*Math.cos(g),h.y=d*Math.sin(g),c.push(h.x,h.y,h.z),l.push(0,0,1),p.x=(h.x/t+1)/2,p.y=(h.y/t+1)/2,f.push(p.x,p.y)}d+=u}for(let _=0;_<s;_++){const m=_*(n+1);for(let g=0;g<n;g++){const x=g+m,y=x,M=x+n+1,w=x+n+2,b=x+1;a.push(y,M,b),a.push(M,w,b)}}this.setIndex(a),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ps(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class bn extends qt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const f=[],d=new I,u=new I,h=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){const x=[],y=g/n,M=o+y*a,w=e*Math.cos(M),b=Math.sqrt(e*e-w*w);let v=0;g===0&&o===0?v=.5/t:g===n&&c===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){const A=S/t,R=s+A*r;d.x=-b*Math.cos(R),d.y=w,d.z=b*Math.sin(R),p.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(A+v,1-y),x.push(l++)}f.push(x)}for(let g=0;g<n;g++)for(let x=0;x<t;x++){const y=f[g][x+1],M=f[g][x],w=f[g+1][x],b=f[g+1][x+1];(g!==0||o>0)&&h.push(y,M,b),(g!==n-1||c<Math.PI)&&h.push(M,w,b)}this.setIndex(h),this.setAttribute("position",new rt(p,3)),this.setAttribute("normal",new rt(_,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Pn extends qt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);const c=[],l=[],f=[],d=[],u=new I,h=new I,p=new I;for(let _=0;_<=n;_++){const m=o+_/n*a;for(let g=0;g<=s;g++){const x=g/s*r;h.x=(e+t*Math.cos(m))*Math.cos(x),h.y=(e+t*Math.cos(m))*Math.sin(x),h.z=t*Math.sin(m),l.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),p.subVectors(h,u).normalize(),f.push(p.x,p.y,p.z),d.push(g/s),d.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){const g=(s+1)*_+m-1,x=(s+1)*(_-1)+m-1,y=(s+1)*(_-1)+m,M=(s+1)*_+m;c.push(g,x,M),c.push(x,y,M)}this.setIndex(c),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(f,3)),this.setAttribute("uv",new rt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class ic extends qt{constructor(e=new Lu(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new I,c=new I,l=new he;let f=new I;const d=[],u=[],h=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new rt(d,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(h,2));function _(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),x(),g()}function m(y){f=e.getPointAt(y/t,f);const M=o.normals[y],w=o.binormals[y];for(let b=0;b<=s;b++){const v=b/s*Math.PI*2,S=Math.sin(v),A=-Math.cos(v);c.x=A*M.x+S*w.x,c.y=A*M.y+S*w.y,c.z=A*M.z+S*w.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=f.x+n*c.x,a.y=f.y+n*c.y,a.z=f.z+n*c.z,d.push(a.x,a.y,a.z)}}function g(){for(let y=1;y<=t;y++)for(let M=1;M<=s;M++){const w=(s+1)*(y-1)+(M-1),b=(s+1)*y+(M-1),v=(s+1)*y+M,S=(s+1)*(y-1)+M;p.push(w,b,S),p.push(b,v,S)}}function x(){for(let y=0;y<=t;y++)for(let M=0;M<=s;M++)l.x=y/t,l.y=M/s,h.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new ic(new No[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Fs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Kc(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Kc(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Mn(i){const e={};for(let t=0;t<i.length;t++){const n=Fs(i[t]);for(const s in n)e[s]=n[s]}return e}function Kc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function w0(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ku(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}const T0={clone:Fs,merge:Mn};var A0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,R0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class zi extends xr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=A0,this.fragmentShader=R0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fs(e.uniforms),this.uniformsGroups=w0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new mt().setHex(s.value);break;case"v2":this.uniforms[n].value=new he().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"m3":this.uniforms[n].value=new je().fromArray(s.value);break;case"m4":this.uniforms[n].value=new It().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class C0 extends zi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class gn extends xr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tl,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class P0 extends xr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class L0 extends xr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class sc extends cn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class D0 extends sc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new mt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const ya=new It,Zc=new I,Jc=new I;class Bu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dr,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Zc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zc),Jc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ya.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ya,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===hr||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(ya)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const io=new I,so=new _i,Kn=new I;class zu extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(io,so,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(io,so,Kn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(io,so,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(io,so,Kn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const wi=new I,Qc=new he,jc=new he;class kn extends zu{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ur*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(tr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ur*2*Math.atan(Math.tan(tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wi.x,wi.y).multiplyScalar(-e/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-e/wi.z)}getViewSize(e,t){return this.getViewBounds(e,Qc,jc),t.subVectors(jc,Qc)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(tr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class I0 extends Bu{constructor(){super(new kn(90,1,.5,500)),this.isPointLightShadow=!0}}class Bo extends sc{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new I0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Gu extends zu{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class N0 extends Bu{constructor(){super(new Gu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class eh extends sc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new N0}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const vs=-90,xs=1;class Cl extends cn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new kn(vs,xs,e,t);s.layers=this.layers,this.add(s);const r=new kn(vs,xs,e,t);r.layers=this.layers,this.add(r);const o=new kn(vs,xs,e,t);o.layers=this.layers,this.add(o);const a=new kn(vs,xs,e,t);a.layers=this.layers,this.add(a);const c=new kn(vs,xs,e,t);c.layers=this.layers,this.add(c);const l=new kn(vs,xs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,f]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(d,u,h),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class U0 extends kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const th=new It;class F0{constructor(e,t,n=0,s=1/0){this.ray=new Zl(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Yl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):bt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return th.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(th),this}intersectObject(e,t=!0,n=[]){return Pl(e,this,n,t),n.sort(nh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Pl(e[s],this,n,t);return n.sort(nh),n}}function nh(i,e){return i.distance-e.distance}function Pl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Pl(r[o],e,t,!0)}}class Uo{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ke(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ke(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const ih=new I,ro=new I,Ms=new I,Ss=new I,ba=new I,O0=new I,k0=new I;class B0{constructor(e=new I,t=new I){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){ih.subVectors(e,this.start),ro.subVectors(this.end,this.start);const n=ro.dot(ro);if(n===0)return 0;let r=ro.dot(ih)/n;return t&&(r=Ke(r,0,1)),r}closestPointToPoint(e,t,n){const s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=O0,n=k0){const s=10000000000000001e-32;let r,o;const a=this.start,c=e.start,l=this.end,f=e.end;Ms.subVectors(l,a),Ss.subVectors(f,c),ba.subVectors(a,c);const d=Ms.dot(Ms),u=Ss.dot(Ss),h=Ss.dot(ba);if(d<=s&&u<=s)return t.copy(a),n.copy(c),t.distanceToSquared(n);if(d<=s)r=0,o=h/u,o=Ke(o,0,1);else{const p=Ms.dot(ba);if(u<=s)o=0,r=Ke(-p/d,0,1);else{const _=Ms.dot(Ss),m=d*u-_*_;m!==0?r=Ke((_*h-p*u)/m,0,1):r=0,o=(_*r+h)/u,o<0?(o=0,r=Ke(-p/d,0,1)):o>1&&(o=1,r=Ke((_-p)/d,0,1))}}return t.copy(a).addScaledVector(Ms,r),n.copy(c).addScaledVector(Ss,o),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class z0 extends Hi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function sh(i,e,t,n){const s=G0(n);switch(t){case cu:return i*e;case uu:return i*e/s.components*s.byteLength;case Hl:return i*e/s.components*s.byteLength;case ts:return i*e*2/s.components*s.byteLength;case Vl:return i*e*2/s.components*s.byteLength;case hu:return i*e*3/s.components*s.byteLength;case ei:return i*e*4/s.components*s.byteLength;case Wl:return i*e*4/s.components*s.byteLength;case go:case _o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case vo:case xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ja:case ja:return Math.max(i,16)*Math.max(e,8)/4;case Za:case Qa:return Math.max(i,8)*Math.max(e,8)/2;case el:case tl:case il:case sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nl:case Ao:case rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case al:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ll:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case cl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case hl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ul:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case dl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case fl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case pl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ml:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case gl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case _l:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case vl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case xl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ml:case Sl:case yl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case bl:case El:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ro:case wl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function G0(i){switch(i){case Nn:case ru:return{byteLength:1,components:1};case cr:case ou:case ii:return{byteLength:2,components:1};case zl:case Gl:return{byteLength:2,components:4};case ni:case Bl:case jn:return{byteLength:4,components:1};case au:case lu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ol}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ol);function Hu(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function H0(i){const e=new WeakMap;function t(a,c){const l=a.array,f=a.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,f),a.onUploadCallback();let h;if(l instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=i.SHORT;else if(l instanceof Uint32Array)h=i.UNSIGNED_INT;else if(l instanceof Int32Array)h=i.INT;else if(l instanceof Int8Array)h=i.BYTE;else if(l instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){const f=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,f);else{d.sort((h,p)=>h.start-p.start);let u=0;for(let h=1;h<d.length;h++){const p=d[u],_=d[h];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++u,d[u]=_)}d.length=u+1;for(let h=0,p=d.length;h<p;h++){const _=d[h];i.bufferSubData(l,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var V0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,W0=`#ifdef USE_ALPHAHASH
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
#endif`,X0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,q0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Y0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,K0=`#ifdef USE_AOMAP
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
#endif`,Z0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,J0=`#ifdef USE_BATCHING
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
#endif`,Q0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,j0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ep=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,np=`#ifdef USE_IRIDESCENCE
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
#endif`,ip=`#ifdef USE_BUMPMAP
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
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,dp=`#define PI 3.141592653589793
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
} // validated`,fp=`vec3 transformedNormal = objectNormal;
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
#endif`,pp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_p=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vp="gl_FragColor = linearToOutputTexel( gl_FragColor );",xp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,yp=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ep=`#ifdef USE_ENVMAP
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
#endif`,wp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ap=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cp=`#ifdef USE_GRADIENTMAP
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
}`,Pp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ip=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Np=`#ifdef USE_ENVMAP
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
#endif`,Up=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Op=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bp=`PhysicalMaterial material;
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
#endif`,zp=`uniform sampler2D dfgLUT;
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
}`,Gp=`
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
#endif`,Hp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Xp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$p=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qp=`#if defined( USE_POINTS_UV )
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
#endif`,jp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,em=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nm=`#if defined( USE_MORPHCOLORS )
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
#endif`,im=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sm=`#ifdef USE_MORPHTARGETS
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
#endif`,rm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,om=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,am=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,um=`#ifdef USE_NORMALMAP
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
#endif`,dm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_m=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ym=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Am=`float getShadowMask() {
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
}`,Rm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cm=`#ifdef USE_SKINNING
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
#endif`,Pm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lm=`#ifdef USE_SKINNING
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
#endif`,Dm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Im=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Um=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fm=`#ifdef USE_TRANSMISSION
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
#endif`,Om=`#ifdef USE_TRANSMISSION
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Hm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vm=`uniform sampler2D t2D;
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
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xm=`uniform float backgroundBlurriness;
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$m=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ym=`#include <common>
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
}`,Km=`#if DEPTH_PACKING == 3200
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
}`,Zm=`#define DISTANCE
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
}`,Jm=`#define DISTANCE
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eg=`uniform float scale;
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
}`,tg=`uniform vec3 diffuse;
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
}`,ng=`#include <common>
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
}`,ig=`uniform vec3 diffuse;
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
}`,sg=`#define LAMBERT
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
}`,rg=`#define LAMBERT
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
}`,og=`#define MATCAP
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
}`,ag=`#define MATCAP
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
}`,lg=`#define NORMAL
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
}`,cg=`#define NORMAL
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
}`,hg=`#define PHONG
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
}`,ug=`#define PHONG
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
}`,dg=`#define STANDARD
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
}`,fg=`#define STANDARD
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
}`,pg=`#define TOON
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
}`,mg=`#define TOON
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
}`,gg=`uniform float size;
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
}`,_g=`uniform vec3 diffuse;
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
}`,vg=`#include <common>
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
}`,xg=`uniform vec3 color;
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
}`,Mg=`uniform float rotation;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:V0,alphahash_pars_fragment:W0,alphamap_fragment:X0,alphamap_pars_fragment:q0,alphatest_fragment:$0,alphatest_pars_fragment:Y0,aomap_fragment:K0,aomap_pars_fragment:Z0,batching_pars_vertex:J0,batching_vertex:Q0,begin_vertex:j0,beginnormal_vertex:ep,bsdfs:tp,iridescence_fragment:np,bumpmap_pars_fragment:ip,clipping_planes_fragment:sp,clipping_planes_pars_fragment:rp,clipping_planes_pars_vertex:op,clipping_planes_vertex:ap,color_fragment:lp,color_pars_fragment:cp,color_pars_vertex:hp,color_vertex:up,common:dp,defaultnormal_vertex:fp,displacementmap_pars_vertex:pp,displacementmap_vertex:mp,emissivemap_fragment:gp,emissivemap_pars_fragment:_p,colorspace_fragment:vp,colorspace_pars_fragment:xp,envmap_fragment:Mp,envmap_common_pars_fragment:Sp,envmap_pars_fragment:yp,envmap_pars_vertex:bp,envmap_physical_pars_fragment:Np,envmap_vertex:Ep,fog_vertex:wp,fog_pars_vertex:Tp,fog_fragment:Ap,fog_pars_fragment:Rp,gradientmap_pars_fragment:Cp,lightmap_pars_fragment:Pp,lights_lambert_fragment:Lp,lights_lambert_pars_fragment:Dp,lights_pars_begin:Ip,lights_toon_fragment:Up,lights_toon_pars_fragment:Fp,lights_phong_fragment:Op,lights_phong_pars_fragment:kp,lights_physical_fragment:Bp,lights_physical_pars_fragment:zp,lights_fragment_begin:Gp,lights_fragment_maps:Hp,lights_fragment_end:Vp,lightprobes_pars_fragment:Wp,logdepthbuf_fragment:Xp,logdepthbuf_pars_fragment:qp,logdepthbuf_pars_vertex:$p,logdepthbuf_vertex:Yp,map_fragment:Kp,map_pars_fragment:Zp,map_particle_fragment:Jp,map_particle_pars_fragment:Qp,metalnessmap_fragment:jp,metalnessmap_pars_fragment:em,morphinstance_vertex:tm,morphcolor_vertex:nm,morphnormal_vertex:im,morphtarget_pars_vertex:sm,morphtarget_vertex:rm,normal_fragment_begin:om,normal_fragment_maps:am,normal_pars_fragment:lm,normal_pars_vertex:cm,normal_vertex:hm,normalmap_pars_fragment:um,clearcoat_normal_fragment_begin:dm,clearcoat_normal_fragment_maps:fm,clearcoat_pars_fragment:pm,iridescence_pars_fragment:mm,opaque_fragment:gm,packing:_m,premultiplied_alpha_fragment:vm,project_vertex:xm,dithering_fragment:Mm,dithering_pars_fragment:Sm,roughnessmap_fragment:ym,roughnessmap_pars_fragment:bm,shadowmap_pars_fragment:Em,shadowmap_pars_vertex:wm,shadowmap_vertex:Tm,shadowmask_pars_fragment:Am,skinbase_vertex:Rm,skinning_pars_vertex:Cm,skinning_vertex:Pm,skinnormal_vertex:Lm,specularmap_fragment:Dm,specularmap_pars_fragment:Im,tonemapping_fragment:Nm,tonemapping_pars_fragment:Um,transmission_fragment:Fm,transmission_pars_fragment:Om,uv_pars_fragment:km,uv_pars_vertex:Bm,uv_vertex:zm,worldpos_vertex:Gm,background_vert:Hm,background_frag:Vm,backgroundCube_vert:Wm,backgroundCube_frag:Xm,cube_vert:qm,cube_frag:$m,depth_vert:Ym,depth_frag:Km,distance_vert:Zm,distance_frag:Jm,equirect_vert:Qm,equirect_frag:jm,linedashed_vert:eg,linedashed_frag:tg,meshbasic_vert:ng,meshbasic_frag:ig,meshlambert_vert:sg,meshlambert_frag:rg,meshmatcap_vert:og,meshmatcap_frag:ag,meshnormal_vert:lg,meshnormal_frag:cg,meshphong_vert:hg,meshphong_frag:ug,meshphysical_vert:dg,meshphysical_frag:fg,meshtoon_vert:pg,meshtoon_frag:mg,points_vert:gg,points_frag:_g,shadow_vert:vg,shadow_frag:xg,sprite_vert:Mg,sprite_frag:Sg},Ce={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Qn={basic:{uniforms:Mn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:Mn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new mt(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:Mn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:Mn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:Mn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new mt(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:Mn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:Mn([Ce.points,Ce.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:Mn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:Mn([Ce.common,Ce.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:Mn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:Mn([Ce.sprite,Ce.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:Mn([Ce.common,Ce.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:Mn([Ce.lights,Ce.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Qn.physical={uniforms:Mn([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};const oo={r:0,b:0,g:0},yg=new It,Vu=new je;Vu.set(-1,0,0,0,1,0,0,0,1);function bg(i,e,t,n,s,r){const o=new mt(0);let a=s===!0?0:1,c,l,f=null,d=0,u=null;function h(x){let y=x.isScene===!0?x.background:null;if(y&&y.isTexture){const M=x.backgroundBlurriness>0;y=e.get(y,M)}return y}function p(x){let y=!1;const M=h(x);M===null?m(o,a):M&&M.isColor&&(m(M,1),y=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(x,y){const M=h(y);M&&M.isCubeTexture?(l===void 0&&(l=new tt(new Zt(1,1,1),new zi({name:"BackgroundCubeMaterial",uniforms:Fs(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,b,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(yg.makeRotationFromEuler(y.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Vu),l.material.toneMapped=vt.getTransfer(M.colorSpace)!==At,(f!==M||d!==M.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,f=M,d=M.version,u=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new tt(new yr(2,2),new zi({name:"BackgroundMaterial",uniforms:Fs(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=vt.getTransfer(M.colorSpace)!==At,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||d!==M.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,f=M,d=M.version,u=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,y){x.getRGB(oo,ku(i)),t.buffers.color.setClear(oo.r,oo.g,oo.b,y,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,y=1){o.set(x),a=y,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,m(o,a)},render:p,addToRenderList:_,dispose:g}}function Eg(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,o=!1;function a(L,U,N,D,H){let K=!1;const X=d(L,D,N,U);r!==X&&(r=X,l(r.object)),K=h(L,D,N,H),K&&p(L,D,N,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,M(L,U,N,D),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return i.createVertexArray()}function l(L){return i.bindVertexArray(L)}function f(L){return i.deleteVertexArray(L)}function d(L,U,N,D){const H=D.wireframe===!0;let K=n[U.id];K===void 0&&(K={},n[U.id]=K);const X=L.isInstancedMesh===!0?L.id:0;let te=K[X];te===void 0&&(te={},K[X]=te);let q=te[N.id];q===void 0&&(q={},te[N.id]=q);let $=q[H];return $===void 0&&($=u(c()),q[H]=$),$}function u(L){const U=[],N=[],D=[];for(let H=0;H<t;H++)U[H]=0,N[H]=0,D[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:N,attributeDivisors:D,object:L,attributes:{},index:null}}function h(L,U,N,D){const H=r.attributes,K=U.attributes;let X=0;const te=N.getAttributes();for(const q in te)if(te[q].location>=0){const ee=H[q];let Se=K[q];if(Se===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(Se=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(Se=L.instanceColor)),ee===void 0||ee.attribute!==Se||Se&&ee.data!==Se.data)return!0;X++}return r.attributesNum!==X||r.index!==D}function p(L,U,N,D){const H={},K=U.attributes;let X=0;const te=N.getAttributes();for(const q in te)if(te[q].location>=0){let ee=K[q];ee===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(ee=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(ee=L.instanceColor));const Se={};Se.attribute=ee,ee&&ee.data&&(Se.data=ee.data),H[q]=Se,X++}r.attributes=H,r.attributesNum=X,r.index=D}function _(){const L=r.newAttributes;for(let U=0,N=L.length;U<N;U++)L[U]=0}function m(L){g(L,0)}function g(L,U){const N=r.newAttributes,D=r.enabledAttributes,H=r.attributeDivisors;N[L]=1,D[L]===0&&(i.enableVertexAttribArray(L),D[L]=1),H[L]!==U&&(i.vertexAttribDivisor(L,U),H[L]=U)}function x(){const L=r.newAttributes,U=r.enabledAttributes;for(let N=0,D=U.length;N<D;N++)U[N]!==L[N]&&(i.disableVertexAttribArray(N),U[N]=0)}function y(L,U,N,D,H,K,X){X===!0?i.vertexAttribIPointer(L,U,N,H,K):i.vertexAttribPointer(L,U,N,D,H,K)}function M(L,U,N,D){_();const H=D.attributes,K=N.getAttributes(),X=U.defaultAttributeValues;for(const te in K){const q=K[te];if(q.location>=0){let $=H[te];if($===void 0&&(te==="instanceMatrix"&&L.instanceMatrix&&($=L.instanceMatrix),te==="instanceColor"&&L.instanceColor&&($=L.instanceColor)),$!==void 0){const ee=$.normalized,Se=$.itemSize,Le=e.get($);if(Le===void 0)continue;const j=Le.buffer,me=Le.type,Pe=Le.bytesPerElement,Ne=me===i.INT||me===i.UNSIGNED_INT||$.gpuType===Bl;if($.isInterleavedBufferAttribute){const ge=$.data,Be=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,Ct=$.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let We=0;We<q.locationSize;We++)g(q.location+We,ge.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let We=0;We<q.locationSize;We++)m(q.location+We);i.bindBuffer(i.ARRAY_BUFFER,j);for(let We=0;We<q.locationSize;We++)y(q.location+We,Se/q.locationSize,me,ee,Be*Pe,(Ct+Se/q.locationSize*We)*Pe,Ne)}else{if($.isInstancedBufferAttribute){for(let ge=0;ge<q.locationSize;ge++)g(q.location+ge,$.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ge=0;ge<q.locationSize;ge++)m(q.location+ge);i.bindBuffer(i.ARRAY_BUFFER,j);for(let ge=0;ge<q.locationSize;ge++)y(q.location+ge,Se/q.locationSize,me,ee,Se*Pe,Se/q.locationSize*ge*Pe,Ne)}}else if(X!==void 0){const ee=X[te];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(q.location,ee);break;case 3:i.vertexAttrib3fv(q.location,ee);break;case 4:i.vertexAttrib4fv(q.location,ee);break;default:i.vertexAttrib1fv(q.location,ee)}}}}x()}function w(){A();for(const L in n){const U=n[L];for(const N in U){const D=U[N];for(const H in D){const K=D[H];for(const X in K)f(K[X].object),delete K[X];delete D[H]}}delete n[L]}}function b(L){if(n[L.id]===void 0)return;const U=n[L.id];for(const N in U){const D=U[N];for(const H in D){const K=D[H];for(const X in K)f(K[X].object),delete K[X];delete D[H]}}delete n[L.id]}function v(L){for(const U in n){const N=n[U];for(const D in N){const H=N[D];if(H[L.id]===void 0)continue;const K=H[L.id];for(const X in K)f(K[X].object),delete K[X];delete H[L.id]}}}function S(L){for(const U in n){const N=n[U],D=L.isInstancedMesh===!0?L.id:0,H=N[D];if(H!==void 0){for(const K in H){const X=H[K];for(const te in X)f(X[te].object),delete X[te];delete H[K]}delete N[D],Object.keys(N).length===0&&delete n[U]}}}function A(){R(),o=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function wg(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,f){f!==0&&(i.drawArraysInstanced(n,c,l,f),t.update(l,n,f))}function a(c,l,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,f);let u=0;for(let h=0;h<f;h++)u+=l[h];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Tg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==ei&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){const S=v===ii&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Nn&&v!==jn&&!S&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const f=c(l);f!==l&&(Ye("WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:M,maxSamples:w,samples:b}}function Ag(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new Jn,a=new je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const h=d.length!==0||u||n!==0||s;return s=u,n=d.length,h},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=f(d,u,0)},this.setState=function(d,u,h){const p=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?f(null):l();else{const x=r?0:n,y=x*4;let M=g.clippingState||null;c.value=M,M=f(p,u,y,h);for(let w=0;w!==y;++w)M[w]=t[w];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(d,u,h,p){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=c.value,p!==!0||m===null){const g=h+_*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,M=h;y!==_;++y,M+=4)o.copy(d[y]).applyMatrix4(x,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}class rc extends ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new bu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zt(5,5,5),r=new zi({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Cn,blending:Rs});r.uniforms.tEquirect.value=t;const o=new tt(s,r),a=t.minFilter;return t.minFilter===Ii&&(t.minFilter=An),new Cl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}const rh=256,Rg=3,Cg=20,Wu=256,Xu=16,Pg=3,Lg=new I,Dg=new mt;class Fo{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Cl(1,10,null),this._boxMesh=new tt(new Zt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=Lg}=r,c=this._renderer;this._setSize(o);const l=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);const d=c.autoClear,u=c.autoClearColor,h=c.autoClearDepth,p=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(Dg));const m=new Cl(n,s,f);return m.position.copy(a),m.update(c,e),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=h,c.autoClearStencil=p,e.background=_,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ah(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(rh,gu(e))}_fromTexture(e,t){e.mapping===Ds||e.mapping===lr?this._setSize(e.image.length===0?rh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=oh(e,!1,!1),n=Math.log2(e)-Rg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=oh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ds||e.mapping===lr?(this._cubemapMaterial===null&&(this._cubemapMaterial=lh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ah()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ig(),this._integrationMaterial=Ng());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Xu);for(let o=0;o<=n;o++){const a=Fo.lodToRoughness(o,n);if(o>n-Pg)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const c=a>0?Math.log2(t)+.5*Math.log2(6/(Wu*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ug());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function oh(i,e,t){return new rc(i,{minFilter:Ii,generateMipmaps:e,type:ii,colorSpace:Co,depthBuffer:t})}function br(i,e,t){return new zi({name:i,uniforms:e,vertexShader:at.cube_vert,fragmentShader:t,side:Cn,blending:Rs,depthTest:!1,depthWrite:!1})}function Ig(){return br("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wu}u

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
	`)}function Ng(){return br("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xu}},`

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
	`)}function Ug(){return br("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cg}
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
	`)}function ah(){return br("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function lh(){return br("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Fg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,h=!1){return u==null?null:h?o(u):r(u)}function r(u){if(u&&u.isTexture){const h=u.mapping;if(h===Ko||h===Zo)if(e.has(u)){const p=e.get(u).texture;return a(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const _=new rc(p.height);return _.fromEquirectangularTexture(i,u),e.set(u,_),u.addEventListener("dispose",l),a(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const h=u.mapping,p=h===Ko||h===Zo,_=h===Ds||h===lr;if(p||_){let m=t.get(u);const g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Fo(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{const x=u.image;return p&&x&&x.height>0||_&&x&&c(x)?(n===null&&(n=new Fo(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",f),m.texture):null}}}return u}function a(u,h){return h===Ko?u.mapping=Ds:h===Zo&&(u.mapping=lr),u}function c(u){let h=0;const p=6;for(let _=0;_<p;_++)u[_]!==void 0&&h++;return h===p}function l(u){const h=u.target;h.removeEventListener("dispose",l);const p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function f(u){const h=u.target;h.removeEventListener("dispose",f);const p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Og(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Mo("WebGLRenderer: "+n+" extension not supported."),s}}}function kg(i,e,t,n){const s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(const m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);const _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function f(p){const _=p.attributes;for(const m in _)e.update(_[m],i.ARRAY_BUFFER)}function d(p){const _=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const x=_!==null?_.array.length:m.array.length/3-1,y=m.count>=65535?yu:Su,M=new y(Math.ceil(x/3)*6,1),w=M.array;if(_!==null){const v=_.array;g=_.version;for(let S=0,A=0;S<x;S+=3){const R=v[S+0],L=v[S+1],U=v[S+2];w[A++]=R,w[A++]=L,w[A++]=L,w[A++]=U,w[A++]=U,w[A++]=R}}else{g=m.version;for(let v=0,S=0;v<x;v+=3){const A=v+0,R=v+1,L=v+2;w[S++]=A,w[S++]=R,w[S++]=R,w[S++]=L,w[S++]=L,w[S++]=A}}M.version=g;const b=r.get(p);b&&e.remove(b),r.set(p,M)}function u(p){const _=r.get(p);if(_){const m=p.index;m!==null&&_.version<m.version&&d(p)}else d(p);return r.get(p)}function h(){for(const p in s){const _=s[p].deref();_!==void 0&&c(_)}}return{get:l,update:f,getWireframeAttribute:u,dispose:h}}function Bg(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*o),t.update(u,n,1)}function l(d,u,h){h!==0&&(i.drawElementsInstanced(n,u,r,d*o,h),t.update(u,n,h))}function f(d,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,h);let _=0;for(let m=0;m<h;m++)_+=u[m];t.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f}function zg(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:bt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Gg(i,e,t){const n=new WeakMap,s=new Ft;function r(o,a,c){const l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=f!==void 0?f.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let A=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();const h=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let y=0;h===!0&&(y=1),p===!0&&(y=2),_===!0&&(y=3);let M=a.attributes.position.count*y,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const b=new Float32Array(M*w*4*d),v=new xu(b,M,w,d);v.type=jn,v.needsUpdate=!0;const S=y*4;for(let R=0;R<d;R++){const L=m[R],U=g[R],N=x[R],D=M*w*4*R;for(let H=0;H<L.count;H++){const K=H*S;h===!0&&(s.fromBufferAttribute(L,H),b[D+K+0]=s.x,b[D+K+1]=s.y,b[D+K+2]=s.z,b[D+K+3]=0),p===!0&&(s.fromBufferAttribute(U,H),b[D+K+4]=s.x,b[D+K+5]=s.y,b[D+K+6]=s.z,b[D+K+7]=0),_===!0&&(s.fromBufferAttribute(N,H),b[D+K+8]=s.x,b[D+K+9]=s.y,b[D+K+10]=s.z,b[D+K+11]=N.itemSize===4?s.w:1)}}u={count:d,texture:v,size:new he(M,w)},n.set(a,u),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let h=0;for(let _=0;_<l.length;_++)h+=l[_];const p=a.morphTargetsRelative?1:1-h;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Hg(i,e,t,n,s){let r=new WeakMap;function o(l){const f=s.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==f&&(e.update(u),r.set(u,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==f&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,f))),l.isSkinnedMesh){const h=l.skeleton;r.get(h)!==f&&(h.update(),r.set(h,f))}return u}function a(){r=new WeakMap}function c(l){const f=l.target;f.removeEventListener("dispose",c),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:o,dispose:a}}const Vg={[Qh]:"LINEAR_TONE_MAPPING",[jh]:"REINHARD_TONE_MAPPING",[eu]:"CINEON_TONE_MAPPING",[kl]:"ACES_FILMIC_TONE_MAPPING",[nu]:"AGX_TONE_MAPPING",[iu]:"NEUTRAL_TONE_MAPPING",[tu]:"CUSTOM_TONE_MAPPING"};function Wg(i,e,t,n,s,r){const o=new ti(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,c=null,l=null;const f=new qt;f.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new rt([0,2,0,0,2,0],2));const d=new C0({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new tt(f,d),h=new Gu(-1,1,1,-1,0,1);let p=null,_=null,m=!1,g,x=null,y=[],M=!1;this.setSize=function(w,b){o.setSize(w,b),a!==null&&a.setSize(w,b),c!==null&&c.setSize(w,b);for(let v=0;v<y.length;v++){const S=y[v];S.setSize&&S.setSize(w,b)}},this.setEffects=function(w){y=w,M=y.length>0&&y[0].isRenderPass===!0;const b=o.width,v=o.height;y.length>0&&a===null&&(a=new ti(b,v,{type:ii,depthBuffer:!1,stencilBuffer:!1}),c=new ti(b,v,{type:ii,depthBuffer:!1,stencilBuffer:!1}));const S=s===!0&&y.some(A=>A.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&l===null&&(l=new Ns(b,v),r===!0&&(l.format=Ni,l.type=Is)),o.dispose(),o.depthTexture=S?l:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let A=0;A<y.length;A++){const R=y[A];R.setSize&&R.setSize(b,v),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(w,b){if(m||w.toneMapping===pi&&y.length===0)return!1;if(x=b,b!==null){const v=b.width,S=b.height;(o.width!==v||o.height!==S)&&this.setSize(v,S)}return M===!1&&w.setRenderTarget(o),g=w.toneMapping,w.toneMapping=pi,!0},this.hasRenderPass=function(){return M},this.end=function(w,b){w.toneMapping=g,m=!0;let v=o,S=a;for(let A=0;A<y.length;A++){const R=y[A];R.enabled!==!1&&(R.render(w,S,v,b),R.needsSwap!==!1&&(v=S,S=S===a?c:a))}if(p!==w.outputColorSpace||_!==w.toneMapping){p=w.outputColorSpace,_=w.toneMapping,d.defines={},vt.getTransfer(p)===At&&(d.defines.SRGB_TRANSFER="");const A=Vg[_];A&&(d.defines[A]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,w.setRenderTarget(x),w.render(u,h),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),f.dispose(),d.dispose()}}const qu=new _n,$u=new Ns(1,1),Yu=new wu(1),Ku=new xu,Zu=new Pf,Ju=new bu,ch=[],hh=[],uh=new Float32Array(16),dh=new Float32Array(9),fh=new Float32Array(4);function ks(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=ch[s];if(r===void 0&&(r=new Float32Array(s),ch[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function zo(i,e){let t=hh[e];t===void 0&&(t=new Int32Array(e),hh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Xg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function qg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2fv(this.addr,e),Qt(t,e)}}function $g(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;i.uniform3fv(this.addr,e),Qt(t,e)}}function Yg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4fv(this.addr,e),Qt(t,e)}}function Kg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,n))return;fh.set(n),i.uniformMatrix2fv(this.addr,!1,fh),Qt(t,n)}}function Zg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,n))return;dh.set(n),i.uniformMatrix3fv(this.addr,!1,dh),Qt(t,n)}}function Jg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,n))return;uh.set(n),i.uniformMatrix4fv(this.addr,!1,uh),Qt(t,n)}}function Qg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function jg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2iv(this.addr,e),Qt(t,e)}}function e_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3iv(this.addr,e),Qt(t,e)}}function t_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4iv(this.addr,e),Qt(t,e)}}function n_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function i_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2uiv(this.addr,e),Qt(t,e)}}function s_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3uiv(this.addr,e),Qt(t,e)}}function r_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4uiv(this.addr,e),Qt(t,e)}}function Go(i){return i.version===0&&(i.compareFunction=pu,i.needsUpdate=!0),i}function o_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Go($u):r=qu,t.setTexture2D(e||r,s)}function a_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Zu,s)}function l_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Go(Yu):r=Ju,t.setTextureCube(e||r,s)}function c_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ku,s)}function h_(i){switch(i){case 5126:return Xg;case 35664:return qg;case 35665:return $g;case 35666:return Yg;case 35674:return Kg;case 35675:return Zg;case 35676:return Jg;case 5124:case 35670:return Qg;case 35667:case 35671:return jg;case 35668:case 35672:return e_;case 35669:case 35673:return t_;case 5125:return n_;case 36294:return i_;case 36295:return s_;case 36296:return r_;case 35678:case 36198:case 36298:case 36306:case 35682:return o_;case 35679:case 36299:case 36307:return a_;case 35680:case 36300:case 36308:case 36293:return l_;case 36289:case 36303:case 36311:case 36292:return c_}}function u_(i,e){i.uniform1fv(this.addr,e)}function d_(i,e){const t=ks(e,this.size,2);i.uniform2fv(this.addr,t)}function f_(i,e){const t=ks(e,this.size,3);i.uniform3fv(this.addr,t)}function p_(i,e){const t=ks(e,this.size,4);i.uniform4fv(this.addr,t)}function m_(i,e){const t=ks(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function g_(i,e){const t=ks(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function __(i,e){const t=ks(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function v_(i,e){i.uniform1iv(this.addr,e)}function x_(i,e){i.uniform2iv(this.addr,e)}function M_(i,e){i.uniform3iv(this.addr,e)}function S_(i,e){i.uniform4iv(this.addr,e)}function y_(i,e){i.uniform1uiv(this.addr,e)}function b_(i,e){i.uniform2uiv(this.addr,e)}function E_(i,e){i.uniform3uiv(this.addr,e)}function w_(i,e){i.uniform4uiv(this.addr,e)}function T_(i,e,t){const n=this.cache,s=e.length,r=zo(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Go($u):o=qu;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function A_(i,e,t){const n=this.cache,s=e.length,r=zo(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Zu,r[o])}function R_(i,e,t){const n=this.cache,s=e.length,r=zo(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Go(Yu):o=Ju;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function C_(i,e,t){const n=this.cache,s=e.length,r=zo(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Ku,r[o])}function P_(i){switch(i){case 5126:return u_;case 35664:return d_;case 35665:return f_;case 35666:return p_;case 35674:return m_;case 35675:return g_;case 35676:return __;case 5124:case 35670:return v_;case 35667:case 35671:return x_;case 35668:case 35672:return M_;case 35669:case 35673:return S_;case 5125:return y_;case 36294:return b_;case 36295:return E_;case 36296:return w_;case 35678:case 36198:case 36298:case 36306:case 35682:return T_;case 35679:case 36299:case 36307:return A_;case 35680:case 36300:case 36308:case 36293:return R_;case 36289:case 36303:case 36311:case 36292:return C_}}class L_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=h_(t.type)}}class D_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=P_(t.type)}}class I_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const Ea=/(\w+)(\])?(\[|\.)?/g;function ph(i,e){i.seq.push(e),i.map[e.id]=e}function N_(i,e,t){const n=i.name,s=n.length;for(Ea.lastIndex=0;;){const r=Ea.exec(n),o=Ea.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){ph(t,l===void 0?new L_(a,i,e):new D_(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new I_(a),ph(t,d)),t=d}}}class So{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);N_(a,c,this)}const s=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function mh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const U_=37297;let F_=0;function O_(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const gh=new je;function k_(i){vt._getMatrix(gh,vt.workingColorSpace,i);const e=`mat3( ${gh.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(i)){case Po:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function _h(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+O_(i.getShaderSource(e),a)}else return r}function B_(i,e){const t=k_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const z_={[Qh]:"Linear",[jh]:"Reinhard",[eu]:"Cineon",[kl]:"ACESFilmic",[nu]:"AgX",[iu]:"Neutral",[tu]:"Custom"};function G_(i,e){const t=z_[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ao=new I;function H_(){vt.getLuminanceCoefficients(ao);const i=ao.x.toFixed(4),e=ao.y.toFixed(4),t=ao.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Js).join(`
`)}function W_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function X_(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Js(i){return i!==""}function vh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function xh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const q_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ll(i){return i.replace(q_,$_)}function $_(i,e){const t=at[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ll(t)}const Y_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mh(i){return i.replace(Y_,K_)}function K_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const Z_={[mo]:"SHADOWMAP_TYPE_PCF",[Ks]:"SHADOWMAP_TYPE_VSM"};function J_(i){return Z_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Q_={[lr]:"ENVMAP_MODE_REFRACTION"};function j_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Q_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const ev={[Jh]:"ENVMAP_BLENDING_MULTIPLY",[qd]:"ENVMAP_BLENDING_MIX",[$d]:"ENVMAP_BLENDING_ADD"};function tv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ev[i.combine]||"ENVMAP_BLENDING_NONE"}function nv(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=J_(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=j_(t),d=tv(t),u=V_(t),h=W_(r),p=s.createProgram();let _,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Js).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Js).join(`
`),m.length>0&&(m+=`
`)):(_=[Sh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Js).join(`
`),m=[Sh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pi?"#define TONE_MAPPING":"",t.toneMapping!==pi?at.tonemapping_pars_fragment:"",t.toneMapping!==pi?G_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,B_("linearToOutputTexel",t.outputColorSpace),H_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Js).join(`
`)),o=Ll(o),o=vh(o,t),o=xh(o,t),a=Ll(a),a=vh(a,t),a=xh(a,t),o=Mh(o),a=Mh(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=g+_+o,y=g+m+a,M=mh(s,s.VERTEX_SHADER,x),w=mh(s,s.FRAGMENT_SHADER,y);s.attachShader(p,M),s.attachShader(p,w),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(R){if(i.debug.checkShaderErrors){const L=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(M)||"",N=s.getShaderInfoLog(w)||"",D=L.trim(),H=U.trim(),K=N.trim();let X=!0,te=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,w);else{const q=_h(s,M,"vertex"),$=_h(s,w,"fragment");bt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+q+`
`+$)}else D!==""?Ye("WebGLProgram: Program Info Log:",D):(H===""||K==="")&&(te=!1);te&&(R.diagnostics={runnable:X,programLog:D,vertexShader:{log:H,prefix:_},fragmentShader:{log:K,prefix:m}})}s.deleteShader(M),s.deleteShader(w),v=new So(s,p),S=X_(s,p)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(p,U_)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=F_++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=w,this}let iv=0;class sv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new rv(e),t.set(e,n)),n}}class rv{constructor(e){this.id=iv++,this.code=e,this.usedTimes=0}}function ov(i){return i===ts||i===Ao||i===Ro}function av(i,e,t,n,s,r){const o=new Yl,a=new sv,c=new Set,l=[],f=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(v){return c.add(v),v===0?"uv":`uv${v}`}function p(v,S,A,R,L,U){const N=R.fog,D=L.geometry,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,K=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,X=e.get(v.envMap||H,K),te=u[v.type];let q=n.precision;v.precision!==null&&(q=n.getMaxPrecision(v.precision),q!==v.precision&&Ye("WebGLProgram.getParameters:",v.precision,"not supported, using",q,"instead."));const $=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ee=$!==void 0?$.length:0;let Se=0;D.morphAttributes.position!==void 0&&(Se=1),D.morphAttributes.normal!==void 0&&(Se=2),D.morphAttributes.color!==void 0&&(Se=3);let Le,j,me,Pe;if(te){const Z=Qn[te];Le=Z.vertexShader,j=Z.fragmentShader}else{Le=v.vertexShader,j=v.fragmentShader;const Z=a.getVertexShaderStage(v),_t=a.getFragmentShaderStage(v);a.update(v,Z,_t),me=Z.id,Pe=_t.id}const Ne=i.getRenderTarget(),ge=i.state.buffers.depth.getReversed(),Be=L.isInstancedMesh===!0,Ct=L.isBatchedMesh===!0,We=!!v.map,nt=!!v.matcap,ct=!!X,ce=ct&&X.isPMREMTexture===!0,ve=!!v.aoMap,xe=!!v.lightMap,De=!!v.bumpMap&&v.wireframe===!1,Te=!!v.normalMap,Qe=!!v.displacementMap,Oe=!!v.emissiveMap,ht=!!v.metalnessMap,dt=!!v.roughnessMap,gt=v.anisotropy>0,z=v.clearcoat>0,Bt=v.diffuseRoughness>0,ot=v.dispersion>0,Tt=v.retroreflectivity>0,Ee=v.iridescence>0,Nt=v.sheen>0,He=v.transmission>0,qe=gt&&!!v.anisotropyMap,P=z&&!!v.clearcoatMap,E=z&&!!v.clearcoatNormalMap,Y=z&&!!v.clearcoatRoughnessMap,de=Bt&&!!v.diffuseRoughnessMap,le=Ee&&!!v.iridescenceMap,_e=Ee&&!!v.iridescenceThicknessMap,we=Nt&&!!v.sheenColorMap,se=Nt&&!!v.sheenRoughnessMap,re=!!v.specularMap,ye=!!v.specularColorMap,F=!!v.specularIntensityMap,ae=He&&!!v.transmissionMap,ie=He&&!!v.thicknessMap,be=!!v.gradientMap,fe=!!v.alphaMap,Me=v.alphaTest>0,ke=!!v.alphaHash,W=!!v.extensions;let ue=pi;v.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(ue=i.toneMapping);const Ie=ce?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Ze={shaderID:te,shaderType:v.type,shaderName:v.name,vertexShader:Le,fragmentShader:j,defines:v.defines,customVertexShaderID:me,customFragmentShaderID:Pe,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:q,batching:Ct,batchingColor:Ct&&L._colorsTexture!==null,instancing:Be,instancingColor:Be&&L.instanceColor!==null,instancingMorph:Be&&L.morphTexture!==null,outputColorSpace:Ne===null?i.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:vt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:We,matcap:nt,envMap:ct,envMapMode:ct&&X.mapping,envMapPMREM:ce,envMapMaxLod:ce?Ie.length-1:null,envMapSize:ce?Ie[0].width:null,aoMap:ve,lightMap:xe,bumpMap:De,normalMap:Te,displacementMap:Qe,emissiveMap:Oe,normalMapObjectSpace:Te&&v.normalMapType===Zd,normalMapTangentSpace:Te&&v.normalMapType===Tl,packedNormalMap:Te&&v.normalMapType===Tl&&ov(v.normalMap.format),metalnessMap:ht,roughnessMap:dt,anisotropy:gt,anisotropyMap:qe,clearcoat:z,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:Y,diffuseRoughness:Bt,diffuseRoughnessMap:de,dispersion:ot,retroreflection:Tt,iridescence:Ee,iridescenceMap:le,iridescenceThicknessMap:_e,sheen:Nt,sheenColorMap:we,sheenRoughnessMap:se,specularMap:re,specularColorMap:ye,specularIntensityMap:F,transmission:He,transmissionMap:ae,thicknessMap:ie,gradientMap:be,opaque:v.transparent===!1&&v.blending===er&&v.alphaToCoverage===!1,alphaMap:fe,alphaTest:Me,alphaHash:ke,combine:v.combine,mapUv:We&&h(v.map.channel),aoMapUv:ve&&h(v.aoMap.channel),lightMapUv:xe&&h(v.lightMap.channel),bumpMapUv:De&&h(v.bumpMap.channel),normalMapUv:Te&&h(v.normalMap.channel),displacementMapUv:Qe&&h(v.displacementMap.channel),emissiveMapUv:Oe&&h(v.emissiveMap.channel),metalnessMapUv:ht&&h(v.metalnessMap.channel),roughnessMapUv:dt&&h(v.roughnessMap.channel),anisotropyMapUv:qe&&h(v.anisotropyMap.channel),clearcoatMapUv:P&&h(v.clearcoatMap.channel),clearcoatNormalMapUv:E&&h(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&h(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&h(v.diffuseRoughnessMap.channel),iridescenceMapUv:le&&h(v.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&h(v.iridescenceThicknessMap.channel),sheenColorMapUv:we&&h(v.sheenColorMap.channel),sheenRoughnessMapUv:se&&h(v.sheenRoughnessMap.channel),specularMapUv:re&&h(v.specularMap.channel),specularColorMapUv:ye&&h(v.specularColorMap.channel),specularIntensityMapUv:F&&h(v.specularIntensityMap.channel),transmissionMapUv:ae&&h(v.transmissionMap.channel),thicknessMapUv:ie&&h(v.thicknessMap.channel),alphaMapUv:fe&&h(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Te||gt),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!D.attributes.uv&&(We||fe),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&Te===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ge,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:Se,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:U.filter(Z=>Z.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:We&&v.map.isVideoTexture===!0&&vt.getTransfer(v.map.colorSpace)===At,decodeVideoTextureEmissive:Oe&&v.emissiveMap.isVideoTexture===!0&&vt.getTransfer(v.emissiveMap.colorSpace)===At,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Tn,flipSided:v.side===Cn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:W&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(W&&v.extensions.multiDraw===!0||Ct)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ze.vertexUv1s=c.has(1),Ze.vertexUv2s=c.has(2),Ze.vertexUv3s=c.has(3),c.clear(),Ze}function _(v){const S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(const A in v.defines)S.push(A),S.push(v.defines[A]);return v.isRawShaderMaterial===!1&&(m(S,v),g(S,v),S.push(i.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function m(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function g(v,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function x(v){const S=u[v.type];let A;if(S){const R=Qn[S];A=T0.clone(R.uniforms)}else A=v.uniforms;return A}function y(v,S){let A=f.get(S);return A!==void 0?++A.usedTimes:(A=new nv(i,S,v,s),l.push(A),f.set(S,A)),A}function M(v){if(--v.usedTimes===0){const S=l.indexOf(v);l[S]=l[l.length-1],l.pop(),f.delete(v.cacheKey),v.destroy()}}function w(v){a.remove(v)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:x,acquireProgram:y,releaseProgram:M,releaseShaderCache:w,programs:l,dispose:b}}function lv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function cv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function yh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function bh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let h=0;return u.isInstancedMesh&&(h+=2),u.isSkinnedMesh&&(h+=1),h}function a(u,h,p,_,m,g){let x=i[e];return x===void 0?(x={id:u.id,object:u,geometry:h,material:p,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:g},i[e]=x):(x.id=u.id,x.object=u,x.geometry=h,x.material=p,x.materialVariant=o(u),x.groupOrder=_,x.renderOrder=u.renderOrder,x.z=m,x.group=g),e++,x}function c(u,h,p,_,m,g,x){x.reversedDepth===!0&&(m=-m);const y=a(u,h,p,_,m,g);p.transmission>0?n.push(y):p.transparent===!0?s.push(y):t.push(y)}function l(u,h,p,_,m,g){const x=a(u,h,p,_,m,g);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):t.unshift(x)}function f(u,h){t.length>1&&t.sort(u||cv),n.length>1&&n.sort(h||yh),s.length>1&&s.sort(h||yh)}function d(){for(let u=e,h=i.length;u<h;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:f}}function hv(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new bh,i.set(n,[o])):s>=r.length?(o=new bh,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function uv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new mt};break;case"SpotLight":t={position:new I,direction:new I,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":t={color:new mt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function dv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let fv=0;function pv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function mv(i){const e=new uv,t=dv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);const s=new I,r=new It,o=new It;function a(l){let f=0,d=0,u=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let h=0,p=0,_=0,m=0,g=0,x=0,y=0,M=0,w=0,b=0,v=0,S=0,A=0,R=0;l.sort(pv);for(let U=0,N=l.length;U<N;U++){const D=l[U],H=D.color,K=D.intensity,X=D.distance;let te=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ts?te=D.shadow.map.texture:te=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)f+=H.r*K,d+=H.g*K,u+=H.b*K;else if(D.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(D.sh.coefficients[q],K);R++}else if(D.isSunLight){const q=e.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const $=D.shadow,ee=t.get(D);ee.shadowIntensity=$.intensity,ee.shadowBias=$.bias,ee.shadowNormalBias=$.normalBias,ee.shadowRadius=$.radius,ee.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[p]=ee,n.sunShadowMap[p]=te;const Se=$.getViewportCount();for(let Le=0;Le<Se;Le++)n.sunShadowMatrix[_+Le]=$.getMatrix(Le),n.sunShadowCascade[_+Le]=$._cascadeData[Le];_+=Se,p++}n.sun[h]=q,h++}else if(D.isDirectionalLight){const q=e.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const $=D.shadow,ee=t.get(D);ee.shadowIntensity=$.intensity,ee.shadowBias=$.bias,ee.shadowNormalBias=$.normalBias,ee.shadowRadius=$.radius,ee.shadowMapSize=$.mapSize,n.directionalShadow[m]=ee,n.directionalShadowMap[m]=te,n.directionalShadowMatrix[m]=D.shadow.matrix,w++}n.directional[m]=q,m++}else if(D.isSpotLight){const q=e.get(D);q.position.setFromMatrixPosition(D.matrixWorld),q.color.copy(H).multiplyScalar(K),q.distance=X,q.coneCos=Math.cos(D.angle),q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),q.decay=D.decay,n.spot[x]=q;const $=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,$.updateMatrices(D),D.castShadow&&A++),n.spotLightMatrix[x]=$.matrix,D.castShadow){const ee=t.get(D);ee.shadowIntensity=$.intensity,ee.shadowBias=$.bias,ee.shadowNormalBias=$.normalBias,ee.shadowRadius=$.radius,ee.shadowMapSize=$.mapSize,n.spotShadow[x]=ee,n.spotShadowMap[x]=te,v++}x++}else if(D.isRectAreaLight){const q=e.get(D);q.color.copy(H).multiplyScalar(K),q.halfWidth.set(D.width*.5,0,0),q.halfHeight.set(0,D.height*.5,0),n.rectArea[y]=q,y++}else if(D.isPointLight){const q=e.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),q.distance=D.distance,q.decay=D.decay,D.castShadow){const $=D.shadow,ee=t.get(D);ee.shadowIntensity=$.intensity,ee.shadowBias=$.bias,ee.shadowNormalBias=$.normalBias,ee.shadowRadius=$.radius,ee.shadowMapSize=$.mapSize,ee.shadowCameraNear=$.camera.near,ee.shadowCameraFar=$.camera.far,n.pointShadow[g]=ee,n.pointShadowMap[g]=te,n.pointShadowMatrix[g]=D.shadow.matrix,b++}n.point[g]=q,g++}else if(D.isHemisphereLight){const q=e.get(D);q.skyColor.copy(D.color).multiplyScalar(K),q.groundColor.copy(D.groundColor).multiplyScalar(K),n.hemi[M]=q,M++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=u;const L=n.hash;(L.sunLength!==h||L.directionalLength!==m||L.pointLength!==g||L.spotLength!==x||L.rectAreaLength!==y||L.hemiLength!==M||L.numSunShadows!==p||L.numDirectionalShadows!==w||L.numPointShadows!==b||L.numSpotShadows!==v||L.numSpotMaps!==S||L.numLightProbes!==R)&&(n.sun.length=h,n.directional.length=m,n.spot.length=x,n.rectArea.length=y,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+S-A,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,L.sunLength=h,L.directionalLength=m,L.pointLength=g,L.spotLength=x,L.rectAreaLength=y,L.hemiLength=M,L.numSunShadows=p,L.numDirectionalShadows=w,L.numPointShadows=b,L.numSpotShadows=v,L.numSpotMaps=S,L.numLightProbes=R,n.version=fv++)}function c(l,f){let d=0,u=0,h=0,p=0,_=0,m=0;const g=f.matrixWorldInverse;for(let x=0,y=l.length;x<y;x++){const M=l[x];if(M.isSunLight){const w=n.sun[d];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),d++}else if(M.isDirectionalLight){const w=n.directional[u];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),u++}else if(M.isSpotLight){const w=n.spot[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(M.isRectAreaLight){const w=n.rectArea[_];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){const w=n.point[h];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),h++}else if(M.isHemisphereLight){const w=n.hemi[m];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:a,setupView:c,state:n}}function Eh(i){const e=new mv(i),t=[],n=[],s=[];function r(d){f.camera=d,t.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){n.push(d)}function c(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){e.setupView(t,d)}const f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function gv(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Eh(i),e.set(s,[a])):r>=o.length?(a=new Eh(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const _v=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vv=`uniform sampler2D shadow_pass;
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
}`,xv=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],Mv=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],wh=new It,qs=new I,wa=new I;function Sv(i,e,t){let n=new dr;const s=new he,r=new he,o=new Ft,a=new P0,c=new L0,l={},f=t.maxTextureSize,d={[es]:Cn,[Cn]:es,[Tn]:Tn},u=new zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:_v,fragmentShader:vv}),h=u.clone();h.defines.HORIZONTAL_PASS=1;const p=new qt;p.setAttribute("position",new Fi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new tt(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mo;let g=this.type;this.render=function(b,v,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Yh&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=mo);const A=i.getRenderTarget(),R=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Rs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const N=g!==this.type;N&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(H=>H.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,H=b.length;D<H;D++){const K=b[D],X=K.shadow;if(X===void 0){Ye("WebGLShadowMap:",K,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const te=X.getFrameExtents();s.multiply(te),r.copy(X.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/te.x),s.x=r.x*te.x,X.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/te.y),s.y=r.y*te.y,X.mapSize.y=r.y));const q=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=q,X.map===null||N===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Ks){if(K.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new ti(s.x,s.y,{format:ts,type:ii,minFilter:An,magFilter:An,generateMipmaps:!1}),X.map.texture.name=K.name+".shadowMap",X.map.depthTexture=new Ns(s.x,s.y,jn),X.map.depthTexture.name=K.name+".shadowMapDepth",X.map.depthTexture.format=ki,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=an,X.map.depthTexture.magFilter=an}else K.isPointLight?(X.map=new rc(s.x),X.map.depthTexture=new wu(s.x,ni)):(X.map=new ti(s.x,s.y),X.map.depthTexture=new Ns(s.x,s.y,ni)),X.map.depthTexture.name=K.name+".shadowMap",X.map.depthTexture.format=ki,this.type===mo?(X.map.depthTexture.compareFunction=q?fu:du,X.map.depthTexture.minFilter=An,X.map.depthTexture.magFilter=An):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=an,X.map.depthTexture.magFilter=an);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);const $=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();K.isPointLight!==!0&&X.updateMatrices(K,S);const ee=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:S.layers;for(let Se=0;Se<$;Se++){const Le=X.getCamera(Se);if(K.isPointLight){const j=X.camera,me=X.matrix,Pe=K.distance||j.far;Pe!==j.far&&(j.far=Pe,j.updateProjectionMatrix()),qs.setFromMatrixPosition(K.matrixWorld),j.position.copy(qs),wa.copy(j.position),wa.add(xv[Se]),j.up.copy(Mv[Se]),j.lookAt(wa),j.updateMatrixWorld(),me.makeTranslation(-qs.x,-qs.y,-qs.z),wh.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),X._frustum.setFromProjectionMatrix(wh,j.coordinateSystem,j.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,Se),i.clear();else{Se===0&&(i.setRenderTarget(X.map),i.clear());const j=X.getViewport(Se);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),U.viewport(o)}n=X.getFrustum(Se),M(v,S,Le,K,ee,this.type)}X.isPointLightShadow!==!0&&this.type===Ks&&x(X,S),X.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(A,R,L)};function x(b,v){const S=e.update(_);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,h.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,h.needsUpdate=!0),b.mapPass===null?b.mapPass=new ti(s.x,s.y,{format:ts,type:ii}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(v,null,S,u,_,null),h.uniforms.shadow_pass.value=b.mapPass.texture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(v,null,S,h,_,null)}function y(b,v,S,A){let R=null;const L=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)R=L;else if(R=S.isPointLight===!0?c:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const U=R.uuid,N=v.uuid;let D=l[U];D===void 0&&(D={},l[U]=D);let H=D[N];H===void 0&&(H=R.clone(),D[N]=H,v.addEventListener("dispose",w)),R=H}if(R.visible=v.visible,R.wireframe=v.wireframe,A===Ks?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:d[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const U=i.properties.get(R);U.light=S}return R}function M(b,v,S,A,R,L){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===Ks)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);const D=e.update(b),H=b.material;if(Array.isArray(H)){const K=D.groups;for(let X=0,te=K.length;X<te;X++){const q=K[X],$=H[q.materialIndex];if($&&$.visible){const ee=y(b,$,A,L);b.onBeforeShadow(i,b,v,S,D,ee,q),i.renderBufferDirect(S,null,D,ee,b,q),b.onAfterShadow(i,b,v,S,D,ee,q)}}}else if(H.visible){const K=y(b,H,A,L);b.onBeforeShadow(i,b,v,S,D,K,null),i.renderBufferDirect(S,null,D,K,b,null),b.onAfterShadow(i,b,v,S,D,K,null)}}const N=b.children;for(let D=0,H=N.length;D<H;D++)M(N[D],v,S,A,R,L)}function w(b){b.target.removeEventListener("dispose",w);for(const S in l){const A=l[S],R=b.target.uuid;R in A&&(A[R].dispose(),delete A[R])}}}function yv(i,e){function t(){let F=!1;const ae=new Ft;let ie=null;const be=new Ft(0,0,0,0);return{setMask:function(fe){ie!==fe&&!F&&(i.colorMask(fe,fe,fe,fe),ie=fe)},setLocked:function(fe){F=fe},setClear:function(fe,Me,ke,W,ue){ue===!0&&(fe*=W,Me*=W,ke*=W),ae.set(fe,Me,ke,W),be.equals(ae)===!1&&(i.clearColor(fe,Me,ke,W),be.copy(ae))},reset:function(){F=!1,ie=null,be.set(-1,0,0,0)}}}function n(){let F=!1,ae=!1,ie=null,be=null,fe=null;return{setReversed:function(Me){if(ae!==Me){const ke=e.get("EXT_clip_control");Me?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),ae=Me;const W=fe;fe=null,this.setClear(W)}},getReversed:function(){return ae},setTest:function(Me){Me?ge(i.DEPTH_TEST):Be(i.DEPTH_TEST)},setMask:function(Me){ie!==Me&&!F&&(i.depthMask(Me),ie=Me)},setFunc:function(Me){if(ae&&(Me=cf[Me]),be!==Me){switch(Me){case Ha:i.depthFunc(i.NEVER);break;case Va:i.depthFunc(i.ALWAYS);break;case Wa:i.depthFunc(i.LESS);break;case ar:i.depthFunc(i.LEQUAL);break;case Xa:i.depthFunc(i.EQUAL);break;case qa:i.depthFunc(i.GEQUAL);break;case $a:i.depthFunc(i.GREATER);break;case Ya:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=Me}},setLocked:function(Me){F=Me},setClear:function(Me){fe!==Me&&(fe=Me,ae&&(Me=1-Me),i.clearDepth(Me))},reset:function(){F=!1,ie=null,be=null,fe=null,ae=!1}}}function s(){let F=!1,ae=null,ie=null,be=null,fe=null,Me=null,ke=null,W=null,ue=null;return{setTest:function(Ie){F||(Ie?ge(i.STENCIL_TEST):Be(i.STENCIL_TEST))},setMask:function(Ie){ae!==Ie&&!F&&(i.stencilMask(Ie),ae=Ie)},setFunc:function(Ie,Ze,Z){(ie!==Ie||be!==Ze||fe!==Z)&&(i.stencilFunc(Ie,Ze,Z),ie=Ie,be=Ze,fe=Z)},setOp:function(Ie,Ze,Z){(Me!==Ie||ke!==Ze||W!==Z)&&(i.stencilOp(Ie,Ze,Z),Me=Ie,ke=Ze,W=Z)},setLocked:function(Ie){F=Ie},setClear:function(Ie){ue!==Ie&&(i.clearStencil(Ie),ue=Ie)},reset:function(){F=!1,ae=null,ie=null,be=null,fe=null,Me=null,ke=null,W=null,ue=null}}}const r=new t,o=new n,a=new s;let c={};const l=new WeakMap;let f={},d={},u={},h=new WeakMap,p=[],_=null,m=!1,g=null,x=null,y=null,M=null,w=null,b=null,v=null,S=new mt(0,0,0),A=0,R=!1,L=null,U=null,N=null,D=null,H=null;const K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,te=0;const q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(q)[1]),X=te>=1):q.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),X=te>=2);let $=null,ee={};const Se=i.getParameter(i.SCISSOR_BOX),Le=i.getParameter(i.VIEWPORT),j=new Ft().fromArray(Se),me=new Ft().fromArray(Le);function Pe(F,ae,ie,be){const fe=new Uint8Array(4),Me=i.createTexture();i.bindTexture(F,Me),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<ie;ke++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(ae+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return Me}const Ne={};Ne[i.TEXTURE_2D]=Pe(i.TEXTURE_2D,i.TEXTURE_2D,1),Ne[i.TEXTURE_CUBE_MAP]=Pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[i.TEXTURE_2D_ARRAY]=Pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ne[i.TEXTURE_3D]=Pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ge(i.DEPTH_TEST),o.setFunc(ar),De(!1),Te(Mc),ge(i.CULL_FACE),ve(Rs);function ge(F){f[F]!==!0&&(i.enable(F),f[F]=!0)}function Be(F){f[F]!==!1&&(i.disable(F),f[F]=!1)}function Ct(F,ae){return u[F]!==ae?(i.bindFramebuffer(F,ae),u[F]=ae,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ae),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function We(F,ae){let ie=p,be=!1;if(F){ie=h.get(ae),ie===void 0&&(ie=[],h.set(ae,ie));const fe=F.textures;if(ie.length!==fe.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let Me=0,ke=fe.length;Me<ke;Me++)ie[Me]=i.COLOR_ATTACHMENT0+Me;ie.length=fe.length,be=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,be=!0);be&&i.drawBuffers(ie)}function nt(F){return _!==F?(i.useProgram(F),_=F,!0):!1}const ct={[ys]:i.FUNC_ADD,[Cd]:i.FUNC_SUBTRACT,[Pd]:i.FUNC_REVERSE_SUBTRACT};ct[Ld]=i.MIN,ct[Dd]=i.MAX;const ce={[Id]:i.ZERO,[Nd]:i.ONE,[Ud]:i.SRC_COLOR,[Kh]:i.SRC_ALPHA,[Gd]:i.SRC_ALPHA_SATURATE,[Bd]:i.DST_COLOR,[Od]:i.DST_ALPHA,[Fd]:i.ONE_MINUS_SRC_COLOR,[Zh]:i.ONE_MINUS_SRC_ALPHA,[zd]:i.ONE_MINUS_DST_COLOR,[kd]:i.ONE_MINUS_DST_ALPHA,[Hd]:i.CONSTANT_COLOR,[Vd]:i.ONE_MINUS_CONSTANT_COLOR,[Wd]:i.CONSTANT_ALPHA,[Xd]:i.ONE_MINUS_CONSTANT_ALPHA};function ve(F,ae,ie,be,fe,Me,ke,W,ue,Ie){if(F===Rs){m===!0&&(Be(i.BLEND),m=!1);return}if(m===!1&&(ge(i.BLEND),m=!0),F!==Rd){if(F!==g||Ie!==R){if((x!==ys||w!==ys)&&(i.blendEquation(i.FUNC_ADD),x=ys,w=ys),Ie)switch(F){case er:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ga:i.blendFunc(i.ONE,i.ONE);break;case Sc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:bt("WebGLState: Invalid blending: ",F);break}else switch(F){case er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ga:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Sc:bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yc:bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:bt("WebGLState: Invalid blending: ",F);break}y=null,M=null,b=null,v=null,S.set(0,0,0),A=0,g=F,R=Ie}return}fe=fe||ae,Me=Me||ie,ke=ke||be,(ae!==x||fe!==w)&&(i.blendEquationSeparate(ct[ae],ct[fe]),x=ae,w=fe),(ie!==y||be!==M||Me!==b||ke!==v)&&(i.blendFuncSeparate(ce[ie],ce[be],ce[Me],ce[ke]),y=ie,M=be,b=Me,v=ke),(W.equals(S)===!1||ue!==A)&&(i.blendColor(W.r,W.g,W.b,ue),S.copy(W),A=ue),g=F,R=!1}function xe(F,ae){F.side===Tn?Be(i.CULL_FACE):ge(i.CULL_FACE);let ie=F.side===Cn;ae&&(ie=!ie),De(ie),F.blending===er&&F.transparent===!1?ve(Rs):ve(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const be=F.stencilWrite;a.setTest(be),be&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Oe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ge(i.SAMPLE_ALPHA_TO_COVERAGE):Be(i.SAMPLE_ALPHA_TO_COVERAGE)}function De(F){L!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),L=F)}function Te(F){F!==Td?(ge(i.CULL_FACE),F!==U&&(F===Mc?i.cullFace(i.BACK):F===Ad?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Be(i.CULL_FACE),U=F}function Qe(F){F!==N&&(X&&i.lineWidth(F),N=F)}function Oe(F,ae,ie){F?(ge(i.POLYGON_OFFSET_FILL),(D!==ae||H!==ie)&&(D=ae,H=ie,o.getReversed()&&(ae=-ae,ie=-ie),i.polygonOffset(ae,ie))):Be(i.POLYGON_OFFSET_FILL)}function ht(F){F?ge(i.SCISSOR_TEST):Be(i.SCISSOR_TEST)}function dt(F){F===void 0&&(F=i.TEXTURE0+K-1),$!==F&&(i.activeTexture(F),$=F)}function gt(F,ae,ie){ie===void 0&&($===null?ie=i.TEXTURE0+K-1:ie=$);let be=ee[ie];be===void 0&&(be={type:void 0,texture:void 0},ee[ie]=be),(be.type!==F||be.texture!==ae)&&($!==ie&&(i.activeTexture(ie),$=ie),i.bindTexture(F,ae||Ne[F]),be.type=F,be.texture=ae)}function z(){const F=ee[$];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Bt(){try{i.compressedTexImage2D(...arguments)}catch(F){bt("WebGLState:",F)}}function ot(){try{i.compressedTexImage3D(...arguments)}catch(F){bt("WebGLState:",F)}}function Tt(){try{i.texSubImage2D(...arguments)}catch(F){bt("WebGLState:",F)}}function Ee(){try{i.texSubImage3D(...arguments)}catch(F){bt("WebGLState:",F)}}function Nt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){bt("WebGLState:",F)}}function He(){try{i.compressedTexSubImage3D(...arguments)}catch(F){bt("WebGLState:",F)}}function qe(){try{i.texStorage2D(...arguments)}catch(F){bt("WebGLState:",F)}}function P(){try{i.texStorage3D(...arguments)}catch(F){bt("WebGLState:",F)}}function E(){try{i.texImage2D(...arguments)}catch(F){bt("WebGLState:",F)}}function Y(){try{i.texImage3D(...arguments)}catch(F){bt("WebGLState:",F)}}function de(F){return d[F]!==void 0?d[F]:i.getParameter(F)}function le(F,ae){d[F]!==ae&&(i.pixelStorei(F,ae),d[F]=ae)}function _e(F){j.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),j.copy(F))}function we(F){me.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),me.copy(F))}function se(F,ae){let ie=l.get(ae);ie===void 0&&(ie=new WeakMap,l.set(ae,ie));let be=ie.get(F);be===void 0&&(be=i.getUniformBlockIndex(ae,F.name),i.uniformBlockBinding(ae,be,be),ie.set(F,be))}function re(F,ae,ie){const fe=l.get(ae).get(F);c[fe]!==ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,fe,ie),c[fe]=ie)}function ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},d={},$=null,ee={},u={},c={},h=new WeakMap,p=[],_=null,m=!1,g=null,x=null,y=null,M=null,w=null,b=null,v=null,S=new mt(0,0,0),A=0,R=!1,L=null,U=null,N=null,D=null,H=null,j.set(0,0,i.canvas.width,i.canvas.height),me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ge,disable:Be,bindFramebuffer:Ct,drawBuffers:We,useProgram:nt,setBlending:ve,setMaterial:xe,setFlipSided:De,setCullFace:Te,setLineWidth:Qe,setPolygonOffset:Oe,setScissorTest:ht,activeTexture:dt,bindTexture:gt,unbindTexture:z,compressedTexImage2D:Bt,compressedTexImage3D:ot,texImage2D:E,texImage3D:Y,pixelStorei:le,getParameter:de,updateUBOMapping:se,uniformBlockBinding:re,texStorage2D:qe,texStorage3D:P,texSubImage2D:Tt,texSubImage3D:Ee,compressedTexSubImage2D:Nt,compressedTexSubImage3D:He,scissor:_e,viewport:we,reset:ye}}function bv(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new he,f=new WeakMap,d=new Set;let u;const h=new WeakMap,p=new Set,_=new FinalizationRegistry(P=>p.delete(P));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,E){return m?new OffscreenCanvas(P,E):Lo("canvas")}function x(P,E,Y){let de=1;const le=qe(P);if((le.width>Y||le.height>Y)&&(de=Y/Math.max(le.width,le.height)),de<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const _e=Math.floor(de*le.width),we=Math.floor(de*le.height);u===void 0&&(u=g(_e,we));const se=E?g(_e,we):u;return se.width=_e,se.height=we,se.getContext("2d").drawImage(P,0,0,_e,we),Ye("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+_e+"x"+we+")."),se}else return"data"in P&&Ye("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),P;return P}function y(P){return P.generateMipmaps}function M(P){i.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(P,E,Y,de,le,_e=!1){if(P!==null){if(i[P]!==void 0)return i[P];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let we;de&&(we=e.get("EXT_texture_norm16"),we||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=E;if(E===i.RED&&(Y===i.FLOAT&&(se=i.R32F),Y===i.HALF_FLOAT&&(se=i.R16F),Y===i.UNSIGNED_BYTE&&(se=i.R8),Y===i.UNSIGNED_SHORT&&we&&(se=we.R16_EXT),Y===i.SHORT&&we&&(se=we.R16_SNORM_EXT)),E===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(se=i.R8UI),Y===i.UNSIGNED_SHORT&&(se=i.R16UI),Y===i.UNSIGNED_INT&&(se=i.R32UI),Y===i.BYTE&&(se=i.R8I),Y===i.SHORT&&(se=i.R16I),Y===i.INT&&(se=i.R32I)),E===i.RG&&(Y===i.FLOAT&&(se=i.RG32F),Y===i.HALF_FLOAT&&(se=i.RG16F),Y===i.UNSIGNED_BYTE&&(se=i.RG8),Y===i.UNSIGNED_SHORT&&we&&(se=we.RG16_EXT),Y===i.SHORT&&we&&(se=we.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(se=i.RG8UI),Y===i.UNSIGNED_SHORT&&(se=i.RG16UI),Y===i.UNSIGNED_INT&&(se=i.RG32UI),Y===i.BYTE&&(se=i.RG8I),Y===i.SHORT&&(se=i.RG16I),Y===i.INT&&(se=i.RG32I)),E===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(se=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(se=i.RGB16UI),Y===i.UNSIGNED_INT&&(se=i.RGB32UI),Y===i.BYTE&&(se=i.RGB8I),Y===i.SHORT&&(se=i.RGB16I),Y===i.INT&&(se=i.RGB32I)),E===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),Y===i.UNSIGNED_INT&&(se=i.RGBA32UI),Y===i.BYTE&&(se=i.RGBA8I),Y===i.SHORT&&(se=i.RGBA16I),Y===i.INT&&(se=i.RGBA32I)),E===i.RGB&&(Y===i.UNSIGNED_SHORT&&we&&(se=we.RGB16_EXT),Y===i.SHORT&&we&&(se=we.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),E===i.RGBA){const re=_e?Po:vt.getTransfer(le);Y===i.FLOAT&&(se=i.RGBA32F),Y===i.HALF_FLOAT&&(se=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(se=re===At?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&we&&(se=we.RGBA16_EXT),Y===i.SHORT&&we&&(se=we.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function v(P,E){let Y;return P?E===null||E===ni||E===Is?Y=i.DEPTH24_STENCIL8:E===jn?Y=i.DEPTH32F_STENCIL8:E===cr&&(Y=i.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ni||E===Is?Y=i.DEPTH_COMPONENT24:E===jn?Y=i.DEPTH_COMPONENT32F:E===cr&&(Y=i.DEPTH_COMPONENT16),Y}function S(P,E){return y(P)===!0||P.isFramebufferTexture&&P.minFilter!==an&&P.minFilter!==An?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function A(P){const E=new WeakRef(P);n.get(P).__ref=E,p.add(E),_.register(P,E,E)}function R(P){const E=n.get(P).__ref;E!==void 0&&(p.delete(E),_.unregister(E))}function L(P){N(P.target)}function U(P){D(P.target)}function N(P){P.removeEventListener("dispose",L),R(P),K(P),P.isVideoTexture&&f.delete(P),P.isHTMLTexture&&d.delete(P)}function D(P){P.removeEventListener("dispose",U),R(P),te(P)}function H(){for(const P of p){const E=P.deref();E!==void 0&&(E.isRenderTarget===!0?D(E):N(E))}p.clear(),d.clear()}function K(P){const E=n.get(P);if(E.__webglInit===void 0)return;const Y=P.source,de=h.get(Y);if(de){const le=de[E.__cacheKey];le.usedTimes--,le.usedTimes===0&&X(P),Object.keys(de).length===0&&h.delete(Y)}n.remove(P)}function X(P){const E=n.get(P);i.deleteTexture(E.__webglTexture);const Y=P.source,de=h.get(Y);delete de[E.__cacheKey],o.memory.textures--}function te(P){const E=n.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();const Y=P.depthTexture;if(Y&&Y.renderTarget===P&&N(Y),P.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(E.__webglFramebuffer[le]))for(let _e=0;_e<E.__webglFramebuffer[le].length;_e++)i.deleteFramebuffer(E.__webglFramebuffer[le][_e]);else i.deleteFramebuffer(E.__webglFramebuffer[le]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[le])}else{if(Array.isArray(E.__webglFramebuffer))for(let le=0;le<E.__webglFramebuffer.length;le++)i.deleteFramebuffer(E.__webglFramebuffer[le]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let le=0;le<E.__webglColorRenderbuffer.length;le++)E.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[le]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const de=P.textures;for(let le=0,_e=de.length;le<_e;le++){const we=n.get(de[le]);we.__webglTexture&&(i.deleteTexture(we.__webglTexture),o.memory.textures--),n.remove(de[le])}n.remove(P)}let q=0;function $(){q=0}function ee(){return q}function Se(P){q=P}function Le(){const P=q;return P>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,P}function j(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function me(P,E){const Y=n.get(P);if(P.isVideoTexture&&Nt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Y.__version!==P.version){const de=P.image;if(de===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(Y,P,E);return}}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+E)}function Pe(P,E){const Y=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){xe(Y,P,E);return}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+E)}function Ne(P,E){const Y=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){xe(Y,P,E);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+E)}function ge(P,E){const Y=n.get(P);if(P.version>0&&Y.__version!==P.version){De(Y,P,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+E)}const Be={[To]:i.REPEAT,[fi]:i.CLAMP_TO_EDGE,[Ka]:i.MIRRORED_REPEAT},Ct={[an]:i.NEAREST,[Yd]:i.NEAREST_MIPMAP_NEAREST,[Or]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[Jo]:i.LINEAR_MIPMAP_NEAREST,[Ii]:i.LINEAR_MIPMAP_LINEAR},We={[Qd]:i.NEVER,[pu]:i.ALWAYS,[jd]:i.LESS,[du]:i.LEQUAL,[ef]:i.EQUAL,[fu]:i.GEQUAL,[tf]:i.GREATER,[nf]:i.NOTEQUAL};function nt(P,E){if(E.type===jn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===An||E.magFilter===Jo||E.magFilter===Or||E.magFilter===Ii||E.minFilter===An||E.minFilter===Jo||E.minFilter===Or||E.minFilter===Ii)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Be[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Be[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Be[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Ct[E.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Ct[E.minFilter]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,We[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===an||E.minFilter!==Or&&E.minFilter!==Ii||E.type===jn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const Y=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ct(P,E){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",L),A(E));const de=E.source;let le=h.get(de);le===void 0&&(le={},h.set(de,le));const _e=j(E);if(_e!==P.__cacheKey){le[_e]===void 0&&(le[_e]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),le[_e].usedTimes++;const we=le[P.__cacheKey];we!==void 0&&(le[P.__cacheKey].usedTimes--,we.usedTimes===0&&X(E)),P.__cacheKey=_e,P.__webglTexture=le[_e].texture}return Y}function ce(P,E,Y){return Math.floor(Math.floor(P/Y)/E)}function ve(P,E,Y,de){const _e=P.updateRanges;if(_e.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,Y,de,E.data);else{_e.sort((F,ae)=>F.start-ae.start);let we=0;for(let F=1;F<_e.length;F++){const ae=_e[we],ie=_e[F],be=ae.start+ae.count,fe=ce(ie.start,E.width,4),Me=ce(ae.start,E.width,4);ie.start<=be+1&&fe===Me&&ce(ie.start+ie.count-1,E.width,4)===fe?ae.count=Math.max(ae.count,ie.start+ie.count-ae.start):(++we,_e[we]=ie)}_e.length=we+1;const se=t.getParameter(i.UNPACK_ROW_LENGTH),re=t.getParameter(i.UNPACK_SKIP_PIXELS),ye=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let F=0,ae=_e.length;F<ae;F++){const ie=_e[F],be=Math.floor(ie.start/4),fe=Math.ceil(ie.count/4),Me=be%E.width,ke=Math.floor(be/E.width),W=fe,ue=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(i.UNPACK_SKIP_ROWS,ke),t.texSubImage2D(i.TEXTURE_2D,0,Me,ke,W,ue,Y,de,E.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,se),t.pixelStorei(i.UNPACK_SKIP_PIXELS,re),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye)}}function xe(P,E,Y){let de=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(de=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(de=i.TEXTURE_3D);const le=ct(P,E),_e=E.source;t.bindTexture(de,P.__webglTexture,i.TEXTURE0+Y);const we=n.get(_e);if(_e.version!==we.__version||le===!0){if(t.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const ue=vt.getPrimaries(vt.workingColorSpace),Ie=E.colorSpace===Li?null:vt.getPrimaries(E.colorSpace),Ze=E.colorSpace===Li||ue===Ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let re=x(E.image,!1,s.maxTextureSize);re=He(E,re);const ye=r.convert(E.format,E.colorSpace),F=r.convert(E.type);let ae=b(E.internalFormat,ye,F,E.normalized,E.colorSpace,E.isVideoTexture);nt(de,E);let ie;const be=E.mipmaps,fe=E.isVideoTexture!==!0,Me=we.__version===void 0||le===!0,ke=_e.dataReady,W=S(E,re);if(E.isDepthTexture)ae=v(E.format===Ni,E.type),Me&&(fe?t.texStorage2D(i.TEXTURE_2D,1,ae,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,ae,re.width,re.height,0,ye,F,null));else if(E.isDataTexture)if(be.length>0){fe&&Me&&t.texStorage2D(i.TEXTURE_2D,W,ae,be[0].width,be[0].height);for(let ue=0,Ie=be.length;ue<Ie;ue++)ie=be[ue],fe?ke&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,ie.width,ie.height,ye,F,ie.data):t.texImage2D(i.TEXTURE_2D,ue,ae,ie.width,ie.height,0,ye,F,ie.data);E.generateMipmaps=!1}else fe?(Me&&t.texStorage2D(i.TEXTURE_2D,W,ae,re.width,re.height),ke&&ve(E,re,ye,F)):t.texImage2D(i.TEXTURE_2D,0,ae,re.width,re.height,0,ye,F,re.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){fe&&Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,W,ae,be[0].width,be[0].height,re.depth);for(let ue=0,Ie=be.length;ue<Ie;ue++)if(ie=be[ue],E.format!==ei)if(ye!==null)if(fe){if(ke)if(E.layerUpdates.size>0){const Ze=sh(ie.width,ie.height,E.format,E.type);for(const Z of E.layerUpdates){const _t=ie.data.subarray(Z*Ze/ie.data.BYTES_PER_ELEMENT,(Z+1)*Ze/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,Z,ie.width,ie.height,1,ye,_t)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,ie.width,ie.height,re.depth,ye,ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,ae,ie.width,ie.height,re.depth,0,ie.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?ke&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,ie.width,ie.height,re.depth,ye,F,ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,ae,ie.width,ie.height,re.depth,0,ye,F,ie.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{fe&&Me&&t.texStorage2D(i.TEXTURE_2D,W,ae,be[0].width,be[0].height);for(let ue=0,Ie=be.length;ue<Ie;ue++)ie=be[ue],E.format!==ei?ye!==null?fe?ke&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,ie.width,ie.height,ye,ie.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,ae,ie.width,ie.height,0,ie.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?ke&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,ie.width,ie.height,ye,F,ie.data):t.texImage2D(i.TEXTURE_2D,ue,ae,ie.width,ie.height,0,ye,F,ie.data)}else if(E.isDataArrayTexture)if(fe){if(Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,W,ae,re.width,re.height,re.depth),ke)if(E.layerUpdates.size>0){const ue=sh(re.width,re.height,E.format,E.type);for(const Ie of E.layerUpdates){const Ze=re.data.subarray(Ie*ue/re.data.BYTES_PER_ELEMENT,(Ie+1)*ue/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ie,re.width,re.height,1,ye,F,Ze)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,ye,F,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ae,re.width,re.height,re.depth,0,ye,F,re.data);else if(E.isData3DTexture)fe?(Me&&t.texStorage3D(i.TEXTURE_3D,W,ae,re.width,re.height,re.depth),ke&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,ye,F,re.data)):t.texImage3D(i.TEXTURE_3D,0,ae,re.width,re.height,re.depth,0,ye,F,re.data);else if(E.isFramebufferTexture){if(Me)if(fe)t.texStorage2D(i.TEXTURE_2D,W,ae,re.width,re.height);else{let ue=re.width,Ie=re.height;for(let Ze=0;Ze<W;Ze++)t.texImage2D(i.TEXTURE_2D,Ze,ae,ue,Ie,0,ye,F,null),ue>>=1,Ie>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){const ue=i.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),re.parentNode!==ue){ue.appendChild(re),d.add(E),ue.onpaint=Ie=>{const Ze=Ie.changedElements;for(const Z of d)Ze.includes(Z.image)&&(Z.needsUpdate=!0)},ue.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,re);else{const Ze=i.RGBA,Z=i.RGBA,_t=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ze,Z,_t,re)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(be.length>0){if(fe&&Me){const ue=qe(be[0]);t.texStorage2D(i.TEXTURE_2D,W,ae,ue.width,ue.height)}for(let ue=0,Ie=be.length;ue<Ie;ue++)ie=be[ue],fe?ke&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,ye,F,ie):t.texImage2D(i.TEXTURE_2D,ue,ae,ye,F,ie);E.generateMipmaps=!1}else if(fe){if(Me){const ue=qe(re);t.texStorage2D(i.TEXTURE_2D,W,ae,ue.width,ue.height)}ke&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,F,re)}else t.texImage2D(i.TEXTURE_2D,0,ae,ye,F,re);y(E)&&E.mipmapsAutoUpdate===!0&&M(de),we.__version=_e.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function De(P,E,Y){if(E.image.length!==6)return;const de=ct(P,E),le=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+Y);const _e=n.get(le);if(le.version!==_e.__version||de===!0){t.activeTexture(i.TEXTURE0+Y);const we=vt.getPrimaries(vt.workingColorSpace),se=E.colorSpace===Li?null:vt.getPrimaries(E.colorSpace),re=E.colorSpace===Li||we===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);const ye=E.isCompressedTexture||E.image[0].isCompressedTexture,F=E.image[0]&&E.image[0].isDataTexture,ae=[];for(let Z=0;Z<6;Z++)!ye&&!F?ae[Z]=x(E.image[Z],!0,s.maxCubemapSize):ae[Z]=F?E.image[Z].image:E.image[Z],ae[Z]=He(E,ae[Z]);const ie=ae[0],be=r.convert(E.format,E.colorSpace),fe=r.convert(E.type);let Me=b(E.internalFormat,be,fe,E.normalized,E.colorSpace);const ke=E.isVideoTexture!==!0,W=_e.__version===void 0||de===!0,ue=le.dataReady;let Ie=S(E,ie);nt(i.TEXTURE_CUBE_MAP,E);let Ze;if(E.isDepthTexture){if(Me=v(E.format===Ni,E.type),W)if(ke)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Me,ie.width,ie.height);else for(let Z=0;Z<6;Z++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Me,ie.width,ie.height,0,be,fe,null)}else if(ye){ke&&W&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,Me,ie.width,ie.height);for(let Z=0;Z<6;Z++){Ze=ae[Z].mipmaps;for(let _t=0;_t<Ze.length;_t++){const ft=Ze[_t];E.format!==ei?be!==null?ke?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t,0,0,ft.width,ft.height,be,ft.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t,Me,ft.width,ft.height,0,ft.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t,0,0,ft.width,ft.height,be,fe,ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t,Me,ft.width,ft.height,0,be,fe,ft.data)}}}else{if(Ze=E.mipmaps,ke&&W){Ze.length>0&&Ie++;const Z=qe(ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,Me,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(F){ke?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ae[Z].width,ae[Z].height,be,fe,ae[Z].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Me,ae[Z].width,ae[Z].height,0,be,fe,ae[Z].data);for(let _t=0;_t<Ze.length;_t++){const $t=Ze[_t].image[Z].image;ke?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t+1,0,0,$t.width,$t.height,be,fe,$t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t+1,Me,$t.width,$t.height,0,be,fe,$t.data)}}else{ke?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,be,fe,ae[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Me,be,fe,ae[Z]);for(let _t=0;_t<Ze.length;_t++){const ft=Ze[_t];ke?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t+1,0,0,be,fe,ft.image[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t+1,Me,be,fe,ft.image[Z])}}}y(E)&&E.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),_e.__version=le.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Te(P,E,Y,de,le,_e){const we=r.convert(Y.format,Y.colorSpace),se=r.convert(Y.type),re=b(Y.internalFormat,we,se,Y.normalized,Y.colorSpace),ye=n.get(E),F=n.get(Y);if(F.__renderTarget=E,!ye.__hasExternalTextures){const ae=Math.max(1,E.width>>_e),ie=Math.max(1,E.height>>_e);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,_e,re,ae,ie,E.depth,0,we,se,null):t.texImage2D(le,_e,re,ae,ie,0,we,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),Ee(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,le,F.__webglTexture,0,Tt(E)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,de,le,F.__webglTexture,_e),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(P,E,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){const de=E.depthTexture,le=de&&de.isDepthTexture?de.type:null,_e=v(E.stencilBuffer,le),we=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ee(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt(E),_e,E.width,E.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt(E),_e,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,_e,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,P)}else{const de=E.textures;for(let le=0;le<de.length;le++){const _e=de[le],we=r.convert(_e.format,_e.colorSpace),se=r.convert(_e.type),re=b(_e.internalFormat,we,se,_e.normalized,_e.colorSpace);Ee(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt(E),re,E.width,E.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt(E),re,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,re,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Oe(P,E,Y){const de=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const le=n.get(E.depthTexture);le.__renderTarget=E;const _e=de?E.depthTexture.image[0]:E.depthTexture.image;(!le.__webglTexture||_e.width!==E.width||_e.height!==E.height)&&(_e.width=E.width,_e.height=E.height,E.depthTexture.needsUpdate=!0),de?ge(E.depthTexture,0):me(E.depthTexture,0);const we=le.__webglTexture,se=Tt(E),re=de?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,ye=E.depthTexture.format===Ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===ki)Ee(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,re,we,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,ye,re,we,0);else if(E.depthTexture.format===Ni)Ee(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,re,we,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,ye,re,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ht(P){const E=n.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){const de=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),de){const le=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,de.removeEventListener("dispose",le)};de.addEventListener("dispose",le),E.__depthDisposeCallback=le}E.__boundDepthTexture=de}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(Y)for(let de=0;de<6;de++)Oe(E.__webglFramebuffer[de],P,de);else P.texture.mipmaps.length>0?Oe(E.__webglFramebuffer[0],P,0):Oe(E.__webglFramebuffer,P,0);else if(Y){E.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[de]),E.__webglDepthbuffer[de]===void 0)E.__webglDepthbuffer[de]=i.createRenderbuffer(),Qe(E.__webglDepthbuffer[de],P,!1);else{const le=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=E.__webglDepthbuffer[de];i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,_e)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Qe(E.__webglDepthbuffer,P,!1);else{const le=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,_e)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(P,E,Y){const de=n.get(P);E!==void 0&&Te(de.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&ht(P)}function gt(P){const E=P.texture,Y=n.get(P),de=n.get(E);P.addEventListener("dispose",U),A(P);const le=P.textures,_e=P.isWebGLCubeRenderTarget===!0,we=le.length>1;if(we||(de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture()),de.__version=E.version,o.memory.textures++),_e){Y.__webglFramebuffer=[];for(let se=0;se<6;se++)if(E.mipmaps.length>0){Y.__webglFramebuffer[se]=[];for(let re=0;re<E.mipmaps.length;re++)Y.__webglFramebuffer[se][re]=i.createFramebuffer()}else Y.__webglFramebuffer[se]=i.createFramebuffer()}else{if(E.mipmaps.length>0){Y.__webglFramebuffer=[];for(let se=0;se<E.mipmaps.length;se++)Y.__webglFramebuffer[se]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(we)for(let se=0,re=le.length;se<re;se++){const ye=n.get(le[se]);ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&Ee(P)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let se=0;se<le.length;se++){const re=le[se];Y.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[se]);const ye=r.convert(re.format,re.colorSpace),F=r.convert(re.type),ae=b(re.internalFormat,ye,F,re.normalized,re.colorSpace,P.isXRRenderTarget===!0),ie=Tt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,ae,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,Y.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),Qe(Y.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_e){t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),nt(i.TEXTURE_CUBE_MAP,E);for(let se=0;se<6;se++)if(E.mipmaps.length>0)for(let re=0;re<E.mipmaps.length;re++)Te(Y.__webglFramebuffer[se][re],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,re);else Te(Y.__webglFramebuffer[se],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);y(E)?M(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(we){for(let se=0,re=le.length;se<re;se++){const ye=le[se],F=n.get(ye);let ae=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ae=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,F.__webglTexture),nt(ae,ye),Te(Y.__webglFramebuffer,P,ye,i.COLOR_ATTACHMENT0+se,ae,0),y(ye)&&M(ae)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(se=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,de.__webglTexture),nt(se,E),E.mipmaps.length>0)for(let re=0;re<E.mipmaps.length;re++)Te(Y.__webglFramebuffer[re],P,E,i.COLOR_ATTACHMENT0,se,re);else Te(Y.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,se,0);y(E)?M(se):E.mipmaps.length>0&&i.texParameteri(se,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&ht(P)}function z(P){const E=P.textures;for(let Y=0,de=E.length;Y<de;Y++){const le=E[Y];if(y(le)&&le.mipmapsAutoUpdate===!0){const _e=w(P),we=n.get(le).__webglTexture;t.bindTexture(_e,we),M(_e),t.unbindTexture()}}}const Bt=[];function ot(P){if(P.samples>0){if(Ee(P)===!1){const E=P.textures,Y=P.width,de=P.height;let le=i.COLOR_BUFFER_BIT;const _e=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(P),se=E.length>1;if(se)for(let ye=0;ye<E.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let ye=0;ye<E.length;ye++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[ye]);const F=n.get(E[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,Y,de,0,0,Y,de,le,i.NEAREST),c===!0&&(Bt.length=0,Bt.push(i.COLOR_ATTACHMENT0+ye),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Bt.push(_e),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Bt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let ye=0;ye<E.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,we.__webglColorRenderbuffer[ye]);const F=n.get(E[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,F,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){const E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Tt(P){return Math.min(s.maxSamples,P.samples)}function Ee(P){const E=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Nt(P){const E=o.render.frame;f.get(P)!==E&&(f.set(P,E),P.update())}function He(P,E){const Y=P.colorSpace,de=P.format,le=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==Co&&Y!==Li&&(vt.getTransfer(Y)===At?(de!==ei||le!==Nn)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):bt("WebGLTextures: Unsupported texture color space:",Y)),E}function qe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=Le,this.resetTextureUnits=$,this.getTextureUnits=ee,this.setTextureUnits=Se,this.setTexture2D=me,this.setTexture2DArray=Pe,this.setTexture3D=Ne,this.setTextureCube=ge,this.rebindTextures=dt,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=Ee,this.dispose=H}function Ev(i,e){function t(n,s=Li){let r;const o=vt.getTransfer(s);if(n===Nn)return i.UNSIGNED_BYTE;if(n===zl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Gl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===au)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ru)return i.BYTE;if(n===ou)return i.SHORT;if(n===cr)return i.UNSIGNED_SHORT;if(n===Bl)return i.INT;if(n===ni)return i.UNSIGNED_INT;if(n===jn)return i.FLOAT;if(n===ii)return i.HALF_FLOAT;if(n===cu)return i.ALPHA;if(n===hu)return i.RGB;if(n===ei)return i.RGBA;if(n===ki)return i.DEPTH_COMPONENT;if(n===Ni)return i.DEPTH_STENCIL;if(n===uu)return i.RED;if(n===Hl)return i.RED_INTEGER;if(n===ts)return i.RG;if(n===Vl)return i.RG_INTEGER;if(n===Wl)return i.RGBA_INTEGER;if(n===go||n===_o||n===vo||n===xo)if(o===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===go)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===go)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Za||n===Ja||n===Qa||n===ja)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Za)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ja)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===el||n===tl||n===nl||n===il||n===sl||n===Ao||n===rl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===el||n===tl)return o===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nl)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===il)return r.COMPRESSED_R11_EAC;if(n===sl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ao)return r.COMPRESSED_RG11_EAC;if(n===rl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===_l||n===vl||n===xl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ol)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===al)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ll)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cl)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hl)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ul)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dl)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fl)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pl)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ml)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gl)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_l)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vl)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xl)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ml||n===Sl||n===yl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ml)return o===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bl||n===El||n===Ro||n===wl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===bl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===El)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ro)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const wv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tv=`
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

}`;class Av{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Tu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new zi({vertexShader:wv,fragmentShader:Tv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new yr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Rv extends Hi{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,f=null,d=null,u=null,h=null,p=null;const _=typeof XRWebGLBinding<"u",m=new Av,g={},x=t.getContextAttributes();let y=null,M=null;const w=[],b=[],v=new he;let S=null,A=null;const R=new kn;R.viewport=new Ft;const L=new kn;L.viewport=new Ft;const U=[R,L],N=new U0;let D=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let me=w[j];return me===void 0&&(me=new sa,w[j]=me),me.getTargetRaySpace()},this.getControllerGrip=function(j){let me=w[j];return me===void 0&&(me=new sa,w[j]=me),me.getGripSpace()},this.getHand=function(j){let me=w[j];return me===void 0&&(me=new sa,w[j]=me),me.getHandSpace()};function K(j){const me=b.indexOf(j.inputSource);if(me===-1)return;const Pe=w[me];Pe!==void 0&&(Pe.update(j.inputSource,j.frame,l||o),Pe.dispatchEvent({type:j.type,data:j.inputSource}))}function X(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",te);for(let j=0;j<w.length;j++){const me=b[j];me!==null&&(b[j]=null,w[j].disconnect(me))}D=null,H=null,m.reset();for(const j in g)delete g[j];if(e.setRenderTarget(y),h=null,u=null,d=null,s=null,M=null,Le.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(v.width,v.height,!1),A!==null){const j=A.camera;j.fov=A.fov,j.zoom=A.zoom,j.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return u!==null?u:h},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",X),s.addEventListener("inputsourceschange",te),x.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pe=null,Ne=null,ge=null;x.depth&&(ge=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Pe=x.stencil?Ni:ki,Ne=x.stencil?Is:ni);const Be={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Be),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new ti(u.textureWidth,u.textureHeight,{format:ei,type:Nn,depthTexture:new Ns(u.textureWidth,u.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,Pe),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const Pe={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,Pe),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),M=new ti(h.framebufferWidth,h.framebufferHeight,{format:ei,type:Nn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Le.setContext(s),Le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function te(j){for(let me=0;me<j.removed.length;me++){const Pe=j.removed[me],Ne=b.indexOf(Pe);Ne>=0&&(b[Ne]=null,w[Ne].disconnect(Pe))}for(let me=0;me<j.added.length;me++){const Pe=j.added[me];let Ne=b.indexOf(Pe);if(Ne===-1){for(let Be=0;Be<w.length;Be++)if(Be>=b.length){b.push(Pe),Ne=Be;break}else if(b[Be]===null){b[Be]=Pe,Ne=Be;break}if(Ne===-1)break}const ge=w[Ne];ge&&ge.connect(Pe)}}function q(j,me){me===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(me.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let me=j.near,Pe=j.far;m.texture!==null&&(m.depthNear>0&&(me=m.depthNear),m.depthFar>0&&(Pe=m.depthFar)),N.near=L.near=R.near=me,N.far=L.far=R.far=Pe,(D!==N.near||H!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),D=N.near,H=N.far),N.layers.mask=j.layers.mask|6,R.layers.mask=N.layers.mask&-5,L.layers.mask=N.layers.mask&-3;const Ne=j.parent,ge=N.cameras;q(N,Ne);for(let Be=0;Be<ge.length;Be++)q(ge[Be],Ne);N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),A===null&&j.isPerspectiveCamera&&(A={camera:j,fov:j.fov,zoom:j.zoom}),$(j,N,Ne)};function $(j,me,Pe){Pe===null?j.matrix.copy(me.matrixWorld):(j.matrix.copy(Pe.matrixWorld),j.matrix.invert(),j.matrix.multiply(me.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(me.projectionMatrix),j.projectionMatrixInverse.copy(me.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ur*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&h===null))return c},this.setFoveation=function(j){c=j,u!==null&&(u.fixedFoveation=j),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(j){return g[j]};let ee=null;function Se(j,me){if(f=me.getViewerPose(l||o),p=me,f!==null){const Pe=f.views;h!==null&&(e.setRenderTargetFramebuffer(M,h.framebuffer),e.setRenderTarget(M));let Ne=!1;Pe.length!==N.cameras.length&&(N.cameras.length=0,Ne=!0);for(let We=0;We<Pe.length;We++){const nt=Pe[We];let ct=null;if(h!==null)ct=h.getViewport(nt);else{const ve=d.getViewSubImage(u,nt);ct=ve.viewport,We===0&&(e.setRenderTargetTextures(M,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(M))}let ce=U[We];ce===void 0&&(ce=new kn,ce.layers.enable(We),ce.viewport=new Ft,U[We]=ce),ce.matrix.fromArray(nt.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(nt.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(ct.x,ct.y,ct.width,ct.height),We===0&&(N.matrix.copy(ce.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ne===!0&&N.cameras.push(ce)}const ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();const We=d.getDepthInformation(Pe[0]);We&&We.isValid&&We.texture&&m.init(We,s.renderState)}if(ge&&ge.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let We=0;We<Pe.length;We++){const nt=Pe[We].camera;if(nt){let ct=g[nt];ct||(ct=new Tu,g[nt]=ct);const ce=d.getCameraImage(nt);ct.sourceTexture=ce}}}}for(let Pe=0;Pe<w.length;Pe++){const Ne=b[Pe],ge=w[Pe];Ne!==null&&ge!==void 0&&ge.update(Ne,me,l||o)}ee&&ee(j,me),me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:me}),p=null}const Le=new Hu;Le.setAnimationLoop(Se),this.setAnimationLoop=function(j){ee=j},this.dispose=function(){}}}const Cv=new It,Qu=new je;Qu.set(-1,0,0,0,1,0,0,0,1);function Pv(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,ku(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,x,y,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),f(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&h(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,x,y):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Cn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Cn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const x=e.get(g),y=x.envMap,M=x.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(Cv.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Qu),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,x,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=y*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function f(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function h(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Cn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){const x=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Lv(i,e,t,n){let s={},r={};function o(x,y){const M=y.program;n.uniformBlockBinding(x,M,s[x.id])}function a(x,y){let M=s[x.id];M===void 0&&(p(x),M=c(x),s[x.id]=M,x.addEventListener("dispose",m));const w=y.program;n.updateUBOMapping(x,w);const b=e.render.frame;r[x.id]!==b&&(l(x),r[x.id]=b)}function c(x){const y=i.createBuffer(),M=x.__size,w=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,w),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function l(x){const y=s[x.id],M=x.uniforms,w=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let b=0,v=M.length;b<v;b++){const S=M[b];if(Array.isArray(S))for(let A=0,R=S.length;A<R;A++)f(S[A],b,A,w);else f(S,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,y,M,w){if(u(x,y,M,w)===!0){const b=x.__offset,v=x.value;if(Array.isArray(v)){let S=0;for(let A=0;A<v.length;A++){const R=v[A],L=_(R,!0);d(R,x.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,x.__data)}}function d(x,y,M){typeof x=="number"||typeof x=="boolean"?y[M]=x:x.isMatrix3?(y[M]=x.elements[0],y[M+1]=x.elements[1],y[M+2]=x.elements[2],y[M+3]=0,y[M+4]=x.elements[3],y[M+5]=x.elements[4],y[M+6]=x.elements[5],y[M+7]=0,y[M+8]=x.elements[6],y[M+9]=x.elements[7],y[M+10]=x.elements[8],y[M+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-M),M):x.toArray(y,M)}function u(x,y,M,w){const b=x.value,v=y+"_"+M;if(Array.isArray(b)){w[v]===void 0&&(w[v]=[]);const S=w[v];let A=!1;for(let R=0;R<b.length;R++)h(b[R],S,R)===!0&&(A=!0);return A}return h(b,w,v)}function h(x,y,M){if(y[M]===void 0)return typeof x=="number"||typeof x=="boolean"?y[M]=x:ArrayBuffer.isView(x)?y[M]=x.slice():y[M]=x.clone(),!0;{const w=y[M];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return y[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(w.equals(x)===!1)return w.copy(x),!0}}return!1}function p(x){const y=x.uniforms;let M=0;const w=16;for(let v=0,S=y.length;v<S;v++){const A=Array.isArray(y[v])?y[v]:[y[v]];for(let R=0,L=A.length;R<L;R++){const U=A[R],N=Array.isArray(U.value)?U.value:[U.value],D=Array.isArray(y[v])||Array.isArray(U.value);let H=M;for(let X=0,te=N.length;X<te;X++){const q=N[X],$=_(q,D),ee=M%w,Se=ee%$.boundary,Le=ee+Se;M+=Se,Le!==0&&w-Le<$.storage&&(M+=w-Le),X===0&&(H=M),M+=$.storage}const K=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new K((M-H)/Float32Array.BYTES_PER_ELEMENT),U.__offset=H}}const b=M%w;return b>0&&(M+=w-b),x.__size=M,x.__cache={},this}function _(x,y){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(x){const y=x.target;y.removeEventListener("dispose",m),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(const x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:g}}const Dv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Zn=null;function Iv(){return Zn===null&&(Zn=new qf(Dv,16,16,ts,ii),Zn.name="DFG_LUT",Zn.minFilter=An,Zn.magFilter=An,Zn.wrapS=fi,Zn.wrapT=fi,Zn.generateMipmaps=!1,Zn.needsUpdate=!0),Zn}class Nv{constructor(e={}){const{canvas:t=af(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:h=Nn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const _=h,m=new Set([Wl,Vl,Hl]),g=new Set([Nn,ni,cr,Is,zl,Gl]),x=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let w=null,b=null;const v=[],S=[];let A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let L=!1,U=null,N=null,D=null,H=null;this._outputColorSpace=Sn;let K=0,X=0,te=null,q=-1,$=null;const ee=new Ft,Se=new Ft;let Le=null;const j=new mt(0);let me=0,Pe=t.width,Ne=t.height,ge=1,Be=null,Ct=null;const We=new Ft(0,0,Pe,Ne),nt=new Ft(0,0,Pe,Ne);let ct=!1;const ce=new dr,ve=new Jl;let xe=!1,De=!1;const Te=new It,Qe=new I,Oe=new Ft,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let dt=!1;function gt(){return te===null?ge:1}let z=n;function Bt(T,B){return t.getContext(T,B)}let ot,Tt,Ee,Nt,He,qe,P,E,Y,de,le,_e,we,se,re,ye,F,ae,ie,be,fe,Me,ke;try{const T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ol}`),t.addEventListener("webglcontextlost",Ie,!1),t.addEventListener("webglcontextrestored",Ze,!1),t.addEventListener("webglcontextcreationerror",Z,!1),z===null){const B="webgl2";if(z=Bt(B,T),z===null)throw Bt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}W()}catch(T){throw t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",Z,!1),bt("WebGLRenderer: "+T.message),T}function W(){ot=new Og(z),ot.init(),fe=new Ev(z,ot),Tt=new Tg(z,ot,e,fe),Ee=new yv(z,ot),Tt.reversedDepthBuffer&&u&&Ee.buffers.depth.setReversed(!0),N=z.createFramebuffer(),D=z.createFramebuffer(),H=z.createFramebuffer(),Nt=new zg(z),He=new lv,qe=new bv(z,ot,Ee,He,Tt,fe,Nt),P=new Fg(R),E=new H0(z),Me=new Eg(z,E),Y=new kg(z,E,Nt,Me),de=new Hg(z,Y,E,Me,Nt),ae=new Gg(z,Tt,qe),re=new Ag(He),le=new av(R,P,ot,Tt,Me,re),_e=new Pv(R,He),we=new hv,se=new gv(ot),F=new bg(R,P,Ee,de,p,c),ye=new Sv(R,de,Tt),ke=new Lv(z,Nt,Tt,Ee),ie=new wg(z,ot,Nt),be=new Bg(z,ot,Nt),Nt.programs=le.programs,R.capabilities=Tt,R.extensions=ot,R.properties=He,R.renderLists=we,R.shadowMap=ye,R.state=Ee,R.info=Nt}_!==Nn&&(A=new Wg(_,t.width,t.height,a,s,r));const ue=new Rv(R,z);this.xr=ue,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const T=ot.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=ot.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(T){T!==void 0&&(ge=T,this.setSize(Pe,Ne,!1))},this.getSize=function(T){return T.set(Pe,Ne)},this.setSize=function(T,B,Q=!0){if(ue.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}Pe=T,Ne=B,t.width=Math.floor(T*ge),t.height=Math.floor(B*ge),Q===!0&&(t.style.width=T+"px",t.style.height=B+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(Pe*ge,Ne*ge).floor()},this.setDrawingBufferSize=function(T,B,Q){Pe=T,Ne=B,ge=Q,t.width=Math.floor(T*Q),t.height=Math.floor(B*Q),this.setViewport(0,0,T,B)},this.setEffects=function(T){if(_===Nn){bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let B=0;B<T.length;B++)if(T[B].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ee)},this.getViewport=function(T){return T.copy(We)},this.setViewport=function(T,B,Q,V){T.isVector4?We.set(T.x,T.y,T.z,T.w):We.set(T,B,Q,V),Ee.viewport(ee.copy(We).multiplyScalar(gt()).round())},this.getScissor=function(T){return T.copy(nt)},this.setScissor=function(T,B,Q,V){T.isVector4?nt.set(T.x,T.y,T.z,T.w):nt.set(T,B,Q,V),Ee.scissor(Se.copy(nt).multiplyScalar(gt()).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(T){Ee.setScissorTest(ct=T)},this.setOpaqueSort=function(T){Be=T},this.setTransparentSort=function(T){Ct=T},this.getClearColor=function(T){return T.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,Q=!0){let V=0;if(T){let C=!1;if(te!==null){const k=te.texture.format;C=m.has(k)}if(C){const k=te.texture.type,G=g.has(k),ne=F.getClearColor(),oe=F.getClearAlpha(),pe=ne.r,Xe=ne.g,it=ne.b;G?(x[0]=pe,x[1]=Xe,x[2]=it,x[3]=oe,z.clearBufferuiv(z.COLOR,0,x)):(y[0]=pe,y[1]=Xe,y[2]=it,y[3]=oe,z.clearBufferiv(z.COLOR,0,y))}else V|=z.COLOR_BUFFER_BIT}B&&(V|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(V|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&z.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),U=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",Z,!1),F.dispose(),we.dispose(),se.dispose(),qe.dispose(),He.dispose(),P.dispose(),de.dispose(),Y.dispose(),Me.dispose(),ke.dispose(),le.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Bs),ue.removeEventListener("sessionend",ze),ri.stop()};function Ie(T){T.preventDefault(),wc("WebGLRenderer: Context Lost."),L=!0}function Ze(){wc("WebGLRenderer: Context Restored."),L=!1;const T=Nt.autoReset,B=ye.enabled,Q=ye.autoUpdate,V=ye.needsUpdate,C=ye.type;W(),Nt.autoReset=T,ye.enabled=B,ye.autoUpdate=Q,ye.needsUpdate=V,ye.type=C}function Z(T){bt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function _t(T){const B=T.target;B.removeEventListener("dispose",_t),ft(B)}function ft(T){$t(T),He.remove(T)}function $t(T){const B=He.get(T).programs;B!==void 0&&(B.forEach(function(Q){le.releaseProgram(Q)}),T.isShaderMaterial&&le.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,Q,V,C,k){B===null&&(B=ht);const G=C.isMesh&&C.matrixWorld.determinantAffine()<0,ne=$o(T,B,Q,V,C);Ee.setMaterial(V,G);let oe=Q.index,pe=1;if(V.wireframe===!0){if(oe=Y.getWireframeAttribute(Q),oe===void 0)return;pe=2}const Xe=Q.drawRange,it=Q.attributes.position;let Ue=Xe.start*pe,pt=(Xe.start+Xe.count)*pe;k!==null&&(Ue=Math.max(Ue,k.start*pe),pt=Math.min(pt,(k.start+k.count)*pe)),oe!==null?(Ue=Math.max(Ue,0),pt=Math.min(pt,oe.count)):it!=null&&(Ue=Math.max(Ue,0),pt=Math.min(pt,it.count));const Vt=pt-Ue;if(Vt<0||Vt===1/0)return;Me.setup(C,V,ne,Q,oe);let Dt,Pt=ie;if(oe!==null&&(Dt=E.get(oe),Pt=be,Pt.setIndex(Dt)),C.isMesh)V.wireframe===!0?(Ee.setLineWidth(V.wireframeLinewidth*gt()),Pt.setMode(z.LINES)):Pt.setMode(z.TRIANGLES);else if(C.isLine){let un=V.linewidth;un===void 0&&(un=1),Ee.setLineWidth(un*gt()),C.isLineSegments?Pt.setMode(z.LINES):C.isLineLoop?Pt.setMode(z.LINE_LOOP):Pt.setMode(z.LINE_STRIP)}else C.isPoints?Pt.setMode(z.POINTS):C.isSprite&&Pt.setMode(z.TRIANGLES);if(C.isBatchedMesh)if(ot.get("WEBGL_multi_draw"))Pt.renderMultiDraw(C._multiDrawStarts,C._multiDrawCounts,C._multiDrawCount);else{const un=C._multiDrawStarts,Fe=C._multiDrawCounts,xn=C._multiDrawCount,Et=oe?E.get(oe).bytesPerElement:1,Wi=He.get(V).currentProgram.getUniforms();for(let dn=0;dn<xn;dn++)Wi.setValue(z,"_gl_DrawID",dn),Pt.render(un[dn]/Et,Fe[dn])}else if(C.isInstancedMesh)Pt.renderInstances(Ue,Vt,C.count);else if(Q.isInstancedBufferGeometry){const un=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Fe=Math.min(Q.instanceCount,un);Pt.renderInstances(Ue,Vt,Fe)}else Pt.render(Ue,Vt)};function Tr(T,B,Q,V){U!==null&&T.isNodeMaterial&&U.setObject(V,T),xe===!0&&re.setState(T,Q,!1),T.transparent===!0&&T.side===Tn&&T.forceSinglePass===!1?(T.side=Cn,T.needsUpdate=!0,xi(T,B,V),T.side=es,T.needsUpdate=!0,xi(T,B,V),T.side=Tn):xi(T,B,V)}this.compile=function(T,B,Q=null){Q===null&&(Q=T),U!==null&&U.renderStart(T,B,Q),b=se.get(Q),b.init(B),S.push(b),Q.traverseVisible(function(C){C.isLight&&C.layers.test(B.layers)&&(b.pushLight(C),C.castShadow&&b.pushShadow(C))}),T!==Q&&T.traverseVisible(function(C){C.isLight&&C.layers.test(B.layers)&&(b.pushLight(C),C.castShadow&&b.pushShadow(C))}),b.setupLights(),U!==null&&U.updateLights(b.state.lightsArray),De=this.localClippingEnabled,xe=re.init(this.clippingPlanes,De),xe===!0&&re.setGlobalState(this.clippingPlanes,B),U!==null&&ye.render(b.state.shadowsArray,Q,B);const V=new Set;return T.traverse(function(C){if(!(C.isMesh||C.isPoints||C.isLine||C.isSprite))return;const k=C.material;if(k)if(Array.isArray(k))for(let G=0;G<k.length;G++){const ne=k[G];Tr(ne,Q,B,C),V.add(ne)}else Tr(k,Q,B,C),V.add(k)}),b=S.pop(),U!==null&&U.renderEnd(),V},this.compileAsync=function(T,B,Q=null){const V=this.compile(T,B,Q);return new Promise(C=>{function k(){if(V.forEach(function(G){const oe=He.get(G).currentProgram;(oe===void 0||oe.isReady())&&V.delete(G)}),V.size===0){C(T);return}setTimeout(k,10)}ot.get("KHR_parallel_shader_compile")!==null?k():setTimeout(k,10)})};let hn=null;function Ar(T){hn&&hn(T)}function Bs(){ri.stop()}function ze(){ri.start()}const ri=new Hu;ri.setAnimationLoop(Ar),typeof self<"u"&&ri.setContext(self),this.setAnimationLoop=function(T){hn=T,ue.setAnimationLoop(T),T===null?ri.stop():ri.start()},ue.addEventListener("sessionstart",Bs),ue.addEventListener("sessionend",ze),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;U!==null&&U.renderStart(T,B);const Q=ue.enabled===!0&&ue.isPresenting===!0,V=A!==null&&(te===null||Q)&&A.begin(R,te);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(B),B=ue.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,B,te),b=se.get(T,S.length),b.init(B),b.state.textureUnits=qe.getTextureUnits(),S.push(b),Te.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?ve.setFromArrayCamera(B):ce.setFromProjectionMatrix(Te,Xn,B.reversedDepth),De=this.localClippingEnabled,xe=re.init(this.clippingPlanes,De),w=we.get(T,v.length),w.init(),v.push(w),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){const G=R.xr.getDepthSensingMesh();G!==null&&os(G,B,-1/0,R.sortObjects)}os(T,B,0,R.sortObjects),w.finish(),U!==null&&U.updateLights(b.state.lightsArray),R.sortObjects===!0&&w.sort(Be,Ct),dt=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,dt&&F.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),xe===!0&&re.beginShadows();const C=b.state.shadowsArray;if(ye.render(C,T,B),xe===!0&&re.endShadows(),(V&&A.hasRenderPass())===!1){const G=w.opaque,ne=w.transmissive;if(b.setupLights(),B.isArrayCamera){const oe=B.cameras;if(ne.length>0)for(let pe=0,Xe=oe.length;pe<Xe;pe++){const it=oe[pe];zs(G,ne,T,it)}dt&&F.render(T);for(let pe=0,Xe=oe.length;pe<Xe;pe++){const it=oe[pe];Rr(w,T,it,it.viewport)}}else ne.length>0&&zs(G,ne,T,B),dt&&F.render(T),Rr(w,T,B)}te!==null&&X===0&&(qe.updateMultisampleRenderTarget(te),qe.updateRenderTargetMipmap(te)),V&&A.end(R),T.isScene===!0&&T.onAfterRender(R,T,B),Me.resetDefaultState(),q=-1,$=null,S.pop(),S.length>0?(b=S[S.length-1],qe.setTextureUnits(b.state.textureUnits),xe===!0&&re.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,U!==null&&U.renderEnd()};function os(T,B,Q,V){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)Q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){const G=B.isArrayCamera?ve:ce;if(!T.frustumCulled||T.intersectsFrustum(G)){V&&Oe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Te);const ne=de.update(T),oe=T.material;oe.visible&&w.push(T,ne,oe,Q,Oe.z,null,B)}}else if(T.isMesh||T.isLine||T.isPoints){const G=B.isArrayCamera?ve:ce;if(!T.frustumCulled||T.intersectsFrustum(G)){const ne=de.update(T),oe=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Oe.copy(T.boundingSphere.center)):(ne.boundingSphere===null&&ne.computeBoundingSphere(),Oe.copy(ne.boundingSphere.center)),Oe.applyMatrix4(T.matrixWorld).applyMatrix4(Te)),Array.isArray(oe)){const pe=ne.groups;for(let Xe=0,it=pe.length;Xe<it;Xe++){const Ue=pe[Xe],pt=oe[Ue.materialIndex];pt&&pt.visible&&w.push(T,ne,pt,Q,Oe.z,Ue,B)}}else oe.visible&&w.push(T,ne,oe,Q,Oe.z,null,B)}}}const k=T.children;for(let G=0,ne=k.length;G<ne;G++)os(k[G],B,Q,V)}function Rr(T,B,Q,V){const{opaque:C,transmissive:k,transparent:G}=T;b.setupLightsView(Q),xe===!0&&re.setGlobalState(R.clippingPlanes,Q),V&&Ee.viewport(ee.copy(V)),C.length>0&&as(C,B,Q),k.length>0&&as(k,B,Q),G.length>0&&as(G,B,Q),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function zs(T,B,Q,V){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[V.id]===void 0){const Ue=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[V.id]=new ti(1,1,{generateMipmaps:!0,type:Ue?ii:Nn,minFilter:Ii,samples:Math.max(4,Tt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vt.workingColorSpace})}const k=b.state.transmissionRenderTarget[V.id],G=V.viewport||ee;k.setSize(G.z*R.transmissionResolutionScale,G.w*R.transmissionResolutionScale);const ne=R.getRenderTarget(),oe=R.getActiveCubeFace(),pe=R.getActiveMipmapLevel();R.setRenderTarget(k),R.getClearColor(j),me=R.getClearAlpha(),me<1&&R.setClearColor(16777215,.5),R.clear(),dt&&F.render(Q);const Xe=R.toneMapping;R.toneMapping=pi;const it=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),b.setupLightsView(V),xe===!0&&re.setGlobalState(R.clippingPlanes,V),as(T,Q,V),qe.updateMultisampleRenderTarget(k),qe.updateRenderTargetMipmap(k),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let pt=0,Vt=B.length;pt<Vt;pt++){const Dt=B[pt],{object:Pt,geometry:un,material:Fe,group:xn}=Dt;if(Fe.side===Tn&&Pt.layers.test(V.layers)){const Et=Fe.side;Fe.side=Cn,Fe.needsUpdate=!0,Cr(Pt,Q,V,un,Fe,xn),Fe.side=Et,Fe.needsUpdate=!0,Ue=!0}}Ue===!0&&(qe.updateMultisampleRenderTarget(k),qe.updateRenderTargetMipmap(k))}R.setRenderTarget(ne,oe,pe),R.setClearColor(j,me),it!==void 0&&(V.viewport=it),R.toneMapping=Xe}function as(T,B,Q){const V=B.isScene===!0?B.overrideMaterial:null;for(let C=0,k=T.length;C<k;C++){const G=T[C],{object:ne,geometry:oe,group:pe}=G;let Xe=G.material;Xe.allowOverride===!0&&V!==null&&(Xe=V),ne.layers.test(Q.layers)&&Cr(ne,B,Q,oe,Xe,pe)}}function Cr(T,B,Q,V,C,k){U!==null&&C.isNodeMaterial&&U.setObject(T,C),T.onBeforeRender(R,B,Q,V,C,k),T.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),C.onBeforeRender(R,B,Q,V,T,k),C.transparent===!0&&C.side===Tn&&C.forceSinglePass===!1?(C.side=Cn,C.needsUpdate=!0,R.renderBufferDirect(Q,B,V,C,T,k),C.side=es,C.needsUpdate=!0,R.renderBufferDirect(Q,B,V,C,T,k),C.side=Tn):R.renderBufferDirect(Q,B,V,C,T,k),T.onAfterRender(R,B,Q,V,C,k)}function Pr(T){let B=0;for(const Q of T)Q.texture!==null&&B++;return B}function xi(T,B,Q){B.isScene!==!0&&(B=ht);const V=He.get(T),C=b.state.lights,k=b.state.shadowsArray,G=C.state.version,ne=le.getParameters(T,C.state,k,B,Q,b.state.lightProbeGridArray),oe=le.getProgramCacheKey(ne);let pe=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?B.environment:null,V.fog=B.fog;const Xe=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=P.get(T.envMap||V.environment,Xe),V.envMapRotation=V.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,pe===void 0&&(T.addEventListener("dispose",_t),pe=new Map,V.programs=pe,V.programVariants=new Map);let it=pe.get(oe);if(it!==void 0){if(V.currentProgram===it&&V.lightsStateVersion===G)return Ir(T,ne),it}else ne.uniforms=le.getUniforms(T),U!==null&&T.isNodeMaterial&&U.build(T,Q,ne),T.onBeforeCompile(ne,R),it=le.acquireProgram(ne,oe),pe.set(oe,it),V.uniforms=ne.uniforms;const Ue=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ue.clippingPlanes=re.uniform),Ir(T,ne),V.needsLights=Gs(T),V.lightsStateVersion=G,V.needsLights&&(Ue.ambientLightColor.value=C.state.ambient,Ue.lightProbe.value=C.state.probe,Ue.sunLights.value=C.state.sun,Ue.sunLightShadows.value=C.state.sunShadow,Ue.directionalLights.value=C.state.directional,Ue.directionalLightShadows.value=C.state.directionalShadow,Ue.spotLights.value=C.state.spot,Ue.spotLightShadows.value=C.state.spotShadow,Ue.rectAreaLights.value=C.state.rectArea,Ue.ltc_1.value=C.state.rectAreaLTC1,Ue.ltc_2.value=C.state.rectAreaLTC2,Ue.pointLights.value=C.state.point,Ue.pointLightShadows.value=C.state.pointShadow,Ue.hemisphereLights.value=C.state.hemi,Ue.sunShadowMatrix.value=C.state.sunShadowMatrix,Ue.sunShadowCascade.value=C.state.sunShadowCascade,Ue.directionalShadowMatrix.value=C.state.directionalShadowMatrix,Ue.spotLightMatrix.value=C.state.spotLightMatrix,Ue.spotLightMap.value=C.state.spotLightMap,Ue.pointShadowMatrix.value=C.state.pointShadowMatrix),V.numLightProbeGrids=Pr(b.state.lightProbeGridArray),V.currentProgram=it,V.uniformsList=null,it}function Lr(T,B,Q,V,C){const k=He.get(T),G=k.currentProgram.id+","+V+","+C;let ne=k.programVariants.get(G);return ne===void 0?(ne=xi(T,B,Q),k.programVariants.set(G,ne)):(k.currentProgram=ne,k.uniformsList=null,k.outputColorSpace=V,k.toneMapping=C),ne}function Dr(T){if(T.uniformsList===null){const B=T.currentProgram.getUniforms();T.uniformsList=So.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function Ir(T,B){const Q=He.get(T);Q.outputColorSpace=B.outputColorSpace,Q.batching=B.batching,Q.batchingColor=B.batchingColor,Q.instancing=B.instancing,Q.instancingColor=B.instancingColor,Q.instancingMorph=B.instancingMorph,Q.skinning=B.skinning,Q.morphTargets=B.morphTargets,Q.morphNormals=B.morphNormals,Q.morphColors=B.morphColors,Q.morphTargetsCount=B.morphTargetsCount,Q.numClippingPlanes=B.numClippingPlanes,Q.numIntersection=B.numClipIntersection,Q.vertexAlphas=B.vertexAlphas,Q.vertexTangents=B.vertexTangents,Q.toneMapping=B.toneMapping}function $o(T,B,Q,V,C){B.isScene!==!0&&(B=ht),qe.resetTextureUnits();const k=B.fog,G=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?B.environment:null,ne=te===null?R.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:vt.workingColorSpace,oe=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,pe=P.get(V.envMap||G,oe),Xe=V.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,it=!!Q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ue=!!Q.morphAttributes.position,pt=!!Q.morphAttributes.normal,Vt=!!Q.morphAttributes.color;let Dt=pi;V.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Dt=R.toneMapping);const Pt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,un=Pt!==void 0?Pt.length:0,Fe=He.get(V),xn=b.state.lights;if(xe===!0&&(De===!0||T!==$)){const Ut=T===$&&V.id===q;re.setState(V,T,Ut)}let Et=!1,Wi=!1;V.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==xn.state.version||C.isBatchedMesh&&Fe.batching===!1||!C.isBatchedMesh&&Fe.batching===!0||C.isBatchedMesh&&Fe.batchingColor===!0&&C._colorsTexture===null||C.isBatchedMesh&&Fe.batchingColor===!1&&C._colorsTexture!==null||C.isInstancedMesh&&Fe.instancing===!1||!C.isInstancedMesh&&Fe.instancing===!0||C.isSkinnedMesh&&Fe.skinning===!1||!C.isSkinnedMesh&&Fe.skinning===!0||C.isInstancedMesh&&Fe.instancingColor===!0&&C.instanceColor===null||C.isInstancedMesh&&Fe.instancingColor===!1&&C.instanceColor!==null||C.isInstancedMesh&&Fe.instancingMorph===!0&&C.morphTexture===null||C.isInstancedMesh&&Fe.instancingMorph===!1&&C.morphTexture!==null||Fe.envMap!==pe||V.fog===!0&&Fe.fog!==k||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==re.numPlanes||Fe.numIntersection!==re.numIntersection)||Fe.vertexAlphas!==Xe||Fe.vertexTangents!==it||Fe.morphTargets!==Ue||Fe.morphNormals!==pt||Fe.morphColors!==Vt||Fe.morphTargetsCount!==un||Fe.numLightProbeGrids!==Pr(b.state.lightProbeGridArray)?Et=!0:(Fe.outputColorSpace!==ne||Fe.toneMapping!==Dt)&&(Wi=!0):(Et=!0,Fe.__version=V.version);let dn=Fe.currentProgram;(Et===!0||Wi===!0)&&(dn=Wi===!0?Lr(V,B,C,ne,Dt):xi(V,B,C),U&&V.isNodeMaterial&&U.onUpdateProgram(V,dn,Fe));let Fr=!1,Mi=!1,Xi=!1;const yt=dn.getUniforms(),nn=Fe.uniforms;if(Ee.useProgram(dn.program)&&(Fr=!0,Mi=!0,Xi=!0),V.id!==q&&(q=V.id,Mi=!0),Fr||$!==T){Ee.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),yt.setValue(z,"projectionMatrix",T.projectionMatrix),yt.setValue(z,"viewMatrix",T.matrixWorldInverse);const jt=yt.map.cameraPosition;jt!==void 0&&jt.setValue(z,Qe.setFromMatrixPosition(T.matrixWorld)),Tt.logarithmicDepthBuffer&&yt.setValue(z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&yt.setValue(z,"isOrthographic",T.isOrthographicCamera===!0),$!==T&&($=T,Mi=!0,Xi=!0)}if(Fe.needsLights&&(xn.state.sunShadowMap.length>0&&yt.setValue(z,"sunShadowMap",xn.state.sunShadowMap,qe),xn.state.directionalShadowMap.length>0&&yt.setValue(z,"directionalShadowMap",xn.state.directionalShadowMap,qe),xn.state.spotShadowMap.length>0&&yt.setValue(z,"spotShadowMap",xn.state.spotShadowMap,qe),xn.state.pointShadowMap.length>0&&yt.setValue(z,"pointShadowMap",xn.state.pointShadowMap,qe)),C.isSkinnedMesh){yt.setOptional(z,C,"bindMatrix"),yt.setOptional(z,C,"bindMatrixInverse");const Ut=C.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),yt.setValue(z,"boneTexture",Ut.boneTexture,qe))}C.isBatchedMesh&&(yt.setOptional(z,C,"batchingTexture"),yt.setValue(z,"batchingTexture",C._matricesTexture,qe),yt.setOptional(z,C,"batchingIdTexture"),yt.setValue(z,"batchingIdTexture",C._indirectTexture,qe),yt.setOptional(z,C,"batchingColorTexture"),C._colorsTexture!==null&&yt.setValue(z,"batchingColorTexture",C._colorsTexture,qe));const zn=Q.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&ae.update(C,Q,dn),(Mi||Fe.receiveShadow!==C.receiveShadow)&&(Fe.receiveShadow=C.receiveShadow,yt.setValue(z,"receiveShadow",C.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&B.environment!==null&&(nn.envMapIntensity.value=B.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=Iv()),Mi){if(yt.setValue(z,"toneMappingExposure",R.toneMappingExposure),Fe.needsLights&&Nr(nn,Xi),k&&V.fog===!0&&_e.refreshFogUniforms(nn,k),_e.refreshMaterialUniforms(nn,V,ge,Ne,b.state.transmissionRenderTarget[T.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){const Ut=M;let jt=0;for(const oi of b.state.lightProbeGridArray)oi.texture!==null&&(Ut.textures[jt]=oi.texture,Ut.min[jt]=oi.boundingBox.min,Ut.max[jt]=oi.boundingBox.max,Ut.resolution[jt]=oi.resolution,jt++);for(const oi in Ut)Ut[oi].length=jt;nn.probesSH.value=Ut.textures,nn.probesMin.value=Ut.min,nn.probesMax.value=Ut.max,nn.probesResolution.value=Ut.resolution}So.upload(z,Dr(Fe),nn,qe)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(So.upload(z,Dr(Fe),nn,qe),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&yt.setValue(z,"center",C.center),yt.setValue(z,"modelViewMatrix",C.modelViewMatrix),yt.setValue(z,"normalMatrix",C.normalMatrix),yt.setValue(z,"modelMatrix",C.matrixWorld),V.uniformsGroups!==void 0){const Ut=V.uniformsGroups;for(let jt=0,oi=Ut.length;jt<oi;jt++){const gc=Ut[jt];ke.update(gc,dn),ke.bind(gc,dn)}}return dn}function Nr(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.sunLights.needsUpdate=B,T.sunLightShadows.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function Gs(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(T,B,Q){const V=He.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),He.get(T.texture).__webglTexture=B,He.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){const Q=He.get(T);Q.__webglFramebuffer=B,Q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,Q=0){te=T,K=B,X=Q;let V=null,C=!1,k=!1;if(T){const ne=He.get(T);if(ne.__useDefaultFramebuffer!==void 0){Ee.bindFramebuffer(z.FRAMEBUFFER,ne.__webglFramebuffer),ee.copy(T.viewport),Se.copy(T.scissor),Le=T.scissorTest,Ee.viewport(ee),Ee.scissor(Se),Ee.setScissorTest(Le),q=-1;return}else if(ne.__webglFramebuffer===void 0)qe.setupRenderTarget(T);else if(ne.__hasExternalTextures)qe.rebindTextures(T,He.get(T.texture).__webglTexture,He.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Xe=T.depthTexture;if(ne.__boundDepthTexture!==Xe){if(Xe!==null&&He.has(Xe)&&(T.width!==Xe.image.width||T.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(T)}}const oe=T.texture;(oe.isData3DTexture||oe.isDataArrayTexture||oe.isCompressedArrayTexture)&&(k=!0);const pe=He.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(pe[B])?V=pe[B][Q]:V=pe[B],C=!0):T.samples>0&&qe.useMultisampledRTT(T)===!1?V=He.get(T).__webglMultisampledFramebuffer:Array.isArray(pe)?V=pe[Q]:V=pe,ee.copy(T.viewport),Se.copy(T.scissor),Le=T.scissorTest}else ee.copy(We).multiplyScalar(ge).floor(),Se.copy(nt).multiplyScalar(ge).floor(),Le=ct;if(Q!==0&&(V=N),Ee.bindFramebuffer(z.FRAMEBUFFER,V)&&Ee.drawBuffers(T,V),Ee.viewport(ee),Ee.scissor(Se),Ee.setScissorTest(Le),C){const ne=He.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,ne.__webglTexture,Q)}else if(k){const ne=B;for(let oe=0;oe<T.textures.length;oe++){const pe=He.get(T.textures[oe]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+oe,pe.__webglTexture,Q,ne)}}else if(T!==null&&Q!==0){const ne=He.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ne.__webglTexture,Q)}q=-1};function Ur(T){const B=He.get(T);return(B.__readFormat!==T.format||B.__readType!==T.type)&&(B.__readFormat=T.format,B.__readType=T.type,B.__formatReadable=Tt.textureFormatReadable(T.format),B.__typeReadable=Tt.textureTypeReadable(T.type)),B}this.readRenderTargetPixels=function(T,B,Q,V,C,k,G,ne=0){if(!(T&&T.isWebGLRenderTarget)){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let oe=He.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&G!==void 0&&(oe=oe[G],Array.isArray(oe)&&(oe=oe[0])),oe){Ee.bindFramebuffer(z.FRAMEBUFFER,oe);try{const pe=T.textures[ne],Xe=pe.format,it=pe.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ne);const Ue=Ur(pe);if(Ue.__formatReadable===!1){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ue.__typeReadable===!1){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-V&&Q>=0&&Q<=T.height-C&&z.readPixels(B,Q,V,C,fe.convert(Xe),fe.convert(it),k)}finally{const pe=te!==null?He.get(te).__webglFramebuffer:null;Ee.bindFramebuffer(z.FRAMEBUFFER,pe)}}},this.readRenderTargetPixelsAsync=async function(T,B,Q,V,C,k,G,ne=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let oe=He.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&G!==void 0&&(oe=oe[G],Array.isArray(oe)&&(oe=oe[0])),oe)if(B>=0&&B<=T.width-V&&Q>=0&&Q<=T.height-C){Ee.bindFramebuffer(z.FRAMEBUFFER,oe);const pe=T.textures[ne],Xe=pe.format,it=pe.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ne);const Ue=Ur(pe);if(Ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const pt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,pt),z.bufferData(z.PIXEL_PACK_BUFFER,k.byteLength,z.STREAM_READ),z.readPixels(B,Q,V,C,fe.convert(Xe),fe.convert(it),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);const Vt=te!==null?He.get(te).__webglFramebuffer:null;Ee.bindFramebuffer(z.FRAMEBUFFER,Vt);const Dt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await lf(z,Dt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,pt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,k),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(pt),z.deleteSync(Dt),k}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,Q=0){const V=Math.pow(2,-Q),C=Math.floor(T.image.width*V),k=Math.floor(T.image.height*V),G=B!==null?B.x:0,ne=B!==null?B.y:0;qe.setTexture2D(T,0),z.copyTexSubImage2D(z.TEXTURE_2D,Q,0,0,G,ne,C,k),Ee.unbindTexture()},this.copyTextureToTexture=function(T,B,Q=null,V=null,C=0,k=0){let G,ne,oe,pe,Xe,it,Ue,pt,Vt;const Dt=T.isCompressedTexture?T.mipmaps[k]:T.image;if(Q!==null)G=Q.max.x-Q.min.x,ne=Q.max.y-Q.min.y,oe=Q.isBox3?Q.max.z-Q.min.z:1,pe=Q.min.x,Xe=Q.min.y,it=Q.isBox3?Q.min.z:0;else{const yt=Math.pow(2,-C);G=Math.floor(Dt.width*yt),ne=Math.floor(Dt.height*yt),T.isDataArrayTexture?oe=Dt.depth:T.isData3DTexture?oe=Math.floor(Dt.depth*yt):oe=1,pe=0,Xe=0,it=0}V!==null?(Ue=V.x,pt=V.y,Vt=V.z):(Ue=0,pt=0,Vt=0);const Pt=fe.convert(B.format),un=fe.convert(B.type);let Fe;B.isData3DTexture?(qe.setTexture3D(B,0),Fe=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(qe.setTexture2DArray(B,0),Fe=z.TEXTURE_2D_ARRAY):(qe.setTexture2D(B,0),Fe=z.TEXTURE_2D),Ee.activeTexture(z.TEXTURE0),Ee.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),Ee.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Ee.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);const xn=Ee.getParameter(z.UNPACK_ROW_LENGTH),Et=Ee.getParameter(z.UNPACK_IMAGE_HEIGHT),Wi=Ee.getParameter(z.UNPACK_SKIP_PIXELS),dn=Ee.getParameter(z.UNPACK_SKIP_ROWS),Fr=Ee.getParameter(z.UNPACK_SKIP_IMAGES);Ee.pixelStorei(z.UNPACK_ROW_LENGTH,Dt.width),Ee.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Dt.height),Ee.pixelStorei(z.UNPACK_SKIP_PIXELS,pe),Ee.pixelStorei(z.UNPACK_SKIP_ROWS,Xe),Ee.pixelStorei(z.UNPACK_SKIP_IMAGES,it);const Mi=T.isDataArrayTexture||T.isData3DTexture,Xi=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){const yt=He.get(T),nn=He.get(B),zn=He.get(yt.__renderTarget),Ut=He.get(nn.__renderTarget);Ee.bindFramebuffer(z.READ_FRAMEBUFFER,zn.__webglFramebuffer),Ee.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let jt=0;jt<oe;jt++)Mi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,He.get(T).__webglTexture,C,it+jt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,He.get(B).__webglTexture,k,Vt+jt)),z.blitFramebuffer(pe,Xe,pe+G,Xe+ne,Ue,pt,Ue+G,pt+ne,z.DEPTH_BUFFER_BIT,z.NEAREST);Ee.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(C!==0||T.isRenderTargetTexture||He.has(T)){const yt=He.get(T),nn=He.get(B);Ee.bindFramebuffer(z.READ_FRAMEBUFFER,D),Ee.bindFramebuffer(z.DRAW_FRAMEBUFFER,H);for(let zn=0;zn<oe;zn++)Mi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,yt.__webglTexture,C,it+zn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,yt.__webglTexture,C),Xi?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,nn.__webglTexture,k,Vt+zn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,nn.__webglTexture,k),C!==0?z.blitFramebuffer(pe,Xe,pe+G,Xe+ne,Ue,pt,Ue+G,pt+ne,z.COLOR_BUFFER_BIT,z.NEAREST):Xi?z.copyTexSubImage3D(Fe,k,Ue,pt,Vt+zn,pe,Xe,G,ne):z.copyTexSubImage2D(Fe,k,Ue,pt,pe,Xe,G,ne);Ee.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Xi?T.isDataTexture||T.isData3DTexture?z.texSubImage3D(Fe,k,Ue,pt,Vt,G,ne,oe,Pt,un,Dt.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(Fe,k,Ue,pt,Vt,G,ne,oe,Pt,Dt.data):z.texSubImage3D(Fe,k,Ue,pt,Vt,G,ne,oe,Pt,un,Dt):T.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,k,Ue,pt,G,ne,Pt,un,Dt.data):T.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,k,Ue,pt,Dt.width,Dt.height,Pt,Dt.data):z.texSubImage2D(z.TEXTURE_2D,k,Ue,pt,G,ne,Pt,un,Dt);Ee.pixelStorei(z.UNPACK_ROW_LENGTH,xn),Ee.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Et),Ee.pixelStorei(z.UNPACK_SKIP_PIXELS,Wi),Ee.pixelStorei(z.UNPACK_SKIP_ROWS,dn),Ee.pixelStorei(z.UNPACK_SKIP_IMAGES,Fr),k===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&z.generateMipmap(Fe),Ee.unbindTexture()},this.initRenderTarget=function(T){He.get(T).__webglFramebuffer===void 0&&qe.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?qe.setTextureCube(T,0):T.isData3DTexture?qe.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?qe.setTexture2DArray(T,0):qe.setTexture2D(T,0),Ee.unbindTexture()},this.resetState=function(){K=0,X=0,te=null,Ee.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}}function Ve(i,e=0){return new gn({color:i,flatShading:!0,metalness:e,roughness:.48})}function J(i,e,t,n=0,s=0,r=0){const o=new tt(e,t);return o.position.set(n,s,r),o.castShadow=o.receiveShadow=!0,i.add(o),o}function ut(i,e,t=.014){const n=new Iu(i.map(([s,r])=>new he(s,r)));return new tc(n,{depth:e,bevelSize:t,bevelThickness:t,bevelSegments:1}).translate(0,0,-e/2)}function zt(i,e=16){return new nc(i.map(([t,n])=>new he(t,n)),e)}function xt(i,e=16,t=0){const n=[],s=[];i.forEach(([o,a,c,l],f)=>{for(let d=0;d<e;d++){const u=d*2*Math.PI/e,h=d%2?1-t:1;n.push(a*Math.sin(u)*h,o,l+c*Math.cos(u)*h);const p=f*e+d,_=f*e+(d+1)%e;f&&s.push(p-e,_-e,p,_-e,_,p)}});const r=new qt;return r.setAttribute("position",new rt(n,3)),r.setIndex(s),r.computeVertexNormals(),r}function Gi(i,e,t,...n){return J(i,new ic(new Au(n.map(s=>new I(...s))),12,t,6,!1),e)}function Ts(i){const e=new Set,t=new Set;i.traverse(n=>{if(n instanceof tt){t.add(n.geometry);for(const s of Array.isArray(n.material)?n.material:[n.material])e.add(s)}}),e.forEach(n=>n.dispose()),t.forEach(n=>n.dispose()),i.removeFromParent()}const ju=["ufo","piano","balloon","whale","magic"],Oo={p:"shield",b:"whistle",r:"charge",n:"gallop",k:"slap",q:"judgement"};function Th(i){return Object.values(Oo).some(e=>e===i)}const oc={shield:O("Pawn • Shield and club"),whistle:O("Bishop • On the whistle"),charge:O("Rook • Bull rush"),gallop:O("Knight • Full gallop"),slap:O("King • Royal slap"),judgement:O("Queen • Divine judgement"),ufo:O("UFO • First contact"),piano:O("Piano • The final chord"),balloon:O("Balloon • No ticket"),whale:O("Whale • Making waves"),magic:O("Magician • A rabbit for a queen"),pterodactyl:O("Pterodactyl • Lunch from above"),police:O("Police • Under arrest"),trapdoor:O("Trapdoor • Going down"),pistol:O("Pistol • Black to move")};function Uv(i,e=[],t=Math.random()){const n=Oo[i],s=e.at(-1)===n?0:.76;if(t<s)return n;const r=e.slice(-3),o=r.includes("pterodactyl")?1:.97;if(t>=o&&o<1)return"pterodactyl";const c=[...ju,"police","trapdoor"].filter(l=>!r.includes(l));return c[Math.min(c.length-1,Math.floor((t-s)/(o-s)*c.length))]}function Ah(i,e,t){const n=new Rt;e.add(n);const s=Ve(15838536,.32),r=Ve(16772546),o=Ve(1843256),a=Ve(13055298),c=new rn({color:7733234}),l=et.smoothstep,f=(y,M,w)=>Math.sin(Math.PI*l(y,M,w)),d=t.scale.x,u=t.position.clone(),h=t.rotation.y,p=y=>t.scale.setScalar(d*Math.max(1e-4,1-y));if(i==="ufo"){const y=Ve(3569543,.36);J(n,zt([[0,-.17],[.36,-.17],[.57,-.126],[.91,-.037],[.94,.04],[.65,.16],[.435,.21],[0,.21]],24),y),J(n,zt([[.928,-.01],[.956,.008],[.945,.035]],24),s);const M=Ve(6545885);M.transparent=!0,M.opacity=.45,M.depthWrite=!1,J(n,xt([[.19,.46,.46,0],[.34,.436,.436,0],[.54,.326,.326,0],[.66,.19,.19,0],[.7,0,0,0]]),M);const w=J(n,xt([[.22,.08,.08,0],[.39,.214,.16,0],[.52,.166,.14,0],[.6,0,0,0]]),Ve(12445797));for(const A of[-1,1])J(w,new on(.067),o,A*.09,.427,.126).scale.y=1.42;const b=new Rt;n.add(b);for(let A=0;A<16;A++){const R=A*Math.PI/8;J(b,new on(.045),A%2?c:r,.78*Math.sin(R),.118,.78*Math.cos(R))}const v=J(e,new qn(.27,.63,1,16,1,!0),new rn({color:5504988,transparent:!0,opacity:.32,depthWrite:!1,side:Tn})),S=[0,1,2].map(()=>J(e,new Pn(.44,.015,5,28),c));return{cues:[[0,"orbit"],[.31,"beam"],[.74,"pop"],[.83,"orbit"]],pose:A=>{const R=l(A,0,.26),L=l(A,.78,1),U=l(A,.34,.75);n.position.set(-4*(1-R)+5*L,1.96+.06*Math.sin(A*16)+L,0),n.rotation.z=.26*(1-R)-.32*L,b.rotation.y=A*6,v.visible=A>.26&&A<.79,v.scale.y=n.position.y-.15,v.position.y=v.scale.y/2,S.forEach((N,D)=>{N.visible=v.visible,N.rotation.x=Math.PI/2,N.position.y=(A*3+D/3)%1*1.78}),t.position.y=u.y+U*1.82,t.rotation.y=h+U*11,p(l(A,.51,.735))}}}if(i==="piano"){const y=[[-.95,-.46],[.95,-.46],[.95,.24],[.79,.4],[.39,.47],[.16,.71],[-.11,.94],[-.59,.98],[-.86,.87],[-.95,.65]];for(const[b,v,S]of[[.62,.39,o],[.83,.03,s],[.885,.055,o]]){const A=J(n,ut(y,v,.019),S,0,b,0);A.rotation.x=-Math.PI/2}for(const b of[-1,1])for(const v of[-.36,.51])J(n,zt([[.055,.046],[.057,.154],[.077,.29],[.105,.413]],8),o,b*.78,0,v),J(n,new on(.07),s,b*.78,.068,v);J(n,ut([[-.95,0],[.95,0],[.95,.107],[-.95,.107]],.39),o,0,.41,.62);const M=[];for(let b=0;b<21;b++)M.push(J(n,new Zt(.081,.068,.36),r,(b-10)*.087,.56,.655)),[2,6].includes(b%7)||J(n,new Zt(.048,.06,.22),o,(b-9.5)*.087,.62,.57);const w=[-1,0,1].map(b=>{const v=J(e,ut([[0,0],[.1,.04],[.116,.36],[.24,.29],[.25,.36],[.081,.455],[.073,.125],[-.041,.124],[-.1,.055],[-.074,-.005]],.024,.008),s);return v.rotation.z=-b*.27,v});return{cues:[[.03,"fall"],[.385,"chord"],[.55,"bonk"],[.77,"sigh"]],pose:b=>{const v=Math.min(1,b/.39),S=l(b,.31,.39);n.position.y=4.8*(1-v*v)+.29*f(b,.39,.55)+.064*f(b,.55,.63),n.rotation.z=.125*(1-v),n.rotation.y=-.23,t.scale.y=d*(1-.98*S),t.visible=b<.39,M.forEach((A,R)=>A.position.y=.56+.085*f(b,.39+R*.008,.58+R*.008)),w.forEach((A,R)=>{const L=l(b,.39+R*.044,.86+R*.044);A.position.set((R-1)*.52,.92+L*1.27,0),A.scale.setScalar(Math.sin(Math.PI*L))}),n.scale.setScalar(1-l(b,.81,1))}}}if(i==="balloon"){const M=xt([[1.24,.17,.17,0],[1.45,.32,.32,0],[1.92,.68,.68,0],[2.28,.78,.78,0],[2.6,.69,.69,0],[2.84,.49,.49,0],[2.97,.25,.25,0],[3,0,0,0]],32,.065);for(let b=0;b<M.index.count;b+=6)M.addGroup(b,6,Math.floor(b/12)%2);n.add(new tt(M,[a,r])),J(n,zt([[0,0],[.314,0],[.38,.29],[.39,.33],[.342,.34],[.32,.19]],12),Ve(11952943));for(const b of[.08,.17,.26,.34])J(n,zt([[.32+b*.2,b],[.327+b*.2,b+.024]],12),s);for(const b of[-1,1])for(const v of[-1,1])Gi(n,s,.013,[.255*b,.319,.255*v],[.259*b,.99,.259*v],[.445*b,1.92,.445*v]);J(n,zt([[.19,1.22],[.2,1.28],[.188,1.32]]),s);const w=J(n,xt([[1.03,0,0,0],[1.15,.082,.082,0],[1.27,0,0,0]],8),new rn({color:16751138}));return{cues:[[.03,"throne"],[.33,"step"],[.45,"flap"],[.69,"whistle"]],pose:b=>{const v=l(b,0,.24),S=l(b,.41,1);n.scale.setScalar(v),n.position.set(.66*Math.sin(S*3),S*4,0),w.visible=Math.sin(58*b)>.01,n.localToWorld(t.position.set(0,.16,0)),t.parent?.worldToLocal(t.position),t.scale.setScalar(d*(1-.38*v)),t.rotation.z=.1*Math.sin(b*21)}}}if(i==="whale"){const y=Ve(2389914),M=Ve(1655906),w=J(n,xt([[-1.42,.09,.105,0],[-1.18,.13,.177,-.06],[-.65,.32,.35,-.1],[0,.49,.5,0],[.47,.492,.53,0],[.79,.402,.435,.047],[.95,.275,.264,.063],[1,.01,.01,.081]],18),y),b=J(w,ut([[-.65,-1.63],[-.55,-1.36],[-.34,-1.19],[0,-1.26],[.34,-1.19],[.55,-1.36],[.65,-1.63],[.34,-1.47],[0,-1.484],[-.34,-1.47]],.075),M);for(const S of[-1,1]){const A=J(w,ut([[0,0],[.4,-.07],[.68,-.46],[.28,-.34]],.048),M,S*.29,0,.18);A.scale.x=S,J(w,new on(.081),r,S*.39,.51,.28),J(w,new on(.048),o,S*.422,.54,.32)}Gi(w,r,.031,[-.39,.62,.258],[0,.72,.462],[.39,.62,.258]);const v=Array.from({length:20},(S,A)=>J(e,new kt(.064+A%4*.019),A%2?c:r));return{cues:[[.12,"splash"],[.38,"cry"],[.54,"pop"],[.78,"splash"]],pose:S=>{const A=l(S,.09,.91);n.position.set((A-.5)*4,3.8*Math.sin(A*Math.PI)-2.46,0),n.rotation.z=-Math.PI*A,b.rotation.y=.54*Math.sin(S*24),t.position.y=u.y+.832*f(S,.18,.57),p(l(S,.37,.48)),v.forEach((R,L)=>{const U=l(S,.07+L%6*.035,.74+L%4*.07),N=L*2.39;R.position.set(Math.sin(N)*U*1.82,Math.sin(U*Math.PI)*(.67+L%5*.25),Math.cos(N)*U*1.13),R.scale.setScalar(Math.sin(Math.PI*U))})}}}const _=Ve(5579882);J(n,zt([[0,0],[.36,0],[.386,.05],[.323,.54],[.58,.565],[.59,.608],[.27,.618],[.279,.16],[0,.156]]),_),J(n,zt([[.352,.381],[.337,.505]]),a),J(n,new kt(.093),s,0,.446,.338);const m=new Rt;n.add(m),J(m,xt([[0,.13,.15,0],[.17,.23,.213,0],[.33,.205,.18,0],[.402,.11,.08,0],[.43,0,0,0]],14),r);const g=[-1,1].map(y=>{const M=J(m,xt([[0,.047,.05,0],[.26,.084,.055,0],[.425,.058,.043,0],[.49,0,0,0]],10),r,.087*y,.34);return J(M,xt([[.06,0,0,0],[.24,.047,.022,0],[.414,0,0,0]],8),a,0,0,.041),J(m,new on(.04),o,.093*y,.245,.178),M});J(m,new kt(.038),a,0,.155,.209);const x=Array.from({length:12},()=>J(e,ut([[0,.15],[.027,.023],[.1,0],[.027,-.02],[0,-.15],[-.026,-.02],[-.1,0],[-.026,.023]],.01,.003),s));return{cues:[[.12,"orbit"],[.39,"pop"],[.56,"chime"],[.84,"step"]],pose:y=>{const M=l(y,.49,.68);n.scale.setScalar(l(y,0,.19)*(1-l(y,.88,1))),p(l(y,.22,.426)),m.position.y=.66*M+.08*f(y,.64,.78),m.scale.setScalar(M),g.forEach((w,b)=>w.rotation.z=(b?1:-1)*(.26+.19*Math.sin(y*43))),x.forEach((w,b)=>{const v=l(y,.37,.81),S=b*2.4;w.position.set(Math.cos(S)*v*1.5,.57+Math.sin(S)*v+v,.35),w.rotation.z=S+v*2,w.scale.setScalar(Math.sin(Math.PI*v))})}}}const Rh={...oc,court:O("Court • King behind bars"),throne:O("Throne • Air taxi"),emotions:O("Expressions • Seven moods"),move:O("Pawn • First step"),jump:O("Knight • The leap")};function Fv(i,e){const t=i.captureStream(30),n=e.recording();n?.stream.getAudioTracks().forEach(r=>t.addTrack(r));const s=()=>{n?.close(),t.getTracks().forEach(r=>r.stop())};try{const r=["video/mp4;codecs=avc1.42001f,mp4a.40.2","video/webm;codecs=vp8,opus","video/webm","video/mp4"].find(l=>MediaRecorder.isTypeSupported(l));if(!r)throw Error("format");const o=new MediaRecorder(t,{mimeType:r,videoBitsPerSecond:6e6}),a=[],c=new Promise(l=>{o.ondataavailable=f=>{f.data.size&&a.push(f.data)},o.onerror=()=>l(void 0),o.onstop=()=>l(a.length?new Blob(a,{type:r}):void 0)});return o.start(),async()=>{try{return o.state!=="inactive"&&o.stop(),await c}finally{s()}}}catch(r){throw s(),r}}function Ov(i,e,t){const n=document.getElementById("menu"),s=document.querySelector(".shell"),r=document.createElement("aside");r.className="panel cinema hidden",r.innerHTML=`
    <header class="panel-heading">
      <h2>${Lt("film")}${O("Cinema")}</h2>
      <button class="tool" data-snapshot title="${O("Save frame as PNG")}" aria-label="${O("Save frame as PNG")}">${Lt("camera")}</button>
      <button class="tool" aria-label="${O("Sound")}" title="${O("Sound")}" id="film-audio"></button>
    </header>
    <div class="reel">
      <label>${O("Scene")}<select id="show">${Object.entries(Rh).map(([b,v])=>`<option value="${b}">${v}</option>`).join("")}</select></label>
      <label>${O("Color")}<select id="cast"><option value="w">${O("White")}</option><option value="b">${O("Black")}</option></select></label>
      <label>${O("Captured piece")}<select id="role"><option value="q">${O("Queen")}</option><option value="n">${O("Knight")}</option><option value="p">${O("Pawn")}</option><option value="r">${O("Rook")}</option><option value="b">${O("Bishop")}</option></select></label>
    </div>
    <div class="film-actions">
      <button class="primary" id="watch">${Lt("play")}${O("Watch")}</button>
      <button id="record">${Lt("record")}${O("Record")}</button>

    </div>
    <div class="film-note" role="status"></div>
    <a hidden id="download">${O("Save video")}</a>
    <button id="leave">${Lt("back")}${O("Back to menu")}</button>`,s.append(r);const o=b=>r.querySelector("#"+b),a=o("show"),c=o("cast"),l=o("role"),f=new Option(O("King"),"k");l.add(f);const d=o("watch"),u=o("record"),h=r.querySelector(".film-note"),p=o("download"),_=typeof MediaRecorder<"u"&&typeof i.canvas.captureStream=="function",m=o("film-audio");let g=!1;const x=()=>[a.value,c.value,l.value];function y(){f.hidden=f.disabled=a.value!=="emotions",f.hidden&&l.value==="k"&&(l.value="q");const b=["pistol","court","throne"].includes(a.value),v=!(a.value in oc)&&a.value!=="emotions";l.parentElement.firstChild.textContent=a.value==="emotions"?O("Character"):O("Captured piece"),b&&(c.value=["throne","pistol"].includes(a.value)?"b":"w"),c.disabled=b||g,l.disabled=v||g,l.parentElement.hidden=v,c.parentElement.hidden=b,m.innerHTML=za(e.enabled),m.setAttribute("aria-pressed",String(e.enabled)),u.disabled=!_||g,_||(h.textContent=O("This browser only supports playback."))}function M(){y(),d.innerHTML=Lt("play")+O("Watch"),i.setPlayerColor(c.value),i.preview(...x(),!1)}async function w(b){if(g)return;g=!0;const v=r.querySelectorAll("button,select");v.forEach(A=>A.disabled=b||!A.hasAttribute("data-snapshot"));let S;try{e.unlock(),h.textContent=O(b?"Recording…":"Playing…"),r.classList.toggle("recording",b);let A;if(b){const{exportFilm:R}=await wd(async()=>{const{exportFilm:L}=await import("./Export-CrMZeJSw.js");return{exportFilm:L}},[],import.meta.url);A=await R(i,e,()=>i.preview(...x()),L=>{h.textContent=O("Encoding MP4 ·")+" "+L+" "+O("frames")}).catch(L=>{console.warn(O("Frame export unavailable"),L)}),A?S=async()=>A:(h.textContent=O("Recording in real time…"),S=Fv(i.canvas,e))}A||await i.preview(...x()),d.innerHTML=Lt("repeat")+O("Replay"),h.textContent=O("Playback finished."),b&&await new Promise(R=>setTimeout(R,370))}catch{h.textContent=O(b?"Recording failed. Try Chromium.":"Could not play this scene.")}finally{if(S){const A=await S().catch(()=>{});if(A){p.href&&URL.revokeObjectURL(p.href);const R=A.type.includes("mp4")?"mp4":"webm";p.href=URL.createObjectURL(A),p.download="funny-chess-"+a.value+"-"+Date.now()+"."+R,p.textContent=O("Download")+" "+R.toUpperCase()+" · "+(A.size/1048576).toFixed(1)+" "+O("MB"),p.hidden=!1,h.textContent=O("Recording ready.")+" "+Rh[a.value]}else h.textContent=O("The browser returned no video.")}g=!1,r.classList.remove("recording"),v.forEach(A=>A.disabled=!1),y()}}for(const b of[a,c,l])b.onchange=M;d.onclick=()=>{w(!1)},u.onclick=()=>{w(!0)},m.onclick=()=>{document.getElementById("sound").click(),y()},o("leave").onclick=()=>{g||(i.cinema=!1,r.classList.add("hidden"),s.classList.remove("screening"),t(),n.classList.remove("hidden"),document.getElementById("cinema").focus())},document.getElementById("cinema").onclick=()=>{i.cinema=!0,n.classList.add("hidden"),s.classList.add("screening"),r.classList.remove("hidden"),M(),a.focus()}}function kv(i,e,t){const n=i.moves.length%2?"b":"w",s=i.start!==null&&e===n?Math.max(0,t-i.start):0;return Math.max(0,i.clock[e]-s)}const Qs="quiet-peak-seat:",lo=Qs+"recent",Dl=i=>location.origin+location.pathname+"?room="+i+(Oi?"&tg=1":""),Ta=i=>Oi?$h(i):Dl(i),Bv={4001:O("This game is open in another tab."),4003:O("Both seats are taken."),4004:O("This room is missing or has expired.")};class zv{constructor(e,t,n){this.update=e,this.render=t,this.notify=n;const s=document.getElementById("resume-room");try{const m=localStorage.getItem(lo);m&&localStorage.getItem(Qs+m)&&(s.hidden=!1,s.onclick=()=>location.assign(Dl(m)))}catch{}const r=document.getElementById("lobby"),o=document.getElementById("lobby-title"),a=document.getElementById("lobby-note"),c=document.querySelector("#invite"),l=document.getElementById("join-room"),f=document.getElementById("copy-invite"),d=document.getElementById("share-telegram");d.onclick=()=>_d(this.id);const u=(m,g)=>{r.classList.remove("hidden"),o.textContent=m,a.textContent=g,l.hidden=f.hidden=c.hidden=d.hidden=!0};this.error=m=>u(O("Room unavailable"),m),this.wait=()=>{u(O("Invite a friend"),O("Send the link. The game starts when your friend joins. The room expires 24 hours after the last move.")),c.hidden=f.hidden=!1,c.value=Ta(this.id),d.hidden=!Oi&&location.hostname!=="funny-chess.pp.ua"};const h=()=>{this.active=!0,localStorage.setItem(Qs+this.id,this.key),history.replaceState(null,"",Dl(this.id)),document.getElementById("menu").classList.add("hidden"),u(O("Connecting…"),O("Waiting for the server.")),this.connect()};document.getElementById("create-room").onclick=async()=>{u(O("Creating room…"),O("Preparing your invite link."));try{const m=document.querySelector("#color").value,g=m==="random"?Math.random()<.5?"w":"b":m;this.key=crypto.randomUUID();const x=document.querySelector("#minutes").value,y=await fetch("/api/rooms",{method:"POST",headers:{"X-Color":g,"X-Minutes":x,"X-Seat":this.key},signal:AbortSignal.timeout(12e3)});if(y.status===429){this.error(O("Too many rooms. Try again in a minute."));return}if(!y.ok)throw Error();this.id=(await y.json()).id,h()}catch{this.error(O("Could not create a room. Check your connection and allow browser storage."))}},document.getElementById("leave-room").onclick=()=>this.leave();const p=async()=>{try{await navigator.clipboard.writeText(Ta(this.id)),r.classList.contains("hidden")?this.notify(O("Link copied")):a.textContent=O("Copied! Send the link to your friend and keep this tab open.")}catch{c.hidden||r.classList.contains("hidden")?window.prompt(O("Room link"),Ta(this.id)):(c.select(),a.textContent=O("Copy the selected link."))}};f.onclick=p,document.getElementById("room-link").onclick=p;const _=Fl;if(_){if(!/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(_)){this.error(O("Check the room link."));return}this.id=_;try{const m=localStorage.getItem(Qs+_);m?(this.key=m,h()):(u(O("You’re invited"),O("Your seat will be saved in this browser. No sign-up required.")),l.hidden=!1,l.onclick=()=>{try{this.key=crypto.randomUUID(),h()}catch{this.error(O("Allow browser storage."))}})}catch{this.error(O("Allow browser storage."))}}}update;render;notify;socket;ping;lastSeen=0;retries=0;id="";key="";syncedAt=0;active=!1;online=!1;state;error;wait;queue=Promise.resolve();connect(){const e=new URL("/api/rooms/"+this.id,location.origin);e.protocol=location.protocol==="https:"?"wss:":"ws:";const t=this.socket=new WebSocket(e,this.key);this.lastSeen=Date.now();const n=()=>{this.online=!1,this.render(),t.close()};window.addEventListener("offline",n),this.ping=window.setInterval(()=>{Date.now()-this.lastSeen>45e3?t.close():t.readyState===WebSocket.OPEN&&t.send("ping")},2e4),t.onmessage=s=>{if(this.lastSeen=Date.now(),s.data==="pong")return;if(s.data==="invalid"){this.notify(O("Move rejected. Updating position…")),t.close();return}this.retries=0;const r=JSON.parse(s.data),o=performance.now();this.queue=this.queue.then(async()=>{if(!(this.socket!==t||t.readyState!==WebSocket.OPEN)){this.online=!0,this.state=r,this.syncedAt=o;try{localStorage.setItem(lo,this.id)}catch{}r.ready?document.getElementById("lobby").classList.add("hidden"):this.wait(),await this.update(r)}}).catch(()=>this.error(O("Could not restore the position. Reload the page.")))},t.onclose=s=>{if(window.removeEventListener("offline",n),clearInterval(this.ping),s.code===4004||s.code===4003)try{localStorage.getItem(lo)===this.id&&localStorage.removeItem(lo),localStorage.removeItem(Qs+this.id)}catch{}this.online=!1,this.render(),!document.getElementById("lobby").classList.contains("hidden")&&!this.state?.ready&&this.error(O("Restoring connection…"));const r=Bv[s.code];if(r){this.error(r);return}if(!this.state&&this.retries>=3){this.error(O("Server unavailable. Try reloading the page."));return}window.setTimeout(()=>this.connect(),Math.min(8e3,700*2**this.retries++))}}left(e){const t=this.state;return t?kv(t,e,t.now+performance.now()-this.syncedAt):0}send(e,t){return!this.online||!this.state?.ready||this.socket?.readyState!==WebSocket.OPEN?!1:(this.socket.send(JSON.stringify({round:this.state.round,ply:this.state.moves.length,uci:e,action:t})),!0)}leave(){location.replace(location.pathname+(Oi?"?tg=1":""))}}function Gv(i){return i!==null?{comment:i,variations:[]}:{variations:[]}}function Hv(i,e,t,n,s){const r={move:i,variations:s};return e&&(r.suffix=e),t&&(r.nag=t),n!==null&&(r.comment=n),r}function Vv(...i){const[e,...t]=i;let n=e;for(const s of t)s!==null&&(n.variations=[s,...s.variations],s.variations=[],n=s);return e}function Wv(i,e){if(e.marker&&e.marker.comment){let t=e.root;for(;;){const n=t.variations[0];if(!n){t.comment=e.marker.comment;break}t=n}}return{headers:i,root:e.root,result:(e.marker&&e.marker.result)??void 0}}function Xv(i,e){function t(){this.constructor=i}t.prototype=e.prototype,i.prototype=new t}function Os(i,e,t,n){var s=Error.call(this,i);return Object.setPrototypeOf&&Object.setPrototypeOf(s,Os.prototype),s.expected=e,s.found=t,s.location=n,s.name="SyntaxError",s}Xv(Os,Error);function Aa(i,e,t){return t=t||" ",i.length>e?i:(e-=i.length,t+=t.repeat(e),i+t.slice(0,e))}Os.prototype.format=function(i){var e="Error: "+this.message;if(this.location){var t=null,n;for(n=0;n<i.length;n++)if(i[n].source===this.location.source){t=i[n].text.split(/\r\n|\n|\r/g);break}var s=this.location.start,r=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(s):s,o=this.location.source+":"+r.line+":"+r.column;if(t){var a=this.location.end,c=Aa("",r.line.toString().length," "),l=t[s.line-1],f=s.line===a.line?a.column:l.length+1,d=f-s.column||1;e+=`
 --> `+o+`
`+c+` |
`+r.line+" | "+l+`
`+c+" | "+Aa("",s.column-1," ")+Aa("",d,"^")}else e+=`
 at `+o}return e};Os.buildMessage=function(i,e){var t={literal:function(l){return'"'+s(l.text)+'"'},class:function(l){var f=l.parts.map(function(d){return Array.isArray(d)?r(d[0])+"-"+r(d[1]):r(d)});return"["+(l.inverted?"^":"")+f.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(l){return l.description}};function n(l){return l.charCodeAt(0).toString(16).toUpperCase()}function s(l){return l.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(f){return"\\x0"+n(f)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(f){return"\\x"+n(f)})}function r(l){return l.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(f){return"\\x0"+n(f)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(f){return"\\x"+n(f)})}function o(l){return t[l.type](l)}function a(l){var f=l.map(o),d,u;if(f.sort(),f.length>0){for(d=1,u=1;d<f.length;d++)f[d-1]!==f[d]&&(f[u]=f[d],u++);f.length=u}switch(f.length){case 1:return f[0];case 2:return f[0]+" or "+f[1];default:return f.slice(0,-1).join(", ")+", or "+f[f.length-1]}}function c(l){return l?'"'+s(l)+'"':"end of input"}return"Expected "+a(i)+" but "+c(e)+" found."};function qv(i,e){e=e!==void 0?e:{};var t={},n=e.grammarSource,s={pgn:os},r=os,o="[",a='"',c="]",l=".",f="O-O-O",d="O-O",u="0-0-0",h="0-0",p="$",_="{",m="}",g=";",x="(",y=")",M="1-0",w="0-1",b="1/2-1/2",v="*",S=/^[a-zA-Z]/,A=/^[^"]/,R=/^[0-9]/,L=/^[.]/,U=/^[a-zA-Z1-8\-=]/,N=/^[+#]/,D=/^[!?]/,H=/^[^}]/,K=/^[^\r\n]/,X=/^[ \t\r\n]/,te=hn("tag pair"),q=ft("[",!1),$=ft('"',!1),ee=ft("]",!1),Se=hn("tag name"),Le=$t([["a","z"],["A","Z"]],!1,!1),j=hn("tag value"),me=$t(['"'],!0,!1),Pe=hn("move number"),Ne=$t([["0","9"]],!1,!1),ge=ft(".",!1),Be=$t(["."],!1,!1),Ct=hn("standard algebraic notation"),We=ft("O-O-O",!1),nt=ft("O-O",!1),ct=ft("0-0-0",!1),ce=ft("0-0",!1),ve=$t([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),xe=$t(["+","#"],!1,!1),De=hn("suffix annotation"),Te=$t(["!","?"],!1,!1),Qe=hn("NAG"),Oe=ft("$",!1),ht=hn("brace comment"),dt=ft("{",!1),gt=$t(["}"],!0,!1),z=ft("}",!1),Bt=hn("rest of line comment"),ot=ft(";",!1),Tt=$t(["\r",`
`],!0,!1),Ee=hn("variation"),Nt=ft("(",!1),He=ft(")",!1),qe=hn("game termination marker"),P=ft("1-0",!1),E=ft("0-1",!1),Y=ft("1/2-1/2",!1),de=ft("*",!1),le=hn("whitespace"),_e=$t([" ","	","\r",`
`],!1,!1),we=function(C,k){return Wv(C,k)},se=function(C){return Object.fromEntries(C)},re=function(C,k){return[C,k]},ye=function(C,k){return{root:C,marker:k}},F=function(C,k){return Vv(Gv(C),...k.flat())},ae=function(C,k,G,ne,oe){return Hv(C,k,G,ne,oe)},ie=function(C){return C},be=function(C){return C.replace(/[\r\n]+/g," ")},fe=function(C){return C.trim()},Me=function(C){return C},ke=function(C,k){return{result:C,comment:k}},W=e.peg$currPos|0,ue=[{line:1,column:1}],Ie=W,Ze=e.peg$maxFailExpected||[],Z=e.peg$silentFails|0,_t;if(e.startRule){if(!(e.startRule in s))throw new Error(`Can't start parsing from rule "`+e.startRule+'".');r=s[e.startRule]}function ft(C,k){return{type:"literal",text:C,ignoreCase:k}}function $t(C,k,G){return{type:"class",parts:C,inverted:k,ignoreCase:G}}function Tr(){return{type:"end"}}function hn(C){return{type:"other",description:C}}function Ar(C){var k=ue[C],G;if(k)return k;if(C>=ue.length)G=ue.length-1;else for(G=C;!ue[--G];);for(k=ue[G],k={line:k.line,column:k.column};G<C;)i.charCodeAt(G)===10?(k.line++,k.column=1):k.column++,G++;return ue[C]=k,k}function Bs(C,k,G){var ne=Ar(C),oe=Ar(k),pe={source:n,start:{offset:C,line:ne.line,column:ne.column},end:{offset:k,line:oe.line,column:oe.column}};return pe}function ze(C){W<Ie||(W>Ie&&(Ie=W,Ze=[]),Ze.push(C))}function ri(C,k,G){return new Os(Os.buildMessage(C,k),C,k,G)}function os(){var C,k,G;return C=W,k=Rr(),G=Pr(),C=we(k,G),C}function Rr(){var C,k,G;for(C=W,k=[],G=zs();G!==t;)k.push(G),G=zs();return G=V(),C=se(k),C}function zs(){var C,k,G,ne,oe,pe,Xe;return Z++,C=W,V(),i.charCodeAt(W)===91?(k=o,W++):(k=t,Z===0&&ze(q)),k!==t?(V(),G=as(),G!==t?(V(),i.charCodeAt(W)===34?(ne=a,W++):(ne=t,Z===0&&ze($)),ne!==t?(oe=Cr(),i.charCodeAt(W)===34?(pe=a,W++):(pe=t,Z===0&&ze($)),pe!==t?(V(),i.charCodeAt(W)===93?(Xe=c,W++):(Xe=t,Z===0&&ze(ee)),Xe!==t?C=re(G,oe):(W=C,C=t)):(W=C,C=t)):(W=C,C=t)):(W=C,C=t)):(W=C,C=t),Z--,C===t&&Z===0&&ze(te),C}function as(){var C,k,G;if(Z++,C=W,k=[],G=i.charAt(W),S.test(G)?W++:(G=t,Z===0&&ze(Le)),G!==t)for(;G!==t;)k.push(G),G=i.charAt(W),S.test(G)?W++:(G=t,Z===0&&ze(Le));else k=t;return k!==t?C=i.substring(C,W):C=k,Z--,C===t&&(k=t,Z===0&&ze(Se)),C}function Cr(){var C,k,G;for(Z++,C=W,k=[],G=i.charAt(W),A.test(G)?W++:(G=t,Z===0&&ze(me));G!==t;)k.push(G),G=i.charAt(W),A.test(G)?W++:(G=t,Z===0&&ze(me));return C=i.substring(C,W),Z--,k=t,Z===0&&ze(j),C}function Pr(){var C,k,G;return C=W,k=xi(),V(),G=Q(),G===t&&(G=null),V(),C=ye(k,G),C}function xi(){var C,k,G,ne;for(C=W,k=Gs(),k===t&&(k=null),G=[],ne=Lr();ne!==t;)G.push(ne),ne=Lr();return C=F(k,G),C}function Lr(){var C,k,G,ne,oe,pe,Xe,it;if(C=W,V(),Dr(),V(),k=Ir(),k!==t){for(G=$o(),G===t&&(G=null),ne=[],oe=Nr();oe!==t;)ne.push(oe),oe=Nr();for(oe=V(),pe=Gs(),pe===t&&(pe=null),Xe=[],it=B();it!==t;)Xe.push(it),it=B();C=ae(k,G,ne,pe,Xe)}else W=C,C=t;return C}function Dr(){var C,k,G,ne,oe,pe;for(Z++,C=W,k=[],G=i.charAt(W),R.test(G)?W++:(G=t,Z===0&&ze(Ne));G!==t;)k.push(G),G=i.charAt(W),R.test(G)?W++:(G=t,Z===0&&ze(Ne));if(i.charCodeAt(W)===46?(G=l,W++):(G=t,Z===0&&ze(ge)),G!==t){for(ne=V(),oe=[],pe=i.charAt(W),L.test(pe)?W++:(pe=t,Z===0&&ze(Be));pe!==t;)oe.push(pe),pe=i.charAt(W),L.test(pe)?W++:(pe=t,Z===0&&ze(Be));k=[k,G,ne,oe],C=k}else W=C,C=t;return Z--,C===t&&(k=t,Z===0&&ze(Pe)),C}function Ir(){var C,k,G,ne,oe,pe;if(Z++,C=W,k=W,i.substr(W,5)===f?(G=f,W+=5):(G=t,Z===0&&ze(We)),G===t&&(i.substr(W,3)===d?(G=d,W+=3):(G=t,Z===0&&ze(nt)),G===t&&(i.substr(W,5)===u?(G=u,W+=5):(G=t,Z===0&&ze(ct)),G===t&&(i.substr(W,3)===h?(G=h,W+=3):(G=t,Z===0&&ze(ce)),G===t))))if(G=W,ne=i.charAt(W),S.test(ne)?W++:(ne=t,Z===0&&ze(Le)),ne!==t){if(oe=[],pe=i.charAt(W),U.test(pe)?W++:(pe=t,Z===0&&ze(ve)),pe!==t)for(;pe!==t;)oe.push(pe),pe=i.charAt(W),U.test(pe)?W++:(pe=t,Z===0&&ze(ve));else oe=t;oe!==t?(ne=[ne,oe],G=ne):(W=G,G=t)}else W=G,G=t;return G!==t?(ne=i.charAt(W),N.test(ne)?W++:(ne=t,Z===0&&ze(xe)),ne===t&&(ne=null),G=[G,ne],k=G):(W=k,k=t),k!==t?C=i.substring(C,W):C=k,Z--,C===t&&(k=t,Z===0&&ze(Ct)),C}function $o(){var C,k,G;for(Z++,C=W,k=[],G=i.charAt(W),D.test(G)?W++:(G=t,Z===0&&ze(Te));G!==t;)k.push(G),k.length>=2?G=t:(G=i.charAt(W),D.test(G)?W++:(G=t,Z===0&&ze(Te)));return k.length<1?(W=C,C=t):C=k,Z--,C===t&&(k=t,Z===0&&ze(De)),C}function Nr(){var C,k,G,ne,oe;if(Z++,C=W,V(),i.charCodeAt(W)===36?(k=p,W++):(k=t,Z===0&&ze(Oe)),k!==t){if(G=W,ne=[],oe=i.charAt(W),R.test(oe)?W++:(oe=t,Z===0&&ze(Ne)),oe!==t)for(;oe!==t;)ne.push(oe),oe=i.charAt(W),R.test(oe)?W++:(oe=t,Z===0&&ze(Ne));else ne=t;ne!==t?G=i.substring(G,W):G=ne,G!==t?C=ie(G):(W=C,C=t)}else W=C,C=t;return Z--,C===t&&Z===0&&ze(Qe),C}function Gs(){var C;return C=Ur(),C===t&&(C=T()),C}function Ur(){var C,k,G,ne,oe;if(Z++,C=W,i.charCodeAt(W)===123?(k=_,W++):(k=t,Z===0&&ze(dt)),k!==t){for(G=W,ne=[],oe=i.charAt(W),H.test(oe)?W++:(oe=t,Z===0&&ze(gt));oe!==t;)ne.push(oe),oe=i.charAt(W),H.test(oe)?W++:(oe=t,Z===0&&ze(gt));G=i.substring(G,W),i.charCodeAt(W)===125?(ne=m,W++):(ne=t,Z===0&&ze(z)),ne!==t?C=be(G):(W=C,C=t)}else W=C,C=t;return Z--,C===t&&(k=t,Z===0&&ze(ht)),C}function T(){var C,k,G,ne,oe;if(Z++,C=W,i.charCodeAt(W)===59?(k=g,W++):(k=t,Z===0&&ze(ot)),k!==t){for(G=W,ne=[],oe=i.charAt(W),K.test(oe)?W++:(oe=t,Z===0&&ze(Tt));oe!==t;)ne.push(oe),oe=i.charAt(W),K.test(oe)?W++:(oe=t,Z===0&&ze(Tt));G=i.substring(G,W),C=fe(G)}else W=C,C=t;return Z--,C===t&&(k=t,Z===0&&ze(Bt)),C}function B(){var C,k,G,ne;return Z++,C=W,V(),i.charCodeAt(W)===40?(k=x,W++):(k=t,Z===0&&ze(Nt)),k!==t?(G=xi(),G!==t?(V(),i.charCodeAt(W)===41?(ne=y,W++):(ne=t,Z===0&&ze(He)),ne!==t?C=Me(G):(W=C,C=t)):(W=C,C=t)):(W=C,C=t),Z--,C===t&&Z===0&&ze(Ee),C}function Q(){var C,k,G;return Z++,C=W,i.substr(W,3)===M?(k=M,W+=3):(k=t,Z===0&&ze(P)),k===t&&(i.substr(W,3)===w?(k=w,W+=3):(k=t,Z===0&&ze(E)),k===t&&(i.substr(W,7)===b?(k=b,W+=7):(k=t,Z===0&&ze(Y)),k===t&&(i.charCodeAt(W)===42?(k=v,W++):(k=t,Z===0&&ze(de))))),k!==t?(V(),G=Gs(),G===t&&(G=null),C=ke(k,G)):(W=C,C=t),Z--,C===t&&(k=t,Z===0&&ze(qe)),C}function V(){var C,k;for(Z++,C=[],k=i.charAt(W),X.test(k)?W++:(k=t,Z===0&&ze(_e));k!==t;)C.push(k),k=i.charAt(W),X.test(k)?W++:(k=t,Z===0&&ze(_e));return Z--,k=t,Z===0&&ze(le),C}if(_t=r(),e.peg$library)return{peg$result:_t,peg$currPos:W,peg$FAILED:t,peg$maxFailExpected:Ze,peg$maxFailPos:Ie};if(_t!==t&&W===i.length)return _t;throw _t!==t&&W<i.length&&ze(Tr()),ri(Ze,Ie<i.length?i.charAt(Ie):null,Ie<i.length?Bs(Ie,Ie+1):Bs(Ie,Ie))}const yo=0xffffffffffffffffn;function Ra(i,e){return(i<<e|i>>64n-e)&0xffffffffffffffffn}function Ch(i,e){return i*e&yo}function $v(i){return function(){let e=BigInt(i&yo),t=BigInt(i>>64n&yo);const n=Ch(Ra(Ch(e,5n),7n),9n);return t^=e,e=(Ra(e,24n)^t^t<<16n)&yo,t=Ra(t,37n),i=t<<64n|e,n}}const Ho=$v(0xa187eb39cdcaed8f31c4b365b102e01en),Yv=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>Ho()))),Kv=Array.from({length:8},()=>Ho()),Zv=Array.from({length:16},()=>Ho()),Ca=Ho(),mn="w",In="b",Xt="p",Il="n",bo="b",js="r",Pi="q",Kt="k",Pa="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";class co{color;from;to;piece;captured;promotion;flags;san;lan;before;after;constructor(e,t){const{color:n,piece:s,from:r,to:o,flags:a,captured:c,promotion:l}=t,f=tn(r),d=tn(o);this.color=n,this.piece=s,this.from=f,this.to=d,this.san=e._moveToSan(t,e._moves({legal:!0})),this.lan=f+d,this.before=e.fen(),e._makeMove(t),this.after=e.fen(),e._undoMove(),this.flags="";for(const u in Je)Je[u]&a&&(this.flags+=Zi[u]);c&&(this.captured=c),l&&(this.promotion=l,this.lan+=l)}isCapture(){return this.flags.indexOf(Zi.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(Zi.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(Zi.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(Zi.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(Zi.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(Zi.BIG_PAWN)>-1}}const sn=-1,Zi={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"},Je={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},Nl={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},Jv={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},Qv={...Nl,...Jv},$e={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},La={b:[16,32,17,15],w:[-16,-32,-17,-15]},Ph={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},jv=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],e1=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],t1={p:1,n:2,b:4,r:8,q:16,k:32},n1="pnbrqkPNBRQK",Lh=[Il,bo,js,Pi],i1=7,s1=6,r1=1,o1=0,ho={[Kt]:Je.KSIDE_CASTLE,[Pi]:Je.QSIDE_CASTLE},Ti={w:[{square:$e.a1,flag:Je.QSIDE_CASTLE},{square:$e.h1,flag:Je.KSIDE_CASTLE}],b:[{square:$e.a8,flag:Je.QSIDE_CASTLE},{square:$e.h8,flag:Je.KSIDE_CASTLE}]},a1={b:r1,w:s1},Da="--";function ji(i){return i>>4}function gr(i){return i&15}function ed(i){return"0123456789".indexOf(i)!==-1}function tn(i){const e=gr(i),t=ji(i);return"abcdefgh".substring(e,e+1)+"87654321".substring(t,t+1)}function $s(i){return i===mn?In:mn}function l1(i){const e=i.split(/\s+/);if(e.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};const t=parseInt(e[5],10);if(isNaN(t)||t<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};const n=parseInt(e[4],10);if(isNaN(n)||n<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(e[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(e[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(e[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};const s=e[0].split("/");if(s.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let o=0;o<s.length;o++){let a=0,c=!1;for(let l=0;l<s[o].length;l++)if(ed(s[o][l])){if(c)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};a+=parseInt(s[o][l],10),c=!0}else{if(!/^[prnbqkPRNBQK]$/.test(s[o][l]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};a+=1,c=!1}if(a!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(e[3][1]=="3"&&e[1]=="w"||e[3][1]=="6"&&e[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};const r=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(const{color:o,regex:a}of r){if(!a.test(e[0]))return{ok:!1,error:`Invalid FEN: missing ${o} king`};if((e[0].match(a)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${o} kings`}}return Array.from(s[0]+s[7]).some(o=>o.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function c1(i,e){const t=i.from,n=i.to,s=i.piece;let r=0,o=0,a=0;for(let c=0,l=e.length;c<l;c++){const f=e[c].from,d=e[c].to,u=e[c].piece;s===u&&t!==f&&n===d&&(r++,ji(t)===ji(f)&&o++,gr(t)===gr(f)&&a++)}return r>0?o>0&&a>0?tn(t):a>0?tn(t).charAt(1):tn(t).charAt(0):""}function Ai(i,e,t,n,s,r=void 0,o=Je.NORMAL){const a=ji(n);if(s===Xt&&(a===i1||a===o1))for(let c=0;c<Lh.length;c++){const l=Lh[c];i.push({color:e,from:t,to:n,piece:s,captured:r,promotion:l,flags:o|Je.PROMOTION})}else i.push({color:e,from:t,to:n,piece:s,captured:r,flags:o})}function Dh(i){let e=i.charAt(0);return e>="a"&&e<="h"?i.match(/[a-h]\d.*[a-h]\d/)?void 0:Xt:(e=e.toLowerCase(),e==="o"?Kt:e)}function Ia(i){return i.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}class ac{_board=new Array(128);_turn=mn;_header={};_kings={w:sn,b:sn};_epSquare=-1;_halfMoves=0;_moveNumber=0;_history=[];_comments={};_castling={w:0,b:0};_hash=0n;_positionCount=new Map;constructor(e=Pa,{skipValidation:t=!1}={}){this.load(e,{skipValidation:t})}clear({preserveHeaders:e=!1}={}){this._board=new Array(128),this._kings={w:sn,b:sn},this._turn=mn,this._castling={w:0,b:0},this._epSquare=sn,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=e?this._header:{...Qv},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(e,{skipValidation:t=!1,preserveHeaders:n=!1}={}){let s=e.split(/\s+/);if(s.length>=2&&s.length<6){const a=["-","-","0","1"];e=s.concat(a.slice(-(6-s.length))).join(" ")}if(s=e.split(/\s+/),!t){const{ok:a,error:c}=l1(e);if(!a)throw new Error(c)}const r=s[0];let o=0;this.clear({preserveHeaders:n});for(let a=0;a<r.length;a++){const c=r.charAt(a);if(c==="/")o+=8;else if(ed(c))o+=parseInt(c,10);else{const l=c<"a"?mn:In;this._put({type:c.toLowerCase(),color:l},tn(o)),o++}}this._turn=s[1],s[2].indexOf("K")>-1&&(this._castling.w|=Je.KSIDE_CASTLE),s[2].indexOf("Q")>-1&&(this._castling.w|=Je.QSIDE_CASTLE),s[2].indexOf("k")>-1&&(this._castling.b|=Je.KSIDE_CASTLE),s[2].indexOf("q")>-1&&(this._castling.b|=Je.QSIDE_CASTLE),this._epSquare=s[3]==="-"?sn:$e[s[3]],this._halfMoves=parseInt(s[4],10),this._moveNumber=parseInt(s[5],10),this._hash=this._computeHash(),this._updateSetup(e),this._incPositionCount()}fen({forceEnpassantSquare:e=!1}={}){let t=0,n="";for(let o=$e.a8;o<=$e.h1;o++){if(this._board[o]){t>0&&(n+=t,t=0);const{color:a,type:c}=this._board[o];n+=a===mn?c.toUpperCase():c.toLowerCase()}else t++;o+1&136&&(t>0&&(n+=t),o!==$e.h1&&(n+="/"),t=0,o+=8)}let s="";this._castling[mn]&Je.KSIDE_CASTLE&&(s+="K"),this._castling[mn]&Je.QSIDE_CASTLE&&(s+="Q"),this._castling[In]&Je.KSIDE_CASTLE&&(s+="k"),this._castling[In]&Je.QSIDE_CASTLE&&(s+="q"),s=s||"-";let r="-";if(this._epSquare!==sn)if(e)r=tn(this._epSquare);else{const o=this._epSquare+(this._turn===mn?16:-16),a=[o+1,o-1];for(const c of a){if(c&136)continue;const l=this._turn;if(this._board[c]?.color===l&&this._board[c]?.type===Xt){this._makeMove({color:l,from:c,to:this._epSquare,piece:Xt,captured:Xt,flags:Je.EP_CAPTURE});const f=!this._isKingAttacked(l);if(this._undoMove(),f){r=tn(this._epSquare);break}}}}return[n,this._turn,s,r,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(e){if(!this._board[e])return 0n;const{color:t,type:n}=this._board[e],s={w:0,b:1}[t],r={p:0,n:1,b:2,r:3,q:4,k:5}[n];return Yv[s][r][e]}_epKey(){return this._epSquare===sn?0n:Kv[this._epSquare&7]}_castlingKey(){const e=this._castling.w>>5|this._castling.b>>3;return Zv[e]}_computeHash(){let e=0n;for(let t=$e.a8;t<=$e.h1;t++){if(t&136){t+=7;continue}this._board[t]&&(e^=this._pieceKey(t))}return e^=this._epKey(),e^=this._castlingKey(),this._turn==="b"&&(e^=Ca),e}_updateSetup(e){this._history.length>0||(e!==Pa?(this._header.SetUp="1",this._header.FEN=e):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(Pa)}get(e){return this._board[$e[e]]}findPiece(e){const t=[];for(let n=$e.a8;n<=$e.h1;n++){if(n&136){n+=7;continue}!this._board[n]||this._board[n]?.color!==e.color||this._board[n].color===e.color&&this._board[n].type===e.type&&t.push(tn(n))}return t}put({type:e,color:t},n){return this._put({type:e,color:t},n)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(e,t){this._hash^=this._pieceKey(e),this._board[e]=t,this._hash^=this._pieceKey(e)}_put({type:e,color:t},n){if(n1.indexOf(e.toLowerCase())===-1||!(n in $e))return!1;const s=$e[n];if(e==Kt&&!(this._kings[t]==sn||this._kings[t]==s))return!1;const r=this._board[s];return r&&r.type===Kt&&(this._kings[r.color]=sn),this._set(s,{type:e,color:t}),e===Kt&&(this._kings[t]=s),!0}_clear(e){this._hash^=this._pieceKey(e),delete this._board[e]}remove(e){const t=this.get(e);return this._clear($e[e]),t&&t.type===Kt&&(this._kings[t.color]=sn),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),t}_updateCastlingRights(){this._hash^=this._castlingKey();const e=this._board[$e.e1]?.type===Kt&&this._board[$e.e1]?.color===mn,t=this._board[$e.e8]?.type===Kt&&this._board[$e.e8]?.color===In;(!e||this._board[$e.a1]?.type!==js||this._board[$e.a1]?.color!==mn)&&(this._castling.w&=-65),(!e||this._board[$e.h1]?.type!==js||this._board[$e.h1]?.color!==mn)&&(this._castling.w&=-33),(!t||this._board[$e.a8]?.type!==js||this._board[$e.a8]?.color!==In)&&(this._castling.b&=-65),(!t||this._board[$e.h8]?.type!==js||this._board[$e.h8]?.color!==In)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===sn)return;const e=this._epSquare+(this._turn===mn?-16:16),t=this._epSquare+(this._turn===mn?16:-16),n=[t+1,t-1];if(this._board[e]!==null||this._board[this._epSquare]!==null||this._board[t]?.color!==$s(this._turn)||this._board[t]?.type!==Xt){this._hash^=this._epKey(),this._epSquare=sn;return}const s=r=>!(r&136)&&this._board[r]?.color===this._turn&&this._board[r]?.type===Xt;n.some(s)||(this._hash^=this._epKey(),this._epSquare=sn)}_attacked(e,t,n){const s=[];for(let r=$e.a8;r<=$e.h1;r++){if(r&136){r+=7;continue}if(this._board[r]===void 0||this._board[r].color!==e)continue;const o=this._board[r],a=r-t;if(a===0)continue;const c=a+119;if(jv[c]&t1[o.type]){if(o.type===Xt){if(a>0&&o.color===mn||a<=0&&o.color===In)if(n)s.push(tn(r));else return!0;continue}if(o.type==="n"||o.type==="k")if(n){s.push(tn(r));continue}else return!0;const l=e1[c];let f=r+l,d=!1;for(;f!==t;){if(this._board[f]!=null){d=!0;break}f+=l}if(!d)if(n){s.push(tn(r));continue}else return!0}}return n?s:!1}attackers(e,t){return t?this._attacked(t,$e[e],!0):this._attacked(this._turn,$e[e],!0)}_isKingAttacked(e){const t=this._kings[e];return t===-1?!1:this._attacked($s(e),t)}hash(){return this._hash.toString(16)}isAttacked(e,t){return this._attacked(t,$e[e])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){const e={b:0,n:0,r:0,q:0,k:0,p:0},t=[];let n=0,s=0;for(let r=$e.a8;r<=$e.h1;r++){if(s=(s+1)%2,r&136){r+=7;continue}const o=this._board[r];o&&(e[o.type]=o.type in e?e[o.type]+1:1,o.type===bo&&t.push(s),n++)}if(n===2)return!0;if(n===3&&(e[bo]===1||e[Il]===1))return!0;if(n===e[bo]+2){let r=0;const o=t.length;for(let a=0;a<o;a++)r+=t[a];if(r===0||r===o)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:e=!1,square:t=void 0,piece:n=void 0}={}){const s=this._moves({square:t,piece:n});return e?s.map(r=>new co(this,r)):s.map(r=>this._moveToSan(r,s))}_moves({legal:e=!0,piece:t=void 0,square:n=void 0}={}){const s=n?n.toLowerCase():void 0,r=t?.toLowerCase(),o=[],a=this._turn,c=$s(a);let l=$e.a8,f=$e.h1,d=!1;if(s)if(s in $e)l=f=$e[s],d=!0;else return[];for(let h=l;h<=f;h++){if(h&136){h+=7;continue}if(!this._board[h]||this._board[h].color===c)continue;const{type:p}=this._board[h];let _;if(p===Xt){if(r&&r!==p)continue;_=h+La[a][0],this._board[_]||(Ai(o,a,h,_,Xt),_=h+La[a][1],a1[a]===ji(h)&&!this._board[_]&&Ai(o,a,h,_,Xt,void 0,Je.BIG_PAWN));for(let m=2;m<4;m++)_=h+La[a][m],!(_&136)&&(this._board[_]?.color===c?Ai(o,a,h,_,Xt,this._board[_].type,Je.CAPTURE):_===this._epSquare&&Ai(o,a,h,_,Xt,Xt,Je.EP_CAPTURE))}else{if(r&&r!==p)continue;for(let m=0,g=Ph[p].length;m<g;m++){const x=Ph[p][m];for(_=h;_+=x,!(_&136);){if(!this._board[_])Ai(o,a,h,_,p);else{if(this._board[_].color===a)break;Ai(o,a,h,_,p,this._board[_].type,Je.CAPTURE);break}if(p===Il||p===Kt)break}}}}if((r===void 0||r===Kt)&&(!d||f===this._kings[a])){if(this._castling[a]&Je.KSIDE_CASTLE){const h=this._kings[a],p=h+2;!this._board[h+1]&&!this._board[p]&&!this._attacked(c,this._kings[a])&&!this._attacked(c,h+1)&&!this._attacked(c,p)&&Ai(o,a,this._kings[a],p,Kt,void 0,Je.KSIDE_CASTLE)}if(this._castling[a]&Je.QSIDE_CASTLE){const h=this._kings[a],p=h-2;!this._board[h-1]&&!this._board[h-2]&&!this._board[h-3]&&!this._attacked(c,this._kings[a])&&!this._attacked(c,h-1)&&!this._attacked(c,p)&&Ai(o,a,this._kings[a],p,Kt,void 0,Je.QSIDE_CASTLE)}}if(!e||this._kings[a]===-1)return o;const u=[];for(let h=0,p=o.length;h<p;h++)this._makeMove(o[h]),this._isKingAttacked(a)||u.push(o[h]),this._undoMove();return u}move(e,{strict:t=!1}={}){let n=null;if(typeof e=="string")n=this._moveFromSan(e,t);else if(e===null)n=this._moveFromSan(Da,t);else if(typeof e=="object"){const r=this._moves();for(let o=0,a=r.length;o<a;o++)if(e.from===tn(r[o].from)&&e.to===tn(r[o].to)&&(!("promotion"in r[o])||e.promotion===r[o].promotion)){n=r[o];break}}if(!n)throw typeof e=="string"?new Error(`Invalid move: ${e}`):new Error(`Invalid move: ${JSON.stringify(e)}`);if(this.isCheck()&&n.flags&Je.NULL_MOVE)throw new Error("Null move not allowed when in check");const s=new co(this,n);return this._makeMove(n),this._incPositionCount(),s}_push(e){this._history.push({move:e,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(e,t){this._hash^=this._pieceKey(e),this._board[t]=this._board[e],delete this._board[e],this._hash^=this._pieceKey(t)}_makeMove(e){const t=this._turn,n=$s(t);if(this._push(e),e.flags&Je.NULL_MOVE){t===In&&this._moveNumber++,this._halfMoves++,this._turn=n,this._epSquare=sn;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),e.captured&&(this._hash^=this._pieceKey(e.to)),this._movePiece(e.from,e.to),e.flags&Je.EP_CAPTURE&&(this._turn===In?this._clear(e.to-16):this._clear(e.to+16)),e.promotion&&(this._clear(e.to),this._set(e.to,{type:e.promotion,color:t})),this._board[e.to].type===Kt){if(this._kings[t]=e.to,e.flags&Je.KSIDE_CASTLE){const s=e.to-1,r=e.to+1;this._movePiece(r,s)}else if(e.flags&Je.QSIDE_CASTLE){const s=e.to+1,r=e.to-2;this._movePiece(r,s)}this._castling[t]=0}if(this._castling[t]){for(let s=0,r=Ti[t].length;s<r;s++)if(e.from===Ti[t][s].square&&this._castling[t]&Ti[t][s].flag){this._castling[t]^=Ti[t][s].flag;break}}if(this._castling[n]){for(let s=0,r=Ti[n].length;s<r;s++)if(e.to===Ti[n][s].square&&this._castling[n]&Ti[n][s].flag){this._castling[n]^=Ti[n][s].flag;break}}if(this._hash^=this._castlingKey(),e.flags&Je.BIG_PAWN){let s;t===In?s=e.to-16:s=e.to+16,!(e.to-1&136)&&this._board[e.to-1]?.type===Xt&&this._board[e.to-1]?.color===n||!(e.to+1&136)&&this._board[e.to+1]?.type===Xt&&this._board[e.to+1]?.color===n?(this._epSquare=s,this._hash^=this._epKey()):this._epSquare=sn}else this._epSquare=sn;e.piece===Xt?this._halfMoves=0:e.flags&(Je.CAPTURE|Je.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,t===In&&this._moveNumber++,this._turn=n,this._hash^=Ca}undo(){const e=this._hash,t=this._undoMove();if(t){const n=new co(this,t);return this._decPositionCount(e),n}return null}_undoMove(){const e=this._history.pop();if(e===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();const t=e.move;this._kings=e.kings,this._turn=e.turn,this._castling=e.castling,this._epSquare=e.epSquare,this._halfMoves=e.halfMoves,this._moveNumber=e.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=Ca;const n=this._turn,s=$s(n);if(t.flags&Je.NULL_MOVE)return t;if(this._movePiece(t.to,t.from),t.piece&&(this._clear(t.from),this._set(t.from,{type:t.piece,color:n})),t.captured)if(t.flags&Je.EP_CAPTURE){let r;n===In?r=t.to-16:r=t.to+16,this._set(r,{type:Xt,color:s})}else this._set(t.to,{type:t.captured,color:s});if(t.flags&(Je.KSIDE_CASTLE|Je.QSIDE_CASTLE)){let r,o;t.flags&Je.KSIDE_CASTLE?(r=t.to+1,o=t.to-1):(r=t.to-2,o=t.to+1),this._movePiece(o,r)}return t}pgn({newline:e=`
`,maxWidth:t=0}={}){const n=[];let s=!1;for(const u in this._header)this._header[u]&&n.push(`[${u} "${this._header[u]}"]`+e),s=!0;s&&this._history.length&&n.push(e);const r=u=>{const h=this._comments[this.fen()];if(typeof h<"u"){const p=u.length>0?" ":"";u=`${u}${p}{${h}}`}return u},o=[];for(;this._history.length>0;)o.push(this._undoMove());const a=[];let c="";for(o.length===0&&a.push(r(""));o.length>0;){c=r(c);const u=o.pop();if(!u)break;if(!this._history.length&&u.color==="b"){const h=`${this._moveNumber}. ...`;c=c?`${c} ${h}`:h}else u.color==="w"&&(c.length&&a.push(c),c=this._moveNumber+".");c=c+" "+this._moveToSan(u,this._moves({legal:!0})),this._makeMove(u)}if(c.length&&a.push(r(c)),a.push(this._header.Result||"*"),t===0)return n.join("")+a.join(" ");const l=function(){return n.length>0&&n[n.length-1]===" "?(n.pop(),!0):!1},f=function(u,h){for(const p of h.split(" "))if(p){if(u+p.length>t){for(;l();)u--;n.push(e),u=0}n.push(p),u+=p.length,n.push(" "),u++}return l()&&u--,u};let d=0;for(let u=0;u<a.length;u++){if(d+a[u].length>t&&a[u].includes("{")){d=f(d,a[u]);continue}d+a[u].length>t&&u!==0?(n[n.length-1]===" "&&n.pop(),n.push(e),d=0):u!==0&&(n.push(" "),d++),n.push(a[u]),d+=a[u].length}return n.join("")}header(...e){for(let t=0;t<e.length;t+=2)typeof e[t]=="string"&&typeof e[t+1]=="string"&&(this._header[e[t]]=e[t+1]);return this._header}setHeader(e,t){return this._header[e]=t??Nl[e]??null,this.getHeaders()}removeHeader(e){return e in this._header?(this._header[e]=Nl[e]||null,!0):!1}getHeaders(){const e={};for(const[t,n]of Object.entries(this._header))n!==null&&(e[t]=n);return e}loadPgn(e,{strict:t=!1,newlineChar:n=`\r?
`}={}){n!==`\r?
`&&(e=e.replace(new RegExp(n,"g"),`
`));const s=qv(e);this.reset();const r=s.headers;let o="";for(const l in r)l.toLowerCase()==="fen"&&(o=r[l]),this.header(l,r[l]);if(!t)o&&this.load(o,{preserveHeaders:!0});else if(r.SetUp==="1"){if(!("FEN"in r))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(r.FEN,{preserveHeaders:!0})}let a=s.root;for(;a;){if(a.move){const l=this._moveFromSan(a.move,t);if(l==null)throw new Error(`Invalid move in PGN: ${a.move}`);this._makeMove(l),this._incPositionCount()}a.comment!==void 0&&(this._comments[this.fen()]=a.comment),a=a.variations[0]}const c=s.result;c&&Object.keys(this._header).length&&this._header.Result!==c&&this.setHeader("Result",c)}_moveToSan(e,t){let n="";if(e.flags&Je.KSIDE_CASTLE)n="O-O";else if(e.flags&Je.QSIDE_CASTLE)n="O-O-O";else{if(e.flags&Je.NULL_MOVE)return Da;if(e.piece!==Xt){const s=c1(e,t);n+=e.piece.toUpperCase()+s}e.flags&(Je.CAPTURE|Je.EP_CAPTURE)&&(e.piece===Xt&&(n+=tn(e.from)[0]),n+="x"),n+=tn(e.to),e.promotion&&(n+="="+e.promotion.toUpperCase())}return this._makeMove(e),this.isCheck()&&(this.isCheckmate()?n+="#":n+="+"),this._undoMove(),n}_moveFromSan(e,t=!1){let n=Ia(e);if(t||(n==="0-0"?n="O-O":n==="0-0-0"&&(n="O-O-O")),n==Da)return{color:this._turn,from:0,to:0,piece:"k",flags:Je.NULL_MOVE};let s=Dh(n),r=this._moves({legal:!0,piece:s});for(let u=0,h=r.length;u<h;u++)if(n===Ia(this._moveToSan(r[u],r)))return r[u];if(t)return null;let o,a,c,l,f,d=!1;if(a=n.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),a?(o=a[1],c=a[2],l=a[3],f=a[4],c.length==1&&(d=!0)):(a=n.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),a&&(o=a[1],c=a[2],l=a[3],f=a[4],c.length==1&&(d=!0))),s=Dh(n),r=this._moves({legal:!0,piece:o||s}),!l)return null;for(let u=0,h=r.length;u<h;u++)if(c){if((!o||o.toLowerCase()==r[u].piece)&&$e[c]==r[u].from&&$e[l]==r[u].to&&(!f||f.toLowerCase()==r[u].promotion))return r[u];if(d){const p=tn(r[u].from);if((!o||o.toLowerCase()==r[u].piece)&&$e[l]==r[u].to&&(c==p[0]||c==p[1])&&(!f||f.toLowerCase()==r[u].promotion))return r[u]}}else if(n===Ia(this._moveToSan(r[u],r)).replace("x",""))return r[u];return null}ascii(){let e=`   +------------------------+
`;for(let t=$e.a8;t<=$e.h1;t++){if(gr(t)===0&&(e+=" "+"87654321"[ji(t)]+" |"),this._board[t]){const n=this._board[t].type,r=this._board[t].color===mn?n.toUpperCase():n.toLowerCase();e+=" "+r+" "}else e+=" . ";t+1&136&&(e+=`|
`,t+=8)}return e+=`   +------------------------+
`,e+="     a  b  c  d  e  f  g  h",e}perft(e){const t=this._moves({legal:!1});let n=0;const s=this._turn;for(let r=0,o=t.length;r<o;r++)this._makeMove(t[r]),this._isKingAttacked(s)||(e-1>0?n+=this.perft(e-1):n++),this._undoMove();return n}setTurn(e){return this._turn==e?!1:(this.move("--"),!0)}turn(){return this._turn}board(){const e=[];let t=[];for(let n=$e.a8;n<=$e.h1;n++)this._board[n]==null?t.push(null):t.push({square:tn(n),type:this._board[n].type,color:this._board[n].color}),n+1&136&&(e.push(t),t=[],n+=8);return e}squareColor(e){if(e in $e){const t=$e[e];return(ji(t)+gr(t))%2===0?"light":"dark"}return null}history({verbose:e=!1}={}){const t=[],n=[];for(;this._history.length>0;)t.push(this._undoMove());for(;;){const s=t.pop();if(!s)break;e?n.push(new co(this,s)):n.push(this._moveToSan(s,this._moves())),this._makeMove(s)}return n}_getPositionCount(e){return this._positionCount.get(e)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(e){const t=this._positionCount.get(e)??0;t===1?this._positionCount.delete(e):this._positionCount.set(e,t-1)}_pruneComments(){const e=[],t={},n=s=>{s in this._comments&&(t[s]=this._comments[s])};for(;this._history.length>0;)e.push(this._undoMove());for(n(this.fen());;){const s=e.pop();if(!s)break;this._makeMove(s),n(this.fen())}this._comments=t}getComment(){return this._comments[this.fen()]}setComment(e){this._comments[this.fen()]=e.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){const e=this._comments[this.fen()];return delete this._comments[this.fen()],e}getComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>({fen:e,comment:this._comments[e]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>{const t=this._comments[e];return delete this._comments[e],{fen:e,comment:t}})}setCastlingRights(e,t){for(const s of[Kt,Pi])t[s]!==void 0&&(t[s]?this._castling[e]|=ho[s]:this._castling[e]&=~ho[s]);this._updateCastlingRights();const n=this.getCastlingRights(e);return(t[Kt]===void 0||t[Kt]===n[Kt])&&(t[Pi]===void 0||t[Pi]===n[Pi])}getCastlingRights(e){return{[Kt]:(this._castling[e]&ho[Kt])!==0,[Pi]:(this._castling[e]&ho[Pi])!==0}}moveNumber(){return this._moveNumber}}const Na="quiet-peak-game-v1";class lc{chess=new ac;playerColor="w";difficulty="student";phase="human";theme="sunset";newGame(e,t){this.chess.reset(),this.playerColor=e,this.difficulty=t,this.phase=this.isHumanTurn()?"human":"engine",this.save()}isHumanTurn(){return this.chess.turn()===this.playerColor}legalMoves(e){return this.chess.moves(e?{square:e,verbose:!0}:{verbose:!0})}move(e,t,n){try{return this.chess.move({from:e,to:t,promotion:n})}catch{return null}}moveUci(e){return this.move(e.slice(0,2),e.slice(2,4),e[4])}needsPromotion(e,t){return this.legalMoves(e).some(n=>n.to===t&&!!n.promotion)}undoDecision(){const e=this.chess.history({verbose:!0});if(!e.length)return 0;let t=0;return e.at(-1)?.color!==this.playerColor&&(this.chess.undo(),t+=1),this.chess.history({verbose:!0}).at(-1)?.color===this.playerColor&&(this.chess.undo(),t+=1),this.phase=this.isHumanTurn()?"human":"engine",this.save(),t}result(){return this.chess.isCheckmate()?{title:this.chess.turn()!==this.playerColor?"Перемога":"Поразка",reason:"Мат"}:this.chess.isStalemate()?{title:"Нічия",reason:"Пат"}:this.chess.isInsufficientMaterial()?{title:"Нічия",reason:"Недостатньо матеріалу"}:this.chess.isThreefoldRepetition()?{title:"Нічия",reason:"Триразове повторення позиції"}:this.chess.isDrawByFiftyMoves()?{title:"Нічия",reason:"Правило 50 ходів"}:null}save(){const e={version:1,playerColor:this.playerColor,difficulty:this.difficulty,moves:this.chess.history({verbose:!0}).map(t=>`${t.from}${t.to}${t.promotion??""}`),theme:this.theme};try{localStorage.setItem(Na,JSON.stringify(e))}catch{}}static hasSave(){try{return!!localStorage.getItem(Na)}catch{return!1}}load(){try{const e=JSON.parse(localStorage.getItem(Na)??"");if(e.version!==1||!Array.isArray(e.moves))return!1;this.chess.reset();for(const t of e.moves)if(!this.moveUci(t))throw new Error("invalid saved move");return this.playerColor=e.playerColor,this.difficulty=e.difficulty,this.theme=e.theme??"sunset",this.phase=this.result()?"finished":this.isHumanTurn()?"human":"engine",!0}catch{return!1}}}function h1(i){const e='700 62px "Inter Variable", sans-serif',t=document.fonts.load(e,"ABCDEFGH12345678");for(let n=0;n<4;n++){const s=document.createElement("canvas");s.width=2048,s.height=128;const r=s.getContext("2d"),o=r.createLinearGradient(0,0,0,128);for(const[u,h]of[[0,"#3b1b16"],[.11,"#aa6541"],[.42,"#79422a"],[.8,"#5d301e"],[1,"#371d17"]])o.addColorStop(u,h);r.fillStyle=o,r.fillRect(0,0,2048,128);for(let u=0;u<100;u++){r.strokeStyle=u%3?"#3a160d48":"#f4af6c33",r.lineWidth=.6+1.3*(u%5)/5,r.beginPath();for(let h=0;h<=2048;h+=4){const p=u*1.35+6*Math.sin(h*.006+n+u*.024)+2*Math.cos(h*.018+u*.07);r.lineTo(h,p)}r.stroke()}const a=new Eu(s);a.colorSpace=Sn,a.anisotropy=4;const c=()=>{r.font=e,r.textAlign="center",r.textBaseline="middle",r.fillStyle="#ffe2a2";const u=["ABCDEFGH","12345678","HGFEDCBA","87654321"][n];for(let h=0;h<8;h++)r.fillText(u[h],1024+(h-3.5)*2048/9.25,65);a.needsUpdate=!0};t.then(c,c);const l=new qt;l.setAttribute("position",new rt([-4.18,0,4.18,4.18,0,4.18,4.625,0,4.625,-4.625,0,4.625],3)),l.setAttribute("uv",new rt([.048,1,.952,1,1,0,0,0],2)),l.setIndex([0,2,1,0,3,2]),l.computeVertexNormals();const f=J(i,l,new gn({map:a,roughness:.55}),0,-.008);f.rotation.y=n*Math.PI/2;const d=J(i,ut([[-4.62,-.09],[4.62,-.09],[4.62,-.028],[4.57,0],[-4.57,0],[-4.62,-.028]],.04,.008),Ve(10049588));d.rotation.y=n*Math.PI/2,d.translateZ(4.62),d.position.y=-.018}}function u1(i,e,t){const n=(N,D=0)=>new gn({color:N,metalness:D,roughness:.48}),s=n(8406576),r=n(4728617),o=n(16760661,.28),a=n(5466494,.26),c=n(1186089),l=n(10039107),f=(N,D,H,K)=>{const X=new Rt;return X.position.set(D,H,K),N.add(X),X};function d(N,D,H,K,X,te){const q=new tt(D,H);return q.position.set(K,X,te),q.castShadow=q.receiveShadow=!0,N.add(q),q}const u=(N,D,H,K,X,te,q,$)=>d(N,new Zt(te,q,$),D,H,K,X),h=f(i,0,.37,0);u(h,r,0,-.14,0,4.9,.21,3.8),u(h,o,0,-.06,0,4.94,.035,3.84),u(h,s,0,-.02,0,4.98,.04,3.88),u(h,l,1,.008,.23,1.96,.016,3.28);for(const N of[.09,1.91])u(h,o,N,.019,.23,.028,.008,3.28);const p=f(h,-1.13,0,-.57);u(p,r,0,.36,0,1.94,.72,1.2),u(p,s,0,.37,.605,1.68,.46,.045),u(p,o,0,.7,0,2.06,.044,1.27),u(p,s,0,.77,0,2.1,.1,1.3);for(const N of[-.9,.9])u(p,o,N,.36,.61,.038,.64,.04);d(p,new kt(.2),o,0,.37,.66).scale.z=.45,e.position.set(-.34,.82,-.08),e.rotation.y=.48,p.add(e);const _=d(p,new qn(.24,.26,.09,12),r,.58,.865,.32);_.receiveShadow=!0;const m=f(p,-.1,1.115,.32);d(m,new on(.106),n(16772297),0,0,0),u(m,s,.33,0,0,.68,.078,.082),d(m,new qn(.14,.14,.41,10),r,.68,0,0);for(const N of[-.13,.13])d(m,new qn(.146,.146,.043,10),o,.68,N,0);const g=f(h,1,.016,.27);g.add(t);const x=f(t,0,.735,.155),y=new rn({color:16774362}),M=[-1,1].map(N=>(d(x,new bn(.081,12,8),y,.082*N,0,0),d(x,new bn(.038,8,6),c,.082*N,0,.064))),w=new Bo(16766618,3.2,3.5);w.position.set(-.38,1.56,1.45),g.add(w);const b=f(g,0,6.6,0);b.name="cage";for(const N of[-.75,.75]){for(const D of[-.75,.75]){u(b,a,N,.93,D,.087,1.86,.087);for(const H of[.12,1.76])u(b,o,N,H,D,.112,.12,.112)}for(const D of[.055,1.84])u(b,a,N,D,0,.11,.11,1.5),u(b,a,0,D,N,1.6,.11,.11);for(const D of[-.45,-.15,.15,.45])u(b,a,N,.93,D,.048,1.8,.048)}for(const N of[-.45,-.15,.15,.45])u(b,a,N,.93,-.75,.046,1.8,.046),u(b,a,N,1.84,0,.046,.054,1.5);const v=f(b,-.717,0,.81);v.name="gate";for(const N of[0,.28,.52,.92,1.17,1.43])u(v,a,N,.94,0,.046,1.65,.05);for(const N of[.15,1.74])u(v,a,.715,N,0,1.48,.078,.085);for(const N of[.32,1.53])d(v,new qn(.064,.064,.19,8),o,0,N,0);const S=f(b,.66,.82,.92);S.name="lock";const A=d(S,new Pn(.098,.028,6,14),a,0,.115,0);u(S,o,0,0,0,.33,.28,.14),u(S,c,0,-.015,.075,.04,.092,.012),d(S,new bn(.044,8,6),c,0,.026,.076);const R=Array.from({length:16},(N,D)=>d(g,new kt(.062),D%2?o:y,0,0,0)),L=et.smoothstep,U=(N,D,H)=>Math.sin(Math.PI*L(N,D,H));return N=>{m.rotation.z=.18+.88*L(N,.01,.15)-1.06*L(N,.15,.22)+.19*U(N,.22,.29),e.rotation.z=-.12*U(N,.14,.27);const D=et.clamp((N-.285)/.165,0,1),H=.148*U(N,.45,.515)+.042*U(N,.515,.55);b.visible=N>.285,b.position.y=6.6*(1-D*D)+H;const K=L(N,.54,.675),X=L(N,.675,.73);t.position.z=.345*K-.435*X+.09*L(N,.76,.84),t.position.y=.095*U(N,.22,.32)+.064*U(N,.56,.67)+.085*U(N,.685,.8),t.rotation.y=-.88+.9*L(N,.19,.33)+.22*U(N,.49,.59),t.rotation.x=-.19*U(N,.24,.45)+.18*U(N,.54,.68)-.28*U(N,.68,.8)+.24*L(N,.84,.96),t.rotation.z=.12*U(N,.45,.5)-.095*U(N,.5,.56),x.scale.y=1+.38*U(N,.28,.45)-.94*U(N,.435,.5)-.9*U(N,.705,.766)-.37*L(N,.86,.96),x.rotation.x=-t.rotation.x-.17;for(const te of M)te.position.y=.04*U(N,.24,.46)-.012*L(N,.8,.93),te.position.x=Math.sign(te.position.x)*.082+.032*U(N,.74,.92);v.rotation.y=-1.78*(1-L(N,.635,.72))-.085*U(N,.72,.765),S.visible=N>=.755,S.position.y=.82+.48*(1-L(N,.755,.825)),S.scale.setScalar(L(N,.755,.81)+.13*U(N,.81,.86)),A.position.y=.115+.1*(1-L(N,.82,.85)),S.rotation.z=.18*U(N,.85,.89)-.07*U(N,.89,.93),R.forEach((te,q)=>{const $=L(N,.45,.59),ee=q*Math.PI/8,Se=.78/Math.max(Math.abs(Math.cos(ee)),Math.abs(Math.sin(ee)))+.49*$;te.position.set(Math.cos(ee)*Se,.06+(.23+.09*(q%3))*Math.sin($*Math.PI),Math.sin(ee)*Se),te.scale.setScalar(Math.sin(Math.PI*$)),te.visible=$>0&&$<1})}}function Ih(i){const e=new Rt,t=new Rt;e.add(t);const n=1518416,s=3440081,r=16760907,o=15970432,a=1120293;function c(h,p,_,m,g,x){const y=new tt(p,new gn({color:_,flatShading:!0}));return y.position.set(m,g,x),y.castShadow=!0,h.add(y),y}function l(h,p,_,m,g,x,y,M){return c(h,new Zt(_,m,g),p,x,y,M)}c(t,new qn(.195,.17,.36,8),s,0,.49,0),c(t,new qn(.182,.18,.07,8),a,0,.36,0),l(t,r,.085,.05,.03,0,.36,.176),l(t,n,.052,.21,.03,0,.53,.18),c(t,new kt(.055),r,.103,.58,.161),c(t,new on(.218),o,0,.83,0),l(t,a,.355,.072,.062,0,.86,.161),l(t,a,.125,.027,.04,0,.764,.188),c(t,new qn(.247,.197,.133,10),n,0,1.027,0),l(t,n,.36,.038,.21,0,.957,.15),c(t,new kt(.053),r,0,1.03,.22);const f=c(t,new bn(.062,8,5),16777215,0,1.11,0),d=[-1,1].map(h=>{const p=new Rt,_=new Rt;return e.add(p),t.add(_),p.position.set(h*.09,.33,0),_.position.set(h*.2,.61,0),l(p,n,.124,.24,.14,0,-.119,0),l(p,a,.14,.095,.217,0,-.28,.032),l(_,s,.11,.235,.12,0,-.102,0),c(_,new on(.075),o,0,-.246,0),{leg:p,arm:_,side:h}});function u(h,p,_,m){t.position.y=.045*Math.abs(Math.sin(h))*p-.07*Math.sin(_*Math.PI),t.rotation.z=.065*Math.sin(h)*p,t.rotation.x=.16*p,f.material.emissive.setHex(i<0?2128639:16721221),f.material.emissiveIntensity=m*2,f.material.color.setHex(i<0?3308287:14891088);for(const{leg:g,arm:x,side:y}of d){const M=Math.sin(h)*y*p;g.rotation.x=M*.79;const w=y===-i?_:0;x.rotation.x=-M*.83*(1-w),x.rotation.z=y*(.14+w*1.52)}}return{root:e,pose:u,sign:i}}function Nh(i){const e=document.createElement("canvas"),t=e.width=4096,n=e.height=1024,s=e.getContext("2d"),r=s.createLinearGradient(0,0,0,380);r.addColorStop(0,i?"#192847":"#779bb4"),r.addColorStop(.33,i?"#805f87":"#ffb688"),r.addColorStop(.56,i?"#bd8b95":"#ffdfb4"),r.addColorStop(1,i?"#566487":"#adbdcb"),s.fillStyle=r,s.fillRect(0,0,t,n);function o(l,...f){s.beginPath(),s.moveTo(f[0],f[1]);for(let d=2;d<f.length;d+=2)s.lineTo(f[d],f[d+1]);s.closePath(),s.fillStyle=l,s.fill()}(i?[["#976e89","#635879"],["#645779","#38466b"],["#425777","#203755"],["#29425a","#132941"]]:[["#e3ac98","#a48692"],["#c28f83","#766f86"],["#848597","#465e76"],["#536f78","#2b495c"]]).forEach(([l,f],d)=>{const u=26-4*d,h=t/u,p=365+d*92;for(let m=-2;m<=u+1;m++){const g=(m+u)%u,x=(m+.18*Math.sin(g*4.8))*h,y=179+d*90+58*Math.sin(g*2.7+d)+29*Math.cos(g*5.7),M=x+h*(.46+.22*Math.cos(g*3.71));o(f,x-h*.72,p,M,y,x+h*1.65,p),o(l,x-h*.72,p,M,y,x+h*.25,y+65,x+h*.43,y+88,x-h*.12,p),o(l,M,y,x+h*.9,y+(p-y)*.4,x+h*.61,y+43),d<2&&y<210&&o(i?"#c5a4b8":"#ffe5cf",M,y,M+h*.22,y+(p-y)*.2,M+4,y+19,M-10,y+35,M-8,y+21,M-h*.32,y+(p-y)*.27)}const _=s.createLinearGradient(0,p-112,0,p);_.addColorStop(0,"transparent"),_.addColorStop(1,i?"#526188":"#b0c1c9"),s.fillStyle=_,s.fillRect(0,p-112,t,n)});for(let l=-1;l<=257;l++){const f=(l+256)%256,d=l*16,u=560+57*Math.sin(f*Math.PI/16)+28*Math.cos(f*Math.PI/8),h=35+65*Math.pow(Math.sin(f*2.12),4);for(let p=0;p<3;p++){const _=u-h+p*h*.23,m=h*(.1+.043*p);o(i?"#112638":"#223e4b",d,_,d-m,_+h*.58,d+m,_+h*.58)}s.fillRect(d-8,u-3,16,n)}const c=new Eu(e);return c.wrapS=To,c.colorSpace=Sn,c}const Uh={type:"change"},cc={type:"start"},td={type:"end"},uo=new Zl,Fh=new Jn,d1=Math.cos(70*et.DEG2RAD),Yt=new I,En=2*Math.PI,wt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ua=1e-6;class f1 extends z0{constructor(e,t=null){super(e,t),this.state=wt.NONE,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ui.ROTATE,MIDDLE:Ui.DOLLY,RIGHT:Ui.PAN},this.touches={ONE:bs.ROTATE,TWO:bs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new _i,this._lastTargetPosition=new I,this._quat=new _i().setFromUnitVectors(e.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Uo,this._sphericalDelta=new Uo,this._scale=1,this._panOffset=new I,this._rotateStart=new he,this._rotateEnd=new he,this._rotateDelta=new he,this._panStart=new he,this._panEnd=new he,this._panDelta=new he,this._dollyStart=new he,this._dollyEnd=new he,this._dollyDelta=new he,this._dollyDirection=new I,this._mouse=new he,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=m1.bind(this),this._onPointerDown=p1.bind(this),this._onPointerUp=g1.bind(this),this._onContextMenu=b1.bind(this),this._onMouseWheel=x1.bind(this),this._onKeyDown=M1.bind(this),this._onTouchStart=S1.bind(this),this._onTouchMove=y1.bind(this),this._onMouseDown=_1.bind(this),this._onMouseMove=v1.bind(this),this._interceptControlDown=E1.bind(this),this._interceptControlUp=w1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=wt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Uh),this.update(),this.state=wt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;Yt.copy(t).sub(this.target),Yt.applyQuaternion(this._quat),this._spherical.setFromVector3(Yt),this.autoRotate&&this.state===wt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=En:n>Math.PI&&(n-=En),s<-Math.PI?s+=En:s>Math.PI&&(s-=En),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Yt.setFromSpherical(this._spherical),Yt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Yt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Yt.length();o=this._clampDistance(a*this._scale);const c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){const a=new I(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;const l=new I(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Yt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(uo.origin.copy(this.object.position),uo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(uo.direction))<d1?this.object.lookAt(this.target):(Fh.setFromNormalAndCoplanarPoint(this.object.up,this.target),uo.intersectPlane(Fh,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ua||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ua||this._lastTargetPosition.distanceToSquared(this.target)>Ua?(this.dispatchEvent(Uh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?En/60*this.autoRotateSpeed*e:En/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Yt.setFromMatrixColumn(t,0),Yt.multiplyScalar(-e),this._panOffset.add(Yt)}_panUp(e,t){this.screenSpacePanning===!0?Yt.setFromMatrixColumn(t,1):(Yt.setFromMatrixColumn(t,0),Yt.crossVectors(this.object.up,Yt)),Yt.multiplyScalar(e),this._panOffset.add(Yt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Yt.copy(s).sub(this.target);let r=Yt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(En*this._rotateDelta.x/t.clientHeight),this._rotateUp(En*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(En*this._rotateDelta.x/t.clientHeight),this._rotateUp(En*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new he,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function p1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function m1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function g1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(td),this.state=wt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function _1(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ui.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=wt.DOLLY;break;case Ui.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=wt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=wt.ROTATE}break;case Ui.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=wt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=wt.PAN}break;default:this.state=wt.NONE}this.state!==wt.NONE&&this.dispatchEvent(cc)}function v1(i){switch(this.state){case wt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case wt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case wt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function x1(i){this.enabled===!1||this.enableZoom===!1||this.state!==wt.NONE||(i.preventDefault(),this.dispatchEvent(cc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(td))}function M1(i){this.enabled!==!1&&this._handleKeyDown(i)}function S1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case bs.ROTATE:if(this.enableRotate===!1){this.state=wt.NONE;break}this._handleTouchStartRotate(i),this.state=wt.TOUCH_ROTATE;break;case bs.PAN:if(this.enablePan===!1){this.state=wt.NONE;break}this._handleTouchStartPan(i),this.state=wt.TOUCH_PAN;break;default:this.state=wt.NONE}break;case 2:switch(this.touches.TWO){case bs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=wt.TOUCH_DOLLY_PAN;break;case bs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=wt.TOUCH_DOLLY_ROTATE;break;default:this.state=wt.NONE}break;default:this.state=wt.NONE}this.state!==wt.NONE&&this.dispatchEvent(cc)}function y1(i){switch(this._trackPointer(i),this.state){case wt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case wt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case wt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case wt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=wt.NONE}}function b1(i){this.enabled!==!1&&i.preventDefault()}function E1(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function w1(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Mt(i,e=0,t=0,n=0){const s=new Rt;return s.position.set(e,t,n),i.add(s),s}function ss(i,e=.42){return Array.from({length:2*i},(t,n)=>{const s=n*Math.PI/i,r=n%2?e:1;return[r*Math.sin(s),r*Math.cos(s)]})}function T1(i,e){const t=Mt(i,-.151,.321,.176);t.name="shield",t.rotation.set(-.12,-.56,.09);const n=Ve(e?14721354:11980799,.45),s=Ve(e?615775:4794726,.17),r=Ve(e?6698012:1905964),o=Ve(e?16773073:16752472,.23),a=[[-.153,.104],[-.067,.126],[0,.16],[.067,.126],[.153,.104],[.15,-.011],[.125,-.086],[.083,-.126],[0,-.183],[-.083,-.126],[-.125,-.086],[-.15,-.011]];J(t,ut(a,.036,.006),r),J(t,ut(a,.014,.006),n,0,0,.022),J(t,ut(a,.009,.002),s,0,0,.035).scale.set(.873,.877,1),J(t,ut(ss(4,.4),.09,.025),n,0,0,.045).scale.set(.071,.098,.067),J(t,new kt(.034),o,0,0,.054).scale.set(.84,1.3,.52);for(const c of[-1,1]){for(const[f,d]of[[.119,.081],[.087,-.073]])J(t,new on(.012),n,c*f,d,.043);const l=J(t,ut([[0,-.14],[.085,-.075],[0,-.112]],.004,.001),o,0,0,.042);l.scale.x=c}Gi(t,r,.017,[-.072,0,-.03],[0,0,-.09],[.072,0,-.03])}function A1(i,e){const t=Ve(e?9318957:13207096),n=Ve(e?12089123:10472925,.55),s=Ve(1513256),r=Mt(i,0,.42,.165);r.name="lanyard";for(const l of[-1,1])Gi(r,t,.009,[l*.154,.11,-.16],[l*.14,.06,-.045],[l*.077,-.02,.022],[0,-.074,.042]);const o=Mt(r,0,-.096,.051);o.name="whistle",o.rotation.x=.48;const a=J(o,zt([[0,-.055],[.042,-.055],[.046,-.044],[.046,.044],[.042,.055],[0,.055]],12),n);a.rotation.z=Math.PI/2;for(const l of[-1,1])J(o,new Pn(.031,.006,5,12),s,l*.057,0,0).rotation.y=Math.PI/2;const c=J(o,ut([[-.036,0],[.036,0],[.025,.095],[-.025,.095]],.033,.004),n,0,.022,0);c.rotation.x=-.72,J(o,new Zt(.046,.016,.026),s,0,.052,-.013).rotation.x=-.72,J(o,new Pn(.019,.006,5,10),n,0,0,.051)}function R1(i,e){const t=Mt(i),n=Ve(e?12013603:14653762,.36),s=Ve(16773075),r=Ve(10693158);for(const o of[-1,1]){const a=Mt(t,o*.223,.739,.04);a.rotation.y=o*Math.PI/2,J(a,xt([[-.027,.073,.059,0],[.053,.089,.092,.057],[.115,.071,.074,.142],[.187,.048,.045,.204],[.283,.017,.023,.228],[.353,0,0,.22]],9),s),J(a,xt([[-.044,.088,.08,0],[.017,.104,.116,.023],[.061,.091,.088,.064]],9),n);const c=J(t,ut([[0,0],[.105,.074],[.256,.036],[.205,-.002],[.231,-.053],[.103,.012]],.019,.005),r,-.18,.645,-.04);c.rotation.y=o*.78+Math.PI,c.position.z=o*.072}return J(t,zt([[.295,.616],[.312,.636],[.316,.68],[.306,.703]],20),r),J(t,new Pn(.072,.014,7,18),n,0,.356,.24),t}function Oh(i,e){const t=Ve(e?7550507:1840944),n=Ve(1446950),s=Ve(e?16365392:10406379,.35),r=[-1,1].map(o=>{const a=Mt(i);return J(a,xt([[.002,.049,.097,.032],[.019,.056,.104,.032],[.032,.053,.101,.031]],9),n),J(a,xt([[.029,.056,.103,.033],[.066,.054,.094,.035],[.089,.046,.048,0],[.17,.047,.05,0],[.202,.039,.037,0],[.21,0,0,0]],9),t),J(a,xt([[.103,.049,.052,0],[.114,.052,.054,0],[.122,.048,.052,0]],9),s),J(a,new kt(.025),s,0,.079,.062).scale.z=.58,{side:o,foot:a}});return(o,a,c,l,f,d,u=0)=>{for(const{side:h,foot:p}of r){const _=(l+(h>0?1:0))%2/2,m=_>.5?Math.sin((_-.5)*Math.PI*2):0,g=f*(_<.5?.5-2*_:et.smoothstep(_,.5,1)-.5);p.visible=o>.006,p.scale.setScalar(o),p.rotation.set(m*(.56-2.7*(_-.66)),d,.088*h*m,"YXZ"),p.position.set(a+o*(g*Math.sin(d)+h*.115*Math.cos(d)),u+.096*m*o,c+o*(g*Math.cos(d)-h*.115*Math.sin(d)))}return o*(.135+.047*Math.abs(Math.sin(l*Math.PI)))}}const C1={p:[.267,.45],r:[.346,.72],n:[.325,.33],b:[.311,.78],q:[.36,.91],k:[.38,.99]},Vo={p:.83,r:.916,n:1.199,b:1.289,q:1.324,k:1.479};function kh(i,e){const t=new Rt,n=e==="w";t.userData.color=e;const s=Ve(n?16772035:3425892),r=Ve(n?13272887:9289181,.38),o=Ve(n?7419928:1318972),a=Ve(n?1540727:12015955,.2),[c,l]=C1[i],f=[[0,0],[c*.91,0],[c,.04],[c,.093],[c*.86,.13],[c*.8,.151],[c*.76,.193],[c*.66,.206]],d=i==="r"?[[.21,.26],[.22,.55],[.29,.62],[.313,.69],[.313,.74],[.205,.74],[.205,.665],[0,.665]]:i==="n"?[[.214,.26],[.236,.29],[.21,l],[0,l]]:[[c*.54,.259],[c*.43,l*.71],[c*.48,l-.102],[c*.72,l-.044],[c*.74,l],[0,l]],u=i==="n"?Mt(t):t;i==="n"&&(u.name="plinth"),J(u,zt([...f,...d]),s),J(u,zt([[c*1.004,.05],[c*1.008,.076],[c,.082]]),r);const h=i==="r"?.306:c*.75;if(J(u,zt([[h*.93,l-.047],[h*1.03,l-.03],[h*1.03,l-.011],[h*.94,l+.002]]),r),i==="p")T1(t,n),J(t,xt([[.421,.106,.106,0],[.52,.194,.194,0],[.64,.211,.211,0],[.74,.167,.167,0],[.81,.086,.086,0],[.83,0,0,0]],14),s);else if(i==="r"){for(let p=0;p<6;p++){const _=new Rt;t.add(_),_.rotation.y=p*Math.PI/3,J(_,ut([[-.103,0],[.103,0],[.092,.147],[.07,.171],[-.07,.171],[-.092,.147]],.106,.01),s,0,.735,.251),J(_,ut([[-.025,0],[0,.035],[.025,0],[0,-.035]],.01,.003),r,0,.82,.318)}J(t,zt([[.209,.233],[.219,.284],[.218,.324]]),o)}else if(i==="n"){const p=Mt(t,0,.33,0);p.name="neck";const _=Mt(p,0,-.33,0);_.name="horse",J(_,xt([[.28,.21,.205,0],[.4,.205,.226,-.025],[.57,.157,.18,-.086],[.72,.126,.159,-.075],[.85,.137,.164,-.045],[.98,.12,.143,0],[1.047,.062,.105,0],[1.06,0,0,0]],12),s);const m=J(_,xt([[-.3,.105,.094,0],[-.263,.117,.11,0],[-.168,.097,.088,0],[.035,.152,.147,0],[.145,.144,.139,0],[.233,.086,.091,0],[.248,0,0,0]],12),s,0,.872,.13);m.rotation.x=-1.05;const g=J(m,xt([[-.412,0,0,.023],[-.406,.068,.052,.022],[-.378,.112,.094,.009],[-.336,.127,.106,0],[-.296,.115,.104,-.003],[-.256,.11,.1,0],[-.248,0,0,0]],14),Ve(n?14989452:5334409));g.name="muzzle";const x=J(_,ut([[.03,1.017],[-.103,1.075],[-.21,1],[-.187,.977],[-.292,.882],[-.247,.87],[-.343,.748],[-.297,.73],[-.378,.567],[-.331,.56],[-.35,.405],[-.236,.452],[-.18,.74]],.091),o);x.rotation.y=-Math.PI/2;for(const y of[-1,1]){J(_,xt([[.989,.061,.079,0],[1.076,.054,.072,-.009],[1.199,0,0,.037]],7),s,y*.088),Gi(_,r,.013,[y*.116,1.026,-.058],[y*.159,.86,.089],[y*.101,.725,.342]),J(_,new kt(.034),a,y*.157,.847,.098);const M=J(g,new bn(.024,9,7),o,y*.063,-.375,.081);M.rotation.set(.68,.4*y,.27*y),M.scale.set(.76,1.1,.29)}J(m,zt([[.116,-.246],[.116,-.207]],12),r)}else if(i==="b"){A1(t,n);const p=J(t,ut([[-.109,0],[-.182,.13],[-.139,.257],[-.012,.442],[.096,.311],[-.038,.141],[-.008,.113],[.128,.261],[.181,.14],[.109,0]],.174,.011),s,0,.766);p.rotation.y=.27,J(t,new kt(.054),r,0,1.235)}else if(i==="q"){J(t,xt([[l-.04,.222,.222,0],[1.04,.264,.264,0],[1.12,.154,.154,0],[1.18,0,0,0]],16,.09),s);for(let p=0;p<8;p++){const _=new Rt;t.add(_),_.rotation.y=p*Math.PI/4;const m=J(_,ut([[-.075,0],[.075,0],[.084,.15],[0,.305],[-.084,.15]],.038,.008),r,0,.908,.209);m.rotation.x=.37,J(_,new on(.041),a,0,1.2,.322)}J(t,new on(.094),r,0,1.23)}else J(t,xt([[.946,.22,.22,0],[1.057,.267,.267,0],[1.135,.19,.19,0],[1.183,.08,.08,0],[1.2,0,0,0]],16,.08),s),J(t,ut([[-.055,0],[.055,0],[.04,.13],[.15,.12],[.15,.214],[.04,.204],[.05,.306],[-.05,.306],[-.04,.204],[-.15,.214],[-.15,.12],[-.04,.13]],.083),r,0,1.163),J(t,new kt(.055),a,0,1.332,.058);return t.traverse(p=>{p instanceof tt&&(p.castShadow=!0)}),t.scale.setScalar(.92),t}function fo(i,e){return Math.atan2(-i,-e)}const nd={p:[.637,.186],n:[.927,.157],b:[.596,.148],q:[.714,.158],k:[.765,.164],r:[.51,.207]};function P1(i,e,t){const n=e==="n",s=Mt(i.getObjectByName("horse")??i);s.name="face";const[r,o]=nd[e];s.position.set(0,r,o);const a=new rn({color:1445665}),c=new rn({color:16775647}),l=new rn({color:13236991}),f=new rn({color:2520728}),d=i.userData.color==="b"?new rn({color:12110820}):a,u=[-1,1].map(y=>{const M=new Rt;s.add(M),M.position.x=y*(n?.122:.073),M.rotation.y=y*(n?1.06:.18),M.rotation.x=-.16,n&&M.scale.setScalar(.81);const w=J(M,new bn(.072,10,7),c);w.scale.z=.72;const b=J(M,new bn(.037,9,6),a,0,0,.043),v=J(M,ut([[-.052,.005],[-.025,.018],[.022,.017],[.052,.008],[.046,-.006],[-.01,0],[-.045,-.008]],.009,.002),d,0,.092,n?.035:.055),S=J(M,new Pn(.051,.011,7,16,Math.PI),d,0,0,.049);S.scale.set(1,.51,1);const A=J(b,new bn(.012,6,5),l,-.011,.012,.033),R=J(b,new Ps(.021,.032,14),f,0,0,.031),L=J(M,new bn(.012,6,5),l,y*.026,-.058,.031);return L.scale.set(1.37,.54,.67),{eye:w,iris:b,brow:v,lid:S,shine:A,color:R,tear:L,s:y}}),h=new Rt;s.add(h),h.position.set(0,n?-.253:-.094,n?.339:.037),n&&(h.rotation.x=.32);const p=J(h,new Pn(.051,.012,5,12,Math.PI),a),_=J(h,new Ps(.012,.036,10),a),m=J(h,new Io(.046,14),a),g=J(h,new Ps(.044,.051,14),new rn({color:13737090}),0,0,.002),x=J(h,new Io(.022,10),new rn({color:11818584}),0,-.021,.003);return x.scale.set(1.15,.42,1),s.traverse(y=>{y instanceof tt&&(y.castShadow=!1)}),(y,M)=>{const w=y+t*3.71,b=Math.pow(Math.max(0,Math.cos(w*1.72)),220),v=M==="check"||M==="shock",S=M==="happy"||M==="wink",A=M==="awe",R=A||v||M==="wonder"||M==="down";for(const{eye:L,iris:U,brow:N,lid:D,shine:H,color:K,tear:X,s:te}of u){const q=M==="sleep"||M==="brace"||M==="wink"&&te===1,$=A?1.19+.04*Math.sin(w*6):q?0:M==="wink"?1:Math.max(0,(R?1.22:S?.84:1)-b);D.visible=$<.24,D.rotation.z=M==="sleep"?Math.PI:M==="brace"?te*.31:0,L.visible=U.visible=!D.visible,L.scale.y=$,U.scale.y=$,U.position.x=A?-.01*te:n?-te*.018:.014*Math.sin(w*2.35),U.position.y=A?.039+.002*Math.sin(w*18):q?0:M==="down"?-.023:R?.022:0,H.visible=K.visible=X.visible=A,N.rotation.z=te*(A?-.32:v?-.47:M==="alert"||M==="brace"?.38:.05*Math.sin(w)),N.position.y=A?.119+.003*Math.cos(w*16):R?.115:q?.067:.093}p.visible=!R,p.rotation.z=M==="brace"||M==="sleep"?0:Math.PI,p.scale.y=S?.85:.29,_.visible=R&&!A,_.scale.setScalar(v?1:.64),m.visible=g.visible=x.visible=A,m.scale.set(1.37,.79+.09*Math.sin(w*7),1),g.scale.copy(m.scale),h.position.y=(n?-.253:-.094)-(A?.013:0)}}const Fa=et.smoothstep,Bh=Math.PI*2,di=.323,Ri=.308,zh=.27;function id(i,e){const t=i.getObjectByName("plinth"),n=i.getObjectByName("neck"),s=Mt(i,0,.32,0),r=Mt(s,0,-.32,0),o=Ve(e?16772035:3425892),a=Ve(e?7419928:1054771),c=Ve(e?13337405:10337766,.35),l=Ve(e?548958:7938866),f=Ve(2629689),d=J(r,xt([[-.49,0,0,0],[-.441,.14,.151,0],[-.347,.2,.208,0],[-.245,.19,.196,.013],[-.075,.174,.165,.027],[.09,.212,.211,.014],[.222,.211,.22,0],[.315,.153,.165,0],[.373,0,0,0]],12),o,0,.341,-.17);d.rotation.x=Math.PI/2;for(const _ of[-1,1]){const m=J(r,ut([[-.17,.102],[-.082,.15],[.153,.086],[.129,-.093],[.078,-.14],[-.112,-.135]],.016,.005),l,_*.18,.41,-.285);m.rotation.y=_*Math.PI/2,J(r,new kt(.052),c,_*.2,.36,-.271).scale.x=.36,Gi(r,c,.013,[_*.194,.474,-.133],[_*.204,.302,-.161],[_*.203,.285,-.39],[_*.198,.425,-.458])}J(r,xt([[.48,.166,.19,-.292],[.545,.154,.174,-.309],[.614,.112,.156,-.31],[.626,0,0,-.31]],10),a);const u=Mt(r,0,.425,-.558);J(u,xt([[0,0,0,0],[.025,.052,.059,.095],[.083,.076,.088,.183],[.146,.093,.092,.259],[.266,.072,.062,.328],[.319,.042,.049,.39],[.335,0,0,.491]],9,.13),a);for(const _ of[-1,1]){const m=J(u,xt([[.02,.024,.044,.089],[.093,.052,.072,.19],[.17,.048,.057,.304],[.229,.027,.049,.414],[.241,0,0,.505]],7),a,.047*_);m.rotation.z=.108*_}u.rotation.x=-2.83;const h=Array.from({length:4},(_,m)=>{const g=m<2,x=m%2?1:-1,y=Mt(r,x*.116,.326,g?.043:-.489),M=Mt(y,0,-di,0),w=Mt(M,0,-Ri,0);return J(y,xt([[-di-.016,.046,.048,0],[-.261,.055,.061,.003],[-.142,.075,.088,g?-.019:.018],[-.032,.094,.132,0],[.097,.071,.089,0],[.131,0,0,0]],8),o),J(M,xt([[-Ri-.01,.036,.044,0],[-.208,.037,.04,-.015],[-.08,.04,.05,-.015],[.01,.058,.068,0],[.051,0,0,0]],8),o),J(M,xt([[-.269,.042,.049,-.003],[-.238,.043,.049,-.009]],8),c),J(w,xt([[-.07,0,0,.024],[-.069,.059,.084,.024],[-.047,.06,.082,.026],[.008,.044,.052,0],[.02,0,0,0]],8),f),{hip:y,knee:M,ankle:w,front:g,phase:[0,.13,.56,.67][m]}});function p(_,m,g,x=.174){const y=Fa(_,0,1);t.scale.setScalar(Math.max(.001,1-Fa(_,.02,.78))),t.visible=_<.78,s.visible=_>.01,s.scale.setScalar(Math.max(.001,y));const M=Math.sin(m*Bh);n.rotation.x=y*(.118*M*(1-g)-.21*g),u.rotation.x=-3.13+.14*M+.319*g,u.rotation.z=.24*Math.sin(m*Bh-.3);const w=(.027+.027*M)*(1-g);for(const{hip:b,knee:v,ankle:S,front:A,phase:R}of h){const L=((m+R)%1+1)%1,U=.42,N=Math.max(0,(L-U)/(1-U)),D=x*(L<U?1-2*L/U:-1+2*Fa(N,0,1)),H=et.lerp(D,A?.25:-.244,g),K=(A?.16:.137)*Math.sin(Math.PI*N),X=.326+zh-.069+w-et.lerp(K,.204,g),te=Math.min(di+Ri-.001,Math.hypot(X,H)),q=A?1:-1,$=Math.atan2(H,X),ee=Math.acos(et.clamp((te*te+di*di-Ri*Ri)/(2*di*te),-1,1)),Se=Math.acos(et.clamp((te*te-di*di-Ri*Ri)/(2*di*Ri),-1,1));b.rotation.x=-$-q*ee,v.rotation.x=q*Se,S.rotation.x=-b.rotation.x-v.rotation.x+.41*(g+K)}return i.scale.y*y*(zh+w)}return{pose:p,dispose(){Ts(s),t.scale.setScalar(1),t.visible=!0,n.rotation.x=0}}}function Di(i,e,t){return i+Math.atan2(Math.sin(e-i),Math.cos(e-i))*t}const Ae=et.smoothstep,yn=et.lerp,lt=(i,e,t)=>et.clamp((i-e)/(t-e),0,1),Gt=(i,e,t)=>Math.sin(Math.PI*Ae(i,e,t)),Bn=i=>4*i*(1-i),$n=Math.PI*2;function vn(i){return new rn({color:i,toneMapped:!1,side:Tn})}function Eo(i,e,t){const n=new zi({uniforms:{tint:{value:new mt(e)},strength:{value:0}},transparent:!0,blending:Ga,depthWrite:!1,side:Tn,vertexShader:`varying vec2 v;
      void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;
      uniform vec3 tint;
      uniform float strength;
      void main(){
        float d=length(v);
        float a=pow(max(0.,1.-d),3.);
        gl_FragColor=vec4(tint,a*strength);
      }`}),s=J(i,new yr(t*2,t*2),n);return s.castShadow=s.receiveShadow=!1,{mesh:s,shine(r){s.visible=r>.002,n.uniforms.strength.value=r}}}function Er(i,e=16764498,t=14){const n=Mt(i),s=vn(e),r=vn(16774869),o=Array.from({length:t},(c,l)=>{const f=l%3===0?ut(ss(5,.51),.21,.025):new kt(1),d=J(n,f,l%3===1?r:s);d.castShadow=!1;const u=2.4*l;return{mesh:d,x:Math.cos(u),y:Math.sin(u),z:.4*Math.cos(l*13.4),speed:.45+.5*(l*17%11)/11}}),a=Eo(n,e,.85);return a.mesh.position.z=.06,(c,l,f,d,u=1)=>{n.position.set(l,f,d),n.visible=c>0&&c<1,n.scale.setScalar(u),a.shine(1-Ae(c,0,.49)),o.forEach(({mesh:h,x:p,y:_,z:m,speed:g},x)=>{const y=(.11+c*(2-c))*g,M=.072*(1-c)*Ae(c,0,.074);h.position.set(y*p,y*_-.41*c*c+y*.32,y*m),h.rotation.set(.34*c,c*1.1,x+c*3),x%3?h.scale.set(.36*M,M*(.7+1.3*(1-c)),M*.41):h.scale.setScalar(M)})}}function gi(i,e=10){const t=Mt(i),n=Ve(14005638),s=Ve(14994339),r=Array.from({length:e},(o,a)=>{const c=J(t,new Sr(1,0),a%2?n:s);return c.castShadow=!1,c});return(o,a,c,l=1)=>{t.visible=o>0&&o<1,t.position.set(a,.004,c),t.scale.setScalar(l),r.forEach((f,d)=>{const u=lt(o,d%4*.06,.82+d%3*.08),h=.16+(.37+.14*(d%3))*u*(2-u),p=Math.sin(u*Math.PI)*.084*(.75+d%3*.24);f.position.set(Math.cos(d*2.4)*h,p*.72+.11*u,Math.sin(d*2.4)*h),f.rotation.set(d,u,d-u),f.scale.set(1.3*p,p,p)})}}function sd(i,e){const t=Mt(i,0,.018,0),n=vn(e);n.transparent=!0,n.depthWrite=!1;for(let s=0;s<2;s++){const r=J(t,new Ps(.93-s*.17,1-s*.2,48),n);r.rotation.x=-Math.PI/2,r.castShadow=!1}return(s,r)=>{t.visible=s>0&&s<1,t.scale.setScalar(.14+r*s*(2-s)),n.opacity=.76*(1-s)}}function rd(i,e,t,n,s){const r=lt(e,0,.68),o=lt(e,.68,1),a=e*(1.28-.28*e),c=i.userData.type,l=Vo[c],f={p:.277,r:.356,b:.32,n:.45,q:.39,k:.39}[c];i.scale.multiplyScalar(1-Ae(e,.641,.99));const d=-Math.PI*(s*r+.5*o),u=.5*l*i.scale.x,h=u*Math.abs(Math.cos(d))+f*i.scale.x*Math.abs(Math.sin(d)),p=yn(u,f*i.scale.x,r)+n*Bn(r),_=Math.max(p,h)+n*.26*Bn(o);i.position.set(a*t+u*Math.sin(d),_-u*Math.cos(d),.11*a),i.rotation.set(0,yn(-.43,4.52,a),d,"ZXY"),i.visible=e<.99}function L1(i,e){const t=Mt(i),n=Ve(e?15310135:10381774,.44),s=Ve(e?9584147:2429753,.23),r=vn(e?16776417:15711487),o=vn(e?5636069:16733946),a=Ve(e?16773045:5773216,.18),c=Ve(e?16760411:2100807,.26);a.emissive.setHex(e?10386231:3737711),c.emissive.setHex(e?6437640:1638966);const l=[[0,0],[.117,.274],[.117,.98],[.164,1.067],[.119,1.185],[0,1.21]];for(const d of[-1,1]){const u=Mt(t);u.scale.x=d,J(u,ut(l,.047,.003),d>0?a:c),J(u,ut([[0,.04],[.108,.277],[.108,.984],[.128,1.018],[.129,.271]],.013,.002),r,0,0,.026),J(u,ut([[0,.189],[.039,.323],[.039,.823],[.074,.89],[.018,1],[0,.992]],.006,.002),s,0,0,.032);for(let h=0;h<3;h++){const p=J(u,ut([[.05,0],[.287,.05],[.542,.258],[.479,.081],[.276,-.051],[.1,-.108]],.065,.006),h===1?a:n,0,1.194-h*.057,.007+h*.008);p.scale.x=1-h*.178,p.rotation.z=-h*.147}}for(const d of[.46,.62,.78])J(t,ut([[0,-.061],[.022,0],[0,.061],[-.022,0]],.008,.001),r,0,d,.04);J(t,zt([[0,1.18],[.086,1.214],[.057,1.301],[.049,1.53],[.069,1.55],[0,1.58]],10),s);for(let d=0;d<4;d++)J(t,new Pn(.051,.012,6,12),n,0,1.323+d*.059).rotation.x=1.42;return J(t,new kt(.088),o,0,1.618).scale.y=1.32,J(t,ut(ss(4,.59),.28,.022),n,0,1.14,.033).scale.set(.191,.245,.238),J(t,new kt(.112),o,0,1.14,.113).scale.set(.81,1.39,.51),J(t,ut(ss(4,.185),.014,.002),r,.081,1.21,.17).scale.set(.05,.13,.06),t}function D1(i,e){const t=Mt(i),n=Ve(e?16764267:6890162,.26),s=vn(e?16775109:14263807),r=vn(e?16756290:9320703);for(const o of[.385,.514,.557,.801]){const a=J(t,new Pn(o,o===.514?.028:.008,5,64),o===.514?n:s);a.castShadow=!1}for(let o=0;o<16;o++){const a=Mt(t);a.rotation.z=o*$n/16;const c=J(a,ut([[0,.535],[-.054,.672],[0,.785],[.054,.672]],.015,.002),o%2?n:r);if(c.castShadow=!1,J(a,new kt(.038),s,0,.673,.018).scale.set(.54,1.45,.64),o%2===0){const f=J(a,ut([[0,.767],[.038,.84],[0,1.058],[-.038,.84]],.014,.002),n);f.castShadow=!1}}return t}function I1(i,e){const t=Mt(i),n=Ve(e?11874626:4527214,.06),s=Ve(e?16761182:13214719,.28),r=Ve(e?16773079:10381774,.12);for(const p of[n,s,r])p.side=Tn;const o=[0,.075,.137,.233,.43,.58,.74,.88,.92,.968,1],a=26,c=new Fi(new Float32Array(o.length*(a+1)*3),3);c.setUsage(rf);const l=[[],[],[]];for(let p=1;p<o.length;p++)for(let _=0;_<a;_++){const m=_+p*(a+1),g=_===0||_===a-1||p===2||p===9?1:p===1||p===10?2:0;l[g].push(m-a-1,m,m+1,m-a-1,m+1,m-a)}const f=new qt;f.setAttribute("position",c),f.setIndex(l.flat());let d=0;for(const[p,_]of l.entries())f.addGroup(d,_.length,p),d+=_.length;const u=new tt(f,[n,s,r]);return u.frustumCulled=!1,u.castShadow=!0,u.receiveShadow=!0,t.add(u),J(t,new kt(.052),s,0,.481,.21).scale.set(1,1.37,.65),J(t,new kt(.032),vn(e?4582853:15569407),0,.481,.242),(p,_,m)=>{if(t.visible=m>.01,!!t.visible){t.position.copy(p.position),t.rotation.copy(p.rotation),t.scale.copy(p.scale);for(let g=0;g<=a;g++){const x=g/a;for(const[y,M]of o.entries()){const w=M*m,b=yn(.39,1.117,w),v=b+x*($n-2*b),S=.029*Math.sin(7*$n*x+.45*Math.sin(_*8)),A=w*w*(.72+.21*Math.sin(_*17-4*w+5*x)),R=.186+.243*w+S*(.28+w);c.setXYZ(g+y*(a+1),Math.sin(v)*R-.23*A,.53-.693*w+A*.116+.042*Math.sin(3*$n*x-13*_)*w,R*Math.cos(v)-.301*A)}}c.needsUpdate=!0,f.computeVertexNormals()}}}function N1(i,e,t,n,s){const r=Vo[t.userData.type]*t.scale.y,o=L1(i,n),a=D1(i,n),c=I1(i,n),l=n?16761952:7805951,f=n?16774869:14061823,d=Er(i,f,29),u=sd(i,l),h=Eo(i,l,2.4),p=Eo(o,f,.87);p.mesh.position.set(0,1.14,.168);const _=Eo(i,f,2.5);_.mesh.position.set(0,.66,.3);const m=new Bo(l,0,4.2,1.6);i.add(m);const g=Mt(i,0,.012,0);g.rotation.x=-Math.PI/2;const x=vn(f),y=vn(l),M=vn(l);M.transparent=!0,M.depthWrite=!1;for(const S of[.44,.56,.59]){const A=J(g,new Pn(S,.008,5,44),x);A.castShadow=!1}for(let S=0;S<10;S++){const A=Mt(g);A.rotation.z=S*$n/10,J(A,ut([[0,.64],[.027,.728],[0,.84],[-.027,.728]],.008,.001),y).castShadow=!1}const w=Array.from({length:11},(S,A)=>{const R=2.4*A,L=A%3?.046:.164,U=J(i,ut([[-L,0],[L,0],[.071,4.4],[-.071,4.4]],.002,0),M,Math.cos(R)*.52,.012,-.2-Math.abs(Math.sin(R))*.32);return U.castShadow=!1,U}),b=Array.from({length:38},(S,A)=>{const R=J(i,A%4?new kt(.032):ut(ss(4,.25),.014,.001),A%3?x:y);return R.castShadow=!1,R});return{duration:3920,sample:.59,cues:[[.012,n?"choir":"abyss"],[.168,"beam"],[.306,"sigh"],[.435,"chime"],[.594,"draw"],[.637,"swing"],[.69,"thunder"],[.74,"clang"],[.844,"chime"]],pose(S){const A=Ae(S,0,.23)*(1-Ae(S,.704,.923)),R=Ae(S,.131,.276)*(1-Ae(S,.356,.526)),L=Ae(S,.36,.549)*(1-Ae(S,.745,.94)),U=lt(S,.613,.69),N=Ae(S,.04,.235)*(1-Ae(S,.758,.972)),D=Gt(S,.705,.806),H=lt(S,.705,1),K=Ae(S,.865,1),X=Gt(S,.36,.613);e.position.set(-1.04*(1-K),.29*A+.036*A*Math.sin(S*$n*3)+.135*Bn(K),0),e.rotation.set(-.122*A+.173*D,.39+.21*A,.085*A-.188*D),c(e,S,A),e.userData.mood=S<.18?"alert":S<.48?"brace":S<.77?"alert":S<.816?"wink":"happy",t.userData.mood=S<.09?"idle":S<.18?"wonder":S<.69?"awe":"brace";const te=Ae(S,.08,.28)*(1-Ae(S,.646,.69)),q=lt(S,.69,.742),$=2*(1.446-r)*.052/(.077*(r-.026)),ee=Ae(q,0,1)+$*q*(1-q)*(1-q);t.rotation.set(-.174*te,-.4+.41*te,.016*Math.sin(S*112)*te),t.position.set(0,.033*te,0),t.scale.multiplyScalar(1-ee),t.visible=S<.742,a.position.set(0,2.216+.12*X,-.24),a.rotation.set(-.36+.19*L,0,.46*S+1.06*U),a.scale.setScalar(Ae(S,.297,.475)*(1-Ae(S,.698,.844))),o.position.set(0,yn(1.446+.213*X,r,U*U)-(r-.026)*ee,-.009),o.rotation.y=.18-.57*X+.23*U,o.scale.setScalar(Ae(S,.387,.553)*(1-Ae(S,.797,.91))),o.visible=S>.387&&S<.91,g.rotation.z=S*1.65,g.scale.setScalar(N+.26*D),h.mesh.position.set(0,2.11,-.39),h.shine(L*.96),_.shine(D),p.shine(L),m.position.set(-.13,1.52+.58*L-.63*D,.39),m.intensity=N*(n?1.06:1.88)+D*4,M.opacity=(.062+.15*D)*N,w.forEach((Le,j)=>{Le.rotation.z=.074*Math.sin(j+S*2)*(1-U)}),b.forEach((Le,j)=>{const me=(S*.83+j*.67)%1,Pe=j*2.39+S*2.38,Ne=.37+.069*(j%7)+H*1.64;Le.position.set(Math.sin(Pe)*Ne,yn(me*2.35,.2+H*(2.5+1.2*Math.sin(j)),Ae(S,.703,.8)),Math.cos(Pe)*Ne),Le.rotation.set(S*2+j,0,S*3+j);const ge=N*(.35+.66*Math.sin(Math.PI*me))*(j%4?1:.061);Le.scale.set(ge,ge*(1.7+H),ge)}),d(lt(S,.703,.9),0,.46,.16,1.65),u(lt(S,.708,.91),1.84);const Se=.049*Math.sin(H*51)*D;return{x:yn(-.48+.274*L+.47*K,0,R),y:yn(.746+.808*L,s+.137,R)+Se,width:yn(2.62+.77*L,1.26,R),height:yn(2.06+1.79*L,1.14,R),pan:-.19+.23*te+.28*L+.14*H,tilt:.268-.299*R-.15*L+.08*H}}}}function od(i,e,t){const n=Mt(i),s=Mt(n),r=Mt(n),o=Mt(n);n.name="arm",s.name="shoulder",r.name="elbow",o.name="hand";const a=t?.289:.225,c=t?.312:.232,l=t?1:.81,f=Ve(e?t?11021632:1398353:t?5384578:6431552),d=Ve(e?t?7345702:737599:t?3611485:4724013),u=Ve(e||t?16364624:12770559,.36),h=Ve(e?16773075:12900079),p=Ve(e?758910:10514905,.25);J(s,xt([[-.073,0,0,0],[-.05,.081,.081,0],[.027,.118,.118,0],[.09,.105,.105,0],[.13,.089,.089,0],[.142,.072,.072,0]],16,.135),f).scale.setScalar(l);const m=(v,S,A)=>{J(v,zt([[A-.007,S-.011],[A,S-.006],[A,S+.006],[A-.006,S+.01]],12),u)};m(s,.12*l,.098*l),J(s,zt([[.091*l,.085*l],[.076*l,a*.69],[.068*l,a]],12),d),J(r,new bn(.078*l,12,8),d),J(r,zt([[.07*l,0],[.087*l,.05],[.076*l,c*.67],[.057*l,c]],12),f),J(r,zt([[.075*l,c-.145*l],[.099*l,c-.134*l],[.091*l,c-.053*l],[.072*l,c-.025*l],[.058*l,c]],12),d);for(const[v,S]of[[.13,.102],[.05,.093]])m(r,c-v*l,S*l);t&&J(r,new kt(.035),p,0,c-.09,.093),J(r,new bn(.062*l,10,7),h,0,c);const g=new I,x=new I,y=new I(0,1,0),M=new I,w=new I;function b(v,S){if(n.visible=S>.001,!n.visible)return;w.set(.081,t?.562:.361,t?.114:.09).multiply(v.scale).applyQuaternion(v.quaternion).add(v.position),n.position.lerpVectors(v.position,w,S),n.position.y=w.y,n.scale.setScalar(S),g.subVectors(o.position,w);const A=et.clamp(g.length(),.094,a+c-.003);g.normalize(),o.position.copy(g).multiplyScalar(A);const R=(A*A+a*a-c*c)/(2*A),L=Math.sqrt(Math.max(0,a*a-R*R));x.set(-.26,-1,.62),x.addScaledVector(g,-x.dot(g)).normalize(),r.position.copy(g).multiplyScalar(R).addScaledVector(x,L),s.quaternion.setFromUnitVectors(y,M.copy(r.position).normalize()),r.quaternion.setFromUnitVectors(y,M.subVectors(o.position,r.position).normalize())}return{hand:o,silk:h,reach:b}}function U1(i,e){J(i,xt([[-.05,0,0,0],[-.022,.069,.056,0],[.043,.114,.068,0],[.105,.147,.069,0],[.156,.146,.058,0],[.19,.12,.038,0],[.2,0,0,0]],14),e);const t=[.179,.205,.191,.15].map((s,r)=>{const o=Mt(i,(r-1.5)*.069,.145,0),a=r===3?.035:.038,c=J(o,xt([[-.035,a*.7,a*.78,0],[.018,a*1.07,a*1.12,0],[s*.52,a,a,.009],[s*.78,a*.94,a*.95,.019],[s-.012,a*.76,a*.81,.026],[s+.003,a*.48,a*.49,.03],[s+.007,0,0,.03]],10),e);return c.scale.z=1.025,o}),n=Mt(i,-.093,.055,.016);return J(n,xt([[-.038,.021,.022,0],[.022,.057,.058,.007],[.079,.042,.046,.017],[.121,.038,.038,.033],[.14,.026,.026,.044],[.149,0,0,.049]],10),e),s=>{t.forEach((r,o)=>{r.rotation.z=(1.5-o)*.134*(1-s),r.rotation.x=.021+(.84+o*.178)*s}),n.rotation.z=1.055-.48*s,n.rotation.x=.24+.69*s}}function F1(i,e){const t=J(i,xt([[-.104,0,0,0],[-.087,.059,.055,0],[-.057,.079,.075,0],[.049,.079,.074,0],[.085,.06,.053,0],[.096,0,0,0]],12),e,-.046);t.rotation.z=.074;for(let s=0;s<4;s++){const r=J(i,xt([[-.065,0,0,0],[-.052,.022,.025,0],[-.011,.025,.033,.005],[.026,.025,.03,0],[.054,.024,.024,-.027],[.069,.017,.02,-.054],[.071,0,0,-.074]],9),e,.009,.067-s*.044,.057);r.rotation.z=-Math.PI*.5+.053,r.scale.y=1-s*.045}const n=J(i,xt([[-.036,0,0,0],[.007,.036,.032,0],[.07,.032,.035,.01],[.104,.028,.026,.007],[.119,0,0,.004]],10),e,-.079,.066,.059);n.rotation.z=-1.98}function O1({stage:i,actor:e,target:t,white:n}){const s=e.getObjectByName("shield"),r=s.position.clone(),o=s.rotation.clone(),{hand:a,silk:c,reach:l}=od(i,n,!1);F1(a,c);const f=Ve(n?10372636:4400711),d=Ve(n?16760403:11059950,.3),u=Ve(n?6300947:1972275);J(a,zt([[0,-.139],[.053,-.122],[.047,-.075],[.04,.094],[.088,.416],[.104,.539],[.097,.589],[.054,.63],[0,.636]],10),f);for(const[x,y]of[[-.102,.051],[.087,.047],[.471,.102],[.565,.107]])J(a,zt([[y-.007,x-.021],[y,x-.012],[y,x+.01],[y-.006,x+.016]],10),x>.44?d:u);const h=J(a,ut(ss(4,.25),.01,.003),vn(16770723),0,.511,.11),p=Er(i),_=gi(i),m=gi(i,6),g=Vo[t.userData.type]*t.scale.y;return{duration:2220,sample:.394,cues:[[.077,"step"],[.139,"clang"],[.293,"draw"],[.44,"swing"],[.529,"bonk"],[.644,"pop"],[.836,"step"],[.875,"step"],[.996,"step"]],pose(x){const y=Ae(x,0,.147)*(1-Ae(x,.218,.36)),M=Ae(x,.217,.364)*(1-Ae(x,.411,.528)),w=Ae(x,.403,.549),b=Gt(x,.544,.694),v=Ae(x,.406,.536)*(1-Ae(x,.571,.736)),S=Ae(x,.748,1),A=2*lt(x,.748,1),R=Ae(x,.183,.309)*(1-Ae(x,.667,.772)),L=lt(x,.637,.929),U=Ae(x,.528,.582)*(1-Ae(x,.604,.662)),N=Bn(lt(x,.372,.644))*Math.max(.126,(g-.824)*.78+.126);e.position.set((-1.02-.071*M+.102*v)*(1-S),N+.022*y+.117*Math.abs(Math.sin(A*Math.PI)),0),e.rotation.set(-.072*M,.41-.312*y+.101*v,.063*M-.065*v+.047*b),e.userData.mood=x<.157?"brace":x<.53?"alert":x<.667?"shock":"happy",s.position.copy(r);const D=i.scale.x,H=D<0?Ae(x,.027,.154)*(1-Ae(x,.753,.939)):0;s.position.x=yn(r.x,-r.x,H)+D*(.097*y-.046*R),s.position.y+=.151*y,s.position.z+=.118*y+.07*R,s.rotation.set(o.x+.21*y,o.y*(1-2*H)+D*.56*y,o.z*(1-2*H)+D*(-.174*y+.102*b));const K=Ae(x,.205,.367)*(1-Ae(x,.626,.747)),X=e.position.y+.301+.302*K;a.position.set(yn(e.position.x+.37+.064*K-.089*M,-.502,v),yn(X,g-.092,v)-.196*U+.063*b,.182-.108*v),a.rotation.set(-.051*M,.049,.786*M-.923*w-.404+.781*Ae(x,.557,.717)),l(e,R),h.scale.setScalar(.061*Gt(x,.278,.44)),t.userData.mood=x<.176?"idle":x<.469?"awe":x<.64?"brace":"shock",t.scale.y*=1-.646*U,t.scale.x*=1+.34*U,t.rotation.x=-.14*Gt(x,.214,.505),x>=.637&&rd(t,L,1.246,.795,1.5),p(lt(x,.529,.711),-.087,g,.18,.81),_(lt(x,.545,.748),0,0,.8),m(lt(x,.834,.955),1.02,0,.437);const te=Ae(x,.557,.77)*(1-Ae(x,.821,.985));return{x:-.5+.38*te+.5*S,y:.668+.136*M+.296*te+.261*N-.034*Gt(x,.537,.58),width:2.38+1.07*te,height:1.868+.79*te+.268*N,pan:.122-.246*w,tilt:.216+.081*b}},dispose(){s.position.copy(r),s.rotation.copy(o)}}}function k1({stage:i,actor:e,target:t,white:n,face:s}){const{hand:r,silk:o,reach:a}=od(i,n,!0),c=U1(r,o),l=Er(i,16759630,18),f=Mt(i),d=vn(16765532);for(let h=0;h<5;h++){const p=$n*h/5;J(f,ut(ss(5),.09,.009),d,.288*Math.cos(p),.046*Math.sin(2*p),.288*Math.sin(p)).scale.setScalar(.066)}const u=Vo[t.userData.type]*t.scale.y+.091;return{duration:2810,sample:.348,cues:[[.107,"draw"],[.297,"check"],[.438,"swing"],[.504,"slap"],[.607,"chime"],[.728,"fall"],[.99,"step"]],pose(h){const p=Ae(h,.03,.184),_=Gt(h,.202,.481),m=Ae(h,.441,.52),g=p*(1-Ae(h,.728,.828)),x=lt(h,.504,.769),y=lt(h,.756,.905),M=Ae(h,.804,1),w=Ae(h,.396,.506)*(1-Ae(h,.534,.692)),b=Gt(h,.5,.572);e.position.set((-1.026-.058*_+.168*w)*(1-M),.127*Bn(M),0),e.rotation.set(-.09*Gt(h,0,.3),.31+.405*w-.18*_,.072*_-.126*w),e.userData.mood=h<.539?"alert":h<.606?"wink":"happy";const v=Ae(h,.528,.707),S=Gt(h,.502,.626),A=Ae(h,.439,.522)*(1-v),R=.394+.091*p+.185*_-.138*v;r.position.set(yn(e.position.x+.437+.063*p-.013*_-.09*v,-.161,A)-.056*S,yn(R,s-.122,w)-.038*S,.221+.138*_+.087*Math.sin(m*Math.PI)-.068*w+.101*S),r.rotation.set(.063+.042*S,-.18+1.66*m-1.25*v,-.121+.256*_-.244*m-.262*S-.223*v,"ZXY"),c(.72*(1-p)+.131*_+.146*S+.396*v),a(e,g),t.userData.mood=h<.168?"idle":h<.489?"awe":h<.547?"brace":"shock",t.rotation.x=-.146*Gt(h,.124,.508),t.rotation.z=-.233*b+.123*Math.sin(28*x)*Math.sin(Math.PI*x),t.rotation.y=-.431+$n*3*x*(2-x)+$n*y,t.position.set(.265*Ae(h,.494,.553)+.805*y,.249*Bn(x)+.19*Bn(y),0),t.scale.multiplyScalar(1-Ae(y,0,1)),t.visible=y<1,f.position.copy(t.position),f.position.y+=u,f.rotation.y=x*$n,f.scale.setScalar(Ae(h,.538,.609)*(1-Ae(h,.762,.841))),l(lt(h,.504,.644),-.05,s,.194,.83);const L=Ae(h,.47,.628)*(1-Ae(h,.828,.973));return{x:-.494+.286*Ae(h,.436,.671)+.208*M,y:.705+.128*L-.029*b,width:2.387+.551*L,height:1.936+.34*L,pan:-.082+.223*p-.24*m,tilt:.166+.145*x}}}}function B1({stage:i,actor:e,target:t,white:n}){const s=e.getObjectByName("lanyard"),r=e.getObjectByName("whistle"),o=vn(16764484),a=vn(16775629),c=[0,1,2,3].map(h=>{const p=J(i,new Pn(.144,.012,6,16,1.94),h%2?a:o);return p.rotation.z=-.97,p.castShadow=!1,p}),l=gi(i),f=gi(i),d=Oh(i,n),u=Oh(i,!n);return{duration:2930,sample:.287,cues:[[.138,"cuffs"],[.211,"referee"],[.34,"referee"],[.47,"pop"],[.54,"step"],[.588,"step"],[.65,"step"],[.72,"step"],[.788,"step"],[.852,"step"],[.976,"step"]],pose(h){const p=Ae(h,.02,.187)*(1-Ae(h,.398,.531)),_=Gt(h,.21,.31)+Gt(h,.339,.451),m=lt(h,.487,.884),g=lt(h,.456,.984),x=g*4,y=m*m*2.1,M=Bn(lt(h,.329,.487)),w=Ae(h,.408,.483)*(1-Ae(h,.901,.993)),b=-1.041*(1-g)+.039*_,v=d(w,b,0,x,.263,1.39);e.position.set(b,v+.021*_,0),e.rotation.set(-.084*p+.185*_,.449+.155*_+.277*g,-.062*Math.sin(x*Math.PI)),e.userData.mood=h<.199?"alert":h<.414?"brace":h<.779?"alert":h<.848?"wink":"happy",s.position.set(0,.42+.153*p,.165+.072*p),s.rotation.z=.087*Math.sin(x*Math.PI),r.rotation.x=.48-.997*p,r.scale.setScalar(1+.377*p),t.userData.mood=h<.18?"idle":h<.368?"shock":h<.48?"awe":"check";const S=1-Ae(m,.718,1),A=u(Ae(h,.425,.488)*S,y-.062*M,0,m*7,.6*m,1.55,.316*M);t.position.set(y-.062*M,.316*M+A,0),t.rotation.set(-.163*M,-.419+2.104*Ae(h,.396,.532)-1.748*Gt(h,.561,.726),.144*M-.198*Ae(m,0,.297)+.075*Math.sin(m*Math.PI*7)),t.scale.multiplyScalar(S),t.visible=m<1,c.forEach((L,U)=>{const N=.205+Math.floor(U/2)*.128+U%2*.038,D=lt(h,N,N+.153);L.position.set(-.766+.488*D,.477+.056*D,.219),L.scale.setScalar(.12+1.17*Math.sin(D*Math.PI)),L.visible=D>0&&D<1}),l(lt(h,.476,.659),0,0,.596),f(lt(h,.669,.864),.51,.01,.546);const R=Ae(h,.527,.816)*(1-Ae(h,.819,1));return{x:-.518+.52*g+.667*R,y:.654-.043*p+.063*M+.076*w,width:2.443+.52*R,height:1.891+.268*M,pan:.138-.257*g,tilt:.185+.11*g}},dispose(){s.position.set(0,.42,.165),s.rotation.z=0,r.rotation.x=.48,r.scale.setScalar(1)}}}function z1({stage:i,actor:e,target:t,white:n,face:s}){const r=R1(i,n),o=gi(i),a=Er(i),c=gi(i),l=gi(i,7),f=Array.from({length:10},()=>{const d=vn(16773081);d.transparent=!0,d.depthWrite=!1;const u=J(i,new Sr(.052,0),d);return u.castShadow=!1,{mesh:u,smoke:d}});return{duration:2490,sample:.373,cues:[[.048,"clang"],[.16,"step"],[.219,"snort"],[.26,"step"],[.364,"step"],[.435,"swing"],[.523,"slam"],[.55,"bonk"],[.808,"step"],[.926,"step"]],pose(d){const u=Ae(d,0,.147)*(1-Ae(d,.719,.901)),h=Ae(d,.038,.238)*(1-Ae(d,.4,.52)),p=lt(d,.373,.532),_=p*p,m=Gt(d,.521,.69),g=lt(d,.523,.943),x=lt(d,.55,.92),y=Gt(d,.105,.161)+Gt(d,.206,.26)+Gt(d,.304,.368),M=-1.047-.262*h+.554*_+.493*Ae(x,0,1);e.position.set(M,.054*y+.128*m,0),e.rotation.set(0,.48+.64*h+.628*Gt(d,.372,.61),-.083*h-.136*_+.226*m+.136*x),e.userData.mood=d<.508?"alert":d<.599?"brace":"happy",r.position.copy(e.position),r.position.y+=.001,r.rotation.copy(e.rotation),r.scale.setScalar(.92*u),f.forEach(({mesh:b,smoke:v},S)=>{const A=lt(d,.219+S%5*.021,.39+S%5*.021);b.position.set(M+.221+.372*A,.311-.093*Bn(A)+.113*A*A,(S<5?-1:1)*(.043+.287*A)),v.opacity=.69*(1-A),b.scale.setScalar(.2+1.35*A),b.visible=A>0&&A<1}),t.userData.mood=d<.103?"idle":d<.376?"awe":d<.545?"brace":"shock",t.rotation.x=-.136*h,d>=.523&&rd(t,g,1.87,.939,2.5),o(lt(d,.336,.596),-1.43,0,.918),a(lt(d,.519,.724),-.124,Math.max(.572,s),.19),c(lt(d,.619,.957),-.444,-.049,.81),l(lt(d,.808,.954),1.54,.06,.65);const w=Ae(d,.455,.707)*(1-Ae(d,.817,1));return{x:-.52-.101*h+1.133*Ae(d,.431,.744)-.613*Ae(d,.814,1),y:.669-.109*h+.38*Bn(g)+.046*m,width:2.578+1.176*w,height:1.873+1.16*Bn(g),pan:.183-.182*_-.063*g,tilt:.131+.142*g}}}}function G1({stage:i,actor:e,target:t,white:n}){const s=id(e,n),r=gi(i),o=gi(i),a=Er(i),c=sd(i,n?16767892:10338303);return{duration:2860,sample:.522,cues:[[.064,"step"],[.208,"hoof"],[.303,"hoof"],[.389,"hoof"],[.444,"swing"],[.648,"slam"],[.717,"hoof"],[.792,"hoof"],[.903,"chime"]],pose(l){const f=Ae(l,.016,.196)*(1-Ae(l,.78,.953)),d=lt(l,.167,.432),u=lt(l,.432,.658),h=Bn(u),p=d*2.06+u*.43+lt(l,.658,.862)*1.33,_=lt(l,.66,.934),m=Gt(l,.654,.715),g=lt(l,.188,.95),x=Gt(l,.042,.254),y=-2.095+.84*d+.983*u+.272*Ae(_,0,1),M=s.pose(f,p,h,yn(.106,.06,u));e.position.set(y,M+1.234*h+.079*x-.027*m,0),e.rotation.set(0,.644+.683*f+.157*d-.692*_,.218*x+.202*Math.sin(u*$n)-.087*m),e.userData.mood=l<.629?"alert":l<.71?"brace":"happy",t.userData.mood=l<.16?"idle":l<.349?"shock":l<.548?"awe":"brace",t.rotation.x=-.158*Gt(l,.262,.57);const w=Ae(l,.606,.656);return t.scale.y*=1-.94*w,t.scale.x*=1+.33*w,t.visible=l<.658,r(lt(l,.363,.586),-1.416,-.074,.796),o(lt(l,.646,.903),-.132,0,1.23),a(lt(l,.638,.806),0,.167,.167),c(lt(l,.65,.847),1.054),{x:-1.336+1.129*Ae(l,.213,.682)+.207*_,y:.791+.527*h-.07*m,width:4.209-1.653*g,height:2.095+1.168*h,pan:.061+.242*d-.337*_,tilt:.21-.127*h+.113*m}},dispose:s.dispose}}function H1(i,e,t,n,s,r=1){const o=e.scale.x,a=t.scale.x,c=nd[t.userData.type][0]*a,l={actor:e,target:t,stage:n,white:s,face:c},f=i==="judgement"?N1(n,e,t,s,c):{shield:O1,whistle:B1,charge:z1,gallop:G1,slap:k1}[i](l);return n.scale.x=r,{...f,pose(d){e.scale.setScalar(o),t.scale.setScalar(a),e.rotation.set(0,.478,0,"ZXY"),t.rotation.set(0,-.431,0,"ZXY"),t.position.set(0,0,0),t.visible=!0;const u=f.pose(d);for(const h of[e,t])h.position.x*=r,h.rotation.y*=r,h.rotation.z*=r;return u.x*=r,u.pan*=r,u}}}const V1=new I(0,1,0);function Oa(i){const e=new I(0,0,1).applyQuaternion(i.quaternion);return Math.atan2(e.x,e.z)}function Gh(i,e,t,n,s,r,o,a){const c=t.parent,l=Mt(r);l.position.copy(n.position).setY(.11);const d=l.position.clone().sub(t.position).setY(0).normalize().clone().cross(V1),u=o.position.clone().sub(l.position).setY(0).normalize(),h=d.dot(u)<0?-1:1;d.multiplyScalar(h),l.rotation.y=Math.atan2(d.x,d.z);const p=Mt(l);l.updateWorldMatrix(!0,!1);const _=[];for(const $ of s){if($===t||$===n)continue;const ee=l.worldToLocal($.position.clone()),Se=ee.x*h,Le=Se>(i==="gallop"?-2.91:-1.85)&&Se<2.45&&ee.z>-.48&&ee.z<3.31;(Le||ee.length()<3.54)&&_.push({model:$,inside:Le,mood:$.userData.mood,y:$.position.y,yaw:$.rotation.y,look:Math.atan2(l.position.x-$.position.x,l.position.z-$.position.z),delay:(Math.abs(Se)*.025+Math.abs(ee.z)*.015)%.13})}l.attach(t),l.attach(n);const m=Oa(t),g=Oa(n),x=t.position.clone(),y=n.position.clone(),M=H1(i,t,n,p,e,h),w=new I,b=new I,v=$=>{w.set($.x,$.y,0).applyQuaternion(l.quaternion).add(l.position);const Se=Math.max($.height,$.width/o.aspect)/(2*Math.tan(o.fov*Math.PI/360));return b.set($.pan,$.tilt,1).setLength(Se).applyQuaternion(l.quaternion),{center:w,arm:b}},S=new Bo(e?16767916:12768767,0,4.6,1.8);S.position.set(-.6*h,1.65,1.66),l.add(S);function A($){S.intensity=.68*$;for(const{model:ee,y:Se,mood:Le,inside:j,look:me,yaw:Pe}of _)j&&(ee.position.y=Se-1.6*$,ee.visible=$<.999),ee.rotation.y=Di(Pe,me,$),ee.userData.mood=$>.5?"alert":Le}const R=v(M.pose(0)),L=t.position.clone(),U=t.rotation.y,N=n.rotation.y,D=L.distanceTo(x);function H($){const ee=Ae($,0,.98);A(Ae($,.15,.87)),t.position.lerpVectors(x,L,ee),t.position.y+=Math.min(.29,D*.16)*Math.abs(Math.sin(ee*Math.PI)),t.rotation.y=Di(m,U,ee),n.position.lerpVectors(y,new I,ee),n.rotation.y=Di(g,N,ee)}H(0);function K($){const ee=M.pose($),Se={shield:.535,whistle:.24,charge:.523,gallop:.651,slap:.504,judgement:.711}[i];for(const{model:me,delay:Pe,inside:Ne}of _){if(Ne)continue;const ge=$-Pe,Be=i==="judgement"||i==="gallop";me.userData.mood=ge>Se+.205?"wink":ge>Se?"shock":Be&&ge>.207?"awe":ge>.09?"alert":"idle"}const{center:Le,arm:j}=v(ee);return o.position.copy(Le).add(j),o.lookAt(Le),{center:Le,arm:j}}let X=!1;function te(){X||(X=!0,M.dispose?.(),c.attach(t),n.removeFromParent(),Ts(l))}function q(){te(),A(0)}return{act:M,start:R,enter:H,pose:K,detach:te,finish:q,heading:()=>Oa(t),returnView($){a||A(1-Ae($,.18,.84))}}}const _r="abcdefgh";function Ys(i){const e=_r.indexOf(i[0]??""),t=Number(i[1]);if(e<0||t<1||t>8)throw new Error(`Некоректне поле: ${i}`);return{x:e-3.5,z:4.5-t}}function W1(i,e){const t=Math.floor(i+4),n=8-Math.floor(e+4);return t<0||t>7||n<1||n>8?null:`${_r[t]}${n}`}function ka(i){const e=_r.indexOf(i[0]??""),t=Number(i[1]);return(e+t)%2===0}const Ji={light:13084539,dark:5402216,frame:4796457,brass:13473361,sky:8887980};class X1{constructor(e,t){this.mount=e,this.audio=t,this.renderer=new Nv({antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,innerWidth<700?1.5:2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Yh,this.renderer.outputColorSpace=Sn,this.renderer.toneMapping=kl,this.renderer.toneMappingExposure=1.05,this.renderer.domElement.id="chess-canvas",this.renderer.domElement.tabIndex=0,this.renderer.domElement.setAttribute("aria-label",O("3D chessboard. Select a piece, then a destination square.")),e.append(this.renderer.domElement),this.controls=new f1(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.enablePan=!1,this.controls.minDistance=9,this.controls.maxDistance=60,this.controls.minPolarAngle=.35,this.controls.maxPolarAngle=1.28,this.controls.mouseButtons.LEFT=Ui.PAN,this.controls.mouseButtons.RIGHT=Ui.ROTATE,this.camera.position.set(7.7,9.5,10.4),this.controls.target.set(0,.25,0),this.scene.add(this.root,this.decor,this.effects),this.createEnvironment(),this.createBoard(),this.bindInput(),this.resize(),this.resetCamera(),new ResizeObserver(()=>this.resize()).observe(e),this.animate()}mount;audio;scene=new kf;camera=new kn(36,1,.3,80);renderer;controls;raycaster=new F0;pointer=new he;boardMeshes=new Map;pieces=new Map;actors=new Map;pool=new Map;idle=0;celebration=0;checked=null;cinema=!1;frameWriter;still;stillDuel;recent=[];get canvas(){return this.renderer.domElement}snapshot(){const e=document.createElement("canvas");return e.width=this.canvas.width,e.height=this.canvas.height,this.renderer.render(this.scene,this.camera),e.getContext("2d").drawImage(this.canvas,0,0),e}root=new Rt;decor=new Rt;effects=new Rt;skies={sunset:Nh(!1),blue:Nh(!0)};look=new I;animationFrame=0;playerColor="w";handler=null;selected=null;legal=new Set;lastMove=null;onSelect(e){this.handler=e}setPlayerColor(e){this.playerColor=e,this.resetCamera()}createEnvironment(){this.scene.background=this.skies.sunset,this.scene.fog=new Do(8887980,18,45);const e=new eh(12114943,1.66);e.position.set(4,6,-5),this.scene.add(e);const t=new D0(12178396,2502971,1.65);this.scene.add(t);const n=new eh(16763277,3.2);n.position.set(-7,12,8),n.castShadow=!0,n.shadow.mapSize.set(innerWidth<700?1024:2048,innerWidth<700?1024:2048),n.shadow.camera.left=-7,n.shadow.camera.right=7,n.shadow.camera.top=7,n.shadow.camera.bottom=-7,n.shadow.camera.near=2,n.shadow.camera.far=28,n.shadow.bias=-45e-5,n.shadow.normalBias=.025,this.scene.add(n);const s=new tt(new Zt(10.08,.55,10.08),new gn({color:5858923,roughness:.92}));s.position.y=-.55,s.receiveShadow=!0,this.decor.add(s)}createBoard(){h1(this.root);const e=new gn({color:Ji.frame,roughness:.62}),t=new gn({color:Ji.brass,roughness:.3,metalness:.85}),n=new tt(new Zt(9.25,.38,9.25),e);n.position.y=-.23,n.castShadow=!0,n.receiveShadow=!0,this.root.add(n);for(let r=0;r<4;r++){const o=new Rt;o.rotation.y=r*Math.PI/2,this.root.add(o);const a=Ve(14461026,.32);for(const l of[4.23,4.52])Gi(o,a,.012,[-l,.001,l],[0,.001,l],[l,.001,l]);const c=new tt(ut([[-.16,0],[0,.16],[.16,0],[0,-.16]],.018,.006),a);c.rotation.x=-Math.PI/2,c.position.set(4.375,.008,4.375),o.add(c)}const s=new tt(new Zt(8.36,.07,8.36),t);s.position.y=.002,s.receiveShadow=!0,this.root.add(s);for(let r=0;r<8;r+=1)for(let o=1;o<=8;o+=1){const a=`${_r[r]}${o}`,c=new gn({color:ka(a)?Ji.light:Ji.dark,roughness:ka(a)?.58:.72,emissive:0}),l=new tt(new Zt(.995,.11,.995),c),{x:f,z:d}=Ys(a);l.position.set(f,.055,d),l.receiveShadow=!0,l.userData.square=a,this.boardMeshes.set(a,l),this.root.add(l)}}sync(e){this.stillDuel?.(),this.stillDuel=void 0,!this.cinema&&e.moveNumber()===1&&e.turn()==="w"&&(this.recent=[]),this.still&&(Ts(this.still),this.still=void 0),this.effects.clear();for(const n of this.pieces.values()){n.removeFromParent();const s=this.pool.get(n.userData.key)??[];s.push(n),this.pool.set(n.userData.key,s)}this.pieces.clear(),this.checked=null,this.idle=performance.now();const t=e.inCheck();for(let n=0;n<8;n+=1)for(let s=1;s<=8;s+=1){const r=`${_r[n]}${s}`,o=e.get(r);if(!o)continue;const a=o.color+o.type,c=this.pool.get(a)?.pop()??kh(o.type,o.color);this.actors.has(c)||this.actors.set(c,P1(c,o.type,n+s*8)),c.scale.setScalar(.92),c.visible=!0,c.userData.key=a,c.userData.mood=null,t&&o.type==="k"&&o.color===e.turn()&&(this.checked=r);const{x:l,z:f}=Ys(r);c.position.set(l,.11,f),c.rotation.set(0,fo(l,f),0,"XYZ"),c.userData.square=r,c.userData.type=o.type,c.traverse(d=>{d.userData.pieceRoot=c}),this.pieces.set(r,c),this.root.add(c)}}createPiece(e,t){return kh(e,t)}emote(e){const t=this.reduced.matches&&!this.cinema?0:e/1e3;for(const[n,s]of this.pieces){if(!s.parent||!s.visible)continue;const r=s.userData.mood??(this.checked===n?"check":this.selected===n?"alert":this.legal.has(n)?"shock":this.lastMove?.[1]===n&&e<this.celebration?"happy":e-this.idle>15e3&&s.userData.type==="p"?"sleep":"idle");this.actors.get(s)?.(t,r),!this.filming&&!this.advance&&!this.still&&!this.stillDuel&&!this.frameWriter&&(s.rotation.z=r==="check"?.055*Math.sin(t*34):r==="sleep"?.105*Math.sin(t*2):0,s.position.y=.11+(r==="happy"&&t?.106*Math.abs(Math.sin((this.celebration-e)*.009)):0))}}preview(e,t,n,s=!0){const r=new ac,o=t==="w"?"f6":"f2",a=Object.keys(Oo).find(d=>Oo[d]===e),c=e==="gallop"?t==="w"?"d3":"d7":e==="shield"||e==="whistle"?t==="w"?"d4":"d6":"e4";if(e!=="court"&&e!=="throne"&&(r.clear(),r.put({type:a??(e==="jump"?"n":e==="move"?"p":e==="emotions"?n:"r"),color:t},c),e!=="jump"&&e!=="move"&&e!=="emotions"&&r.put({type:n,color:t==="w"?"b":"w"},"e5")),this.sync(r),this.setHighlights(null,[],null),e==="jump"){const{x:d,z:u}=Ys(o);if(this.trackKnight(.5,.5,d,u,0,0),!s)return Promise.resolve()}const l=Math.min(1,this.camera.aspect),f=this.direction();for(const d of this.pieces.values())(e==="emotions"||e!=="court"&&e!=="throne"&&e!=="move"&&e!=="jump")&&(d.rotation.y=Math.atan2(f.x,f.z)+(d.userData.type==="n"?.59:0));if(!s){if(e==="court"||e==="throne")return Promise.resolve();const d=this.pieces.get("e5"),u=this.direction();if(d&&Th(e)){const h=Gh(e,t==="w",this.pieces.get(c),d,this.pieces.values(),this.effects,this.camera,!0);this.stillDuel=h.finish;const{center:p}=h.pose(h.act.sample);return this.controls.minDistance=1.1,this.controls.minPolarAngle=.22,this.controls.maxPolarAngle=1.68,this.controls.target.copy(p),this.controls.update(),Promise.resolve()}if(d&&ju.includes(e)){const h=this.still=new Rt;h.position.copy(d.position),h.rotation.y=Math.atan2(u.x,u.z),this.effects.add(h);const p={ufo:.41,piano:.331,balloon:.38,magic:.7,whale:.49};Ah(e,h,d).pose(p[e]),d.userData.mood="shock",this.controls.target.set(.5,e==="balloon"?1.64:1.28,-.5),u.y=.38}else this.controls.target.set(.5,.71,e==="emotions"?.5:0);return this.controls.minDistance=2.5,this.camera.position.copy(this.controls.target).add(u.setLength((e==="emotions"?3.2:6)/l)),this.controls.update(),Promise.resolve()}if(e==="emotions"){const d=this.pieces.get("e4"),u=["idle","alert","shock","check","happy","sleep","awe"];return this.tween(6300,h=>{const p=h*u.length,_=u[Math.min(u.length-1,Math.floor(p))];d.userData.mood=_,d.rotation.order="YXZ",d.rotation.x=-.19*et.smoothstep(p,5.91,6.32),d.rotation.z=_==="check"?.09*Math.sin(h*152):_==="sleep"?.16*Math.sin(h*13):0,d.position.y=.11+(_==="happy"?.21*Math.abs(Math.sin(p*Math.PI*2)):0)},[[.15,"step"],[.29,"pop"],[.43,"check"],[.58,"chime"],[.72,"sigh"],[.855,"choir"]])}return e==="court"||e==="throne"?this.playVictory(e==="court"?"w":"b"):e==="jump"||e==="move"?this.animateMove("e4",e==="jump"?o:t==="w"?"e5":"e3").then(()=>this.audio.play("move")):this.animateCapture(c,"e5",t,!1,e)}createAbsurdWeapon(e){const t=new Rt;if(e==="w"){const n=new gn({color:10048306,roughness:.82}),s=new tt(new Ql(.09,.72,4,7),n);s.position.y=.36;const r=new tt(new on(.15,0),n);r.position.y=.78,t.add(s,r),t.userData.kind="club"}else{const n=new gn({color:1514272,metalness:.75,roughness:.3}),s=new tt(new Zt(.13,.13,.48),n);s.position.z=.17;const r=new tt(new Zt(.12,.28,.16),n);r.position.set(0,-.16,0),r.rotation.x=-.3;const o=new tt(new Zt(.14,.14,.045),new gn({color:15306294,emissive:5906688}));o.position.z=.43;const a=new tt(new Zt(.04,.05,.08),n);a.position.set(0,.09,.16);const c=new tt(new Es(.18,.42,7),new rn({color:16766044,transparent:!0,opacity:.9}));c.position.z=.67,c.rotation.x=Math.PI/2,c.scale.setScalar(.001),c.userData.flash=!0,t.add(s,r,o,a,c),t.userData.kind="pistol"}return t.traverse(n=>{n instanceof tt&&(n.castShadow=!0)}),t}setHighlights(e,t,n){n&&n!==this.lastMove&&(this.celebration=performance.now()+1050),this.idle=performance.now(),this.selected=e,this.legal=new Set(t),n!==void 0&&(this.lastMove=n);for(const[s,r]of this.boardMeshes){const o=r.material;if(o.color.setHex(ka(s)?Ji.light:Ji.dark),o.emissive.setHex(0),this.lastMove?.includes(s)&&o.emissive.setHex(3942934),this.legal.has(s)){const a=this.pieces.has(s)||e&&this.pieces.get(e)?.userData.type==="p"&&e[0]!==s[0];o.color.setHex(a?11818058:4364131),o.emissive.setHex(a?4199696:733212)}s===this.selected&&(o.color.setHex(12749625),o.emissive.setHex(4270344))}}advance;restoreView;reduced=matchMedia("(prefers-reduced-motion: reduce)");get filming(){return!!this.restoreView}direction(){const e=this.camera.position.clone().sub(this.controls.target);return e.y=0,e.normalize().setY(.94).normalize()}async film(e,t,n){const s=this.camera.position.clone(),r=this.controls.target.clone(),o=this.camera.quaternion.clone();this.controls.enabled=!1,this.restoreView=()=>{this.camera.position.copy(s),this.camera.quaternion.copy(o),this.controls.enabled=!0,this.restoreView=void 0};try{const a=await e();if(n&&this.cinema)return s.copy(this.camera.position),o.copy(this.camera.quaternion),r.copy(n),a;const c=this.camera.position.clone(),l=this.camera.quaternion.clone(),f=n&&this.dolly(n,r,s);return await this.tween(740,d=>{const u=d*d*(3-2*d);f?f(u):(this.camera.position.lerpVectors(c,s,u),this.camera.quaternion.slerpQuaternions(l,o,u)),t?.(u)}),a}finally{this.controls.target.copy(r),this.restoreView()}}view(e,t){this.camera.position.copy(e).add(t),this.camera.lookAt(e)}dolly(e,t,n){const s=new I,r=new I,o=new Uo().setFromVector3(s.subVectors(this.camera.position,e)),a=new Uo().setFromVector3(s.subVectors(n,t));return c=>{r.lerpVectors(e,t,c),s.setFromSphericalCoords(o.radius*Math.pow(a.radius/o.radius,c),et.lerp(o.phi,a.phi,c),Di(o.theta,a.theta,c)),this.view(r,s)}}async approach(e,t,n,s){const r=this.camera.position.clone(),o=this.camera.quaternion.clone(),a=e.clone().add(t),c=new _i().setFromRotationMatrix(new It().lookAt(a,e,this.camera.up));await this.tween(n,l=>{const f=l*l*(3-2*l);s?.(f),this.camera.position.lerpVectors(r,a,f),this.camera.quaternion.slerpQuaternions(o,c,f)})}trackKnight(e,t,n,s,r,o){const a=new I(n-e,0,s-t).normalize(),c=new I(-a.z,0,a.x),l=.22+.58*r;this.controls.minDistance=2,this.controls.maxPolarAngle=1.62,this.controls.target.set(et.lerp(e,n,l),.843+.89*o,et.lerp(t,s,l));const f=Math.max(2.377+1.123*o,3.8/this.camera.aspect),d=c.addScaledVector(a,.26-.23*r).setY(.228+.104*r).setLength(f/.701);this.camera.position.copy(this.controls.target).add(d),this.controls.update()}async animateMove(e,t){const n=this.pieces.get(e);if(!n||this.reduced.matches&&!this.cinema)return;const s=n.position.clone(),r=Ys(t);if(n.userData.type==="n"&&!this.filming){const l=id(n,n.userData.key[0]==="w"),f=n.rotation.y,d=Math.atan2(r.x-s.x,r.z-s.z),u=fo(r.x,r.z),h=et.smoothstep;try{await this.tween(this.cinema?1640:1120,p=>{const _=h(p,.071,.902),m=et.clamp((p-.206)/.522,0,1),g=4*m*(1-m);this.cinema&&this.trackKnight(s.x,s.z,r.x,r.z,_,g);const x=h(p,0,.165)*(1-h(p,.784,1)),y=l.pose(x,3.8*p,g),M=Di(Di(f,d,h(p,0,.185)),u,h(p,.765,1)),w=-.253*Math.sin(m*2*Math.PI)+.106*Math.sin(_*4*Math.PI)*(1-g);n.rotation.set(w,M,0,"YXZ"),n.position.set(et.lerp(s.x,r.x,_),.11+y+1.54*g,et.lerp(s.z,r.z,_))},[[.06,"hoof"],[.174,"hoof"],[.246,"swing"],[.729,"hoof"],[.854,"hoof"]])}finally{l.dispose()}return}const o=n.rotation.y,a=fo(r.x,r.z)-o,c=Math.atan2(Math.sin(a),Math.cos(a));await this.tween(330,l=>{const f=l*l*(3-2*l);n.rotation.y=o+c*f,n.position.x=et.lerp(s.x,r.x,f),n.position.z=et.lerp(s.z,r.z,f),n.position.y=.11+Math.sin(Math.PI*l)*.3})}async animateCapture(e,t,n,s=!1,r){const o=s?`${t[0]}${e[1]}`:t,a=this.pieces.get(o),c=this.pieces.get(e);if(!a||!c||this.reduced.matches&&!this.cinema)return null;const l=r??Uv(c.userData.type,this.recent);return this.cinema||(this.recent=[...this.recent.slice(-2),l]),a.userData.mood="idle",c.userData.mood="alert",Th(l)?(await this.signature(l,c,a,n,t,s),l):this.film(async()=>{const f=c.position.clone(),d=a.position.clone().setY(.85);if(n==="w"&&f.distanceTo(a.position)>1.05){const S=a.position.clone().add(f.clone().sub(a.position).setLength(1)),A=c.userData.type==="n";await this.tween(A?550:440,R=>{c.position.lerpVectors(f,S,et.smoothstep(R,.12,.88)),c.position.y+=(A?1.8:.23)*Math.sin(Math.PI*R)})}const u=c.position.clone().lerp(d,.5).setY(.95),h=this.direction(),p=Math.min(1,this.camera.aspect),_=c.position.clone().sub(a.position),m=Math.abs(_.dot(new I(h.z,0,-h.x).normalize())),g=Math.abs(_.dot(h)),x=g*.5+Math.max((m*.5+.8)/p,g*.47+1)/.31,y=h.clone().multiplyScalar(5.4/p),M=c.rotation.y,w=(S,A)=>{const R=S.rotation.y,L=Math.atan2(h.x,h.z)+A*(S.userData.type==="n"?.72:.32)-R,U=Math.atan2(Math.sin(L),Math.cos(L));return N=>{S.rotation.y=R+U*N}},b=w(c,-1),v=w(a,1);if(await this.approach(u,h.clone().multiplyScalar(Math.max(5.4/p,x)),680,S=>{b(S),v(S)}),await this.animateAttack(e,o,n),await this.approach(d,y,390),l==="pistol"){const S=a.scale.x;await this.tween(390,A=>{a.userData.mood="brace",a.scale.setScalar(S*(1-A*A)),a.rotation.z=.62*A*A}),a.removeFromParent()}else l==="pterodactyl"?await this.pterodactylAbduction(a,h,c):l==="police"?await this.policeArrest(a,h,c):l==="trapdoor"?await this.trapdoorExit(a):await this.special(l,a,h,c);return c.userData.mood="happy",await this.approach(u,h.clone().multiplyScalar(Math.max(5.4/p,x)),530,S=>b(1-S)),c.rotation.y=M,await this.animateMove(e,t),l})}async signature(e,t,n,s,r,o){const a=Gh(e,s==="w",t,n,this.pieces.values(),this.effects,this.camera,this.cinema),{act:c,start:l}=a,f=new I,d=Ys(r);let u=0;try{await this.film(async()=>{if(this.cinema){a.enter(1),a.pose(0);const _=l.arm.clone();await this.tween(294,m=>{this.view(l.center,_.copy(l.arm).multiplyScalar(1+.071*(1-m)*(1-m)))})}else{const _=this.dolly(this.controls.target,l.center,l.center.clone().add(l.arm));await this.tween(720,m=>{const g=m*m*(3-2*m);a.enter(m),_(g)})}await this.tween(c.duration,a.pose,c.cues);const h=a.pose(1);if(f.copy(h.center),this.cinema){const _=h.arm.clone(),m=f.clone(),g=new I(d.x,e==="shield"?.56:.752,d.z),x=t.rotation.y,y=x<0?-.13:.13;await this.tween(558,M=>{const w=M*M*(3-2*M);f.lerpVectors(m,g,w),t.rotation.y=Di(x,e==="gallop"?y*4:y,w),this.view(f,_.copy(h.arm).multiplyScalar(1-.15*w))});return}a.detach(),u=a.heading();const p=t.position.clone();o&&await this.tween(374,_=>{const m=_*_*(3-2*_);t.position.set(et.lerp(p.x,d.x,m),.11+Math.sin(Math.PI*_)*.192,et.lerp(p.z,d.z,m))})},h=>{a.returnView(h),t.rotation.set(0,Di(u,fo(d.x,d.z),et.smoothstep(h,.12,.95)),0,"XYZ")},f)}finally{a.finish()}}async special(e,t,n,s){const r=new Rt;r.position.copy(t.position),r.rotation.y=Math.atan2(n.x,n.z),this.effects.add(r);try{const o=Ah(e,r,t),a=r.position.clone(),c=n.clone(),l=Math.min(1,this.camera.aspect),f={ufo:[.31,"wonder",.74,"shock","wink"],piano:[.32,"wonder",.49,"brace","shock"],balloon:[.33,"down",.69,"happy","wonder"],whale:[.38,"down",.78,"shock","brace"],magic:[.39,"alert",.56,"wink","happy"]},[d,u,h,p,_]=f[e];await this.tween(2850,m=>{s.userData.mood=m<d?u:m<h?p:_,t.userData.mood=m<d?u:m<h?"shock":"brace";const g=et.smoothstep(m,0,.24),x={balloon:1.67,ufo:1.38,whale:1.1,piano:.79,magic:.72}[e],y={balloon:5.75,ufo:5.23,whale:5.32,piano:4.7,magic:3.85}[e];a.y=et.lerp(.85,x,g),c.copy(n).setY(n.y-.38*g).normalize().multiplyScalar(et.lerp(5.4,y,g)/l),c.applyAxisAngle(new I(0,1,0),e==="piano"?.55*g:0),this.view(a,c),o.pose(m)},o.cues)}finally{Ts(r),t.removeFromParent()}}async animateAttack(e,t,n){const s=this.pieces.get(e),r=this.pieces.get(t);if(!s||!r)return;const o=this.createAbsurdWeapon(n),a=o.children.find(y=>y.userData.flash),c=r.position.clone().sub(s.position).normalize(),l=new I(c.z,0,-c.x),f=l.clone();f.dot(this.direction())<0&&f.negate();const d=r.position.clone();d.y+=new ns().setFromObject(r).getSize(new I).y*.82;const u=new tt(new Sr(.14,0),new rn({color:16764498,transparent:!0,opacity:0}));u.position.copy(d),this.effects.add(o,u);const h=n==="w",p=r.quaternion.clone(),_=r.rotation.clone(),m=new I,g=new I(0,1,0),x=et.smoothstep;try{await this.tween(h?1150:1080,y=>{r.userData.mood=y<.28?"idle":y<.55?"shock":y<.73?"brace":"shock",s.userData.mood=h&&y>.54?y<.73?"brace":"wink":"alert";const M=x(y,0,.32),w=x(y,.79,1),b=M*(1-w),v=Math.sin(Math.PI*x(y,.59,.78));if(o.scale.setScalar(x(y,0,.18)*(1-x(y,.87,1))),o.position.copy(s.position).addScaledVector(f,.36+.09*Math.sin(M*Math.PI)),h){o.position.addScaledVector(c,(-.08+.36*x(y,.38,.59))*b),o.position.y=et.lerp(.4,d.y+.14,b),m.subVectors(d,o.position).normalize();const S=x(y,.395,.6),A=.4-.92*x(y,.08,.39)+2.26*S-.94*x(y,.63,.95);m.y=0,m.normalize().multiplyScalar(Math.sin(A)).addScaledVector(g,Math.cos(A)),o.quaternion.setFromUnitVectors(g,m)}else o.position.y+=.27+.54*b+.13*Math.sin(b*Math.PI),o.position.addScaledVector(c,-.24+.32*b-.1*v),o.rotation.set(.95*(1-b)-.18*v,Math.atan2(c.x,c.z),-.42*(1-b),"YXZ"),a&&a.scale.setScalar(v);u.material.opacity=v,u.scale.setScalar(1+1.6*v),r.quaternion.setFromAxisAngle(l,.21*v).multiply(p)},h?[[.39,"swing"],[.59,"bonk"]]:[[.09,"draw"],[.59,"pop"]])}finally{r.rotation.copy(_),this.effects.remove(o,u);for(const y of[o,u])y.traverse(M=>{M instanceof tt&&(M.geometry.dispose(),M.material.dispose())})}}createPterodactyl(){const e=new Rt,t=new gn({color:9326194,roughness:.72,side:Tn}),n=new tt(new on(.27),t);n.scale.set(1,.86,2.7),n.castShadow=!0;const s=new tt(new on(.24),t);s.position.set(0,.085,.77);const r=new tt(new Es(.145,.61,6),t);r.rotation.x=-1,r.position.set(0,.255,.53),e.add(n,s);const o=ut([[0,.29],[.67,.67],[1.35,.49],[2.28,-.38],[1.43,-.14],[1.04,-.31],[.82,-.18],[.46,-.39],[0,-.32]],.036,.009);o.rotateX(Math.PI/2);const a=new Rt;a.add(new tt(o,t));for(const[u,h]of[[2.28,-.38],[1.04,-.31],[.46,-.39]])Gi(a,Ve(14983270),.025,[0,.04,.16],[.64,.046,.53],[u,.04,h]);const c=a.clone();c.scale.x=-1,e.add(a,c);const l=new tt(new Es(.12,.55,5),new gn({color:14988895}));l.position.z=1.25,l.rotation.x=Math.PI/2,e.add(l),l.position.set(0,.065,1.14),e.add(r);const f=new rn({color:16770723}),d=new rn({color:2495785});for(const u of[-1,1]){const h=new tt(new bn(.073,8,6),f);h.position.set(.19*u,.14,.82);const p=new tt(new bn(.038,7,5),d);p.position.set(.244*u,.14,.85);const _=new tt(new Es(.07,.24,5),f);_.rotation.x=Math.PI,_.position.set(.105*u,-.195,0),e.add(h,p,_)}return e.scale.setScalar(.85),e}async pterodactylAbduction(e,t,n){const s=this.createPterodactyl(),r=e.position.clone(),o=new I(t.z,0,-t.x).normalize(),a=new ns().setFromObject(e).getSize(new I).y+.22,c=e.rotation.y,l=r.clone(),f=new I,d=s.children.slice(2,4);this.effects.add(s),await this.tween(2050,u=>{n&&(n.userData.mood=u<.49?"wonder":u<.65?"brace":"shock"),e.userData.mood=u<.49?"wonder":"shock";const h=et.smoothstep(u,0,.49),p=et.smoothstep(u,.52,1),_=6*(h-1)+4*p;s.position.copy(r).addScaledVector(o,_),s.position.y+=a+2.7*(1-h)**2+3.4*p*p,s.rotation.set(-Math.atan(.9*(h-1)+1.7*p),Math.atan2(o.x,o.z),0,"YXZ"),d.forEach((m,g)=>m.rotation.z=(g?-1:1)*Math.sin(u*32)*.46),e.position.copy(r).addScaledVector(o,4*p),e.position.y+=3.4*p*p,e.rotation.y=c+.22*Math.sin(p*Math.PI*2),l.copy(e.position),l.y+=et.lerp(.74,a*.6,h),this.view(l,f.copy(t).multiplyScalar((5.4+1.7*h)/Math.min(1,this.camera.aspect)))},[[.02,"flap"],[.12,"cry"],[.23,"flap"],[.43,"flap"],[.63,"flap"],[.82,"flap"]]),e.removeFromParent(),Ts(s)}async policeArrest(e,t,n){const s=[Ih(-1),Ih(1)],r=e.position.clone(),o=t.clone().setY(0).normalize(),a=new I(o.z,0,-o.x),c=Math.atan2(o.x,o.z),l=new Bo(3767551,0,2.4);this.effects.add(l,...s.map(h=>h.root));const f=et.smoothstep,d=r.clone(),u=t.clone().multiplyScalar(5.4/Math.min(1,this.camera.aspect));try{await this.tween(2850,h=>{n.userData.mood=h<.44?"alert":h<.59?"wink":"happy",e.userData.mood=h<.44?"shock":"down";const p=f(h,0,.37),_=f(h,.31,.48),m=f(h,.44,.55),g=f(h,.59,1),x=Math.min(1,Math.sin(p*Math.PI)*2.8+Math.sin(g*Math.PI)*3),y=Math.PI*(5*p+7*g),M=.5+.5*Math.cos(h*10*Math.PI);d.copy(r).addScaledVector(o,g*3.4),e.position.copy(d),e.position.y+=.21*m+.05*x*Math.abs(Math.sin(y)),e.rotation.z=.095*m*Math.sin(y);for(const{root:w,pose:b,sign:v}of s)w.position.copy(d).addScaledVector(a,v*(.625+2.55*(1-p))),w.position.addScaledVector(o,-.32*(1-p)),w.rotation.y=c-v*(1-_)*1.44,b(y+v*.2,x,m,v<0?M:1-M);l.position.copy(d).addScaledVector(a,.6*(1-2*M)),l.position.y+=1.3,l.color.setHex(M>.5?3242751:16726096),l.intensity=p*(1-g)*2,d.addScaledVector(o,-g*g*g*2.35).setY(.85),this.view(d,u)},[[0,"siren"],[.09,"step"],[.16,"step"],[.23,"step"],[.3,"step"],[.36,"whistle"],[.51,"cuffs"],[.6,"siren"],[.68,"step"],[.74,"step"],[.79,"step"],[.84,"step"],[.9,"step"]])}finally{e.removeFromParent();for(const{root:h}of s)h.traverse(p=>{p instanceof tt&&(p.geometry.dispose(),p.material.dispose())});this.effects.clear()}}async trapdoorExit(e){const t=new tt(new Pn(.45,.08,6,16),new gn({color:16757566,emissive:7548928}));t.rotation.x=Math.PI/2,t.position.copy(e.position),t.position.y=.12,this.effects.add(t);const n=e.position.y;await this.tween(720,s=>{e.rotation.y=s*Math.PI*5,e.scale.setScalar(et.lerp(.92,.03,s)),e.position.y=n-Math.pow(s,2)*.7,t.scale.setScalar(1+Math.sin(s*Math.PI)*.45)},[[0,"portal"],[.84,"pop"]]),this.root.remove(e),Ts(t)}async playVictory(e){if(this.reduced.matches&&!this.cinema)return;const t=new Rt,n=this.direction(),s=Math.min(1,this.camera.aspect);this.pieces.forEach(r=>r.visible=!1),this.effects.add(t);try{await this.film(async()=>{if(e==="b"){const u=new Rt,h=new gn({color:9839698}),p=new gn({color:16760138}),_=(g,x,y,M,w,b,v)=>{const S=new tt(new Zt(g,x,y),v);S.position.set(M,w,b),u.add(S)};_(1,.17,.92,0,.24,0,h),_(1,1.12,.13,0,.72,-.44,h);for(const g of[-.48,.48])_(.09,1.45,.1,g,.73,-.44,p),_(.09,.6,.1,g,.3,.38,p),_(.13,.1,.95,g,.61,0,p);const m=this.createPiece("k","w");m.position.y=.325,u.add(m),u.rotation.y=Math.atan2(n.x,n.z),u.position.y=.11,t.add(u),await this.approach(new I(0,1,0),n.clone().multiplyScalar(5.4/s),750),this.audio.play("throne"),await this.pterodactylAbduction(u,n);return}t.rotation.y=Math.atan2(n.x,n.z);const r=u1(t,this.createPiece("k","w"),this.createPiece("k","b")),o=new I(0,1.43,0),a=n.clone().setY(.22).normalize(),c=Math.max(6.6,8.55/this.camera.aspect);r(0),await this.approach(o,a.clone().multiplyScalar(c),720);const l=new I(n.z,0,-n.x).normalize(),f=new I,d=new I;await this.tween(4700,u=>{r(u);const h=et.smoothstep(u,.465,.81),p=.064*Math.sin(et.smoothstep(u,.45,.53)*Math.PI*2);f.copy(o).addScaledVector(l,h).addScaledVector(n,.33*h),f.y+=p-.21*h,d.copy(a).multiplyScalar(et.lerp(c,Math.max(4.65,3.55/s),h)),this.view(f,d)},[[.22,"gavel"],[.32,"swing"],[.45,"clang"],[.58,"step"],[.65,"step"],[.72,"slam"],[.85,"cuffs"],[.88,"sigh"]])})}finally{this.pieces.forEach(o=>o.visible=!0);const r=new Set;t.traverse(o=>{o instanceof tt&&(o.geometry.dispose(),r.add(o.material))}),r.forEach(o=>o.dispose()),this.effects.clear()}}async tween(e,t,n=[]){let s=0;const r=this.frameWriter;if(r){const o=r.time;do{const a=Math.min(1,(r.time-o)/e);for(;s<n.length&&n[s][0]<=a;)this.audio.play(n[s++][1]);if(t(a),this.draw(r.time),await r.frame(this.canvas),a===1)return}while(!0)}return new Promise(o=>{const a=performance.now();this.advance=c=>{const l=et.clamp((c-a)/e,0,1);for(;s<n.length&&n[s][0]<=l;){const[f,d]=n[s++];(d!=="step"||l-f<.08)&&this.audio.play(d)}t(l),l===1&&(this.advance=void 0,o())}})}setTheme(e){this.scene.background=this.skies[e],this.scene.fog=new Do(e==="blue"?3229530:Ji.sky,18,45),this.renderer.toneMappingExposure=e==="blue"?.78:1.05}resetCamera(){this.controls.minPolarAngle=.35,this.controls.maxPolarAngle=1.28,this.controls.minDistance=9;const e=this.playerColor==="w"?1:-1;this.controls.target.set(0,.25,0),this.camera.position.set(7.7*e,9.25,10.4*e).setLength(this.boardDistance()).add(this.controls.target),this.controls.update()}topCamera(){this.camera.position.set(0,14.5,.01),this.controls.target.set(0,0,0),this.controls.update()}flipCamera(){this.camera.position.x*=-1,this.camera.position.z*=-1,this.controls.update()}boardDistance(){return Math.max(16.9,20.1/this.camera.aspect)}bindInput(){this.renderer.domElement.addEventListener("contextmenu",e=>e.preventDefault()),this.renderer.domElement.addEventListener("pointerup",e=>{if(e.button!==0||!this.handler)return;const t=this.renderer.domElement.getBoundingClientRect();this.pointer.x=(e.clientX-t.left)/t.width*2-1,this.pointer.y=-((e.clientY-t.top)/t.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera);const n=this.raycaster.intersectObjects([...this.pieces.values(),...this.boardMeshes.values()],!0);for(const r of n){const a=r.object.userData.pieceRoot?.userData.square??r.object.userData.square;if(a){this.handler(a);return}}const s=new Jn(new I(0,1,0),0).intersectLine(new B0(this.camera.position,this.raycaster.ray.at(50,new I)),new I);if(s){const r=W1(s.x,s.z);r&&this.handler(r)}}),this.renderer.domElement.addEventListener("keydown",e=>{e.key==="Escape"&&this.setHighlights(null,[])})}resize(){if(this.frameWriter)return;const e=Math.max(1,this.mount.clientWidth),t=Math.max(1,this.mount.clientHeight),n=this.boardDistance();if(this.camera.aspect=e/t,!this.filming){const s=this.camera.position.clone().sub(this.controls.target);this.camera.position.copy(this.controls.target).add(s.multiplyScalar(this.boardDistance()/n))}this.camera.fov=39,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t,!1)}animate=()=>{this.animationFrame=requestAnimationFrame(this.animate),!this.frameWriter&&(this.advance?.(performance.now()),this.filming||this.controls.update(),this.draw(performance.now()))};draw(e){this.emote(e);const t=this.scene.background;this.camera.getWorldDirection(this.look),t.repeat.x=Math.min(1,this.camera.aspect*.24),t.offset.x=Math.atan2(this.look.x,-this.look.z)/(2*Math.PI)-t.repeat.x*.5,this.renderer.render(this.scene,this.camera)}dispose(){cancelAnimationFrame(this.animationFrame),this.controls.dispose(),this.skies.sunset.dispose(),this.skies.blue.dispose(),this.renderer.dispose()}}const q1={student:{skill:0,time:180},tactician:{skill:7,time:500},master:{skill:16,time:1200}};class $1{worker=null;ready=null;generation=0;mode="stockfish";init(){if(this.ready)return this.ready;const e=new Promise((t,n)=>{try{const s=new Worker("./engine/stockfish-19-lite-single.js");this.worker=s;const r=window.setTimeout(()=>n(new Error("engine timeout")),8e3);s.addEventListener("message",o=>{String(o.data).includes("uciok")&&(clearTimeout(r),s.postMessage("isready")),String(o.data).includes("readyok")&&t()}),s.addEventListener("error",()=>n(new Error("engine load failed")),{once:!0}),s.postMessage("uci")}catch(s){n(s)}}).catch(()=>{this.mode="reserve",this.worker?.terminate(),this.worker=null});return this.ready=e,e}async choose(e,t){const n=++this.generation;if(await this.init(),n!==this.generation)return null;if(!this.worker)return this.reserveMove(e,t);const s=q1[t];return new Promise(r=>{const o=this.worker,a=window.setTimeout(()=>{l(),this.mode="reserve",r(this.reserveMove(e,t))},s.time+6e3),c=f=>{const d=String(f.data).match(/^bestmove\s+(\S+)/);d&&(l(),r(n===this.generation&&d[1]!=="(none)"?d[1]??null:null))},l=()=>{clearTimeout(a),o.removeEventListener("message",c)};o.addEventListener("message",c),o.postMessage(`setoption name Skill Level value ${s.skill}`),o.postMessage(`position fen ${e}`),o.postMessage(`go movetime ${s.time}`)})}abort(){this.generation+=1,this.worker?.postMessage("stop")}dispose(){this.abort(),this.worker?.terminate(),this.worker=null}reserveMove(e,t){const n=new ac(e),s=n.moves({verbose:!0});if(!s.length)return null;const r={p:100,n:320,b:330,r:500,q:900,k:0},o=s.map(c=>{let l=c.captured?r[c.captured]??0:0;return c.promotion&&(l+=r[c.promotion]??0),n.move(c),n.inCheck()&&(l+=45),n.undo(),{uci:`${c.from}${c.to}${c.promotion??""}`,score:l+Math.random()*25}}).sort((c,l)=>l.score-c.score),a=t==="student"?Math.min(5,o.length):t==="tactician"?Math.min(2,o.length):1;return o[Math.floor(Math.random()*a)]?.uci??null}}const Y1={hoof:[[183,86,.092,.103],[421,258,.068,.046],[147,76,.112,.085,.064],[362,228,.072,.036,.066]],slap:[[690,153,.062,.053],[248,78,.167,.112,.008],[162,85,.11,.038,.113]],referee:[[1720,2100,.281,.036,0,"sine"],[1751,2127,.272,.03,.002,"sine"],[3610,4120,.192,.011,.026,"sine"]],snort:[[116,61,.346,.083],[152,89,.309,.031,.072]],thunder:[[127,28,.76,.121],[64,32,1.15,.095,.077],[97,38,.865,.068,.242]],choir:[[330,330,1.48,.026],[440,441,1.67,.035],[554,555,1.59,.03,.04],[659,662,1.33,.028,.14],[880,884,1.16,.019,.24]],abyss:[[110,82,1.72,.045],[165,123,1.64,.045,.02],[218,166,1.46,.025,.06],[331,247,1.52,.022,.09]],orbit:[[210,980,.48,.04,0,"sine"],[220,1030,.48,.034,.02,"sine"]],beam:[[320,1220,.88,.04],[644,2440,.88,.024],[400,1330,.68,.03,.19]],fall:[[1440,106,.95,.055,0,"sine"]],chord:[[131,129,1,.12],[165,163,1.1,.09],[196,192,1,.08],[262,253,1,.065],[494,310,.54,.04,.05]],splash:[[68,200,.29,.1],[208,53,.42,.07,.07],[630,245,.29,.05,.22],[325,811,.18,.04,.34]],chime:[[523,525,.34,.06],[659,655,.35,.06,.09],[784,785,.42,.055,.18],[1046,1044,.58,.055,.27]],move:[[240,105,.11,.08]],capture:[[156,60,.16,.1]],check:[[520,620,.23,.05]],swing:[[270,920,.19,.035]],bonk:[[145,54,.24,.14],[640,225,.19,.05,.02]],draw:[[720,1150,.1,.036],[1060,620,.09,.03,.09]],pop:[[950,120,.2,.08,0,"sine"],[190,70,.15,.08]],flap:[[126,44,.22,.07],[205,85,.17,.025,.04]],cry:[[540,1370,.26,.045],[1370,390,.44,.05,.22]],siren:[[480,825,.32,.045,0,"sine"],[825,480,.32,.04,.3,"sine"]],step:[[165,65,.09,.065],[280,90,.075,.025,.025]],cuffs:[[1280,950,.08,.048],[1880,1530,.12,.038,.068]],slam:[[125,54,.21,.115],[620,510,.16,.05],[835,795,.23,.036,.03]],sigh:[[330,145,.48,.045,0,"sine"],[169,78,.45,.03,.05]],whistle:[[880,1380,.15,.05,0,"sine"],[1380,1120,.16,.046,.16,"sine"]],portal:[[820,68,.65,.065,0,"sine"],[440,49,.55,.045,.1]],gavel:[[215,78,.18,.15],[460,190,.11,.06],[160,75,.18,.04,.12]],clang:[[94,42,.35,.15],[430,410,.55,.055],[691,675,.42,.045],[1190,1150,.31,.025]],throne:[[295,295,.2,.05],[370,370,.22,.055,.16],[440,440,.39,.05,.32]]},K1={step:[[490,.86,.066,.094]],hoof:[[1070,1.6,.062,.195],[710,1.43,.08,.146,.065]],slap:[[1800,.61,.082,.29],[3920,.91,.047,.155,.014],[1130,.89,.137,.053,.105]],swing:[[985,.79,.193,.112,0,.112]],snort:[[507,1.25,.25,.19,0,.048],[780,1.39,.328,.13,.087,.063]],referee:[[2650,.91,.226,.069]],bonk:[[732,1.28,.136,.171],[1630,1.18,.065,.123,.007]],slam:[[196,.83,.31,.217],[956,.67,.168,.126,.008]],thunder:[[1659,.62,.192,.128],[479,.68,.513,.219,.024],[136,.76,1.16,.36,.073,.052],[212,1.06,.828,.216,.28,.112]],choir:[[2470,.61,1.43,.021,0,.46]],abyss:[[327,.72,1.64,.144,0,.53]]},Hh=new WeakMap;function Z1(i){let e=Hh.get(i);if(!e){e=i.createBuffer(1,i.sampleRate*2,i.sampleRate);const t=e.getChannelData(0);let n=73517;for(let s=0;s<t.length;s++)n=Math.imul(n,1664525)+1013904223|0,t[s]=n/2147483648;Hh.set(i,e)}return e}class J1{soundtrack;enabled=!0;context;master;unlock(){!this.enabled||!window.AudioContext||(this.context||(this.context=new AudioContext,this.master=this.context.createGain(),this.master.connect(this.context.destination)),this.context.state==="suspended"&&this.context.resume().catch(()=>{}))}recording(){if(this.unlock(),!this.enabled||!this.context||!this.master)return;const e=this.context.createMediaStreamDestination(),t=this.master;return t.connect(e),{stream:e.stream,close:()=>t.disconnect(e)}}toggle(){return this.enabled=!this.enabled,this.unlock(),this.master&&this.context&&this.master.gain.setTargetAtTime(this.enabled?1:0,this.context.currentTime,.008),this.enabled}play(e){if(this.soundtrack){this.soundtrack(e);return}const t=this.context;!this.enabled||!t||!this.master||t.state!=="running"||this.schedule(e,t,this.master,t.currentTime)}schedule(e,t,n,s){for(const[a,c,l,f,d=0,u=.003]of K1[e]??[]){const h=s+d,p=t.createBufferSource(),_=t.createBiquadFilter(),m=t.createGain();p.buffer=Z1(t),_.type="bandpass",_.frequency.value=a,_.Q.value=c,m.gain.setValueAtTime(0,h),m.gain.linearRampToValueAtTime(f,h+u),m.gain.exponentialRampToValueAtTime(1e-4,h+l),p.connect(_).connect(m).connect(n),p.start(h,d,l)}const r=Y1[e],o=e==="choir"||e==="abyss";for(const[a,c,l,f,d=0,u="triangle"]of r){const h=s+d,p=t.createOscillator(),_=t.createGain();p.type=u,p.frequency.setValueAtTime(a,h),p.frequency.exponentialRampToValueAtTime(c,h+l),_.gain.setValueAtTime(0,h),_.gain.linearRampToValueAtTime(f,h+(o?.312:.008)),(o||e==="referee")&&_.gain.setValueAtTime(f*.93,h+l*.62),_.gain.exponentialRampToValueAtTime(1e-4,h+l),p.connect(_).connect(n),p.start(h),p.stop(h+l+.01)}}}const ad=document.querySelector("#app");if(!ad)throw new Error(O("Missing application root"));ad.innerHTML=`
  <main class="shell">
    <div class="scene" id="scene"></div>
    <aside class="panel game-panel" aria-label="${O("Game panel")}">
      <header class="panel-heading">
        <h1>${vc}Funny Chess</h1>
        <button id="snapshot" class="tool" data-snapshot title="${O("Save screenshot as PNG")}" aria-label="${O("Save screenshot as PNG")}">${Lt("camera")}</button>
        <button id="theme" class="tool" aria-label="${O("Change lighting")}" title="${O("Change lighting")}">${Lt("moon")}</button>
        <button id="sound" class="tool" title="${O("Sound")}" aria-label="${O("Sound")}"></button>
      </header>
      <div class="game-summary">
        <div class="opponent">
          <div class="avatar" aria-hidden="true">${Lt("bot")}</div>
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
        <button id="draw">${O("Draw")}</button><button id="resign">${Lt("flag")}${O("Resign")}</button>
        <button id="decline" hidden>${O("Decline")}</button>
      </div>
      <div class="actions">
        <button id="room-link" hidden>${Lt("link")}${O("Invite")}</button>
        <button id="undo" title="${O("Undo move")}">${Lt("undo")}${O("Undo")}</button>
        <button id="hint" title="${O("Show a possible move")}">${Lt("hint")}${O("Hint")}</button>
        <button id="camera" title="${O("Change view")}">${Lt("orbit")}${O("Camera")}</button>
      </div>
      <button id="menu-button">${Lt("back")}${O("Back to menu")}</button>
    </aside>
    <div class="menu" id="menu">
      <section class="menu-card">
        <header class="menu-heading">
          <img width="34" height="34" src="./favicon.svg" alt="">
          <h2>Funny Chess</h2>
          <button id="menu-sound" aria-label="${O("Sound")}" title="${O("Sound")}"></button>
        </header>
        <div id="account" hidden>
          <div class="player"><span id="portrait" hidden></span><strong id="nick">${O("Guest")}</strong>
            <button id="login">${O("Sign in with Telegram")}</button>
          </div>
          <small id="account-note" role="status"></small>
        </div>
        <div class="settings">
          <label>${Qi('<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>')}${O("Language")}<select id="language"></select></label>
          <label>${Qi('<circle cx="12" cy="12" r="9"/><path fill="currentColor" d="M12 3a9 9 0 0 0 0 18Z"/>')}${O("Your color")}<select id="color"><option value="w">${O("White")}</option><option value="b">${O("Black")}</option><option value="random">${O("Random")}</option></select></label>
          <label>${Qi('<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>')}${O("Friend timer")}<select id="minutes"><option value="0">${O("Untimed")}</option><option value="3">3 ${O("min")}</option><option value="5">5 ${O("min")}</option><option value="10">10 ${O("min")}</option></select></label>
          <label>${Qi('<path d="M4 19v-3h3v3zm6 0v-8h3v8zm6 0V5h3v14z"/>')}${O("AI level")}<select id="difficulty"><option value="student">${O("Beginner")}</option><option value="tactician">${O("Tactician")}</option><option value="master">${O("Master")}</option></select></label>
        </div>
        <div class="menu-buttons">
          <button class="primary" id="new-game">${Qi('<path d="M6 4v16l13-8z" fill="currentColor"/>')}${O("New game")}</button>
          <button id="create-room">${Qi('<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-1a7 5 0 0 1 14 0v1M16 5a3.5 3.5 0 0 1 0 6.5M18 15q4 1 4 5"/>')}${O("Play with a friend")}</button>
          <button id="cinema">${Lt("film")}${O("Cinema")}</button>
          <button id="continue" hidden>${O("Resume vs AI")}</button>
          <button id="resume-room" hidden>${O("Return to room")}</button>
          <button id="friend-back" hidden>${Lt("back")}${O("Back to menu")}</button>
        </div>
      </section>
    </div>
    <div class="menu hidden" id="lobby" role="dialog" aria-modal="true" aria-labelledby="lobby-title">
      <section class="menu-card">
        <header class="menu-heading">${vc}<h2 id="lobby-title"></h2></header>
        <p id="lobby-note" role="status"></p>
        <div class="menu-buttons">
          <input readonly hidden id="invite" aria-label="${O("Room link")}">
          <button hidden class="primary" id="copy-invite">${Lt("copy")}${O("Copy link")}</button>
          <button hidden id="share-telegram">${Lt("send")}${O("Invite via Telegram")}</button>
          <button hidden class="primary" id="join-room">${O("Join game")}</button>
          <button id="leave-room">${Lt("back")}${O("Back to menu")}</button>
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
          <button id="save-png" data-snapshot>${Lt("camera")}${O("Save screenshot as PNG")}</button>
          <button id="save-pgn">${Lt("download")}${O("Save moves as PGN")}</button>
          <button id="result-menu">${Lt("back")}${O("Back to menu")}</button>
        </div>
      </section>
    </div>
    <div class="toast hidden" id="toast" role="status"></div>
    <div class="sr-only" id="announcer" aria-live="polite"></div>
  </main>`;const Ge=i=>{const e=document.getElementById(i);if(!e)throw new Error(`${O("Missing element")} #${i}`);return e},Re=new lc,Vi=new $1,Rn=new J1,st=new X1(Ge("scene"),Rn);window.addEventListener("pointerdown",()=>Rn.unlock(),!0);window.addEventListener("keydown",()=>Rn.unlock(),!0);let wn=null,Ht=!1,Yn=!1,Vh=0,po=0,Un=null;const vi=Ge("menu"),As=Ge("promotion"),wr=Ge("result"),Ci=Ge("turn-status"),Q1=Ge("last-status"),ld=Ge("announcer");let Wh;function Fn(i){clearTimeout(Wh);const e=Ge("toast");e.textContent=i,e.classList.remove("hidden"),Wh=window.setTimeout(()=>e.classList.add("hidden"),2200)}function j1(i){return{student:O("Beginner"),tactician:O("Tactician"),master:O("Master")}[i]}function cd(){const i=St.state;if(i?.minutes)for(const e of["w","b"]){const t=Math.ceil(St.left(e)/1e3),n=Ge("clock-"+e);n.textContent=Math.floor(t/60)+":"+String(t%60).padStart(2,"0"),n.classList.toggle("running",i.start!==null&&(i.moves.length%2?"b":"w")===e),n.classList.toggle("low",t<=20)}}function ex(){const i=St.state;if(!i)return;Ge("clock-pair").hidden=!i.minutes,cd(),Ge("match-controls").hidden=!i.ready||!!i.end;const e=!!i.offered&&i.offered!==i.color,t=Ge("draw");t.textContent=e?O("Accept draw"):i.offered?O("Draw offered"):O("Draw"),t.disabled=i.offered===i.color||!St.online||Yn||Ht,Ge("decline").hidden=!e,Ge("resign").hidden=e;for(const s of["resign","decline"])Ge(s).disabled=!St.online||Yn||Ht;const n=Ge("rematch");if(n.textContent=i.rematch===i.color?O("Waiting for friend…"):i.rematch?O("Accept rematch"):O("Offer rematch"),n.disabled=!St.online||i.rematch===i.color||Yn||Ht,document.querySelector(".opponent strong").textContent=St.online?i.connected?O("Friend online"):O("Friend offline"):O("Connection lost"),i.end&&!Re.result()){const s=i.end.winner===null?O("Draw"):i.end.winner===i.color?O("Victory"):O("Defeat");Ge("result-title").textContent=s,Ge("result-reason").textContent=rr(i.end.reason),wr.classList.remove("hidden"),Ci.textContent=s}}function ln(){const i=Re.chess.history({verbose:!0}),e=Ge("moves");e.innerHTML="";for(let s=0;s<i.length;s+=2){const r=document.createElement("span");r.textContent=`${s/2+1}.`;const o=document.createElement("span");o.textContent=i[s]?.san??"";const a=document.createElement("span");a.textContent=i[s+1]?.san??"",s+2>=i.length&&((i[s+1]?a:o).className="latest"),e.append(r,o,a)}const t={p:"♟",n:"♞",b:"♝",r:"♜",q:"♛"};Ge("captured").textContent=i.filter(s=>s.captured).map(s=>t[s.captured??""]??"").join(" "),St.active?Ge("engine-level").textContent=Re.playerColor==="w"?O("You play White"):O("You play Black"):Ge("engine-level").textContent=`${j1(Re.difficulty)} • ${Vi.mode==="stockfish"?"Stockfish":O("backup AI")}`,Ge("theme").innerHTML=Lt(Re.theme==="blue"?"sun":"moon"),Ge("theme").title=Re.theme==="blue"?O("Evening sky"):O("Blue hour"),Ci.dataset.color=Re.chess.turn();const n=Re.result();n?Ci.textContent=`${rr(n.title)} — ${rr(n.reason)}`:St.active&&!St.online?Ci.textContent=O("Reconnecting…"):St.active&&Yn?Ci.textContent=O("Confirming move…"):St.active&&(Ht||!Re.isHumanTurn())?Ci.textContent=O(Ht?"Moving…":"Friend’s turn"):Ht||!Re.isHumanTurn()?Ci.textContent=O("Oleksa is thinking…"):Ci.textContent=Re.chess.inCheck()?O("Your turn — check!"):O("Your turn"),Q1.textContent=i.length?`${O("Last move:")} ${i.at(-1)?.san??""}`:O("Starting position"),St.active&&ex(),requestAnimationFrame(()=>e.scrollTo({top:e.scrollHeight,left:e.scrollWidth}))}async function hd(i){const e=["camera","undo","hint","menu-button"].map(t=>Ge(t));e.forEach(t=>t.disabled=!0);try{await i()}finally{e.forEach(t=>t.disabled=!1)}}async function hc(i,e){St.active||Re.save(),await hd(async()=>{if(i.captured){const t=await st.animateCapture(i.from,i.to,i.color,i.isEnPassant(),e);t&&Fn(oc[t])}else await st.animateMove(i.from,i.to);st.sync(Re.chess),Un=[i.from,i.to],st.setHighlights(null,[],Un)})}async function Wo(){const i=Re.result();if(!i)return!1;if(Re.phase="finished",St.active||Re.save(),Re.chess.isCheckmate()){const e=Re.chess.turn()==="b"?"w":"b";Fn(O(e==="w"?"The chess court is in session!":"Did someone call an air taxi for the throne?")),await hd(()=>st.playVictory(e))}return Ge("result-title").textContent=rr(i.title),Ge("result-reason").textContent=`${rr(i.reason)}. ${O("Moves:")} ${Math.ceil(Re.chess.history().length/2)}.`,wr.classList.remove("hidden"),Rn.play(Re.chess.isCheckmate()?"check":"move"),ln(),!0}async function Xh(i,e,t){if(Ht||Yn)return;if(St.active){if(wn=null,st.setHighlights(null,[],Un),!Re.legalMoves(i).some(s=>s.to===e&&s.promotion===t)){Fn(O("Illegal move"));return}Yn=St.send(i+e+(t??"")),Yn||Fn(O("Waiting for connection")),ln();return}const n=Re.move(i,e,t);if(!n){Fn(O("Illegal move"));return}Ht=!0,Re.phase="animating",wn=null,st.setHighlights(null,[]),await hc(n),Rn.play(n.captured?"capture":Re.chess.inCheck()?"check":"move"),Re.save(),Ht=!1,ln(),ld.textContent=`${n.san}. ${Re.chess.inCheck()?O("Check."):""}`,await Wo()||await uc()}async function uc(){if(Re.isHumanTurn()||Re.result()){Re.phase="human",ln();return}Ht=!0,Re.phase="engine",ln();const i=await Vi.choose(Re.chess.fen(),Re.difficulty);if(!i||Re.isHumanTurn()){Ht=!1,ln();return}const e=Re.moveUci(i);if(!e){Ht=!1,Fn(O("The engine returned an illegal move"));return}Re.phase="animating",await hc(e),Rn.play(e.captured?"capture":Re.chess.inCheck()?"check":"move"),Re.save(),Ht=!1,Re.phase="human",ln(),await Wo()}Ov(st,Rn,()=>{st.setPlayerColor(Re.playerColor),st.sync(Re.chess),st.setHighlights(null,[],Un)});st.onSelect(i=>{if(st.cinema||St.state?.end||Yn||St.active&&(!St.online||!St.state?.ready)||Ht||Re.phase==="finished"||!Re.isHumanTurn()||!vi.classList.contains("hidden"))return;const e=Re.chess.get(i);if(!wn){if(e?.color!==Re.playerColor)return;wn=i;const n=Re.legalMoves(i).map(s=>s.to);st.setHighlights(wn,n,Un),ld.textContent=`${O("Selected square")} ${i}`;return}if(e?.color===Re.playerColor){wn=i,st.setHighlights(wn,Re.legalMoves(i).map(n=>n.to),Un);return}const t=wn;if(!Re.legalMoves(t).some(n=>n.to===i)){Fn(O("Choose a highlighted square"));return}wn=null,Re.needsPromotion(t,i)?(Re.phase="promotion",As.classList.remove("hidden"),As.querySelector("button")?.focus(),As.querySelectorAll("[data-piece]").forEach(n=>{n.onclick=()=>{As.classList.add("hidden"),Xh(t,i,n.dataset.piece)}})):Xh(t,i)});function ud(i,e){Vi.abort(),Re.newGame(i,e),Un=null,wn=null,Ht=!1,st.setPlayerColor(i),st.setTheme(Re.theme),st.sync(Re.chess),st.setHighlights(null,[],null),vi.classList.add("hidden"),wr.classList.add("hidden"),ln(),uc()}Ge("new-game").addEventListener("click",()=>{const i=Ge("color").value,e=i==="random"?Math.random()<.5?"w":"b":i;ud(e,Ge("difficulty").value)});const Xo=Ge("continue");Xo.hidden=!lc.hasSave();Xo.addEventListener("click",()=>{if(!Re.load()){Fn(O("Saved game is corrupted"));return}st.setPlayerColor(Re.playerColor),st.setTheme(Re.theme),st.sync(Re.chess),vi.classList.add("hidden"),ln(),(async()=>await Wo()||await uc())()});Ge("undo").addEventListener("click",()=>{if(Vi.abort(),Ht=!1,!Re.undoDecision()){Fn(O("No moves to undo"));return}wn=null,Un=null,st.sync(Re.chess),st.setHighlights(null,[],null),ln()});Ge("hint").addEventListener("click",()=>{if(Ht||!Re.isHumanTurn())return;const i=Re.legalMoves(),e=i[Math.floor(Math.random()*i.length)];e&&(wn=e.from,st.setHighlights(e.from,[e.to],Un),Fn(`${O("Try")} ${e.from}–${e.to}`))});Ge("camera").addEventListener("click",()=>{po=(po+1)%3,po===1?st.topCamera():po===2?st.flipCamera():st.resetCamera()});const Ul=Ge("menu-sound");function dd(){Ul.innerHTML=za(Rn.enabled),Ul.setAttribute("aria-pressed",String(Rn.enabled)),Ge("sound").innerHTML=za(Rn.enabled),Ge("sound").setAttribute("aria-pressed",String(Rn.enabled))}dd();Ul.onclick=()=>Ge("sound").click();Ge("sound").addEventListener("click",()=>{Rn.toggle(),dd(),vi.classList.contains("hidden")&&Fn(Rn.enabled?O("Sound on"):O("Sound off"))});Ge("theme").addEventListener("click",()=>{Re.theme=Re.theme==="sunset"?"blue":"sunset",st.setTheme(Re.theme),St.active||Re.save(),ln()});Ge("menu-button").addEventListener("click",()=>{if(St.active)return St.leave();Vi.abort(),Ht=!1,vi.classList.remove("hidden"),Xo.hidden=!lc.hasSave()});function qo(i){Ht||Yn||!St.online||(Yn=St.send(void 0,i),ln())}Ge("draw").onclick=()=>qo(St.state?.offered?"accept":"draw");Ge("decline").onclick=()=>qo("decline");const vr=Ge("resign-dialog");Ge("resign").onclick=()=>{vr.returnValue="cancel",vr.showModal()};vr.onclose=()=>{vr.returnValue==="resign"&&!St.state?.end&&qo("resign")};Ge("rematch").onclick=()=>St.active?qo("rematch"):ud(Re.playerColor,Re.difficulty);Ge("save-pgn").addEventListener("click",()=>{const i=St.state?.end;i&&Re.chess.setHeader("Result",i.winner===null?"1/2-1/2":i.winner==="w"?"1-0":"0-1");const e=new Blob([Re.chess.pgn()],{type:"application/x-chess-pgn"}),t=document.createElement("a");t.href=URL.createObjectURL(e),t.download="funny-chess.pgn",t.click(),URL.revokeObjectURL(t.href)});Ge("result-menu").addEventListener("click",()=>{if(St.active)return St.leave();wr.classList.add("hidden"),vi.classList.remove("hidden")});window.addEventListener("beforeunload",()=>Vi.dispose());new URLSearchParams(location.search).has("testMode")&&(window.__quietPeakTest={capture:async i=>{vi.classList.add("hidden"),Re.chess.load("7k/8/8/4q3/4R3/8/8/7K w - - 0 1"),st.sync(Re.chess);try{await st.animateCapture("e4","e5","w",!1,i)}finally{st.sync(Re.chess)}},victory:async(i="w")=>{vi.classList.add("hidden"),await st.playVictory(i)}});async function tx(i){const e=Vh!==i.round;if(e){Vh=i.round,Un=null,wr.classList.add("hidden"),document.querySelector(".shell").classList.add("multiplayer"),Vi.abort(),Re.chess.reset(),Re.playerColor=i.color,st.setPlayerColor(i.color),st.sync(Re.chess);for(const n of["undo","hint"])Ge(n).hidden=!0;Ge("room-link").hidden=!1,document.querySelector(".avatar").innerHTML=Lt("user"),document.querySelector(".actions").classList.add("online-actions")}Yn=!1;const t=Re.chess.history().length;if(i.end&&(vr.close("cancel"),As.classList.add("hidden"),Re.phase="finished",wn=null,st.setHighlights(null,[],Un)),!e&&i.moves.length===t){ln();return}wn=null,As.classList.add("hidden"),Ht=!0;try{for(const n of i.moves.slice(t)){const s=Re.moveUci(n.uci);if(!s)throw Error("Invalid room history");Un=[s.from,s.to],!e&&i.moves.length===t+1&&(st.setHighlights(null,[]),await hc(s,n.exit),Rn.play(s.captured?"capture":Re.chess.inCheck()?"check":"move"))}st.sync(Re.chess),st.setHighlights(null,[],Un),Re.phase=i.end?"finished":"human",await Wo()}finally{Ht=!1,ln()}}Sd(st,Fn);const St=new zv(tx,ln,Fn);window.setInterval(cd,250);st.sync(Re.chess);ln();gd();md();vd();if(!St.active&&(Yo==="cinema"||Yo==="friend")){const i=new URL(location.href);if(i.searchParams.delete("mode"),history.replaceState(history.state,"",i),Yo==="cinema")Ge("cinema").click();else{const e=Ge("friend-back"),t=Ge("create-room"),n=vi.querySelector("h2"),s=[Ge("difficulty").closest("label"),Ge("new-game"),Ge("cinema"),Xo,Ge("resume-room")].filter(r=>!r.hidden);s.forEach(r=>r.hidden=!0),n.textContent=O("Play with a friend"),t.classList.add("primary"),t.lastChild.textContent=O("Create room"),e.hidden=!1,e.onclick=()=>{s.forEach(r=>r.hidden=!1),n.textContent="Funny Chess",t.classList.remove("primary"),t.lastChild.textContent=O("Play with a friend"),e.hidden=!0,t.focus()}}}!St.active&&!Fl&&Vi.init().then(ln);
