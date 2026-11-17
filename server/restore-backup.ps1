<# Restore an admin backup into a new directory for an isolated restore test. #>
[CmdletBinding()]
param(
    [Parameter(Mandatory=$true)][string]$Backup,
    [Parameter(Mandatory=$true)][string]$Destination
)

$ErrorActionPreference = 'Stop'
$utf8 = New-Object Text.UTF8Encoding($false)
$source = [IO.Path]::GetFullPath($Backup)
$target = [IO.Path]::GetFullPath($Destination).TrimEnd('\')
$site = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..')).TrimEnd('\') + '\'
$private = $PSScriptRoot.TrimEnd('\') + '\'
if (($target + '\').StartsWith($site, [StringComparison]::OrdinalIgnoreCase) -and
    -not ($target + '\').StartsWith($private, [StringComparison]::OrdinalIgnoreCase)) {
    throw 'Choose a destination outside the static website or inside the private server folder.'
}
if (Test-Path -LiteralPath $target) { throw 'The destination must be a new directory.' }

$archive = [IO.File]::ReadAllText($source, $utf8) | ConvertFrom-Json
if ($archive -isnot [pscustomobject] -or
    -not $archive.PSObject.Properties['users'] -or
    ($null -ne $archive.version -and $archive.version -ne 1) -or
    $archive.progress -isnot [pscustomobject]) {
    throw 'This file is not a supported admin backup.'
}

# Older exports used a single object when there was just one record.
$users = @($archive.users | Where-Object { $null -ne $_ })
$ids = @{}
foreach ($user in $users) {
    if ($user.id -cnotmatch '^[0-9a-f]{32}$' -or $ids.ContainsKey($user.id) -or
        $user.nameLower -isnot [string] -or $user.role -notin @('admin', 'learner')) {
        throw 'The backup contains an invalid or duplicate account.'
    }
    $ids[$user.id] = $true
}

$progress = @{}
foreach ($entry in $archive.progress.PSObject.Properties) {
    if ($entry.Name -cnotmatch '^[0-9a-f]{32}$' -or -not $ids.ContainsKey($entry.Name) -or
        $entry.Value -isnot [string]) {
        throw 'The backup contains an invalid progress entry.'
    }
    if (($entry.Value | ConvertFrom-Json) -isnot [pscustomobject]) {
        throw 'The backup contains an invalid progress document.'
    }
    $progress[$entry.Name] = $entry.Value
}

$parent = Split-Path -Parent $target
if (-not (Test-Path -LiteralPath $parent -PathType Container)) {
    throw 'Create the destination parent directory first.'
}
$stage = Join-Path $parent ('.openlearn-restore-' + [Guid]::NewGuid().ToString('N'))
$null = New-Item -ItemType Directory -Path (Join-Path $stage 'progress')
try {
    $records = @{
        users = $users
        feedback = @($archive.feedback | Where-Object { $null -ne $_ })
        scores = @($archive.scores | Where-Object { $null -ne $_ })
    }
    foreach ($name in $records.Keys) {
        $json = ConvertTo-Json -InputObject @($records[$name]) -Depth 20
        [IO.File]::WriteAllText((Join-Path $stage "$name.json"), $json, $utf8)
    }
    foreach ($id in $progress.Keys) {
        [IO.File]::WriteAllText((Join-Path $stage "progress\$id.json"), $progress[$id], $utf8)
    }
    [IO.Directory]::Move($stage, $target)
} finally {
    if (Test-Path -LiteralPath $stage) {
        $resolved = (Resolve-Path -LiteralPath $stage).Path
        if ($resolved -eq $stage -and (Split-Path -Parent $resolved) -eq $parent) {
            Remove-Item -LiteralPath $resolved -Recurse -Force
        }
    }
}
Write-Output "Restored $($users.Count) accounts and $($progress.Count) progress records to $target."
