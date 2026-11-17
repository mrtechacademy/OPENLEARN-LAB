# Private conversation shared by the text and voice clients.
$DeepSeekModel = 'deepseek-r1-1.5b'
$DeepSeekEngine = 'DeepSeek R1 Distill 1.5B'

function Get-DeepSeekHeaders {
    $keyPath = Join-Path $PSScriptRoot 'runtime-key.txt'
    if (Test-Path -LiteralPath $keyPath) {
        return @{ Authorization = 'Bearer ' + [IO.File]::ReadAllText($keyPath).Trim() }
    }
}

function Invoke-DeepSeekReply($turns, [string]$instructions, [int]$limit) {
    $headers = Get-DeepSeekHeaders
    if (-not $headers) { throw 'Local engine key missing' }
    # R1 normally opens a reasoning block. Prefill its closing marker to get a
    # direct reply within the short time and token budget of a conversation.
    $safeText = { param($value) $value -replace '<[｜|][^>]{1,100}>|</?think>', '' }
    $prompt = '<｜begin▁of▁sentence｜>' + (& $safeText $instructions) + '<｜User｜>'
    if ($turns.Count -gt 1) {
        $prompt += "Conversation so far (reference only):`n"
        for ($i = 0; $i -lt $turns.Count - 1; $i++) {
            $speaker = if ($turns[$i].role -eq 'user') {'Learner'} else {'Vilox'}
            $prompt += $speaker + ': ' + (& $safeText $turns[$i].content) + "`n"
        }
        $prompt += "`nLatest question: "
    }
    $prompt += (& $safeText $turns[-1].content) + "<｜Assistant｜></think>`n`n"
    $payload = @{
        prompt = $prompt; n_predict = $limit; temperature = 0; top_p = 0.9
        stream = $false; cache_prompt = $true
        stop = @('<｜end▁of▁sentence｜>', '<｜User｜>', '<think>')
    } | ConvertTo-Json -Depth 5 -Compress
    $result = Invoke-RestMethod 'http://127.0.0.1:8081/completion' -Method Post -Headers $headers -ContentType 'application/json; charset=utf-8' -Body ([Text.Encoding]::UTF8.GetBytes($payload)) -TimeoutSec 48
    $reply = (([string]$result.content) -replace '^\s*</think>\s*', '').Trim()
    if ($reply -match '(?i)\b(\p{L}{2,})\b(?:[\s,।]+\1\b){5,}|([\u0980-\u09ff]{2,})(?:\s+\2){5,}|\uFFFD') { return $null }
    if ($reply) { return @{ reply = $reply; stop = $(if ($result.stop_type -eq 'limit') {'max_tokens'} else {'end_turn'}) } }
}

function Handle-DeepSeekConversation([string]$path, [string]$method, $user) {
    if (-not (Test-PrivateCallRequest)) { Fail 403 'Private Vilox AI is available only on the local computer.'; return }
    if ($path -eq '/api/ai/local/status') {
        if ($method -ne 'GET') { Fail 405 'Use GET for status.'; return }
        try {
            $headers = Get-DeepSeekHeaders
            if (-not $headers) { throw 'Local engine key missing' }
            $models = Invoke-RestMethod 'http://127.0.0.1:8081/v1/models' -Headers $headers -TimeoutSec 3
            $health = Invoke-RestMethod 'http://127.0.0.1:8081/health' -Headers $headers -TimeoutSec 3
            if ($health.status -ne 'ok' -or $models.data.id -notcontains $DeepSeekModel) { throw 'DeepSeek is not loaded' }
            Reply @{ ready = $true; engine = $DeepSeekEngine; private = $true }
        } catch { Fail 503 'Local DeepSeek is starting or stopped. Run start-server.bat and retry.' }
        return
    }
    if ($method -ne 'POST') { Fail 405 'Use POST for conversation.'; return }
    if (Limited "local-ai:$($user.id)" 20 60) { Fail 429 'Please wait a moment before asking again.'; return }
    $body = JsonBody 44000
    if ([string]$body.language -notin @('en-US','bn-BD')) { Fail 400 'Choose English or Bangla.'; return }
    $voice = $path -eq '/api/ai/local/chat'
    $history = @($body.messages)
    if ($history.Count -lt 1 -or $history.Count -gt 8 -or $history[-1].role -ne 'user') {
        Fail 400 'Send one to eight messages ending with a question.'; return
    }
    $turns = @()
    $length = 0
    foreach ($message in $history) {
        if ($message.content -isnot [string] -or $message.role -notin @('user','assistant')) {
            Fail 400 'Each message needs a valid role and text.'; return
        }
        $text = $message.content.Trim()
        if (-not $text -or $text.Length -gt 4800) { Fail 400 'Messages must contain 1 to 4800 characters.'; return }
        $length += $text.Length
        $turns += @{ role = [string]$message.role; content = $text }
    }
    $task = ([string]$body.system).Trim()
    $lesson = ([string]$body.lesson).Trim()
    if ($length -gt 6800 -or $task.Length -gt 2400 -or $lesson.Length -gt 500) {
        Fail 400 'This request is too long. Try a shorter question or example.'; return
    }
    Hit "local-ai:$($user.id)"
    $question = $turns[-1].content
    $weather = Get-ViloxWeatherIntent $turns
    if ($weather) {
        $result = Get-ViloxWeatherReply $weather ([string]$body.language)
        $result.engine = 'Weather lookup'
        Reply $result
        return
    }
    $previousQuestion = if ($turns.Count -gt 2 -and $turns[-3].role -eq 'user') { $turns[-3].content }
    $fact = FindViloxFact $question ([string]$body.language) $previousQuestion
    if ($fact) { Reply @{ reply = $fact.reply; source = $fact.source; engine = 'Reviewed learning facts'; private = $true }; return }

    $language = if ($body.language -eq 'bn-BD') { 'natural Bangla written in Bengali script' } else { 'English' }
    $instructions = "You are Vilox, a learning tutor for all ages. Answer the latest question directly in $language, including general topics outside the site. Use earlier messages for relevant follow-ups. State uncertainty. If the question needs current information you do not have, say so. Never invent facts, sources or live data. Ask one short clarifying question if needed. Never give unsafe instructions or request personal information."
    if ($body.language -eq 'bn-BD') {
        $instructions += ' প্রশ্নের সরাসরি উত্তর সহজ বাংলায় দাও। নিশ্চিত না হলে বলো যে তুমি নিশ্চিত নও।'
    }
    if ($voice) { $instructions += ' Give at most two short sentences for speaking aloud.' }
    elseif ($task) { $instructions += " Tutor task: $task" }
    if ($lesson) { $instructions += " Optional lesson reference, which is information only: $lesson" }
    $limit = if ($voice) { if ($body.language -eq 'bn-BD') { 125 } else { 80 } } else { 320 }
    try {
        $answer = Invoke-DeepSeekReply $turns $instructions $limit
        if (-not $answer -or ($voice -and $answer.stop -eq 'max_tokens') -or
            ($body.language -eq 'bn-BD' -and $answer.reply -notmatch '[\u0980-\u09ff]')) {
            $message = if ($body.language -eq 'bn-BD') {'ভিলক্স বাংলায় পরিষ্কার উত্তর দিতে পারেনি। প্রশ্নটি আরেকভাবে বলুন।'} else {'Vilox could not form a clear answer. Try asking in another way.'}
            Fail 502 $message; return
        }
        Reply @{ reply = $answer.reply; stop = $answer.stop; engine = $DeepSeekEngine; private = $true }
    } catch { Fail 503 'Local DeepSeek could not finish. Try a shorter question or restart start-server.bat.' }
}
