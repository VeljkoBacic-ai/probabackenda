# 📋 POTREBNE INFORMACIJE - CHECKLIST

## ✅ Šta ti treba da imaš

### 1. **Google Account**
- [ ] Gmail nalog (bilo koji)
- Ovo će biti nalog gde se dodaju događaji u kalendar

### 2. **Google Cloud Console nalozi/pristup**
- [ ] Otvori: https://console.cloud.google.com/
- [ ] Koristi svoj Gmail nalog
- [ ] BESPLATNO je!

---

## 📝 INFORMACIJE KOJE MORAŠ DA DOBIJEŠ

Kada prođeš kroz setup, dobijaš ove podatke koje unosišstrana u `.env` fajl:

### **IZ GOOGLE CLOUD CONSOLE:**

1. **GOOGLE_CLIENT_ID**
   - Format: `123456789-abcdef.apps.googleusercontent.com`
   - Gde: Google Cloud Console → APIs & Services → Credentials
   - Kada: Nakon kreiranja OAuth 2.0 Client ID

2. **GOOGLE_CLIENT_SECRET**
   - Format: `GOCSPX-abcd1234efgh5678`
   - Gde: Ista lokacija kao Client ID
   - Kada: Prikazuje se odmah nakon kreiranja

3. **GOOGLE_REFRESH_TOKEN**
   - Format: `1//0gXxXxXxXxXxXxXxXxXx...` (dug string)
   - Gde: Dobija se kada posećivaš `http://localhost:5000/auth`
   - Kada: Jednom, pri prvom pokretanju servera

4. **CALENDAR_ID**
   - Format: `tvoj.email@gmail.com`
   - Ovo je tvoj Gmail email
   - Kalendar gde će se dodavati događaji

---

## 🔑 GDE TAČNO DOBIJAM ŠTA?

### **Google Cloud Console Setup:**

1. **Kreiraj projekat:**
   - https://console.cloud.google.com/projectcreate
   - Ime: `PlayZone Events`

2. **Omogući Calendar API:**
   - https://console.cloud.google.com/apis/library/calendar-json.googleapis.com
   - Klikni "Enable"

3. **Kreiraj Credentials:**
   - https://console.cloud.google.com/apis/credentials
   - "+ CREATE CREDENTIALS" → "OAuth client ID"
   - Ako traži: configure consent screen prvo
   - Application type: **Web application**
   - Authorized redirect URIs: `http://localhost:5000/oauth2callback`
   - **OVDE DOBIJAŠ CLIENT ID I SECRET!**

4. **Dobij Refresh Token:**
   - Pokreni backend server: `cd server && npm start`
   - Otvori browser: `http://localhost:5000/auth`
   - Login sa Google nalogom
   - Dozvoli pristup
   - **OVDE DOBIJAŠ REFRESH TOKEN!**
   - Kopiraj ga i stavi u `.env`

---

## 📄 PRIMER .env FAJLA

```env
# Iz Google Cloud Console - OAuth Client ID
GOOGLE_CLIENT_ID=123456789-abc123def456.apps.googleusercontent.com

# Iz Google Cloud Console - OAuth Client Secret
GOOGLE_CLIENT_SECRET=GOCSPX-abc123def456ghi789

# Redirect URI (ostaje ovako)
GOOGLE_REDIRECT_URI=http://localhost:5000/oauth2callback

# Iz http://localhost:5000/auth stranice
GOOGLE_REFRESH_TOKEN=1//0gXxXxXxXxXxXxXxXxXxXxXxXxXxXxXxXxXxXx

# Tvoj Gmail
CALENDAR_ID=tvoj.email@gmail.com

# Server config (ostaju ovako)
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

---

## ⚙️ GDE MORAM DA IMAM ACCOUNT?

### 1. **Google Cloud Console**
- URL: https://console.cloud.google.com/
- Potreban: Gmail nalog
- Cena: **BESPLATNO** (do 10,000 API poziva dnevno)
- Šta radiš: Omogućavaš Calendar API i kreirade credentials

### 2. **Ništa drugo!**
- Ne treba ti hosting za testiranje (localhost)
- Ne treba ti domen
- Ne treba ti platni nalog

---

## 🎯 REDOSLED KORAKA (Pojednostavljeno)

1. **Google Cloud Console**
   - Kreiraj projekat
   - Omogući Calendar API
   - Kreiraj OAuth credentials
   - Sačuvaj Client ID i Secret

2. **Backend Setup**
   - `cd server`
   - `npm install`
   - Kopiraj `.env.example` u `.env`
   - Dodaj Client ID i Secret u `.env`

3. **Get Refresh Token**
   - `npm start` (pokreni server)
   - Otvori http://localhost:5000/auth
   - Autorizuj
   - Kopiraj refresh token
   - Dodaj u `.env`
   - Restartuj server

4. **Test**
   - Frontend: `npm run dev` (glavni folder)
   - Backend: već pokrenut
   - Popuni kontakt formu
   - Proveri Google Calendar!

---

## 📞 Ako nešto ne radi:

1. Proveri da su SVI podaci u `.env` tačni
2. Proveri konzolu servera (terminal gde si pokrenuo `npm start`)
3. Proveri browser konzolu (F12)
4. Proveri da je Calendar API enabled u Google Cloud
5. Proveri da si dodao svoj email u Test Users (ako je app u testing mode)

---

## ✅ CHECKLIST - Pre pokretanja

- [ ] Napravio sam Google Cloud projekat
- [ ] Omogućio sam Google Calendar API
- [ ] Kreirao sam OAuth 2.0 credentials
- [ ] Imam Client ID
- [ ] Imam Client Secret
- [ ] Dodao sam redirect URI (http://localhost:5000/oauth2callback)
- [ ] Instalirao sam npm packages (`npm install` u `/server`)
- [ ] Kreirao sam `.env` fajl
- [ ] Dodao sam Client ID u `.env`
- [ ] Dodao sam Client Secret u `.env`
- [ ] Pokrenuo sam server (`npm start`)
- [ ] Posetio sam http://localhost:5000/auth
- [ ] Dobio sam refresh token
- [ ] Dodao sam refresh token u `.env`
- [ ] Restartovao sam server
- [ ] Pokrenuo sam frontend (`npm run dev`)
- [ ] Testiram kontakt formu!

---

**Sve je ovde! Ništa nije komplikovano, samo prati korake. 🚀**
