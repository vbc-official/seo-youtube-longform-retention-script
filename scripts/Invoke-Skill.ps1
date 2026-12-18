<#
.SYNOPSIS
PowerShell runner for standalone skill repository seo-youtube-longform-retention-script.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/seo-youtube-longform-retention-script'
)

$ErrorActionPreference = 'Stop'
$SkillId = '318'
$SkillSlug = 'seo-youtube-longform-retention-script'
$RepoUrl = 'https://github.com/vbc-official/seo-youtube-longform-retention-script.git'

$RequiredInputs = @(
    @{ Field = 'Video Topic & Target Runtime'; Detail = 'Core subject, target length (for example, 8-12 minutes), and viewer skill level.' },
    @{ Field = 'Title & Thumbnail Concept'; Detail = 'Working title (<= 55 chars) and visual thumbnail premise so the intro matches expectations.' },
    @{ Field = 'Key Chapters & Proof'; Detail = '3-5 main teaching points, demos, benchmarks, or stories to cover.' },
    @{ Field = 'Conversion / Channel Goal'; Detail = 'Desired viewer action (next video binge, lead magnet, SaaS trial, or newsletter).' }
)
$Checklist = @(
    '3 Title + Thumbnail concept pairs with packaging rationale.',
    'Full retention-structured script with timecoded Intro, Chapters, Open-Loop Bridges, and Outro.',
    'Embedded `[B-ROLL]`, `[DEMO]`, and `[GRAPHIC]` editor cues.',
    'YouTube chapters list and pinned-comment CTA copy.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Structuring Long-Form YouTube Scripts for High Audience Retention'
            Category = 'SEO, Content & Copywriting'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
