# PlayZone Backend Test Script (PowerShell)
# Tests if backend server is running and Calendar API is working

Write-Host "🧪 Testing PlayZone Backend..." -ForegroundColor Cyan
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray
Write-Host ""

# Test if server is running
Write-Host "📡 Testing server health..." -ForegroundColor Yellow

try {
    $healthResponse = Invoke-WebRequest -Uri "http://localhost:5000/api/health" -UseBasicParsing
    Write-Host "✅ Server is running!" -ForegroundColor Green
    Write-Host "Response: $($healthResponse.Content)"
} catch {
    Write-Host "❌ Server is NOT running!" -ForegroundColor Red
    Write-Host "Start server with: cd server && npm start"
    exit 1
}

Write-Host ""
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray
Write-Host "📅 Testing event scheduling..." -ForegroundColor Yellow
Write-Host ""

# Test event creation
$testData = @{
    name = "Test User"
    email = "test@example.com"
    phone = "+381641234567"
    service = "DJ i muzička produkcija"
    eventDate = "2025-12-31T20:00:00"
    message = "Test event from PowerShell script"
} | ConvertTo-Json

try {
    $scheduleResponse = Invoke-WebRequest -Uri "http://localhost:5000/api/schedule-event" `
        -Method POST `
        -ContentType "application/json" `
        -Body $testData `
        -UseBasicParsing

    Write-Host "✅ Event scheduling works!" -ForegroundColor Green
    Write-Host "Response: $($scheduleResponse.Content)"
    Write-Host ""
    Write-Host "🎉 Check your Google Calendar for the test event!" -ForegroundColor Cyan
} catch {
    Write-Host "❌ Event scheduling failed!" -ForegroundColor Red
    Write-Host "Response: $($_.Exception.Message)"
    Write-Host ""
    Write-Host "Common issues:" -ForegroundColor Yellow
    Write-Host "- Check if .env file has all credentials"
    Write-Host "- Verify GOOGLE_REFRESH_TOKEN is set"
    Write-Host "- Make sure Calendar API is enabled"
}

Write-Host ""
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray
Write-Host "✅ Test complete!" -ForegroundColor Green
Write-Host ""
