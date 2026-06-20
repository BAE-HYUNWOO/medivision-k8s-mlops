$ErrorActionPreference = "Stop"

Write-Host "Install locust if needed:" -ForegroundColor Cyan
Write-Host "  pip install locust"
Write-Host ""
Write-Host "Run a 1-minute backend inference load test:" -ForegroundColor Cyan
locust -f .\loadtest\locustfile.py --headless -u 8 -r 2 -t 1m --host http://localhost:8000 --csv reports\medivision-loadtest
