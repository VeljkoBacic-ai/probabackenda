# 🎯 TAČNO ŠTA TI TREBA - ODGOVORI NA PITANJE

---

## ❓ "TI MI KAZI KOJE INFORMACIJE JA MORAM DA TI DAM DA BIH SVE POVEZAO I GDE MORAM DA IMAM ACCOUNT SVE"

---

## ✅ ODGOVOR: Evo šta ti treba!

---

## 1️⃣ ACCOUNTS - GDE MORAŠ IMATI NALOG

### **GOOGLE CLOUD CONSOLE**
- **URL:** https://console.cloud.google.com/
- **Potreban:** Da (besplatan Gmail nalog)
- **Cena:** BESPLATNO
- **Zašto:** Da dobiješ API credentials za Calendar

**To je SVE!** Samo 1 account potreban.

---

## 2️⃣ INFORMACIJE - ŠTA MORAM DA DAM (ZA .env FAJL)

### Evo TAČNE 4 informacije koje ti trebaju:

#### **A) GOOGLE_CLIENT_ID**
```
Primer: 123456789-abcdefghijk12345.apps.googleusercontent.com
```
**Kako dobiti:**
1. Idi na https://console.cloud.google.com/apis/credentials
2. Klikni **"+ CREATE CREDENTIALS"**
3. Izaberi **"OAuth client ID"**
4. Application type: **"Web application"**
5. Name: **"PlayZone Backend"**
6. Authorized redirect URIs: **http://localhost:5000/oauth2callback**
7. Klikni **"CREATE"**
8. **KOPIRAJ CLIENT ID** koji se pojavi!

---

#### **B) GOOGLE_CLIENT_SECRET**
```
Primer: GOCSPX-abc123def456ghi789
```
**Kako dobiti:**
- Na istoj strani kao Client ID (gore)
- Prikazan pored Client ID-a
- **KOPIRAJ I SAČUVAJ!**

---

#### **C) GOOGLE_REFRESH_TOKEN**
```
Primer: 1//0gXxXxXxXxXxXxXxXxXxXxXxXxXxXxXxXx (dug string)
```
**Kako dobiti:**
1. Pokreni backend server: `cd server && npm start`
2. Otvori browser: **http://localhost:5000/auth**
3. Uloguj se sa svojim Google nalogom
4. Klikni **"Continue"** (app isn't verified - to je OK!)
5. Klikni **"Allow"** za sve permissions
6. **KOPIRAJ REFRESH TOKEN** koji se pojavi na stranici!

---

#### **D) CALENDAR_ID**
```
Primer: tvoj.email@gmail.com
```
**Šta je ovo:** Tvoj Gmail email
**Gde se koristi:** Određuje u kom kalendaru se kreiraju događaji
**Jednostavno:** Stavi svoj Gmail adresu

---

## 3️⃣ GDE TAČNO IDE SVAKA INFORMACIJA?

### Kreiraš `.env` fajl u `/server` folderu:

```env
# Iz Google Cloud Console - Credentials page
GOOGLE_CLIENT_ID=paste_client_id_here

# Iz Google Cloud Console - ista strana
GOOGLE_CLIENT_SECRET=paste_client_secret_here

# Redirect URI - OSTAVITI OVAKO
GOOGLE_REDIRECT_URI=http://localhost:5000/oauth2callback

# Iz http://localhost:5000/auth stranice nakon autorizacije
GOOGLE_REFRESH_TOKEN=paste_refresh_token_here

# Tvoj Gmail
CALENDAR_ID=tvoj.email@gmail.com

# Ostalo - OSTAVITI OVAKO
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

---

## 4️⃣ REDOSLED DOBIJANJA (Korak po korak)

### **STEP 1: Google Cloud Console**
```
https://console.cloud.google.com/
│
├─ Kreiraj projekat: "PlayZone Events"
│
├─ Omogući API:
│  https://console.cloud.google.com/apis/library/calendar-json.googleapis.com
│  Klikni "Enable"
│
└─ Kreiraj credentials:
   https://console.cloud.google.com/apis/credentials
   │
   ├─ "+ CREATE CREDENTIALS" → OAuth client ID
   ├─ Configure consent screen (ako traži)
   │  • User Type: External
   │  • App name: PlayZone
   │  • Your email
   │  • Save and Continue
   │
   ├─ OAuth client ID:
   │  • Application type: Web application
   │  • Name: PlayZone Backend
   │  • Authorized redirect URIs:
   │    http://localhost:5000/oauth2callback
   │  • CREATE
   │
   └─ DOBIJEŠ:
      ✅ Client ID
      ✅ Client Secret
      SAČUVAJ IH!
```

### **STEP 2: Backend Setup**
```bash
cd /Users/macbookair/Desktop/PlayZone-main/server
npm install
cp .env.example .env

# Otvori .env u editoru i dodaj:
# - Client ID iz Step 1
# - Client Secret iz Step 1
# - Calendar ID (tvoj Gmail)
# - Ostalo ostavi kako jeste

npm start
```

### **STEP 3: Dobij Refresh Token**
```
1. Server već radi (npm start iz Step 2)
2. Otvori browser: http://localhost:5000/auth
3. Uloguj se Google nalogom
4. Dozvoli pristup (Allow all)
5. KOPIRAJ refresh token sa stranice
6. Dodaj u .env:
   GOOGLE_REFRESH_TOKEN=paste_token_here
7. Restartuj server (Ctrl+C, npm start)
```

### **STEP 4: Gotovo!**
```bash
# Pokreni frontend (novi terminal)
cd /Users/macbookair/Desktop/PlayZone-main
npm run dev

# Otvori browser: http://localhost:5173
# Testiraj kontakt formu!
```

---

## 5️⃣ BRZA TABLICA - ŠTA, ODAKLE, KAKO

| Informacija | Format | Odakle | Kako |
|-------------|--------|--------|------|
| **Client ID** | `123-abc.apps.googleusercontent.com` | Google Cloud Console | Credentials → Create OAuth client |
| **Client Secret** | `GOCSPX-abc123` | Google Cloud Console | Ista strana kao Client ID |
| **Refresh Token** | `1//0gXxXxXx...` | http://localhost:5000/auth | Autorizuj aplikaciju |
| **Calendar ID** | `email@gmail.com` | Tvoj Gmail | Samo stavi svoj email |

---

## 6️⃣ ŠTA AKO ZABORAVIM/IZGUBIM?

### Client ID ili Client Secret?
→ Idi na https://console.cloud.google.com/apis/credentials
→ Klikni na ime credentials
→ Vidi Client ID (Secret možeš resetovati)

### Refresh Token?
→ Ponovo otvori http://localhost:5000/auth
→ Autorizuj ponovo
→ Dobićeš novi refresh token

### Calendar ID?
→ To je tvoj Gmail, ne možeš ga izgubiti! 😄

---

## 7️⃣ PROVERA - DA LI SAM SVE DOBRO URADIO?

```bash
# Proveri da li su svi podaci u .env
cat server/.env

# Treba da vidiš:
# GOOGLE_CLIENT_ID=....  (not "your_client_id_here")
# GOOGLE_CLIENT_SECRET=....  (not "your_client_secret_here")
# GOOGLE_REFRESH_TOKEN=....  (not empty)
# CALENDAR_ID=....  (tvoj Gmail)

# Ako sve izgleda dobro, testni:
cd server
npm start

# Otvori drugi terminal:
curl http://localhost:5000/api/health

# Treba da vidiš: {"status":"OK",...}
```

---

## 8️⃣ FINAL CHECKLIST

- [ ] Imam Google nalog (Gmail)
- [ ] Otvorio sam Google Cloud Console
- [ ] Kreirao sam projekat "PlayZone Events"
- [ ] Omogućio sam Google Calendar API
- [ ] Kreirao sam OAuth 2.0 Client ID
- [ ] Imam Client ID (kopiran)
- [ ] Imam Client Secret (kopiran)
- [ ] Dodao sam redirect URI (http://localhost:5000/oauth2callback)
- [ ] Backend instaliran (`npm install` u /server)
- [ ] `.env` fajl kreiran
- [ ] Client ID u `.env`
- [ ] Client Secret u `.env`
- [ ] Calendar ID u `.env`
- [ ] Server pokrenut (`npm start`)
- [ ] Posetio http://localhost:5000/auth
- [ ] Dobio refresh token
- [ ] Refresh token u `.env`
- [ ] Server restartovan
- [ ] Frontend pokrenut (`npm run dev`)

**Ako je SVE checked → RADI! 🎉**

---

## 🎯 TL;DR - NAJKRAĆA VERZIJA

**Accounts:** Samo Google Cloud (besplatan)

**Informacije za .env:**
1. Client ID - iz Google Cloud Console
2. Client Secret - iz Google Cloud Console
3. Refresh Token - iz /auth endpointa
4. Calendar ID - tvoj Gmail

**Vreme:** ~10 minuta  
**Komplikovanost:** 3/10  
**Dokumentacija:** server/SETUP_GUIDE.md

---

**To je SVE! Ništa više ne treba! 🚀**
