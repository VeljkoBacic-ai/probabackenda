# PlayZone Backend - Google Calendar Integration

Professional Express.js backend server for automatic event scheduling with Google Calendar API integration.

## 🎯 Features

- ✅ Express.js REST API
- ✅ Google Calendar API integration
- ✅ OAuth2 authentication
- ✅ Automatic event creation
- ✅ Email notifications to clients
- ✅ CORS enabled for frontend
- ✅ Environment-based configuration
- ✅ Error handling and validation
- ✅ Professional logging

## 📁 Project Structure

```
server/
├── server.js           # Main Express server with Calendar API
├── package.json        # Dependencies
├── .env.example        # Environment variables template
├── .env                # Your actual environment variables (DO NOT COMMIT)
├── .gitignore          # Git ignore rules
├── SETUP_GUIDE.md      # Detailed setup instructions
├── QUICK_START.md      # Quick reference commands
└── README.md           # This file
```

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Setup environment
cp .env.example .env
# Edit .env with your Google credentials

# Start server
npm start
```

See **SETUP_GUIDE.md** for complete instructions.

## 📋 Environment Variables

Required in `.env`:

```env
GOOGLE_CLIENT_ID=        # From Google Cloud Console
GOOGLE_CLIENT_SECRET=    # From Google Cloud Console
GOOGLE_REDIRECT_URI=     # OAuth callback URL
GOOGLE_REFRESH_TOKEN=    # Get from /auth endpoint
CALENDAR_ID=             # Your Gmail address
PORT=5000
FRONTEND_URL=http://localhost:5173
```

## 🔑 API Endpoints

### `POST /api/schedule-event`
Schedule a new event in Google Calendar

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+381641234567",
  "service": "DJ i muzička produkcija",
  "eventDate": "2025-12-31T20:00:00",
  "message": "New Year party for 100 people"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Događaj uspešno zakazan!",
  "event": {
    "id": "abc123",
    "link": "https://calendar.google.com/...",
    "start": "2025-12-31T20:00:00+01:00",
    "summary": "PlayZone: DJ i muzička produkcija - John Doe"
  }
}
```

### `GET /api/health`
Health check endpoint

### `GET /auth`
OAuth2 authorization (use once to get refresh token)

### `GET /oauth2callback`
OAuth2 callback (automatic redirect)

## 🛠️ Technologies

- **Express.js** - Web framework
- **Google APIs** - Calendar integration
- **OAuth2** - Secure authentication
- **CORS** - Cross-origin requests
- **dotenv** - Environment configuration

## 📝 How It Works

1. Client submits form on frontend
2. Frontend sends POST request to `/api/schedule-event`
3. Backend validates data
4. Backend creates event in Google Calendar via API
5. Google sends email notification to client
6. Backend returns success response
7. Frontend shows confirmation message

## 🔒 Security

- OAuth2 authentication
- Environment variables for secrets
- CORS configuration
- Request validation
- Error handling

## 📞 Support

See SETUP_GUIDE.md for troubleshooting and detailed instructions.

---

**Built with ❤️ by VelByte**
