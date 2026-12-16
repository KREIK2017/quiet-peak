export const languages={en:'English',uk:'Українська',ru:'Русский'};
export type Language=keyof typeof languages;
const key='funny-chess-language';

function readLanguage():Language{
  const query=new URLSearchParams(location.search).get('lang');
  let saved:string|null=null;
  try{
    saved=localStorage.getItem(key);
    if(query && Object.hasOwn(languages,query))localStorage.setItem(key,query);
  }catch{}
  const value=query && Object.hasOwn(languages,query)?query:saved;
  return value==='uk'||value==='ru'?value:'en';
}
export const language=typeof location==='undefined'?'en':readLanguage();

const messages={
  "Highlights":{"uk":"Найкращі моменти","ru":"Лучшие моменты"},
  "Stop":{"uk":"Зупинити","ru":"Остановить"},
  "Share in Telegram":{"uk":"Поділитися в Telegram","ru":"Поделиться в Telegram"},
  "Share video":{"uk":"Поділитися відео","ru":"Поделиться видео"},
  "Copy clip link":{"uk":"Копіювати посилання на момент","ru":"Копировать ссылку на момент"},
  "Watch highlights":{"uk":"Дивитися моменти","ru":"Смотреть моменты"},
  "Last game highlights":{"uk":"Моменти останньої партії","ru":"Моменты последней партии"},
  "Back to result":{"uk":"До результату","ru":"К результату"},
  "Video format":{"uk":"Формат відео","ru":"Формат видео"},
  "Moment":{"uk":"Момент","ru":"Момент"},
  "Move":{"uk":"Хід","ru":"Ход"},
  "Download the video to share it.":{"uk":"Завантажте відео, щоб ним поділитися.","ru":"Скачайте видео, чтобы им поделиться."},
  "Queen • Seriously?":{"uk":"Ферзь • Серйозно?","ru":"Ферзь • Серьёзно?"},
  "Reactions vs AI":{"uk":"Реакції проти ШІ","ru":"Реакции против ИИ"},
  "Resume local game":{"uk":"Продовжити вдвох","ru":"Продолжить вдвоём"},
  "Settings":{"uk":"Налаштування","ru":"Настройки"},
  "Animations":{"uk":"Анімації","ru":"Анимации"},
  "Full":{"uk":"Звичайні","ru":"Обычные"},
  "Fast ×2":{"uk":"Швидкі ×2","ru":"Быстрые ×2"},
  "Moves only":{"uk":"Лише ходи","ru":"Только ходы"},
  "Off":{"uk":"Вимкнено","ru":"Выкл."},
  "Final scenes":{"uk":"Фінальні сцени","ru":"Финальные сцены"},
  "Idle reactions":{"uk":"Емоції в очікуванні","ru":"Эмоции в ожидании"},
  "Skip":{"uk":"Пропустити","ru":"Пропустить"},
  "Cinema always plays full scenes.":{"uk":"У кінотеатрі сцени завжди відтворюються повністю.","ru":"В кинотеатре сцены всегда воспроизводятся полностью."},
  "System motion reduction is active.":{"uk":"Система обмежує рух.","ru":"Система ограничивает движение."},
  "Analyzing…":{"uk":"Аналізую…","ru":"Анализирую…"},
  "Hint unavailable":{"uk":"Підказка недоступна","ru":"Подсказка недоступна"},
  "Two on one device":{"uk":"Удвох на одному пристрої","ru":"Вдвоём на одном устройстве"},
  "White to move":{"uk":"Хід білих","ru":"Ход белых"},
  "Black to move":{"uk":"Хід чорних","ru":"Ход чёрных"},
  "White wins":{"uk":"Білі перемогли","ru":"Белые победили"},
  "Black wins":{"uk":"Чорні перемогли","ru":"Чёрные победили"},
  "King":{"uk":"Король","ru":"Король"},
  "Pawn • Shield and club":{"uk":"Пішак • Щит і дубинка","ru":"Пешка • Щит и дубинка"},
  "Bishop • On the whistle":{"uk":"Слон • За свистком","ru":"Слон • По свистку"},
  "Rook • Bull rush":{"uk":"Тура • На таран","ru":"Ладья • На таран"},
  "Knight • Full gallop":{"uk":"Кінь • Повним галопом","ru":"Конь • Во весь опор"},
  "King • Royal slap":{"uk":"Король • Королівський ляпас","ru":"Король • Королевская пощёчина"},
  "Queen • Divine judgement":{"uk":"Ферзь • Небесна кара","ru":"Ферзь • Небесная кара"},
  "Expressions • Seven moods":{"uk":"Емоції • Сім настроїв","ru":"Эмоции • Семь настроений"},
  "Missing application root": {"uk":"Відсутній кореневий елемент застосунку","ru":"Нет корневого элемента приложения"},
  "Game panel": {"uk":"Панель партії","ru":"Панель партии"},
  "Save screenshot as PNG": {"uk":"Зберегти знімок PNG","ru":"Сохранить снимок PNG"},
  "Change lighting": {"uk":"Змінити освітлення","ru":"Сменить освещение"},
  "Sound": {"uk":"Звук","ru":"Звук"},
  "Oleksa": {"uk":"Олекса","ru":"Олекса"},
  "White": {"uk":"Білі","ru":"Белые"},
  "Black": {"uk":"Чорні","ru":"Чёрные"},
  "Move list": {"uk":"Запис партії","ru":"Запись партии"},
  "Captured pieces": {"uk":"Взяті фігури","ru":"Взятые фигуры"},
  "Draw": {"uk":"Нічия","ru":"Ничья"},
  "Resign": {"uk":"Здатися","ru":"Сдаться"},
  "Decline": {"uk":"Відхилити","ru":"Отклонить"},
  "Invite": {"uk":"Запросити","ru":"Пригласить"},
  "Undo move": {"uk":"Скасувати хід","ru":"Отменить ход"},
  "Undo": {"uk":"Назад","ru":"Назад"},
  "Show a possible move": {"uk":"Показати можливий хід","ru":"Показать возможный ход"},
  "Hint": {"uk":"Підказка","ru":"Подсказка"},
  "Change view": {"uk":"Змінити ракурс","ru":"Сменить ракурс"},
  "Camera": {"uk":"Камера","ru":"Камера"},
  "Back to menu": {"uk":"До меню","ru":"В меню"},
  "Guest": {"uk":"Гість","ru":"Гость"},
  "Sign in with Telegram": {"uk":"Увійти через Telegram","ru":"Войти через Telegram"},
  "Your color": {"uk":"Ваш колір","ru":"Ваш цвет"},
  "Random": {"uk":"Випадково","ru":"Случайно"},
  "Friend timer": {"uk":"Час із другом","ru":"Время с другом"},
  "Untimed": {"uk":"Без годинника","ru":"Без часов"},
  "min": {"uk":"хв","ru":"мин"},
  "AI level": {"uk":"Рівень ШІ","ru":"Уровень ИИ"},
  "Beginner": {"uk":"Учень","ru":"Новичок"},
  "Tactician": {"uk":"Тактик","ru":"Тактик"},
  "Master": {"uk":"Майстер","ru":"Мастер"},
  "New game": {"uk":"Нова партія","ru":"Новая партия"},
  "Play with a friend": {"uk":"Грати з другом","ru":"Играть с другом"},
  "Cinema": {"uk":"Кінотеатр","ru":"Кинотеатр"},
  "Resume vs AI": {"uk":"Продовжити партію з ШІ","ru":"Продолжить партию с ИИ"},
  "Return to room": {"uk":"Повернутися в кімнату","ru":"Вернуться в комнату"},
  "Room link": {"uk":"Посилання на кімнату","ru":"Ссылка на комнату"},
  "Copy link": {"uk":"Скопіювати посилання","ru":"Копировать ссылку"},
  "Invite via Telegram": {"uk":"Запросити в Telegram","ru":"Пригласить в Telegram"},
  "Join game": {"uk":"Приєднатися до гри","ru":"Присоединиться к игре"},
  "Promote pawn": {"uk":"Перетворення пішака","ru":"Превращение пешки"},
  "Queen": {"uk":"Ферзь","ru":"Ферзь"},
  "Rook": {"uk":"Тура","ru":"Ладья"},
  "Bishop": {"uk":"Слон","ru":"Слон"},
  "Knight": {"uk":"Кінь","ru":"Конь"},
  "Resign?": {"uk":"Здатися?","ru":"Сдаться?"},
  "Your opponent will win this game.": {"uk":"Партія завершиться перемогою суперника.","ru":"Соперник выиграет эту партию."},
  "Cancel": {"uk":"Скасувати","ru":"Отмена"},
  "Rematch": {"uk":"Реванш","ru":"Реванш"},
  "Save moves as PGN": {"uk":"Зберегти ходи PGN","ru":"Сохранить ходы PGN"},
  "Missing element": {"uk":"Відсутній елемент","ru":"Нет элемента"},
  "Accept draw": {"uk":"Прийняти нічию","ru":"Принять ничью"},
  "Draw offered": {"uk":"Нічию запропоновано","ru":"Ничья предложена"},
  "Waiting for friend…": {"uk":"Чекаємо на друга…","ru":"Ждём друга…"},
  "Accept rematch": {"uk":"Прийняти реванш","ru":"Принять реванш"},
  "Offer rematch": {"uk":"Запропонувати реванш","ru":"Предложить реванш"},
  "Connection lost": {"uk":"Зв’язок втрачено","ru":"Связь потеряна"},
  "Friend online": {"uk":"Друг у грі","ru":"Друг в игре"},
  "Friend offline": {"uk":"Друг не в мережі","ru":"Друг не в сети"},
  "Victory": {"uk":"Перемога","ru":"Победа"},
  "Defeat": {"uk":"Поразка","ru":"Поражение"},
  "You play White": {"uk":"Ви граєте білими","ru":"Вы играете белыми"},
  "You play Black": {"uk":"Ви граєте чорними","ru":"Вы играете чёрными"},
  "backup AI": {"uk":"резервний ШІ","ru":"резервный ИИ"},
  "Evening sky": {"uk":"Вечірнє небо","ru":"Вечернее небо"},
  "Blue hour": {"uk":"Синя година","ru":"Синий час"},
  "Reconnecting…": {"uk":"Відновлюємо зв’язок…","ru":"Восстанавливаем связь…"},
  "Confirming move…": {"uk":"Підтверджуємо хід…","ru":"Подтверждаем ход…"},
  "Moving…": {"uk":"Хід…","ru":"Ход…"},
  "Friend’s turn": {"uk":"Хід друга","ru":"Ход друга"},
  "Oleksa is thinking…": {"uk":"Олекса думає…","ru":"Олекса думает…"},
  "Your turn": {"uk":"Ваш хід","ru":"Ваш ход"},
  "check!": {"uk":"шах!","ru":"шах!"},
  "Last move:": {"uk":"Останній хід:","ru":"Последний ход:"},
  "Starting position": {"uk":"Початкова позиція","ru":"Начальная позиция"},
  "The chess court is in session!": {"uk":"Великий шаховий суд розпочато!","ru":"Шахматный суд объявляю открытым!"},
  "Did someone call an air taxi for the throne?": {"uk":"Трон замовляв авіатаксі?","ru":"Трон заказывал аэротакси?"},
  "Moves:": {"uk":"Ходів:","ru":"Ходов:"},
  "Checkmate": {"uk":"Мат","ru":"Мат"},
  "Illegal move": {"uk":"Цей хід неможливий","ru":"Недопустимый ход"},
  "Waiting for connection": {"uk":"Очікуємо на з’єднання","ru":"Ожидаем подключения"},
  "Check.": {"uk":"Шах.","ru":"Шах."},
  "The engine returned an illegal move": {"uk":"Рушій повернув некоректний хід","ru":"Движок вернул недопустимый ход"},
  "Selected square": {"uk":"Обрано поле","ru":"Выбрано поле"},
  "Choose a highlighted square": {"uk":"Оберіть позначене поле","ru":"Выберите отмеченное поле"},
  "Saved game is corrupted": {"uk":"Збереження пошкоджене","ru":"Сохранение повреждено"},
  "No moves to undo": {"uk":"Немає ходу для скасування","ru":"Нечего отменять"},
  "Try": {"uk":"Спробуйте","ru":"Попробуйте"},
  "Sound on": {"uk":"Звук увімкнено","ru":"Звук включён"},
  "Sound off": {"uk":"Звук вимкнено","ru":"Звук выключен"},
  "Create room": {"uk":"Створити кімнату","ru":"Создать комнату"},
  "Court • King behind bars": {"uk":"Суд • Король за ґратами","ru":"Суд • Король за решёткой"},
  "Throne • Air taxi": {"uk":"Трон • Авіатаксі","ru":"Трон • Аэротакси"},
  "Expressions • Six moods": {"uk":"Емоції • Шість настроїв","ru":"Эмоции • Шесть настроений"},
  "Pawn • First step": {"uk":"Пішак • Перший крок","ru":"Пешка • Первый шаг"},
  "Knight • The leap": {"uk":"Кінь • Стрибок","ru":"Конь • Прыжок"},
  "Save frame as PNG": {"uk":"Зберегти кадр PNG","ru":"Сохранить кадр PNG"},
  "Scene": {"uk":"Епізод","ru":"Эпизод"},
  "Color": {"uk":"Колір","ru":"Цвет"},
  "Captured piece": {"uk":"Кого забирають","ru":"Кого забирают"},
  "Pawn": {"uk":"Пішак","ru":"Пешка"},
  "Watch": {"uk":"Переглянути","ru":"Смотреть"},
  "Record": {"uk":"Записати","ru":"Записать"},
  "Save video": {"uk":"Зберегти відео","ru":"Сохранить видео"},
  "Character": {"uk":"Персонаж","ru":"Персонаж"},
  "This browser only supports playback.": {"uk":"У цьому браузері доступний лише перегляд.","ru":"В этом браузере доступен только просмотр."},
  "Recording…": {"uk":"Триває запис…","ru":"Идёт запись…"},
  "Playing…": {"uk":"Триває показ…","ru":"Идёт показ…"},
  "Preparing video ·":{"uk":"Готуємо відео ·","ru":"Готовим видео ·"},
  "Finishing video…":{"uk":"Завершуємо запис…","ru":"Завершаем запись…"},
  "frames": {"uk":"кадрів","ru":"кадров"},
  "Frame export unavailable": {"uk":"Покадровий експорт недоступний","ru":"Покадровый экспорт недоступен"},
  "Recording in real time…": {"uk":"Запис у реальному часі…","ru":"Запись в реальном времени…"},
  "Replay": {"uk":"Повторити","ru":"Повторить"},
  "Playback finished.": {"uk":"Показ завершено.","ru":"Показ завершён."},
  "Recording failed. Try Chromium.": {"uk":"Не вдалося записати відео. Спробуйте Chromium.","ru":"Не удалось записать видео. Попробуйте Chromium."},
  "Could not play this scene.": {"uk":"Не вдалося показати сцену.","ru":"Не удалось показать сцену."},
  "Download": {"uk":"Завантажити","ru":"Скачать"},
  "MB": {"uk":"МБ","ru":"МБ"},
  "Recording ready.": {"uk":"Запис готовий.","ru":"Запись готова."},
  "The browser returned no video.": {"uk":"Браузер не повернув відео.","ru":"Браузер не вернул видео."},
  "This game is open in another tab.": {"uk":"Партію відкрито в іншій вкладці.","ru":"Партия открыта в другой вкладке."},
  "Both seats are taken.": {"uk":"Обидва місця вже зайняті.","ru":"Оба места уже заняты."},
  "This room is missing or has expired.": {"uk":"Кімната не існує або термін її дії минув.","ru":"Комната не существует или срок её действия истёк."},
  "Room unavailable": {"uk":"Кімната недоступна","ru":"Комната недоступна"},
  "Invite a friend": {"uk":"Запросіть друга","ru":"Пригласите друга"},
  "Send the link. The game starts when your friend joins. The room expires 24 hours after the last move.": {"uk":"Надішліть посилання. Партія почнеться, коли друг приєднається. Кімната діє 24 години після останнього ходу.","ru":"Отправьте ссылку. Партия начнётся, когда друг присоединится. Комната действует 24 часа после последнего хода."},
  "Connecting…": {"uk":"Підключення…","ru":"Подключение…"},
  "Waiting for the server.": {"uk":"Очікуємо на відповідь сервера.","ru":"Ожидаем ответа сервера."},
  "Creating room…": {"uk":"Створюємо кімнату…","ru":"Создаём комнату…"},
  "Preparing your invite link.": {"uk":"Готуємо посилання для друга.","ru":"Готовим ссылку для друга."},
  "Too many rooms. Try again in a minute.": {"uk":"Забагато кімнат. Спробуйте за хвилину.","ru":"Слишком много комнат. Попробуйте через минуту."},
  "Could not create a room. Check your connection and allow browser storage.": {"uk":"Не вдалося створити кімнату. Перевірте з’єднання та дозвіл на зберігання даних у браузері.","ru":"Не удалось создать комнату. Проверьте соединение и разрешите хранение данных в браузере."},
  "Link copied": {"uk":"Посилання скопійовано","ru":"Ссылка скопирована"},
  "Copied! Send the link to your friend and keep this tab open.": {"uk":"Скопійовано! Надішліть посилання другу й залиште цю вкладку відкритою.","ru":"Готово! Отправьте ссылку другу и оставьте вкладку открытой."},
  "Copy the selected link.": {"uk":"Скопіюйте виділене посилання.","ru":"Скопируйте выделенную ссылку."},
  "Check the room link.": {"uk":"Перевірте посилання на кімнату.","ru":"Проверьте ссылку на комнату."},
  "You’re invited": {"uk":"Вас запрошено","ru":"Вас пригласили"},
  "Your seat will be saved in this browser. No sign-up required.": {"uk":"Місце закріпиться за цим браузером. Реєстрація не потрібна.","ru":"Место закрепится за этим браузером. Регистрация не нужна."},
  "Allow browser storage.": {"uk":"Дозвольте зберігання даних у браузері.","ru":"Разрешите хранение данных в браузере."},
  "Move rejected. Updating position…": {"uk":"Хід відхилено. Оновлюємо позицію…","ru":"Ход отклонён. Обновляем позицию…"},
  "Could not restore the position. Reload the page.": {"uk":"Не вдалося відновити позицію. Оновіть сторінку.","ru":"Не удалось восстановить позицию. Обновите страницу."},
  "Restoring connection…": {"uk":"Відновлюємо з’єднання…","ru":"Восстанавливаем соединение…"},
  "Server unavailable. Try reloading the page.": {"uk":"Сервер не відповідає. Спробуйте оновити сторінку.","ru":"Сервер не отвечает. Попробуйте обновить страницу."},
  "First sign-in creates a profile with your name and photo.": {"uk":"Перший вхід створить профіль із ніком і фото.","ru":"При первом входе создаётся профиль с ником и фото."},
  "Sign out": {"uk":"Вийти","ru":"Выйти"},
  "Reopen the game via @FunnyChessGameBot.": {"uk":"Відкрий гру заново через @FunnyChessGameBot.","ru":"Откройте игру заново через @FunnyChessGameBot."},
  "Sign-in canceled.": {"uk":"Вхід скасовано.","ru":"Вход отменён."},
  "Sign-in failed. Reopen the game and try again.": {"uk":"Не вдалося підтвердити вхід. Відкрий гру заново й повтори спробу.","ru":"Не удалось войти. Откройте игру заново и повторите попытку."},
  "Could not sign out. Try again.": {"uk":"Не вдалося вийти. Спробуй ще раз.","ru":"Не удалось выйти. Попробуйте ещё раз."},
  "PNG screenshot": {"uk":"Знімок PNG","ru":"Снимок PNG"},
  "Funny Chess screenshot": {"uk":"Знімок Funny Chess","ru":"Снимок Funny Chess"},
  "Close": {"uk":"Закрити","ru":"Закрыть"},
  "Download PNG": {"uk":"Завантажити PNG","ru":"Скачать PNG"},
  "Share": {"uk":"Поділитися","ru":"Поделиться"},
  "Could not save the PNG. Try again.": {"uk":"Не вдалося створити знімок PNG. Спробуйте ще раз.","ru":"Не удалось создать снимок PNG. Попробуйте ещё раз."},
  "♟ Play Funny Chess with me! I’m waiting at the board.": {"uk":"♟ Зіграємо у Funny Chess? Твій суперник уже за дошкою!","ru":"♟ Сыграем в Funny Chess? Я уже за доской!"},
  "UFO • First contact": {"uk":"НЛО • Контакт на дошці","ru":"НЛО • Контакт на доске"},
  "Piano • The final chord": {"uk":"Рояль • Останній акорд","ru":"Рояль • Последний аккорд"},
  "Balloon • No ticket": {"uk":"Повітряна куля • Без квитка","ru":"Воздушный шар • Без билета"},
  "Whale • Making waves": {"uk":"Кит • Море по коліна","ru":"Кит • Море по колено"},
  "Magician • A rabbit for a queen": {"uk":"Фокусник • Кролик замість ферзя","ru":"Фокусник • Кролик вместо ферзя"},
  "Pterodactyl • Lunch from above": {"uk":"Птеродактиль • Обід з неба","ru":"Птеродактиль • Обед с неба"},
  "Police • Under arrest": {"uk":"Поліція • Шаховий арешт","ru":"Полиция • Шахматный арест"},
  "Trapdoor • Going down": {"uk":"Пастка • Мінус поверх","ru":"Ловушка • Этажом ниже"},
  "Pistol • Black to move": {"uk":"Пістолет • Хід чорних","ru":"Пистолет • Ход чёрных"},
  "3D chessboard. Select a piece, then a destination square.": {"uk":"Тривимірна шахова дошка. Клацніть фігуру, потім поле призначення.","ru":"Трёхмерная шахматная доска. Выберите фигуру, затем поле назначения."},
  "Stalemate": {"uk":"Пат","ru":"Пат"},
  "Insufficient material": {"uk":"Недостатньо матеріалу","ru":"Недостаточно материала"},
  "Threefold repetition": {"uk":"Триразове повторення позиції","ru":"Троекратное повторение позиции"},
  "Fifty-move rule": {"uk":"Правило 50 ходів","ru":"Правило 50 ходов"},
  "Time expired": {"uk":"Час вичерпано","ru":"Время истекло"},
  "Resignation": {"uk":"Здача","ru":"Сдача"},
  "Draw by agreement": {"uk":"За згодою гравців","ru":"По соглашению игроков"},
  "Draw by chess rules": {"uk":"Нічия за правилами шахів","ru":"Ничья по правилам шахмат"},
  "Game over": {"uk":"Партію завершено","ru":"Партия завершена"},
  "Your turn — check!": {"uk":"Ваш хід — шах!","ru":"Ваш ход — шах!"},
  "No moves yet": {"uk":"Ще немає ходів","ru":"Ходов пока нет"},
  "Language": {"uk":"Мова","ru":"Язык"},
  "Telegram is unavailable. You can play as a guest.": {"uk":"Telegram недоступний. Можна грати як гість.","ru":"Telegram недоступен. Можно играть как гость."},
  "Player": {"uk":"Гравець","ru":"Игрок"},
  "Confirm sign-in in Telegram and return here.": {"uk":"Підтвердь вхід у Telegram і повернися сюди.","ru":"Подтверди вход в Telegram и вернись сюда."},
  "Verifying your profile…": {"uk":"Перевіряємо профіль…","ru":"Проверяем профиль…"},
  "Welcome to the Funny Chess team!": {"uk":"Вітаємо в команді Funny Chess!","ru":"Добро пожаловать в команду Funny Chess!"},
  "Allow cookies to stay signed in.": {"uk":"Дозволь файли cookie, щоб залишатися в профілі.","ru":"Разреши файлы cookie, чтобы оставаться в профиле."},
  "Sign-in timed out. Allow pop-ups and try again.": {"uk":"Час входу вичерпано. Дозволь спливні вікна й спробуй ще раз.","ru":"Время входа истекло. Разреши всплывающие окна и попробуй снова."},
};
type Message=keyof typeof messages;
export function t(message:Message):string{
  return language==='en'?message:messages[message][language];
}

// Existing saved games and room events carry Ukrainian result strings.
const results:Message[]=["Draw","Victory","Defeat","Checkmate","Stalemate","Insufficient material","Threefold repetition","Fifty-move rule","Time expired","Resignation","Draw by agreement","Draw by chess rules","Game over"];
export function resultText(value:string){
  const key=results.find(k=>messages[k].uk===value);
  return key?t(key):value;
}

export function bindLanguage(){
  document.documentElement.lang=language;
  document.documentElement.style.setProperty('--empty-moves',JSON.stringify(t('No moves yet')));
  document.documentElement.style.setProperty('--history-label',JSON.stringify(t('Move list')));
  const select=document.querySelector<HTMLSelectElement>('#language')!;
  for(const [code,label] of Object.entries(languages))select.add(new Option(label,code));
  select.value=language;
  const settings=document.querySelectorAll<HTMLSelectElement>('#color,#minutes,#difficulty');
  const stateKey=key+'-settings';
  try{
    const saved=JSON.parse(sessionStorage.getItem(stateKey)??'null');
    sessionStorage.removeItem(stateKey);
    for(const input of settings){
      if(Array.from(input.options).some(option=>option.value===saved?.[input.id]))input.value=saved[input.id];
    }
  }catch{}
  select.onchange=()=>{
    const url=new URL(location.href);
    if(!document.getElementById('friend-back')!.hidden)url.searchParams.set('mode','friend');
    try{
      sessionStorage.setItem(stateKey,JSON.stringify(Object.fromEntries(Array.from(settings,s=>[s.id,s.value]))));
      localStorage.setItem(key,select.value);
      url.searchParams.delete('lang');
    }catch{url.searchParams.set('lang',select.value)}
    location.replace(url.href);
  };
}
