<# Start the private conversation engine. Only listens on this computer. #>
[CmdletBinding()]
param()
$ErrorActionPreference = 'Stop'
$engineDir = Join-Path $PSScriptRoot 'local-ai'
$keyPath = Join-Path $engineDir 'runtime-key.txt'
$modelPath = Join-Path $engineDir 'deepseek-r1-1.5b-q4_k_m.gguf'
$runtimePath = Join-Path $engineDir 'runtime\llama-server.exe'
if (-not (Test-Path $runtimePath) -or -not (Test-Path $modelPath)) {
    throw 'Local AI files are missing. See server/local-ai/README.md.'
}
if (-not (Test-Path $keyPath)) {
    $randomBytes = New-Object byte[] 32
    $random = [Security.Cryptography.RandomNumberGenerator]::Create()
    try { $random.GetBytes($randomBytes) } finally { $random.Dispose() }
    [IO.File]::WriteAllText($keyPath, [Convert]::ToBase64String($randomBytes))
}
$headers = @{ Authorization = 'Bearer ' + [IO.File]::ReadAllText($keyPath).Trim() }
try {
    $health = Invoke-RestMethod 'http://127.0.0.1:8081/health' -Headers $headers -TimeoutSec 2
    if ($health.status -eq 'ok') {
        $models = Invoke-RestMethod 'http://127.0.0.1:8081/v1/models' -Headers $headers -TimeoutSec 2
        if ($models.data.id -contains 'deepseek-r1-1.5b') { Write-Output 'Private DeepSeek is already running.'; return }
    }
} catch {}
# A model may still be loading; do not launch a second copy.
$pidPath = Join-Path $engineDir 'runtime.pid'
if (Test-Path $pidPath) {
    $savedId = [IO.File]::ReadAllText($pidPath).Trim()
    if ($savedId -match '^\d+$') {
        $existing = Get-Process -Id ([int]$savedId) -ErrorAction SilentlyContinue
        if ($existing -and $existing.Path -eq $runtimePath) {
            $running = Get-CimInstance Win32_Process -Filter "ProcessId = $savedId"
            if ($running.CommandLine -like '*--alias deepseek-r1-1.5b*') {
                Write-Output 'Private DeepSeek is starting.'; return
            }
            if ($running.CommandLine -match '--port\s+8081\b') {
                Stop-Process -Id ([int]$savedId)
                Wait-Process -Id ([int]$savedId) -Timeout 8 -ErrorAction SilentlyContinue
            }
        }
    }
}
$arguments = @('-m', ('"' + $modelPath + '"'), '--host', '127.0.0.1', '--port', '8081',
    '--ctx-size', '4096', '--parallel', '1', '--threads', '4', '--threads-batch', '4',
    '--api-key-file', ('"' + $keyPath + '"'), '--alias', 'deepseek-r1-1.5b',
    '--reasoning', 'off', '--no-webui', '--log-disable')
$process = Start-Process -FilePath $runtimePath -ArgumentList $arguments -WorkingDirectory $engineDir -WindowStyle Hidden -PassThru -RedirectStandardOutput (Join-Path $engineDir 'runtime.out.log') -RedirectStandardError (Join-Path $engineDir 'runtime.err.log')
[IO.File]::WriteAllText($pidPath, [string]$process.Id)
Write-Output 'Private AI is loading. The website will connect when it is ready.'
