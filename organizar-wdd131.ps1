# Salve como: organizar-wdd131.ps1 (dentro da pasta raiz wdd131)
# Rode no terminal do PowerShell estando dentro da pasta wdd131

$root = Get-Location

function Mover-Seguro($origemRel, $destinoRel) {
  $src = Join-Path $root $origemRel
  $dst = Join-Path $root $destinoRel
  if ((Test-Path $src) -and ($src -ne $dst)) {
    $dstDir = Split-Path $dst -Parent
    if (-not (Test-Path $dstDir)) {
      New-Item -ItemType Directory -Path $dstDir -Force | Out-Null
    }
    Move-Item -LiteralPath $src -Destination $dst -Force
    Write-Host "Movido: $origemRel -> $destinoRel"
  }
}

# 1. Garante subpastas padrão na raiz de wdd131 e projeto
@("estilos", "imagens", "scripts", "projeto", "projeto/estilos", "projeto/imagens", "projeto/scripts") | ForEach-Object {
  $p = Join-Path $root $_
  if (-not (Test-Path $p)) {
    New-Item -ItemType Directory -Path $p -Force | Out-Null
  }
}

# 2. SEMANA 02 (Álbum de Imagens na raiz de wdd131)
Mover-Seguro "semana06/templos.html" "templos.html"
Mover-Seguro "semana06/scripts/templos.js" "scripts/templos.js"
Mover-Seguro "semana02/scripts/templos.js" "scripts/templos.js"

# 3. SEMANA 03 (Página do País na raiz de wdd131)
Mover-Seguro "semana03/local.html" "local.html"
Mover-Seguro "semana03/estilos/local.css" "estilos/local.css"
Mover-Seguro "semana03/estilos/local-grande.css" "estilos/local-grande.css"
Mover-Seguro "semana03/scripts/local.js" "scripts/local.js"
Mover-Seguro "semana03/imagens/hero-pequena.webp" "semana03/imagens/principal-pequena.webp"
Mover-Seguro "semana03/imagens/hero-media.webp" "semana03/imagens/principal-media.webp"
Mover-Seguro "semana03/imagens/hero-grande.webp" "semana03/imagens/principal-grande.webp"

# 4. SEMANA 04 (Álbum Filtrado na raiz de wdd131 + padronização de imagem)
Mover-Seguro "semana06/templos-filtrados.html" "templos-filtrados.html"
Mover-Seguro "semana04/guiada/templos-filtrados.html" "templos-filtrados.html"
Mover-Seguro "semana04/guiada/estilos/templos-filtrados.css" "estilos/templos-filtrados.css"
Mover-Seguro "semana04/guiada/scripts/templos-filtrados.js" "scripts/templos-filtrados.js"
Mover-Seguro "semana04/guiada/imagens/templo-madri.webp" "semana04/guiada/imagens/templo-madrid.webp"

# 5. SEMANA 05 (Formulário e Avaliação na raiz de wdd131)
Mover-Seguro "semana05/formulario.html" "formulario.html"
Mover-Seguro "semana05/avaliacao.html" "avaliacao.html"
Mover-Seguro "semana05/estilos/formulario.css" "estilos/formulario.css"
Mover-Seguro "semana05/estilos/formulario-grande.css" "estilos/formulario-grande.css"
Mover-Seguro "semana05/scripts/formulario.js" "scripts/formulario.js"
Mover-Seguro "semana05/scripts/avaliacao.js" "scripts/avaliacao.js"

# 6. SEMANA 06 (Projeto Final organizado dentro de projeto/)
Mover-Seguro "semana06/index.html" "projeto/index.html"
Mover-Seguro "semana06/avaliacao.html" "projeto/avaliacao.html"
Mover-Seguro "semana06/guia.html" "projeto/guia.html"
Mover-Seguro "semana06/planejamentodosite.html" "projeto/planejamentodosite.html"

Write-Host "`nReorganização concluída! Lembre-se de atualizar os caminhos href/src dentro dos HTMLs movidos."