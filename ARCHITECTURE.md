# 📊 SISTEM FLOW DIJAGRAM

```
┌─────────────────────────────────────────────────────────────────┐
│                    GOOGLE CALENDAR INTEGRATION                   │
│                         ARCHITECTURE FLOW                         │
└─────────────────────────────────────────────────────────────────┘


┌──────────────┐
│   KORISNIK   │
│   (Browser)  │
└──────┬───────┘
       │
       │ 1. Popuni formu
       ▼
┌──────────────────────────────────────────────────────────────────┐
│                      FRONTEND (React/Vite)                        │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │  Contact.tsx - Kontakt forma                               │  │
│  │  • Ime i prezime                                           │  │
│  │  • Email                                                   │  │
│  │  • Telefon                                                 │  │
│  │  • Usluga (dropdown - 6 opcija)                           │  │
│  │  • Datum i vreme događaja                                 │  │
│  │  • Poruka                                                  │  │
│  └────────────────────────────────────────────────────────────┘  │
│                                                                    │
│  Validacija ✓                                                    │
│  Loading state ✓                                                 │
│  Error handling ✓                                                │
└────────────┬───────────────────────────────────────────────────┘
             │
             │ 2. POST Request
             │ fetch('http://localhost:5000/api/schedule-event')
             │ Body: JSON sa podacima
             ▼
┌──────────────────────────────────────────────────────────────────┐
│                   BACKEND (Node.js/Express)                       │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │  server.js - Express REST API                             │  │
│  │                                                            │  │
│  │  Endpoint: POST /api/schedule-event                       │  │
│  │                                                            │  │
│  │  1. Prima podatke ✓                                       │  │
│  │  2. Validira (required fields) ✓                          │  │
│  │  3. Pravi event object ✓                                  │  │
│  │  4. Formatira description ✓                               │  │
│  └────────────────────────────────────────────────────────────┘  │
└────────────┬───────────────────────────────────────────────────┘
             │
             │ 3. Autorizacija
             │ OAuth2 Client
             ▼
┌──────────────────────────────────────────────────────────────────┐
│                      GOOGLE OAUTH2                                │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │  • Client ID                                               │  │
│  │  • Client Secret                                           │  │
│  │  • Refresh Token → Access Token                           │  │
│  │  • Scope: calendar                                         │  │
│  └────────────────────────────────────────────────────────────┘  │
└────────────┬───────────────────────────────────────────────────┘
             │
             │ 4. API Call
             │ googleapis (npm package)
             ▼
┌──────────────────────────────────────────────────────────────────┐
│                   GOOGLE CALENDAR API                             │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │  calendar.events.insert()                                  │  │
│  │                                                            │  │
│  │  Event Data:                                               │  │
│  │  • Summary: "PlayZone: [Usluga] - [Ime]"                 │  │
│  │  • Description: Formatiran opis sa svim info             │  │
│  │  • Start DateTime: Iz forme                              │  │
│  │  • End DateTime: Start + 2h                              │  │
│  │  • Attendees: [klijent email]                            │  │
│  │  • Reminders: 1 day before, 1 hour before               │  │
│  │  • ColorId: 9 (plava)                                    │  │
│  │  • TimeZone: Europe/Belgrade                             │  │
│  └────────────────────────────────────────────────────────────┘  │
│                                                                    │
│  5. Event Created ✓                                              │
│  6. Email Sent (Google) ✓                                        │
└────────────┬───────────────────────────────────────────────────┘
             │
             │ 7. Response
             │ { success: true, event: {...} }
             ▼
┌──────────────────────────────────────────────────────────────────┐
│                         BACKEND                                   │
│  Vraća Response → Frontend                                       │
└────────────┬───────────────────────────────────────────────────┘
             │
             │ 8. Success/Error
             ▼
┌──────────────────────────────────────────────────────────────────┐
│                         FRONTEND                                  │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │  Success:                                                  │  │
│  │  ✅ "Uspešno! Događaj je zakazan i dodat u Google        │  │
│  │     Kalendar!"                                             │  │
│  │                                                            │  │
│  │  Error:                                                    │  │
│  │  ❌ "Greška! Pokušaj ponovo ili nas kontaktiraj          │  │
│  │     direktno."                                             │  │
│  └────────────────────────────────────────────────────────────┘  │
└────────────┬───────────────────────────────────────────────────┘
             │
             │ 9. Poruka korisniku
             ▼
┌──────────────┐
│   KORISNIK   │
│  Vidi status │
└──────────────┘
             │
             │ 10. Email notifikacija
             ▼
┌──────────────────────────────────────────────────────────────────┐
│                      GOOGLE MAIL                                  │
│  • Email klijentu (iz forme)                                     │
│  • Email tebi (Calendar owner)                                   │
│  • Sadržaj: Event details + Add to Calendar button              │
└──────────────────────────────────────────────────────────────────┘


════════════════════════════════════════════════════════════════════

                          SECURITY LAYERS

┌──────────────────────────────────────────────────────────────────┐
│  1. CORS                  → Samo localhost:5173 može slati       │
│  2. Environment Variables → Secrets nisu u kodu                  │
│  3. OAuth2                → Google autentifikacija               │
│  4. Request Validation    → Required fields check                │
│  5. Try/Catch             → Error handling                       │
│  6. HTTPS (production)    → Encrypted communication              │
└──────────────────────────────────────────────────────────────────┘


════════════════════════════════════════════════════════════════════

                         DATA FLOW EXAMPLE

User Input:
━━━━━━━━━━
Name: "Marko Petrović"
Email: "marko@gmail.com"
Phone: "+381641234567"
Service: "DJ i muzička produkcija"
Date: "2025-12-31T20:00"
Message: "Nova godina za 100 ljudi"

           ↓ Transform ↓

Calendar Event:
━━━━━━━━━━━━━━━
Summary: "PlayZone: DJ i muzička produkcija - Marko Petrović"

Description:
"📋 ZAKAZIVANJE DOGAĐAJA - PlayZone
 ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 
 👤 Klijent: Marko Petrović
 📧 Email: marko@gmail.com
 📱 Telefon: +381641234567
 
 🎉 Usluga: DJ i muzička produkcija
 
 💬 Poruka:
 Nova godina za 100 ljudi
 
 ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 Kreirano automatski preko PlayZone web stranice"

Start: 2025-12-31T20:00:00+01:00 (Europe/Belgrade)
End: 2025-12-31T22:00:00+01:00 (2h duration)

Attendees: marko@gmail.com
Reminders: 1 day before + 1 hour before
Color: Blue
Send notifications: Yes


════════════════════════════════════════════════════════════════════

                      FAJLOVI I TEHNOLOGIJE

Frontend:
━━━━━━━━━
📄 src/components/Contact.tsx   → React komponenta
🎨 Tailwind CSS                 → Styling
⚛️  React 18 + TypeScript       → Framework
⚡ Vite                         → Build tool
🔗 Fetch API                    → HTTP requests

Backend:
━━━━━━━━
📄 server/server.js             → Express server
📦 googleapis                   → Google API client
🔐 OAuth2                       → Authentication
🌐 Express + CORS               → Web server
📧 dotenv                       → Environment config
🛡️  Error handling + Validation → Security

Dokumentacija:
━━━━━━━━━━━━━━
📋 SETUP_GUIDE.md               → Detaljno uputstvo
✅ CHECKLIST.md                 → Setup lista
⚡ QUICK_START.md               → Brze komande
📖 README.md                    → API docs
🎉 SUMMARY.md                   → Šta si dobio
🚀 FINAL_SETUP.md               → Finalni setup


════════════════════════════════════════════════════════════════════

                     PRODUCTION DEPLOYMENT

Development:                    Production:
━━━━━━━━━━━                    ━━━━━━━━━━━
Frontend: localhost:5173   →   Netlify/Vercel
Backend: localhost:5000    →   Render/Railway/Heroku
Google OAuth redirect:          Update redirect URI
  localhost:5000/oauth2callback  → production-url/oauth2callback

Update in code:
Contact.tsx: API URL
.env: FRONTEND_URL, REDIRECT_URI
Google Cloud: Add production redirect URI


════════════════════════════════════════════════════════════════════
```
