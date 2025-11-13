#!/bin/bash

# PlayZone Backend Test Script
# Tests if backend server is running and Calendar API is working

echo "🧪 Testing PlayZone Backend..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# Test if server is running
echo "📡 Testing server health..."
HEALTH_RESPONSE=$(curl -s http://localhost:5000/api/health)

if [ $? -eq 0 ]; then
    echo "✅ Server is running!"
    echo "Response: $HEALTH_RESPONSE"
else
    echo "❌ Server is NOT running!"
    echo "Start server with: cd server && npm start"
    exit 1
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "📅 Testing event scheduling..."
echo ""

# Test event creation
TEST_DATA='{
  "name": "Test User",
  "email": "test@example.com",
  "phone": "+381641234567",
  "service": "DJ i muzička produkcija",
  "eventDate": "2025-12-31T20:00:00",
  "message": "Test event from script"
}'

SCHEDULE_RESPONSE=$(curl -s -X POST http://localhost:5000/api/schedule-event \
  -H "Content-Type: application/json" \
  -d "$TEST_DATA")

if echo "$SCHEDULE_RESPONSE" | grep -q "success"; then
    echo "✅ Event scheduling works!"
    echo "Response: $SCHEDULE_RESPONSE"
    echo ""
    echo "🎉 Check your Google Calendar for the test event!"
else
    echo "❌ Event scheduling failed!"
    echo "Response: $SCHEDULE_RESPONSE"
    echo ""
    echo "Common issues:"
    echo "- Check if .env file has all credentials"
    echo "- Verify GOOGLE_REFRESH_TOKEN is set"
    echo "- Make sure Calendar API is enabled"
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "✅ Test complete!"
echo ""
