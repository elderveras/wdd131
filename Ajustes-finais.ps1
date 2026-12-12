# Rode dentro da pasta wdd131 no PowerShell
$root = Get-Location

# Garante subpastas padrão exigidas nas regras de auditoria e atividades
@("estilos", "imagens", "scripts", "semana01/estilos", "projeto") | ForEach-Object {
  $p = Join-Path $root $_
  if (-not (Test-Path -LiteralPath $p)) {
    New-Item -ItemType Directory -Path $p -Force | Out-Null
  }
}

function Move-Clean($fromRel, $toRel) {
  $src = Join-Path $root $fromRel
  $dst = Join-Path $root $toRel
  if ((Test-Path -LiteralPath $src) -and ($src -ne $dst)) {
    $parent = Split-Path $dst -Parent
    if (-not (Test-Path -LiteralPath $parent)) {
      New-Item -ItemType Directory -Path $parent -Force | Out-Null
    }
    Move-Item -LiteralPath $src -Destination $dst -Force
    Write-Host "Movido: $fromRel -> $toRel"
  }
}

# Ajustes estruturais identificados nas capturas
Move-Clean "semana01/layout.css" "semana01/estilos/layout.css"
Move-Clean "semana04/guiada/imagens/templo-madri.webp" "semana04/guiada/imagens/templo-madrid.webp"

$climaFiles = Join-Path $root "semana03/imagens/clima_files"
if (Test-Path -LiteralPath $climaFiles) {
  Remove-Item -LiteralPath $climaFiles -Recurse -Force
  Write-Host "Removido: semana03/imagens/clima_files"
}

Write-Host "Ajustes de estrutura concluídos. Remova os arquivos .ps1 da raiz antes do commit."