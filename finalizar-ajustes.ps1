# Salve como: finalizar-ajustes.ps1 dentro de wdd131 e rode no PowerShell

$atual = Get-Location
if ((Split-Path $atual -Leaf) -eq "wdd131") {
  $root = $atual.Path
} elseif (Test-Path (Join-Path $atual "wdd131")) {
  $root = Join-Path $atual "wdd131"
} else {
  Write-Host "Abra o terminal dentro de 'wdd131' e rode novamente."
  exit
}

# 1. Move layout.css para semana01/estilos/layout.css
$layoutOrigem = Join-Path $root "semana01/layout.css"
$layoutDestinoDir = Join-Path $root "semana01/estilos"
$layoutDestino = Join-Path $layoutDestinoDir "layout.css"

if (Test-Path -LiteralPath $layoutOrigem) {
  if (-not (Test-Path -LiteralPath $layoutDestinoDir)) {
    New-Item -ItemType Directory -Path $layoutDestinoDir -Force | Out-Null
  }
  Move-Item -LiteralPath $layoutOrigem -Destination $layoutDestino -Force
  Write-Host "Movido: semana01/layout.css -> semana01/estilos/layout.css"
} else {
  Write-Host "Arquivo semana01/layout.css não encontrado (talvez já tenha sido movido)."
}

# 2. Remove a pasta clima_files de dentro de semana03/imagens
$climaFilesDir = Join-Path $root "semana03/imagens/clima_files"

if (Test-Path -LiteralPath $climaFilesDir) {
  Remove-Item -LiteralPath $climaFilesDir -Recurse -Force
  Write-Host "Removido: semana03/imagens/clima_files"
} else {
  Write-Host "Pasta semana03/imagens/clima_files não encontrada."
}