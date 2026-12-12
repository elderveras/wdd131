$saida = "revisao-wdd131.txt"
"=== ARVORE ===" | Out-File $saida -Encoding utf8
Get-ChildItem -Recurse -File | Where-Object { $_.Name -ne $saida } | Select-Object -ExpandProperty FullName | Out-File $saida -Append -Encoding utf8

Get-ChildItem -Recurse -Include *.html,*.css,*.js | Where-Object { $_.FullName -notmatch "\\node_modules\\" } | ForEach-Object {
  "`n=== ARQUIVO: $($_.FullName) ===" | Out-File $saida -Append -Encoding utf8
  Get-Content $_.FullName -Raw | Out-File $saida -Append -Encoding utf8
}