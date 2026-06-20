$ErrorActionPreference = "Stop"

Write-Host "Starting backend port-forward on http://localhost:8000 ..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "kubectl port-forward svc/backend-service 8000:8000 -n medivision"

Start-Sleep -Seconds 2

Write-Host "Starting frontend port-forward on http://localhost:3000 ..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "kubectl port-forward svc/frontend-service 3000:80 -n medivision"

Write-Host "Open http://localhost:3000" -ForegroundColor Green
