# 🚀 Quick Start Commands

## Backend Server

```bash
# Navigate to server folder
cd /Users/macbookair/Desktop/PlayZone-main/server

# Install dependencies (first time only)
npm install

# Copy environment template
cp .env.example .env

# Edit .env file with your credentials
# (use VS Code or any text editor)

# Start server
npm start

# Start server with auto-reload (development)
npm run dev
```

## Frontend (React)

```bash
# Navigate to main project folder
cd /Users/macbookair/Desktop/PlayZone-main

# Start development server
npm run dev
```

## First Time Setup - Get Refresh Token

1. Start backend server
2. Visit: http://localhost:5000/auth
3. Authorize with Google
4. Copy the refresh token shown
5. Paste it in .env file as `GOOGLE_REFRESH_TOKEN=...`
6. Restart backend server

## Testing

1. Open http://localhost:5173
2. Go to Contact section
3. Fill form and submit
4. Check your Google Calendar!

---

## Production Deploy

### Backend (e.g., Render.com)

1. Push `/server` folder to GitHub
2. Create new Web Service on Render
3. Add environment variables from `.env`
4. Update `GOOGLE_REDIRECT_URI` to production URL
5. Update redirect URI in Google Cloud Console

### Frontend

Update API URL in `src/components/Contact.tsx`:
```javascript
fetch('https://your-backend-url.com/api/schedule-event', {
```

---

## Useful Endpoints

- Health check: http://localhost:5000/api/health
- OAuth setup: http://localhost:5000/auth
- Schedule event: http://localhost:5000/api/schedule-event (POST)
