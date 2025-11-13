# 📅 PlayZone - Google Calendar Integration Setup Guide

## 🎯 Šta sam sve dobio?

Kompletno funkcionalan sistem za zakazivanje događaja sa automatskim dodavanjem u Google Kalendar:

✅ **Frontend**: Ažurirana kontakt forma sa:
- Dropdown za izbor usluga
- Datum i vreme događaja
- Automatsko slanje podataka na backend
- Status poruke (success/error)

✅ **Backend**: Profesionalni Express server sa:
- Google Calendar API integracijom
- OAuth2 autorizacijom
- Automatsko kreiranje događaja
- Email notifikacije klijentima
- Error handling i validacija

---

## 📋 Šta treba da imaš (Preduslov)

1. **Google Account** (Gmail)
2. **Node.js** instaliran (verzija 16+)
3. **Terminal** pristup

---

## 🚀 SETUP UPUTSTVO - Korak po korak

### **KORAK 1: Google Cloud Console Setup**

1. **Otvori Google Cloud Console**
   - Idi na: https://console.cloud.google.com/

2. **Kreiraj novi projekat**
   - Klikni na dropdown projekta (gore levo)
   - Klikni "New Project"
   - Ime projekta: `PlayZone Events`
   - Klikni "Create"

3. **Omogući Google Calendar API**
   - U search baru napiši: "Google Calendar API"
   - Klikni na "Google Calendar API"
   - Klikni **"Enable"**

4. **Kreiraj OAuth 2.0 Credentials**
   - Idi na: **APIs & Services → Credentials**
   - Klikni **"+ CREATE CREDENTIALS"**
   - Izaberi **"OAuth client ID"**
   
   - Ako traži, konfiguriši OAuth consent screen:
     - User Type: **External**
     - App name: `PlayZone`
     - User support email: tvoj email
     - Developer contact: tvoj email
     - Klikni **Save and Continue**
     - Scopes: preskoči (Next)
     - Test users: dodaj svoj Gmail (+ ADD USERS)
     - Klikni **Save and Continue**

   - Nazad na kreiranje OAuth client ID:
     - Application type: **Web application**
     - Name: `PlayZone Backend`
     - Authorized redirect URIs: **http://localhost:5000/oauth2callback**
     - Klikni **Create**

5. **Sačuvaj Client ID i Client Secret**
   - Biće prikazani nakon kreiranja
   - **KOPIRATI I SAČUVATI OVE PODATKE!**

---

### **KORAK 2: Backend Setup**

1. **Otvori terminal u server folderu:**
   ```bash
   cd /Users/macbookair/Desktop/PlayZone-main/server
   ```

2. **Instaliraj dependencies:**
   ```bash
   npm install
   ```

3. **Kreiraj `.env` fajl:**
   ```bash
   cp .env.example .env
   ```

4. **Edituj `.env` fajl** (otvori u VS Code ili text editoru):
   
   Zameni ove vrednosti:
   ```env
   GOOGLE_CLIENT_ID=tvoj_client_id.apps.googleusercontent.com
   GOOGLE_CLIENT_SECRET=tvoj_client_secret
   GOOGLE_REDIRECT_URI=http://localhost:5000/oauth2callback
   GOOGLE_REFRESH_TOKEN=      # Ostaviti prazno za sada
   
   PORT=5000
   NODE_ENV=development
   FRONTEND_URL=http://localhost:5173
   CALENDAR_ID=tvoj_gmail@gmail.com
   ```

5. **Pokreni server:**
   ```bash
   npm start
   ```

---

### **KORAK 3: Dobijanje Refresh Tokena**

1. **Otvori browser i idi na:**
   ```
   http://localhost:5000/auth
   ```

2. **Autorizuj aplikaciju:**
   - Izaberi svoj Google nalog
   - Klikni **"Continue"** na upozorenju (app isn't verified)
   - Klikni **"Allow"** za sve permissions

3. **Kopiraj Refresh Token:**
   - Biće prikazan na stranici
   - Kopiraj ceo token (npr: `1//0gXXXX...`)

4. **Dodaj Refresh Token u `.env`:**
   ```env
   GOOGLE_REFRESH_TOKEN=1//0gXXXXXXXXXXXXXX
   ```

5. **Restartuj server:**
   - Ugasi server (Ctrl+C)
   - Pokreni ponovo: `npm start`

---

### **KORAK 4: Pokreni Frontend**

1. **Otvori novi terminal tab/prozor**

2. **Idi u glavni folder projekta:**
   ```bash
   cd /Users/macbookair/Desktop/PlayZone-main
   ```

3. **Pokreni development server:**
   ```bash
   npm run dev
   ```

4. **Otvori browser:**
   ```
   http://localhost:5173
   ```

---

## ✅ **TESTIRANJE**

1. Idi na **Kontakt** sekciju
2. Popuni formu:
   - Ime i prezime
   - Email
   - Telefon (opciono)
   - Izaberi uslugu (npr. "DJ i muzička produkcija")
   - Postavi datum i vreme događaja
   - Napiši poruku
3. Klikni **"Pošalji upit"**
4. Treba da vidiš: **"✅ Uspešno! Događaj je zakazan i dodat u Google Kalendar!"**
5. Proveri svoj Google Kalendar - dogodak bi trebao biti tu!

---

## 🔧 **TROUBLESHOOTING**

### Problem: "Failed to schedule event"
**Rešenje:**
- Proveri da li je backend pokrenut (`npm start` u `/server`)
- Proveri `.env` fajl - svi podaci moraju biti tačni
- Proveri konzolu servera za detaljnije errore

### Problem: "Access blocked"
**Rešenje:**
- U Google Cloud Console, dodaj svoj email u Test Users
- Proveri da li si omogućio Calendar API

### Problem: CORS error
**Rešenje:**
- Proveri da je `FRONTEND_URL` u `.env` tačan (http://localhost:5173)
- Restartuj backend server

---

## 📝 **Kako radi sistem?**

1. **Korisnik popunjava formu** → Frontend (React)
2. **Klikne "Pošalji"** → API poziv na `http://localhost:5000/api/schedule-event`
3. **Backend prima podatke** → Validira ih
4. **Google Calendar API** → Kreira događaj u tvom kalendaru
5. **Email notifikacija** → Google šalje email klijentu i tebi
6. **Success poruka** → Korisnik vidi potvrdu

---

## 🌐 **Deploy na Production (Hosting)**

Kada budeš spreman za hosting:

1. **Backend hosting** (npr. Render, Railway, Heroku):
   - Upload `/server` folder
   - Dodaj environment variables iz `.env`
   - Promeni `FRONTEND_URL` na production URL
   - Dodaj production redirect URI u Google Cloud Console

2. **Frontend**:
   - U `Contact.tsx`, promeni:
     ```js
     const response = await fetch('https://tvoj-backend-url.com/api/schedule-event', {
     ```

---

## 📞 **Potrebna pomoć?**

Ako nešto ne radi:
1. Proveri konzolu browsera (F12 → Console)
2. Proveri terminal backend servera
3. Proveri da su svi podaci u `.env` tačni
4. Proveri da je Google Calendar API enabled

---

## 🎉 **Gotovo!**

Sada imaš potpuno funkcionalan sistem za automatsko zakazivanje i dodavanje događaja u Google Kalendar!

**Sve što ti treba:**
- Google Cloud nalog (besplatan)
- Client ID i Secret iz Google Cloud Console
- Refresh Token (dobijen preko `/auth` endpointa)

**Fajlovi koje si dobio:**
- `/server/server.js` - Kompletan backend kod
- `/server/package.json` - Dependencies
- `/server/.env.example` - Template za environment variables
- `/src/components/Contact.tsx` - Ažurirana kontakt forma
- Ovo uputstvo!

---

**VelByte - Professional Web Development** 🚀
