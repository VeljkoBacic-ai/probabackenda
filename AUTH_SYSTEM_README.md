# Sistem autentifikacije - PlayZone

## Kreiran je kompletan sistem za login/registraciju sa admin funkcionalnostima

### Backend (Server)

#### Novi fajlovi:
- `server/db.js` - SQLite baza podataka
- `server/middleware/auth.js` - Middleware za autentifikaciju
- `server/routes/auth.js` - Rute za login/registraciju
- `server/routes/admin.js` - Admin rute (zaštićene)

#### API Endpoints:

**Auth rute (`/api/auth`):**
- `POST /api/auth/register` - Registracija novog korisnika
- `POST /api/auth/login` - Prijava korisnika
- `POST /api/auth/logout` - Odjava korisnika
- `GET /api/auth/me` - Provera autentifikacije

**Admin rute (`/api/admin`):**
- `GET /api/admin/users` - Pregled svih korisnika
- `GET /api/admin/users/:id` - Pregled jednog korisnika
- `PATCH /api/admin/users/:id/role` - Promena uloge korisnika
- `DELETE /api/admin/users/:id` - Brisanje korisnika
- `GET /api/admin/stats` - Statistika (broj korisnika, admina, itd.)

### Frontend

#### Nove komponente:
- `src/components/Login.tsx` - Login/Register forma
- `src/components/AdminDashboard.tsx` - Admin panel

### Kako koristiti:

1. **Pokreni backend server:**
   ```bash
   cd server
   npm run dev
   ```

2. **Pokreni frontend:**
   ```bash
   npm run dev
   ```

3. **Kreiraj prvog admin korisnika:**
   
   Koristi Postman ili curl:
   ```bash
   curl -X POST http://localhost:5001/api/auth/register \
     -H "Content-Type: application/json" \
     -d '{
       "username": "admin",
       "email": "admin@playzone.com",
       "password": "admin123",
       "role": "admin"
     }'
   ```

4. **Testiranje:**
   - Otvori `http://localhost:5173/login` za prijavu
   - Nakon prijave kao admin, biće preusmeren na `/admin`
   - Obični korisnici idu na početnu stranicu `/`

### Uloge korisnika:
- **admin** - Može pristupiti admin panelu, upravljati korisnicima
- **user** - Običan korisnik, nema pristup admin funkcijama

### Baza podataka:
- SQLite baza se kreira automatski u fajlu `server/database.sqlite`
- Tabela `users` sa kolonama: id, username, email, password (hashed), role, created_at

### Sigurnost:
- Šifre se hash-uju sa bcrypt
- JWT tokeni za autentifikaciju
- Cookie-based session
- Zaštićene rute sa middleware

### Napomena:
Za produkciju, promeni `JWT_SECRET` u `.env` fajlu na nešto sigurnije!
