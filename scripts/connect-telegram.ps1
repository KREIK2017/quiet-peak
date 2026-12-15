#Requires -Version 7.1
$ErrorActionPreference = 'Stop'
$hook = 'https://funny-chess.pp.ua/api/telegram'
$game = 'https://funny-chess.pp.ua/?tg=1'
$bot = 'FunnyChessGameBot'

function Invoke-ChessBotApi([string]$Method, [hashtable]$Payload) {
    try {
        $response = Invoke-RestMethod -Method Post -Uri "https://api.telegram.org/bot$token/$Method" -MaximumRedirection 0 -TimeoutSec 20 -ContentType 'application/json; charset=utf-8' -Body ($Payload | ConvertTo-Json -Depth 8 -Compress)
    } catch {
        throw "Telegram відхилив запит $Method. Перевірте токен та мережу."
    }
    if (!$response.ok) { throw "Помилка Telegram під час $Method." }
    return $response.result
}

try {
    $token = (Read-Host 'Вставте токен від BotFather лише тут' -MaskInput).Trim()
    if ($token -notmatch '^[0-9]+:[A-Za-z0-9_-]+$') { throw 'Перевірте формат токена.' }
    $me = Invoke-ChessBotApi 'getMe' @{}
    if ($me.username -ne $bot) { throw 'Цей токен належить іншому боту.' }
    $current = Invoke-ChessBotApi 'getWebhookInfo' @{}
    if ($current.url -and $current.url -ne $hook) { throw 'Бот має інший активний вебхук. Налаштування не змінено.' }

    $secret = (Read-Host 'Вставте значення TELEGRAM_WEBHOOK_SECRET з Cloudflare' -MaskInput).Trim()
    if ($secret -notmatch '^[A-Za-z0-9_-]{32,256}$') { throw 'Секрет має складатися з 32–256 символів A-Z, a-z, 0-9, _ або -.' }
    $probe = Invoke-WebRequest -Method Post -Uri $hook -Headers @{'X-Telegram-Bot-Api-Secret-Token'=$secret} -ContentType 'application/json' -Body '{}' -MaximumRedirection 0 -SkipHttpErrorCheck -TimeoutSec 20
    if ($probe.StatusCode -ne 204) { throw 'Worker ще не готовий. Перевірте деплой і TELEGRAM_WEBHOOK_SECRET.' }

    $null = Invoke-ChessBotApi 'setWebhook' @{url=$hook; secret_token=$secret; allowed_updates=@('message')}
    $null = Invoke-ChessBotApi 'setChatMenuButton' @{menu_button=@{type='web_app';text='Play';web_app=@{url=$game}}}
    $null = Invoke-ChessBotApi 'setMyCommands' @{commands=@(
        @{command='start';description='Open Funny Chess'},
        @{command='play';description='Play a game'},
        @{command='language';description='Choose a language'},
        @{command='help';description='How to invite a friend'}
    )}
    $info = Invoke-ChessBotApi 'getWebhookInfo' @{}
    if ($info.url -ne $hook) { throw 'Telegram не підтвердив адресу вебхука.' }
    Write-Host "Вебхук і меню @$bot налаштовано. Перевірте /start та запрошення з другом."
} finally {
    $token = $null
    $secret = $null
}
