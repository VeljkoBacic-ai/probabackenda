import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import bodyParser from 'body-parser';
import cookieParser from 'cookie-parser';
import { google } from 'googleapis';
import './db.js'; // Initialize database
import authRoutes from './routes/auth.js';
import adminRoutes from './routes/admin.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());

// Google Calendar OAuth2 Client Setup
const oauth2Client = new google.auth.OAuth2(
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET,
  process.env.GOOGLE_REDIRECT_URI
);

// Set credentials with refresh token
oauth2Client.setCredentials({
  refresh_token: process.env.GOOGLE_REFRESH_TOKEN
});

const calendar = google.calendar({ version: 'v3', auth: oauth2Client });

// Auth routes
app.use('/api/auth', authRoutes);

// Admin routes
app.use('/api/admin', adminRoutes);

/**
 * Health check endpoint
 */
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'PlayZone Backend Server Running',
    timestamp: new Date().toISOString()
  });
});

/**
 * Main endpoint for scheduling events
 * POST /api/schedule-event
 * Body: { name, email, phone, service, eventDate, message }
 */
app.post('/api/schedule-event', async (req, res) => {
  try {
    const { name, email, phone, service, eventDate, message } = req.body;

    // Validate required fields
    if (!name || !email || !service || !eventDate) {
      return res.status(400).json({
        error: 'Missing required fields',
        required: ['name', 'email', 'service', 'eventDate']
      });
    }

    // Parse event date
    const startDateTime = new Date(eventDate);
    const endDateTime = new Date(startDateTime.getTime() + 2 * 60 * 60 * 1000); // Default 2 hours duration

    // Create event object for Google Calendar
    const event = {
      summary: `PlayZone: ${service} - ${name}`,
      description: `
📋 ZAKAZIVANJE DOGAĐAJA - PlayZone
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

👤 Klijent: ${name}
📧 Email: ${email}
📱 Telefon: ${phone || 'Nije navedeno'}

🎉 Usluga: ${service}

💬 Poruka:
${message}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Kreirano automatski preko PlayZone web stranice
      `.trim(),
      start: {
        dateTime: startDateTime.toISOString(),
        timeZone: 'Europe/Belgrade',
      },
      end: {
        dateTime: endDateTime.toISOString(),
        timeZone: 'Europe/Belgrade',
      },
      attendees: [
        { email: email }
      ],
      reminders: {
        useDefault: false,
        overrides: [
          { method: 'email', minutes: 24 * 60 }, // 1 day before
          { method: 'popup', minutes: 60 },      // 1 hour before
        ],
      },
      colorId: '9', // Blue color in Google Calendar
    };

    // Insert event into Google Calendar
    const response = await calendar.events.insert({
      calendarId: process.env.CALENDAR_ID || 'primary',
      requestBody: event,
      sendUpdates: 'all', // Send email notifications to attendees
    });

    console.log(`✅ Event created successfully: ${response.data.htmlLink}`);

    // Send success response
    res.status(201).json({
      success: true,
      message: 'Događaj uspešno zakazan!',
      event: {
        id: response.data.id,
        link: response.data.htmlLink,
        start: response.data.start.dateTime,
        summary: response.data.summary
      }
    });

  } catch (error) {
    console.error('❌ Error scheduling event:', error);
    
    res.status(500).json({
      success: false,
      error: 'Failed to schedule event',
      message: error.message || 'Unknown error occurred'
    });
  }
});

/**
 * OAuth2 callback endpoint for initial setup
 * Visit this URL to get refresh token: http://localhost:5000/auth
 */
app.get('/auth', (req, res) => {
  const authUrl = oauth2Client.generateAuthUrl({
    access_type: 'offline',
    scope: ['https://www.googleapis.com/auth/calendar'],
    prompt: 'consent'
  });
  res.redirect(authUrl);
});

app.get('/oauth2callback', async (req, res) => {
  const { code } = req.query;
  try {
    const { tokens } = await oauth2Client.getToken(code);
    res.send(`
      <h1>✅ Autorizacija uspešna!</h1>
      <p>Sačuvaj ovaj refresh token u .env fajl:</p>
      <pre style="background: #f4f4f4; padding: 15px; border-radius: 5px;">
GOOGLE_REFRESH_TOKEN=${tokens.refresh_token}
      </pre>
      <p>Sada možeš zatvoriti ovaj prozor i restartovati server.</p>
    `);
  } catch (error) {
    res.send(`<h1>❌ Greška: ${error.message}</h1>`);
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🚀 PlayZone Backend Server Started!
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📡 Server running on: http://localhost:${PORT}
🏥 Health check: http://localhost:${PORT}/api/health
🔑 OAuth setup: http://localhost:${PORT}/auth
⏰ Ready to schedule events!
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  `);
});

export default app;
