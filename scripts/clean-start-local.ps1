$ErrorActionPreference = "Stop"

Write-Host "[MediVision] Checking required model file..." -ForegroundColor Cyan
if (!(Test-Path ".\models\chexpert_multilabel_best_model.pth")) {
  Write-Host "Missing: .\models\chexpert_multilabel_best_model.pth" -ForegroundColor Red
  Write-Host "Copy it from your old project into the new models folder before running full inference." -ForegroundColor Yellow
  exit 1
}

.\scripts\deploy-local-portfolio.ps1
Write-Host "Now run in another PowerShell window:" -ForegroundColor Green
Write-Host "  .\scripts\port-forward.ps1"
