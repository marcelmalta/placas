Write-Host "Iniciando site TGF Arte e Gravacoes em http://localhost:8090"
Write-Host "Pressione Ctrl+C para encerrar."
Set-Location $PSScriptRoot
python -m http.server 8090
