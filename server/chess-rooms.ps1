# Private, invite-only matches. Room and player keys live in server memory.
$script:ChessRooms = @{}

function FindChessNode {
    if ($env:OPENLEARN_CHESS_NODE -and (Test-Path -LiteralPath $env:OPENLEARN_CHESS_NODE -PathType Leaf)) {
        return $env:OPENLEARN_CHESS_NODE
    }
    $command = Get-Command node.exe -CommandType Application -ErrorAction SilentlyContinue | Select-Object -First 1
    if ($command) { return $command.Source }
    # Codex on Windows supplies a Node runtime for this local workspace.
    if (Get-Command Get-AppxPackage -ErrorAction SilentlyContinue) {
        try {
            $packages = Get-AppxPackage -Name 'OpenAI.CodexPrimaryRuntime*' -ErrorAction Stop
            foreach ($package in $packages) {
                $nodePath = Join-Path $package.InstallLocation 'dependencies\node\bin\node.exe'
                if (Test-Path -LiteralPath $nodePath -PathType Leaf) { return $nodePath }
            }
        } catch {}
    }
}

function TestChessMove($history, $move, [string]$rules) {
    if (-not $script:ChessNode) { $script:ChessNode = FindChessNode }
    if (-not $script:ChessNode) { throw 'Chess rules runtime is unavailable.' }
    $checker = Join-Path $Root 'server\chess-rules-check.mjs'
    $start = New-Object Diagnostics.ProcessStartInfo
    $start.FileName = $script:ChessNode
    $start.Arguments = '"' + $checker + '"'
    $start.UseShellExecute = $false
    $start.CreateNoWindow = $true
    $start.RedirectStandardInput = $true
    $start.RedirectStandardOutput = $true
    $start.RedirectStandardError = $true
    $process = [Diagnostics.Process]::Start($start)
    try {
        $payload = ConvertTo-Json -InputObject @{history=@($history);move=$move;rules=$rules} -Depth 5 -Compress
        $process.StandardInput.Write($payload)
        $process.StandardInput.Close()
        $output = $process.StandardOutput.ReadToEndAsync()
        $errors = $process.StandardError.ReadToEndAsync()
        if (-not $process.WaitForExit(8000)) { $process.Kill(); throw 'Chess rule check timed out.' }
        if ($process.ExitCode -ne 0) { throw 'Chess rule check failed.' }
        return $output.GetAwaiter().GetResult() | ConvertFrom-Json
    } finally { $process.Dispose() }
}

function ChessRoomView($room, [string]$side) {
    return @{
        code=$room.code; side=$side; names=@($room.whiteName,$room.blackName)
        revision=$room.revision; history=@($room.moves.ToArray()); outcome=$room.outcome; reason=$room.reason
        joined=[bool]$room.blackKey; rules=$room.rules
    }
}

function ChessRoomName($value, [string]$fallback) {
    $name = ([string]$value -replace '[\p{Cc}\p{Cf}]','').Trim()
    if ($name.Length -gt 24) { $name = $name.Substring(0,24) }
    if ($name) { return $name }
    return $fallback
}

function HandleChessRoom([string]$path, [string]$method) {
    $script:Res.Headers['Cache-Control'] = 'no-store'
    if ($method -ne 'POST') { Fail 405 'Use POST for room requests.'; return }
    $origin = [string]$script:Req.Headers['Origin']
    if ([string]$script:Req.Headers['Sec-Fetch-Site'] -eq 'cross-site' -or
        ($origin -and $origin -notmatch '^https?://[^/]+$')) {
        Fail 403 'Open Chess on the same website as the room.'; return
    }
    # The host may terminate HTTPS at a reverse proxy. Compare host and port.
    if ($origin) {
        $uri = $null
        if (-not [Uri]::TryCreate($origin, [UriKind]::Absolute, [ref]$uri) -or $uri.Authority -ne $script:Req.Url.Authority) {
            Fail 403 'Open Chess on the same website as the room.'; return
        }
    }
    $action = $path.Substring('/api/chess/'.Length)
    if ($action -notin @('create','join','state','move','resign')) { Fail 404 'Chess action not found.'; return }
    $body = JsonBody 4096
    $now = Now
    if ($action -in @('create','join')) {
        $address = $script:Req.RemoteEndPoint.Address.ToString()
        if (Limited "chess-entry:$address" 30 60) { Fail 429 'Too many room attempts. Try again in a minute.'; return }
        Hit "chess-entry:$address"
        foreach ($key in @($script:ChessRooms.Keys)) {
            if ($script:ChessRooms[$key].expires -lt $now) { $script:ChessRooms.Remove($key) }
        }
        if (-not $script:ChessNode) { $script:ChessNode = FindChessNode }
        if (-not $script:ChessNode) { Fail 503 'Online Chess is unavailable on this server. You can still play the offline bot.'; return }
    }
    if ($action -eq 'create') {
        if ($script:ChessRooms.Count -ge 200) { Fail 503 'All chess rooms are in use. Try again later.'; return }
        do { $code = (Rand 6).ToUpperInvariant() } while ($script:ChessRooms.ContainsKey($code))
        $rules = if ($body.rules -eq 'race') {'race'} else {'standard'}
        $room = @{
            code=$code; whiteKey=(Rand 32); blackKey=''; whiteName=(ChessRoomName $body.name 'White'); blackName=''
            moves=(New-Object 'System.Collections.Generic.List[object]'); revision=0; outcome=''; reason=''; expires=$now+43200
            rules=$rules
        }
        $script:ChessRooms[$code] = $room
        $view = ChessRoomView $room 'w'
        $view.key = $room.whiteKey
        Reply $view 201
        return
    }

    $code = ([string]$body.code).Trim().ToUpperInvariant()
    if ($code -notmatch '^[A-F0-9]{12}$') { Fail 400 'Enter the 12-character room code.'; return }
    $room = $script:ChessRooms[$code]
    if (-not $room -or $room.expires -lt $now) { Fail 404 'This room is no longer available. Create or join a new room.'; return }
    if ($action -eq 'join') {
        if ($room.blackKey -or $room.outcome) { Fail 409 'This room already has two players or has ended.'; return }
        $name = ChessRoomName $body.name 'Black'
        if ($name -eq $room.whiteName) { Fail 400 'Choose a different nickname from your friend.'; return }
        $room.blackKey = Rand 32
        $room.blackName = $name
        $room.revision++
        $view = ChessRoomView $room 'b'
        $view.key = $room.blackKey
        Reply $view
        return
    }

    $playerKey = Token
    if ($playerKey -notmatch '^[a-f0-9]{64}$') { Fail 403 'Your room session has ended.'; return }
    if (Same $playerKey $room.whiteKey) { $side = 'w' }
    elseif ($room.blackKey -and (Same $playerKey $room.blackKey)) { $side = 'b' }
    else { Fail 403 'Your room session has ended.'; return }
    $room.expires = $now+43200
    if ($action -eq 'state') {
        if ([string]$body.revision -eq [string]$room.revision) { Reply @{unchanged=$true}; return }
        Reply (ChessRoomView $room $side)
        return
    }
    if ($room.outcome) { Fail 409 'This game has ended.'; return }
    if ($action -eq 'resign') {
        $room.outcome = if (-not $room.blackKey) {'closed'} elseif ($side -eq 'w') {'black'} else {'white'}
        $room.reason = 'resign'
        $room.revision++
        Reply (ChessRoomView $room $side)
        return
    }
    if (-not $room.blackKey) { Fail 409 'Wait for your friend to join.'; return }
    $turn = if ($room.moves.Count % 2 -eq 0) {'w'} else {'b'}
    if ($side -ne $turn -or [string]$body.revision -ne [string]$room.revision) {
        Fail 409 'The board has changed. Wait for your turn.'; return
    }
    $from = [string]$body.from
    $to = [string]$body.to
    $promotion = [string]$body.promotion
    if ($from -cnotmatch '^[a-h][1-8]$' -or $to -cnotmatch '^[a-h][1-8]$' -or $promotion -cnotmatch '^[qrbn]?$') {
        Fail 400 'Choose a valid square and promotion.'; return
    }
    $move = @{from=$from;to=$to}
    if ($promotion) { $move.promotion = $promotion }
    try { $result = TestChessMove $room.moves.ToArray() $move $room.rules }
    catch { Fail 503 'Chess could not check the move. Try again.'; return }
    if (-not $result.legal) { Fail 422 'That move is not allowed.'; return }
    $room.moves.Add($move)
    $room.outcome = [string]$result.outcome
    $room.reason = [string]$result.reason
    $room.revision++
    Reply (ChessRoomView $room $side)
}
