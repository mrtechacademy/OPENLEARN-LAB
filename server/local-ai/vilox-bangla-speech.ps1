# Use the local Bengali recognizer first. Return no result if it is unavailable.
function Invoke-ViloxBanglaSpeech([string]$engineDir, [string]$jobBase) {
    $folder = Join-Path $engineDir 'bangla-asr'
    $exe = Join-Path $folder 'sherpa-onnx.exe'
    if (-not (Test-Path -LiteralPath $exe -PathType Leaf)) { return }

    $arguments = @('--encoder=encoder.onnx', '--decoder=decoder.onnx', '--joiner=joiner.onnx',
        '--tokens=tokens.txt', '--model-type=zipformer2', '--num-threads=4', ('"' + $jobBase + '.wav"'))
    $process = $null
    try {
        $process = Start-Process -FilePath $exe -ArgumentList $arguments -WorkingDirectory $folder `
            -WindowStyle Hidden -PassThru -RedirectStandardOutput "$jobBase.out" -RedirectStandardError "$jobBase.err"
        $null = $process.Handle
        if (-not $process.WaitForExit(20000) -or $process.ExitCode -ne 0) { return }

        # The CLI emits a JSON result on stderr alongside ordinary diagnostic lines.
        $result = [IO.File]::ReadLines("$jobBase.err", $Utf8) |
            Where-Object { $_ -match '^\s*\{\s*"text"\s*:' } | Select-Object -Last 1
        if (-not $result) { return }
        $text = ([string]($result | ConvertFrom-Json).text).Trim()
        if ($text -match '[\u0980-\u09FF]') { return $text }
    } catch {
        # Whisper remains available if the optional Bengali package cannot load.
    } finally {
        if ($process) {
            if (-not $process.HasExited) {
                $process.Kill()
                $null = $process.WaitForExit(2000)
            }
            $process.Dispose()
        }
    }
}
