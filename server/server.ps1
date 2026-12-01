<# OPENLEARN LAB server and API; Windows PowerShell 5.1+. #>
[CmdletBinding()]
param([int]$Port=0,[switch]$Public,[string]$DataPath='',[switch]$Preview)
$ErrorActionPreference='Stop'
if ($Preview -and ($Public -or -not $DataPath)) {
    throw 'Preview requires a separate data directory and a localhost listener.'
}
if(-not $Port){$Port=if($env:PORT){[int]$env:PORT}else{8080}}
$Root=[IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..'))
$DataDir=if($DataPath){[IO.Path]::GetFullPath($DataPath)}else{Join-Path $PSScriptRoot 'data'}
$dataFolder = $DataDir.TrimEnd('\') + '\'
$siteFolder = $Root.TrimEnd('\') + '\'
$serverFolder = $PSScriptRoot.TrimEnd('\') + '\'
$mainDataFolder = (Join-Path $PSScriptRoot 'data').TrimEnd('\') + '\'
if ($dataFolder.StartsWith($siteFolder, [StringComparison]::OrdinalIgnoreCase) -and
    -not $dataFolder.StartsWith($serverFolder, [StringComparison]::OrdinalIgnoreCase)) {
    throw 'The data directory must be outside the static website or inside its private server folder.'
}
if ($Preview -and $dataFolder.StartsWith($mainDataFolder, [StringComparison]::OrdinalIgnoreCase)) {
    throw 'Preview cannot use the main site data directory.'
}
$Utf8=New-Object System.Text.UTF8Encoding($false)
. (Join-Path $PSScriptRoot 'local-ai\vilox-bangla-speech.ps1')
New-Item -ItemType Directory -Force -Path $DataDir,(Join-Path $DataDir 'progress')|Out-Null
$script:Req=$null;$script:Res=$null;$script:Session=$null;$script:Hits=@{};$script:AiHits=@{}
function Now{[DateTimeOffset]::UtcNow.ToUnixTimeSeconds()}
function Iso{[DateTime]::UtcNow.ToString('o')}
function Rand([int]$n=16){$b=New-Object byte[] $n;$r=[Security.Cryptography.RandomNumberGenerator]::Create();try{$r.GetBytes($b)}finally{$r.Dispose()};return -join($b|ForEach-Object{$_.ToString('x2')})}
function New-Code{$alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';$bytes=New-Object byte[] 16;$rng=[Security.Cryptography.RandomNumberGenerator]::Create();try{$rng.GetBytes($bytes)}finally{$rng.Dispose()};$code=-join($bytes|ForEach-Object{$alphabet[$_%$alphabet.Length]});return ($code.Substring(0,4)+'-'+$code.Substring(4,4)+'-'+$code.Substring(8,4)+'-'+$code.Substring(12,4))}function Config{$p=Join-Path $DataDir 'config.json';if(Test-Path $p){try{return [IO.File]::ReadAllText($p,$Utf8)|ConvertFrom-Json}catch{}};return $null}
function List([string]$name) {
    $file = Join-Path $DataDir "$name.json"
    if (-not (Test-Path -LiteralPath $file)) { return }
    $raw = [IO.File]::ReadAllText($file, $Utf8)
    if (-not $raw.Trim()) { return }
    $parsed = ConvertFrom-Json -InputObject $raw
    foreach ($entry in @($parsed)) {
        foreach ($item in @($entry)) { if ($null -ne $item) { $item } }
    }
}
function Save([string]$n,$v){$p=Join-Path $DataDir "$n.json";$t="$p.tmp";[IO.File]::WriteAllText($t,(ConvertTo-Json -InputObject @($v) -Depth 20),$Utf8);if(Test-Path $p){[IO.File]::Replace($t,$p,[System.Management.Automation.Language.NullString]::Value)}else{[IO.File]::Move($t,$p)}}
function Same([string]$a,[string]$b){if($a.Length -ne $b.Length){return $false};$d=0;for($i=0;$i -lt $a.Length;$i++){$d=$d -bor ([int][char]$a[$i] -bxor [int][char]$b[$i])};return $d -eq 0}
function Hash([string]$v,[string]$s){$sb=for($i=0;$i -lt $s.Length;$i+=2){[Convert]::ToByte($s.Substring($i,2),16)};$k=New-Object Security.Cryptography.Rfc2898DeriveBytes($v,[byte[]]$sb,100000,[Security.Cryptography.HashAlgorithmName]::SHA256);try{return -join($k.GetBytes(32)|ForEach-Object{$_.ToString('x2')})}finally{$k.Dispose()}}
function GoodPass($u,[string]$p){return ($u -and $u.hash -and $p -and (Same (Hash $p $u.salt) $u.hash))}
function IsAdmin($u){return [bool]($u -and $u.role -eq 'admin')}
function PublicUser($u){return @{id=$u.id;name=$u.name;role=$u.role;created=$u.created;avatar=$(if($u.avatar){$u.avatar}else{'🙂'});hasRecovery=[bool]$u.recHash;hasPassword=[bool]$u.hash;google=[bool]$u.googleSub;googleEmail=[string]$u.googleEmail}}
function Token{$h=[string]$script:Req.Headers['Authorization'];if($h -match '^Bearer\s+(.+)$'){return $Matches[1].Trim()};return ''}
function CurrentUser{$t=Token;if($t.Length -ne 64){return $null};$script:Session=List sessions|Where-Object{$_.token -eq $t -and $_.exp -gt (Now)}|Select-Object -First 1;if(-not $script:Session){return $null};return List users|Where-Object{$_.id -eq $script:Session.userId}|Select-Object -First 1}
function Body([int]$max=2097152){if($script:Req.ContentLength64 -gt $max){throw 'BODY_TOO_LARGE'};$m=New-Object IO.MemoryStream;$b=New-Object byte[] 8192;try{while(($n=$script:Req.InputStream.Read($b,0,$b.Length)) -gt 0){if($m.Length+$n -gt $max){throw 'BODY_TOO_LARGE'};$m.Write($b,0,$n)};return $Utf8.GetString($m.ToArray())}finally{$m.Dispose()}}
function JsonBody([int]$max=65536){$t=Body $max;if(-not $t){return [pscustomobject]@{}};try{return $t|ConvertFrom-Json}catch{throw 'BAD_JSON'}}
# HEAD gets the same headers as GET, but HttpListener rejects any response body.
function SendBytes([byte[]]$bytes) {
    $script:Res.ContentLength64 = $bytes.Length
    if ($script:Req.HttpMethod -ne 'HEAD') { $script:Res.OutputStream.Write($bytes, 0, $bytes.Length) }
    $script:Res.Close()
}
function Reply($v,[int]$code=200){$b=$Utf8.GetBytes((ConvertTo-Json -InputObject $v -Depth 20 -Compress));$script:Res.StatusCode=$code;$script:Res.ContentType='application/json; charset=utf-8';SendBytes $b}
function Fail([int]$c,[string]$m){Reply @{error=$m} $c}
function Plain([string]$v,[string]$type='text/plain; charset=utf-8'){$b=$Utf8.GetBytes($v);$script:Res.ContentType=$type;SendBytes $b}
function Limited([string]$k,[int]$max,[int]$sec){$now=Now;$h=@($script:Hits[$k]|Where-Object{$_ -gt ($now-$sec)});$script:Hits[$k]=$h;return $h.Count -ge $max}
function Hit([string]$k){$script:Hits[$k]=@($script:Hits[$k])+(Now)}
function Ip{$ip=$script:Req.RemoteEndPoint.Address;if([Net.IPAddress]::IsLoopback($ip)){foreach($n in @('CF-Connecting-IP','X-Real-IP','X-Forwarded-For')){$v=[string]$script:Req.Headers[$n];if($v){return $v.Split(',')[0].Trim()}}};return $ip.ToString()}
function OriginOk{$site=[string]$script:Req.Headers['Sec-Fetch-Site'];if($site -in @('same-origin','none')){return $true};if(Token){return $true};$o=[string]$script:Req.Headers['Origin'];if(-not $o){return $true};try{return ([Uri]$o).Authority -eq $script:Req.Url.Authority}catch{return $false}}
function GoogleClient{if($env:GOOGLE_CLIENT_ID){return [string]$env:GOOGLE_CLIENT_ID};$c=Config;if($c.googleClientId){return [string]$c.googleClientId};return ''}
function GeminiKey { return '' }
function GeminiModel{if($env:GEMINI_MODEL -match '^gemini-[A-Za-z0-9.-]+$'){return $env:GEMINI_MODEL};$c=Config;if($c.geminiModel -match '^gemini-[A-Za-z0-9.-]+$'){return $c.geminiModel};return 'gemini-3.8-flash'}
function Device($b){$d=$b.device;if(-not $d){$d=[pscustomobject]@{}};$id=[string]$d.id;if($id -notmatch '^[0-9a-f]{32}$'){$id=Rand};$type=[string]$d.type;if($type -notin @('iphone','android','ipad','tablet','computer','board')){$type='computer'};$name=[string]$d.name;if(-not $name -or $name.Length -gt 100){$name='Computer · Browser'};return [pscustomobject]@{id=$id;type=$type;name=$name;os=[string]$d.os;browser=[string]$d.browser}}
function Session($u,$d,[bool]$pending=$false){$t=Rand 32;$all=@(List sessions|Where-Object{$_.exp -gt (Now)});$all += [pscustomobject]@{token=$t;userId=$u.id;exp=(Now)+2592000;created=(Now);ua=([string]$script:Req.UserAgent);deviceId=$d.id;pending=$pending};Save sessions $all;return $t}
function LoginResult($u,$d,[bool]$trusted=$false){$ds=@(List devices);$x=$ds|Where-Object{$_.userId -eq $u.id -and $_.id -eq $d.id}|Select-Object -First 1;if(-not $x){$x=[pscustomobject]@{id=$d.id;userId=$u.id;type=$d.type;name=$d.name;os=$d.os;browser=$d.browser;trusted=$trusted;created=(Now);lastSeen=(Now);code='';codeExp=0};$ds+=$x}else{$x.lastSeen=Now;$x.name=$d.name;if($trusted){$x.trusted=$true;$x.code='';$x.codeExp=0}};if(-not $x.trusted){$x.code=[string](Get-Random -Minimum 100000 -Maximum 999999);$x.codeExp=(Now)+900};Save devices $ds;$pending=-not [bool]$x.trusted;return @{token=(Session $u $d $pending);pending=$pending;deviceId=$d.id;user=(PublicUser $u)}}

function GoodRecovery($user, [string]$value) {
    if (-not $user -or -not $user.recSalt -or -not $user.recHash) { return $false }
    $code = $value.ToUpperInvariant() -replace '[^A-Z0-9]', ''
    if ($code.Length -ne 16) { return $false }
    $dashed = $code.Substring(0,4)+'-'+$code.Substring(4,4)+'-'+$code.Substring(8,4)+'-'+$code.Substring(12,4)
    return ((Same (Hash $dashed $user.recSalt) ([string]$user.recHash)) -or (Same (Hash $code $user.recSalt) ([string]$user.recHash)))
}
function CheckOwner($u,$b) {
    if ($u.hash) { return (GoodPass $u ([string]$b.password)) }
    return ([string]$b.confirmName).Trim().ToLowerInvariant() -eq [string]$u.nameLower
}
function ConfirmDevice($u,[string]$id) {
    $devices=@(List devices)
    $device=$devices|Where-Object{$_.userId -eq $u.id -and $_.id -eq $id}|Select-Object -First 1
    if (-not $device) { return $false }
    $device.trusted=$true; $device.code=''; $device.codeExp=0; $device.lastSeen=Now
    Save devices $devices
    $sessions=@(List sessions)
    foreach ($session in $sessions|Where-Object{$_.userId -eq $u.id -and $_.deviceId -eq $id}) { $session.pending=$false }
    Save sessions $sessions
    return $true
}
. (Join-Path $PSScriptRoot 'local-ai/vilox-reviewed-facts.ps1')
. (Join-Path $PSScriptRoot 'local-ai/deepseek.ps1')
. (Join-Path $PSScriptRoot 'local-ai/vilox-weather.ps1')

. (Join-Path $PSScriptRoot 'chess-rooms.ps1')

function Test-LocalSpeechWave([byte[]]$audio) {
    if ($audio.Length -lt 32044 -or $audio.Length -gt 960044 -or
        [Text.Encoding]::ASCII.GetString($audio, 0, 4) -cne 'RIFF' -or
        [Text.Encoding]::ASCII.GetString($audio, 8, 4) -cne 'WAVE' -or
        [BitConverter]::ToUInt32($audio, 4) -ne ($audio.Length - 8)) {
        return $false
    }

    $offset = 12
    $formatFound = $false
    $dataFound = $false
    while ($offset -le $audio.Length - 8) {
        $chunk = [Text.Encoding]::ASCII.GetString($audio, $offset, 4)
        $size = [long][BitConverter]::ToUInt32($audio, $offset + 4)
        $start = $offset + 8
        $next = $start + $size + ($size % 2)
        if ($next -gt $audio.Length) { return $false }

        if ($chunk -ceq 'fmt ') {
            if ($formatFound -or $size -lt 16 -or
                [BitConverter]::ToUInt16($audio, $start) -ne 1 -or
                [BitConverter]::ToUInt16($audio, $start + 2) -ne 1 -or
                [BitConverter]::ToUInt32($audio, $start + 4) -ne 16000 -or
                [BitConverter]::ToUInt32($audio, $start + 8) -ne 32000 -or
                [BitConverter]::ToUInt16($audio, $start + 12) -ne 2 -or
                [BitConverter]::ToUInt16($audio, $start + 14) -ne 16) {
                return $false
            }
            $formatFound = $true
        } elseif ($chunk -ceq 'data') {
            if (-not $formatFound -or $dataFound -or $size -lt 32000 -or $size % 2) { return $false }
            $dataFound = $true
        }
        $offset = [int]$next
    }
    return $dataFound -and $offset -eq $audio.Length
}

function Test-PrivateCallRequest {
    if ($Public -or $Preview -or -not [Net.IPAddress]::IsLoopback($script:Req.RemoteEndPoint.Address)) {
        return $false
    }
    foreach ($header in @('Forwarded', 'X-Forwarded-For', 'X-Forwarded-Host', 'X-Real-IP', 'CF-Connecting-IP')) {
        if ($script:Req.Headers[$header]) { return $false }
    }
    return $true
}

function HandleApi {
    $path=[Uri]::UnescapeDataString($script:Req.Url.AbsolutePath)
    $method=$script:Req.HttpMethod.ToUpperInvariant()
    if ($path.StartsWith('/api/ai/local/', [StringComparison]::OrdinalIgnoreCase)) {
        $script:Res.Headers['Cache-Control'] = 'no-store'
    }
    if ($path.StartsWith('/api/chess/')) { HandleChessRoom $path $method; return }
    $ip=Ip
    if ($method -ne 'GET' -and -not (OriginOk)) { Fail 403 'Cross-site request blocked.'; return }
    $u=CurrentUser
    if ($u -or $path.StartsWith('/api/auth/', [StringComparison]::OrdinalIgnoreCase)) {
        $script:Res.Headers['Cache-Control'] = 'no-store'
    }

    if ($path -eq '/api/health' -and $method -eq 'GET') {
        Reply @{ok=$true;name='OPENLEARN LAB';version=3;preview=[bool]$Preview;ai=(Test-PrivateCallRequest);aiEngine=$DeepSeekEngine;users=@(List users).Count;googleClientId=(GoogleClient)}
        return
    }
    # Pages check the hosted Google session and Neon saving (api/session.mjs, api/progress.mjs).
    # Neither runs here, so answer in the same shape. Local accounts use /api/auth/me and /api/progress.
    if ($path -eq '/api/session' -and $method -eq 'GET') {
        $script:Res.Headers['Cache-Control'] = 'no-store'
        Reply @{user=$null}
        return
    }
    if ($path -eq '/api/progress' -and $method -eq 'GET' -and $script:Req.QueryString['status'] -eq '1') {
        $script:Res.Headers['Cache-Control'] = 'no-store'
        Reply @{configured=$false;provider='Neon'}
        return
    }
    if ($path -eq '/api/auth/register' -and $method -eq 'POST') {
        if (Limited "reg:$ip" 8 3600) { Fail 429 'Too many new accounts. Try later.'; return }
        Hit "reg:$ip"; $b=JsonBody; $name=([string]$b.name).Trim(); $pw=[string]$b.password
        if ($name -notmatch '^[\p{L}\p{M}\p{N}_.\- ]{3,30}$') { Fail 400 'Choose a name of 3–30 letters or numbers.'; return }
        if ($pw.Length -lt 6 -or $pw.Length -gt 200) { Fail 400 'Password must be at least 6 characters.'; return }
        $users=@(List users); $lower=$name.ToLowerInvariant()
        if ($users|Where-Object{$_.nameLower -eq $lower}) { Fail 409 'That name is already taken.'; return }
        $salt=Rand 16; $recSalt=Rand 16; $recovery=New-Code; $avatar=[string]$b.avatar
        if ($avatar.Length -gt 8 -or $avatar -match '[<>&"\s]') { $avatar='🙂' }
        $role=if($users.Count -eq 0){'admin'}else{'learner'}
        $record=[pscustomobject]@{id=(Rand);name=$name;nameLower=$lower;salt=$salt;hash=(Hash $pw $salt);recSalt=$recSalt;recHash=(Hash $recovery $recSalt);avatar=$avatar;role=$role;created=(Iso);lastSeen=(Iso);googleSub='';googleEmail=''}
        $users+=$record; Save users $users
        $result=LoginResult $record (Device $b) $true; $result.recovery=$recovery
        Reply $result 201; return
    }
    if ($path -eq '/api/auth/login' -and $method -eq 'POST') {
        if (Limited "login:$ip" 20 900) { Fail 429 'Too many sign-in attempts. Wait and try again.'; return }
        $b=JsonBody; $name=([string]$b.name).Trim().ToLowerInvariant()
        $u=List users|Where-Object{$_.nameLower -eq $name}|Select-Object -First 1
        if (-not (GoodPass $u ([string]$b.password))) { Hit "login:$ip"; Fail 401 'The name or password is not correct.'; return }
        $device=Device $b
        $known=@(List devices|Where-Object{$_.userId -eq $u.id -and $_.id -eq $device.id -and $_.trusted}).Count -gt 0
        $u.lastSeen=Iso; $users=@(List users)
        for ($i=0;$i -lt $users.Count;$i++) { if ($users[$i].id -eq $u.id) { $users[$i]=$u } }
        Save users $users; Reply (LoginResult $u $device $known); return
    }
    if ($path -eq '/api/auth/recover' -and $method -eq 'POST') {
        if (Limited ('recover:'+$ip) 8 900) { Fail 429 'Too many attempts. Try again later.'; return }
        Hit ('recover:'+$ip)
        $b=JsonBody; $name=([string]$b.name).Trim().ToLowerInvariant()
        $u=List users|Where-Object{$_.nameLower -eq $name}|Select-Object -First 1
        $code=([string]$b.code).ToUpper() -replace '[^A-Z0-9]',''
        if (-not $u -or -not (GoodRecovery $u $code)) { Fail 401 'The name or recovery code is not correct.'; return }
        $pw=[string]$b.password;if($pw.Length -lt 6 -or $pw.Length -gt 200){Fail 400 'Password must be at least 6 characters.';return}
        $salt=Rand 16;$newCode=New-Code;$u.salt=$salt;$u.hash=Hash $pw $salt;$u.recSalt=Rand 16;$u.recHash=Hash $newCode $u.recSalt
        $users=@(List users);for($i=0;$i -lt $users.Count;$i++){if($users[$i].id -eq $u.id){$users[$i]=$u}};Save users $users
        Save sessions @(List sessions|Where-Object{$_.userId -ne $u.id});$result=LoginResult $u (Device $b) $false;$result.recovery=$newCode;Reply $result;return
    }
    if ($path -eq '/api/auth/google' -and $method -eq 'POST') {
        $b=JsonBody;$cid=GoogleClient;if(-not $cid){Fail 503 'Google sign-in is not configured.';return}
        try{$claims=Invoke-RestMethod -Uri ('https://oauth2.googleapis.com/tokeninfo?id_token='+[Uri]::EscapeDataString([string]$b.credential)) -TimeoutSec 15}catch{$claims=$null}
        if(-not $claims -or $claims.aud -ne $cid -or $claims.email_verified -ne 'true' -or [long]$claims.exp -lt (Now) -or $claims.iss -notin @('accounts.google.com','https://accounts.google.com')){Fail 401 'Google could not verify this sign-in.';return}
        $users=@(List users)
        if($u){if($users|Where-Object{$_.googleSub -eq $claims.sub -and $_.id -ne $u.id}){Fail 409 'That Google account is already linked.';return};$u.googleSub=$claims.sub;$u.googleEmail=$claims.email;for($i=0;$i -lt $users.Count;$i++){if($users[$i].id -eq $u.id){$users[$i]=$u}};Save users $users;Reply @{user=(PublicUser $u);linked=$true};return}
        $u=$users|Where-Object{$_.googleSub -eq $claims.sub}|Select-Object -First 1
        if(-not $u){$code=New-Code;$rs=Rand 16;$u=[pscustomobject]@{id=(Rand);name=[string]$claims.name;nameLower=([string]$claims.email).ToLowerInvariant();salt='';hash='';recSalt=$rs;recHash=(Hash $code $rs);avatar='🙂';role=$(if($users.Count -eq 0){'admin'}else{'learner'});created=(Iso);lastSeen=(Iso);googleSub=$claims.sub;googleEmail=$claims.email};$users+=$u;Save users $users;$result=LoginResult $u (Device $b) $true;$result.recovery=$code;Reply $result 201;return}
        Reply (LoginResult $u (Device $b) $false);return
    }
    if ($path -eq '/api/feedback' -and $method -eq 'POST') {
        if(Limited "feedback:$ip" 8 3600){Fail 429 'Feedback limit reached.';return};Hit "feedback:$ip";$b=JsonBody 32768;$text=[string]$b.text
        if(-not $text -or $text.Length -gt 12000){Fail 400 'Feedback must be under 12,000 characters.';return}
        $where=[string]$b.where;if($where.Length -gt 300){$where=$where.Substring(0,300)}
        $items=@(List feedback);$items+=@{id=(Rand 12);kind=[string]$b.kind;where=$where;text=$text;stars=[int]$b.stars;diag=$b.diag;user=$(if($u){$u.name}else{'Guest'});userId=$(if($u){$u.id}else{''});status='open';t=(Iso)}
        Save feedback $items;Reply @{ok=$true};return
    }    if($path -match '^/api/scores/([A-Za-z0-9_-]{1,80})$' -and $method -eq 'GET'){$game=$Matches[1];$top=@(List scores|Where-Object{$_.game -eq $game}|Sort-Object {[int]$_.score} -Descending|Select-Object -First 10|ForEach-Object{@{name=$_.name;score=$_.score}});Reply @{game=$game;top=$top};return}
    if(-not $u){Fail 401 'Please sign in again.';return}
    if($script:Session.pending -and $path -notin @('/api/auth/me','/api/auth/device/status','/api/auth/device/verify','/api/auth/device/recover','/api/auth/device/resend','/api/auth/logout')){Fail 403 'Verify this device first.';return}
    # Authenticated speech stays on this machine; temporary audio is removed after each request.
    if ($path -in @('/api/ai/local/transcribe', '/api/ai/local/speak')) {
        if ($method -ne 'POST') { Fail 405 'Use POST for speech.'; return }
        if (-not (Test-PrivateCallRequest)) { Fail 403 'Private speech is available only on this computer.'; return }
        if (Limited "speech:$($u.id)" 20 60) { Fail 429 'Please wait a moment before trying again.'; return }
        Hit "speech:$($u.id)"
        $body = JsonBody 1400000
        $language = if ([string]$body.language -like 'bn*') {'bn'} elseif ([string]$body.language -like 'en*') {'en'} else {''}
        if (-not $language) { Fail 400 'Offline speech supports English and Bangla.'; return }
        $engineDir = Join-Path $PSScriptRoot 'local-ai'
        $jobBase = Join-Path $engineDir ('speech-' + [Guid]::NewGuid().ToString('N'))
        $process = $null
        try {
            if ($path -eq '/api/ai/local/transcribe') {
                if ($body.audio -isnot [string]) { Fail 400 'Send audio as a base64 string.'; return }
                try { $audio = [Convert]::FromBase64String($body.audio) }
                catch { Fail 400 'Send audio as a valid base64 string.'; return }
                if (-not (Test-LocalSpeechWave $audio)) {
                    Fail 400 'Send 1 to 30 seconds of mono 16 kHz PCM WAV audio.'
                    return
                }
                [IO.File]::WriteAllBytes("$jobBase.wav", $audio)
                if ($language -eq 'bn') {
                    $transcript = Invoke-ViloxBanglaSpeech $engineDir $jobBase
                    if ($transcript) { Reply @{text=$transcript;private=$true}; return }
                }
                $exe = Join-Path $engineDir 'whisper\Release\whisper-cli.exe'
                # Try a smaller model if the computer cannot load the main recognizer.
                $modelNames = if ($language -eq 'bn') {
                    @('whisper-bangla.bin', 'whisper-small.bin', 'whisper-base.bin', 'whisper-tiny.bin')
                } else {
                    @('whisper-base.bin', 'whisper-tiny.bin', 'whisper-small.bin')
                }
                $models = @($modelNames | ForEach-Object { Join-Path $engineDir $_ } |
                    Where-Object { Test-Path -LiteralPath $_ -PathType Leaf })
                if (-not $models.Count) { Fail 503 'The local speech model is missing.'; return }
                $context = if ($language -eq 'bn') {
                    0 # Full context preserves short Bangla words and suffixes.
                } else {
                    [Math]::Min(1500, [Math]::Max(384, [Math]::Ceiling(($audio.Length - 44) / 640) + 96))
                }
                $arguments = @('-f', ('"' + $jobBase + '.wav"'), '-l', $language, '-otxt', '-of', ('"' + $jobBase + '"'), '-nt', '-t', '4', '-bs', '1', '-bo', '1', '-nf', '-mc', '0', '-sns', '-ac', [string]$context)
            } else {
                if ($body.text -isnot [string]) { Fail 400 'Speech text must be a string.'; return }
                $text = $body.text.Trim()
                if (-not $text -or $text.Length -gt 1600) { Fail 400 'Speech text must contain 1 to 1600 characters.'; return }
                [IO.File]::WriteAllText("$jobBase.txt", $text, $Utf8)
                $exe = Join-Path $engineDir 'espeak\eSpeak NG\espeak-ng.exe'
                $arguments = @('"--path=' + (Split-Path $exe) + '"', '-v', $language, '-b', '1', '-s', '145', '-f', ('"' + $jobBase + '.txt"'), '-w', ('"' + $jobBase + '.wav"'))
            }
            if (-not (Test-Path $exe)) { Fail 503 'The local speech engine is not installed.'; return }
            $isTranscription = $path -eq '/api/ai/local/transcribe'
            $resultPath = if ($isTranscription) { "$jobBase.txt" } else { "$jobBase.wav" }
            $attempts = if ($isTranscription) { $models } else { @('') }
            $timer = [Diagnostics.Stopwatch]::StartNew()
            $completed = $false
            foreach ($model in $attempts) {
                $remaining = 90000 - [int]$timer.ElapsedMilliseconds
                if ($remaining -le 0) { Fail 504 'Speech took too long. Try a shorter sentence.'; return }
                $engineArguments = if ($isTranscription) { @('-m', ('"' + $model + '"')) + $arguments } else { $arguments }
                $process = Start-Process -FilePath $exe -ArgumentList $engineArguments -WorkingDirectory (Split-Path $exe) -WindowStyle Hidden -PassThru -RedirectStandardOutput "$jobBase.out" -RedirectStandardError "$jobBase.err"
                $null = $process.Handle
                if (-not $process.WaitForExit($remaining)) {
                    if (-not $process.HasExited) { $process.Kill() }
                    $null = $process.WaitForExit(2000)
                    Fail 504 'Speech took too long. Try a shorter sentence.'
                    return
                }
                $completed = $process.ExitCode -eq 0 -and (Test-Path -LiteralPath $resultPath)
                $process.Dispose()
                $process = $null
                if ($completed) { break }
                if (Test-Path -LiteralPath $resultPath) { Remove-Item -LiteralPath $resultPath -Force }
            }
            if (-not $completed) { Fail 503 'Local speech could not start. Close unused apps and restart the call, or type below.'; return }
            if ($path -eq '/api/ai/local/transcribe') {
                $text = [IO.File]::ReadAllText("$jobBase.txt", $Utf8).Trim()
                $text = ($text -replace '\[[^\]]*\]', '' -replace '\s+', ' ').Trim()
                # Short clips sometimes collapse decoder loops into a repeated sentence.
                $loop = [regex]::Match($text, '^(?<sentence>[^.!?।]+[.!?।])(?:\s*\k<sentence>)+\s*(?<tail>[^.!?।]*)$', 'IgnoreCase')
                if ($loop.Success) {
                    $sentence = $loop.Groups['sentence'].Value
                    $tail = $loop.Groups['tail'].Value.Trim()
                    if ($sentence.StartsWith($tail, [StringComparison]::OrdinalIgnoreCase)) { $text = $sentence }
                }
                if ($language -eq 'bn' -and ([regex]::Matches($text,'[\u0980-\u09FF]').Count * 2) -lt [regex]::Matches($text,'\p{L}').Count) { $text = '' }
                Reply @{text=$text.Trim();private=$true}
            } else {
                Reply @{audio=[Convert]::ToBase64String([IO.File]::ReadAllBytes("$jobBase.wav"));type='audio/wav';private=$true}
            }
        } catch { Fail 503 'Local speech could not finish. Try again or type your message.' }
        finally {
            if ($process) { $process.Dispose() }
            foreach ($extension in @('wav','txt','out','err')) { $tempFile="$jobBase.$extension"; if (Test-Path -LiteralPath $tempFile) { Remove-Item -LiteralPath $tempFile -Force } }
        }
        return
    }

    if ($path -in @('/api/ai/local/status', '/api/ai/local/chat', '/api/ai/local/assistant')) {
        Handle-DeepSeekConversation $path $method $u
        return
    }

    if($path -in @('/api/auth/me','/api/auth/device/status')){Reply @{user=(PublicUser $u);pending=[bool]$script:Session.pending};return}
    if($path -eq '/api/auth/device/verify' -and $method -eq 'POST'){if(Limited ('verify:'+$ip) 8 900){Fail 429 'Too many attempts.';return};Hit ('verify:'+$ip);$b=JsonBody;$ds=@(List devices);$d=$ds|Where-Object{$_.userId -eq $u.id -and $_.id -eq $script:Session.deviceId}|Select-Object -First 1;if(-not $d -or $d.codeExp -lt (Now) -or [string]$d.code -ne [string]$b.code){Fail 400 'Invalid or expired device code.';return};ConfirmDevice $u $d.id|Out-Null;Reply @{ok=$true;user=(PublicUser $u)};return}
    if($path -eq '/api/auth/device/recover' -and $method -eq 'POST'){if(Limited ('device-recover:'+$ip) 8 900){Fail 429 'Too many attempts.';return};Hit ('device-recover:'+$ip);$b=JsonBody;$code=([string]$b.code).ToUpper() -replace '[^A-Z0-9]','';if(-not (GoodRecovery $u $code)){Fail 401 'Recovery code is incorrect.';return};ConfirmDevice $u $script:Session.deviceId|Out-Null;Reply @{ok=$true;user=(PublicUser $u)};return}
    if($path -eq '/api/auth/device/resend' -and $method -eq 'POST'){$ds=@(List devices);foreach($d in $ds|Where-Object{$_.userId -eq $u.id -and $_.id -eq $script:Session.deviceId}){$d.code=[string](Get-Random -Minimum 100000 -Maximum 999999);$d.codeExp=(Now)+900};Save devices $ds;Reply @{ok=$true};return}
    if($path -eq '/api/auth/logout' -and $method -eq 'POST'){Save sessions @(List sessions|Where-Object{$_.token -ne (Token)});Reply @{ok=$true};return}
    if($path -eq '/api/auth/logout-all' -and $method -eq 'POST'){Save sessions @(List sessions|Where-Object{$_.userId -ne $u.id});Reply @{ok=$true};return}
    if($path -eq '/api/auth/devices' -and $method -eq 'GET'){$ds=@(List devices|Where-Object{$_.userId -eq $u.id});$out=@(foreach($d in $ds){@{id=$d.id;type=$d.type;name=$d.name;os=$d.os;browser=$d.browser;trusted=[bool]$d.trusted;lastSeen=$d.lastSeen;current=($d.id -eq $script:Session.deviceId);code=$(if(-not $d.trusted -and $d.codeExp -gt (Now)){$d.code}else{''})}});Reply @{devices=$out;current=$script:Session.deviceId};return}
    if($path -match '^/api/auth/devices/([0-9a-f]{32})$' -and $method -eq 'POST'){$id=$Matches[1];$b=JsonBody;$ds=@(List devices);$d=$ds|Where-Object{$_.id -eq $id -and $_.userId -eq $u.id}|Select-Object -First 1;if(-not $d){Fail 404 'Device not found.';return};if($b.action -eq 'approve'){$d.trusted=$true;$d.code='';$d.codeExp=0;$ss=@(List sessions);foreach($s in $ss|Where-Object{$_.userId -eq $u.id -and $_.deviceId -eq $id}){$s.pending=$false};Save sessions $ss}elseif($b.action -in @('deny','remove')){$ds=@($ds|Where-Object{$_.id -ne $id});Save sessions @(List sessions|Where-Object{$_.userId -ne $u.id -or $_.deviceId -ne $id})}elseif($b.action -eq 'rename'){$d.name=([string]$b.name).Substring(0,[Math]::Min(100,([string]$b.name).Length));if($b.type){$d.type=$b.type}}else{Fail 400 'Unknown device action.';return};Save devices $ds;Reply @{ok=$true;signedOut=($id -eq $script:Session.deviceId -and $b.action -in @('deny','remove'))};return}
    if($path -eq '/api/auth/profile' -and $method -eq 'POST'){$b=JsonBody;$name=([string]$b.name).Trim();if($name -notmatch '^[\p{L}\p{M}\p{N}_.\- ]{3,30}$'){Fail 400 'Choose a name of 3–30 letters or numbers.';return};$users=@(List users);if($users|Where-Object{$_.nameLower -eq $name.ToLowerInvariant() -and $_.id -ne $u.id}){Fail 409 'Name already in use.';return};$u.name=$name;$u.nameLower=$name.ToLowerInvariant();$av=[string]$b.avatar;if($av.Length -le 8 -and $av -notmatch '[<>&"\s]'){$u.avatar=$av};for($i=0;$i -lt $users.Count;$i++){if($users[$i].id -eq $u.id){$users[$i]=$u}};Save users $users;Reply @{user=(PublicUser $u)};return}
    if($path -eq '/api/auth/password' -and $method -eq 'POST'){$b=JsonBody;$pw=[string]$b.password;if($pw.Length -lt 6 -or $pw.Length -gt 200){Fail 400 'Password must be at least 6 characters.';return};if($u.hash -and -not(GoodPass $u ([string]$b.current))){Fail 401 'Current password is incorrect.';return};$u.salt=Rand 16;$u.hash=Hash $pw $u.salt;$users=@(List users);for($i=0;$i -lt $users.Count;$i++){if($users[$i].id -eq $u.id){$users[$i]=$u}};Save users $users;Save sessions @(List sessions|Where-Object{$_.userId -ne $u.id -or $_.deviceId -eq $script:Session.deviceId});Reply @{token=(Token);user=(PublicUser $u)};return}
    if($path -eq '/api/auth/recovery-code' -and $method -eq 'POST'){$b=JsonBody;if($u.hash -and -not(GoodPass $u ([string]$b.password))){Fail 401 'Confirm your password.';return};if(-not $u.hash -and ([string]$b.confirmName).Trim().ToLowerInvariant() -ne $u.nameLower){Fail 401 'Type your account name to confirm.';return};$code=New-Code;$u.recSalt=Rand 16;$u.recHash=Hash $code $u.recSalt;$users=@(List users);for($i=0;$i -lt $users.Count;$i++){if($users[$i].id -eq $u.id){$users[$i]=$u}};Save users $users;Reply @{recovery=$code};return}
    if($path -eq '/api/auth/google-unlink' -and $method -eq 'POST'){if(-not $u.hash){Fail 400 'Set a password before unlinking Google.';return};$u.googleSub='';$u.googleEmail='';$users=@(List users);for($i=0;$i -lt $users.Count;$i++){if($users[$i].id -eq $u.id){$users[$i]=$u}};Save users $users;Reply @{ok=$true};return}
    if($path -eq '/api/auth/delete' -and $method -eq 'POST'){$b=JsonBody;if(-not (CheckOwner $u $b)){Fail 401 'Confirm your password or account name.';return};Save users @(List users|Where-Object{$_.id -ne $u.id});Save sessions @(List sessions|Where-Object{$_.userId -ne $u.id});Save devices @(List devices|Where-Object{$_.userId -ne $u.id});Save scores @(List scores|Where-Object{$_.userId -ne $u.id});$p=Join-Path (Join-Path $DataDir 'progress') ($u.id+'.json');if(Test-Path $p){Remove-Item $p -Force};Reply @{ok=$true};return}
    if($path -eq '/api/auth/export' -and $method -eq 'GET'){$p=Join-Path (Join-Path $DataDir 'progress') ($u.id+'.json');$progress=if(Test-Path $p){[IO.File]::ReadAllText($p,$Utf8)|ConvertFrom-Json}else{@{}};Reply @{exported=(Iso);account=(PublicUser $u);lastSeen=$u.lastSeen;progress=$progress;scores=@(List scores|Where-Object{$_.userId -eq $u.id});devices=@(List devices|Where-Object{$_.userId -eq $u.id}|ForEach-Object{@{id=$_.id;type=$_.type;name=$_.name;created=$_.created;lastSeen=$_.lastSeen}})};return}
    if($path -eq '/api/progress' -and $method -eq 'GET'){$p=Join-Path (Join-Path $DataDir 'progress') ($u.id+'.json');if(Test-Path $p){Plain ([IO.File]::ReadAllText($p,$Utf8)) 'application/json; charset=utf-8'}else{Reply @{}};return}
    if($path -eq '/api/progress' -and $method -eq 'PUT'){$raw=Body 2097152;try{$null=$raw|ConvertFrom-Json}catch{Fail 400 'Progress must be valid JSON.';return};$p=Join-Path (Join-Path $DataDir 'progress') ($u.id+'.json');$tmp="$p.tmp";[IO.File]::WriteAllText($tmp,$raw,$Utf8);if(Test-Path $p){[IO.File]::Replace($tmp,$p,[System.Management.Automation.Language.NullString]::Value)}else{[IO.File]::Move($tmp,$p)};Reply @{savedAt=(Iso)};return}
    if($path -eq '/api/scores' -and $method -eq 'POST'){$b=JsonBody;$game=[string]$b.game -replace '[^A-Za-z0-9_-]','';$score=0;if(-not $game -or -not [int]::TryParse([string]$b.score,[ref]$score) -or $score -lt 0){Fail 400 'Invalid score.';return};$scores=@(List scores);$scores+=@{game=$game;userId=$u.id;name=$u.name;score=$score;t=(Iso)};Save scores $scores;Reply @{ok=$true};return}
    if($path -eq '/api/feedback' -and $method -eq 'GET'){if(-not(IsAdmin $u)){Fail 403 'Admins only.';return};Reply (List feedback);return}
    if($path -match '^/api/feedback/([0-9a-f]+)$' -and $method -eq 'POST'){if(-not(IsAdmin $u)){Fail 403 'Admins only.';return};$b=JsonBody;$items=@(List feedback);foreach($x in $items|Where-Object{$_.id -eq $Matches[1]}){if($b.status -in @('open','fixed','closed')){$x.status=$b.status}};Save feedback $items;Reply @{ok=$true};return}    if($path -eq '/api/admin/stats' -and $method -eq 'GET'){if(-not(IsAdmin $u)){Fail 403 'Admins only.';return};$users=@(List users);$feedback=@(List feedback);$scores=@(List scores);$files=@(Get-ChildItem (Join-Path $DataDir 'progress') -Filter '*.json' -File -ErrorAction SilentlyContinue);$week=(Get-Date).ToUniversalTime().AddDays(-7);Reply @{users=$users.Count;active7=@($users|Where-Object{$_.lastSeen -and [DateTime]::Parse($_.lastSeen).ToUniversalTime() -gt $week}).Count;feedback=$feedback.Count;open=@($feedback|Where-Object{$_.status -eq 'open'}).Count;scores=$scores.Count;synced=$files.Count;ai=[bool](GeminiKey)};return}
    if($path -eq '/api/admin/users' -and $method -eq 'GET'){if(-not(IsAdmin $u)){Fail 403 'Admins only.';return};$progress=Join-Path $DataDir 'progress';$items=@(List users|ForEach-Object{@{id=$_.id;name=$_.name;role=$_.role;avatar=$_.avatar;created=$_.created;lastSeen=$_.lastSeen;synced=(Test-Path (Join-Path $progress ($_.id+'.json')));google=[bool]$_.googleSub;hasPassword=[bool]$_.hash}});Reply $items;return}
    if($path -eq '/api/admin/config' -and $method -eq 'GET'){if(-not(IsAdmin $u)){Fail 403 'Admins only.';return};Reply @{googleClientId=(GoogleClient);googleFromEnv=[bool]$env:GOOGLE_CLIENT_ID;ai=[bool](GeminiKey)};return}
    if($path -eq '/api/admin/config' -and $method -eq 'POST'){if(-not(IsAdmin $u)){Fail 403 'Admins only.';return};$b=JsonBody;$cid=([string]$b.googleClientId).Trim();if($cid -and $cid -notmatch '^[A-Za-z0-9_-]+\.apps\.googleusercontent\.com$'){Fail 400 'Invalid Google Client ID.';return};$c=Config;$map=[ordered]@{};if($c){$c.PSObject.Properties|ForEach-Object{$map[$_.Name]=$_.Value}};if($cid){$map.googleClientId=$cid}else{$map.Remove('googleClientId')};$p=Join-Path $DataDir 'config.json';$tmp="$p.tmp";[IO.File]::WriteAllText($tmp,(ConvertTo-Json $map -Depth 10),$Utf8);if(Test-Path $p){[IO.File]::Replace($tmp,$p,[System.Management.Automation.Language.NullString]::Value)}else{[IO.File]::Move($tmp,$p)};Reply @{googleClientId=(GoogleClient);googleFromEnv=[bool]$env:GOOGLE_CLIENT_ID;ai=[bool](GeminiKey)};return}
    if($path -match '^/api/admin/users/([0-9a-f]{32})$' -and $method -eq 'POST'){if(-not(IsAdmin $u)){Fail 403 'Admins only.';return};$id=$Matches[1];$b=JsonBody;$users=@(List users);$target=$users|Where-Object{$_.id -eq $id}|Select-Object -First 1;if(-not $target){Fail 404 'Account not found.';return};if($b.delete){if($id -eq $u.id){Fail 400 'Cannot delete current admin.';return};Save users @($users|Where-Object{$_.id -ne $id});Save sessions @(List sessions|Where-Object{$_.userId -ne $id});Save devices @(List devices|Where-Object{$_.userId -ne $id});Save scores @(List scores|Where-Object{$_.userId -ne $id});$p=Join-Path (Join-Path $DataDir 'progress') ($id+'.json');if(Test-Path $p){Remove-Item $p -Force};Reply @{ok=$true};return};if($b.resetPassword){$pw=Rand 6;$target.salt=Rand 16;$target.hash=Hash $pw $target.salt;for($i=0;$i -lt $users.Count;$i++){if($users[$i].id -eq $id){$users[$i]=$target}};Save users $users;Save sessions @(List sessions|Where-Object{$_.userId -ne $id});Reply @{ok=$true;tempPassword=$pw};return};if($b.role -in @('admin','learner') -and $id -ne $u.id){$target.role=[string]$b.role;for($i=0;$i -lt $users.Count;$i++){if($users[$i].id -eq $id){$users[$i]=$target}};Save users $users;Reply @{ok=$true};return};Fail 400 'Nothing to change.';return}
    if ($path -eq '/api/admin/backup' -and $method -eq 'GET') {
        if (-not (IsAdmin $u)) { Fail 403 'Admins only.'; return }
        $progress = @{}
        Get-ChildItem (Join-Path $DataDir 'progress') -Filter '*.json' -File | ForEach-Object {
            $progress[$_.BaseName] = [IO.File]::ReadAllText($_.FullName, $Utf8)
        }
        $script:Res.Headers['Content-Disposition'] = 'attachment; filename="openlearn-backup-' + (Get-Date -Format 'yyyy-MM-dd') + '.json"'
        Reply @{version=1; created=(Iso); users=@(List users); feedback=@(List feedback); scores=@(List scores); progress=$progress}
        return
    }
    if ($path -in @('/api/ai/live-token', '/api/ai/gemini')) {
        Fail 503 'Hosted Gemini is disabled for this all-ages site. Use the private Vilox call.'
        return
    }
    if($path -eq '/api/tts' -and $method -eq 'GET'){
        if(Limited "tts:$ip" 40 3600){Fail 429 'Voice limit reached.';return};Hit "tts:$ip"
        $lang=[string]$script:Req.QueryString['tl'];$text=[string]$script:Req.QueryString['q']
        if($lang -notmatch '^[a-z]{2}(-[a-z]{2})?$' -or -not $text -or $text.Length -gt 180){Fail 400 'Invalid voice request.';return}
        try{$url='https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl='+[Uri]::EscapeDataString($lang)+'&q='+[Uri]::EscapeDataString($text);$web=[Net.WebRequest]::Create($url);$web.UserAgent='Mozilla/5.0';$remote=$web.GetResponse();$script:Res.ContentType='audio/mpeg';$script:Res.SendChunked=$true;$stream=$remote.GetResponseStream();$buffer=New-Object byte[] 8192;while(($n=$stream.Read($buffer,0,$buffer.Length)) -gt 0){$script:Res.OutputStream.Write($buffer,0,$n)};$stream.Close();$remote.Close();$script:Res.Close()}catch{Fail 502 'Voice service is temporarily unavailable.'};return
    }
    if($path -match '^/api/book-pics/(\d{1,6})$' -and $method -eq 'GET'){Reply @{id=[int]$Matches[1];cover=$null;pics=@();source=''};return}
    Fail 404 'Not found.'
}function ServeStatic {
    $requestPath=[Uri]::UnescapeDataString($script:Req.Url.AbsolutePath)
    if($requestPath -eq '/'){$requestPath='/index.html'}
    $file=[IO.Path]::GetFullPath((Join-Path $Root $requestPath.TrimStart('/').Replace('/',[IO.Path]::DirectorySeparatorChar)))
    $rootPrefix=$Root.TrimEnd([IO.Path]::DirectorySeparatorChar)+[IO.Path]::DirectorySeparatorChar
    $serverPath=[IO.Path]::GetFullPath((Join-Path $Root 'server')).TrimEnd([IO.Path]::DirectorySeparatorChar)
    $serverPrefix=$serverPath+[IO.Path]::DirectorySeparatorChar
    if(-not $file.StartsWith($rootPrefix,[StringComparison]::OrdinalIgnoreCase) -or $file.Equals($serverPath,[StringComparison]::OrdinalIgnoreCase) -or $file.StartsWith($serverPrefix,[StringComparison]::OrdinalIgnoreCase)){Fail 404 'Not found.';return}
    $relative=$file.Substring($rootPrefix.Length)
    if(@($relative.Split([IO.Path]::DirectorySeparatorChar)|Where-Object{$_.StartsWith('.')}).Count -gt 0){Fail 404 'Not found.';return}
    if(-not(Test-Path -LiteralPath $file -PathType Leaf)){Fail 404 'Not found.';return}
    $types=@{'.html'='text/html; charset=utf-8';'.js'='application/javascript; charset=utf-8';'.mjs'='application/javascript; charset=utf-8';'.css'='text/css; charset=utf-8';'.json'='application/json; charset=utf-8';'.webmanifest'='application/manifest+json';'.svg'='image/svg+xml';'.png'='image/png';'.jpg'='image/jpeg';'.jpeg'='image/jpeg';'.webp'='image/webp';'.ico'='image/x-icon';'.mp3'='audio/mpeg';'.mp4'='video/mp4';'.woff2'='font/woff2'}
    if($file -match '(?i)\.(bak|ps1|bat|exe|dll|gguf|bin|log|msi)$'){Fail 404 'Not found.';return}
    $ext=[IO.Path]::GetExtension($file).ToLowerInvariant();$contentType=$types[$ext];if(-not $contentType){$contentType='application/octet-stream'}
    $bytes=[IO.File]::ReadAllBytes($file);$script:Res.ContentType=$contentType
    if($ext -in @('.html','.webmanifest')){$script:Res.Headers['Cache-Control']='no-cache'}else{$script:Res.Headers['Cache-Control']='public, max-age=3600'}
    SendBytes $bytes
}
$listener=New-Object Net.HttpListener
$listenPrefix=if($Public){"http://+:$Port/"}else{"http://localhost:$Port/"}
$listener.Prefixes.Add($listenPrefix)
try{$listener.Start()}catch{Write-Error "Could not start on port $Port. $($_.Exception.Message)";exit 1}
Write-Output "OPENLEARN LAB listening on $listenPrefix"
while($listener.IsListening){
    $context=$null
    try{
        $context=$listener.GetContext();$script:Req=$context.Request;$script:Res=$context.Response
        $script:Res.Headers['X-Content-Type-Options']='nosniff'
        $script:Res.Headers['X-Frame-Options']='DENY'
        $script:Res.Headers['Referrer-Policy']='no-referrer-when-downgrade'
        $script:Res.Headers['Permissions-Policy']='camera=(), microphone=(self), geolocation=()'
        $script:Res.Headers['Cross-Origin-Resource-Policy']='same-origin'
        if($script:Req.Url.AbsolutePath.StartsWith('/api/')){HandleApi}else{ServeStatic}
    }catch{
        try{if($context -and $context.Response -and $context.Response.OutputStream.CanWrite){$script:Res=$context.Response;$message=$_.Exception.Message;if($message -eq 'BAD_JSON'){Fail 400 'Request body must be valid JSON.'}elseif($message -eq 'BODY_TOO_LARGE'){Fail 413 'Request body is too large.'}else{Fail 500 'The server could not complete this request.'}}}catch{}
        try{[IO.File]::AppendAllText((Join-Path $DataDir 'error.log'),('['+(Iso)+'] '+$_.Exception.Message+[Environment]::NewLine),$Utf8)}catch{}
    }
}
$listener.Stop();$listener.Close()
